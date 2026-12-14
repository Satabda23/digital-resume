"use client";

import React, { useEffect, useRef, useState } from "react";
import NextImage from "next/image";

interface ParallaxPortraitProps {
  containerRef: React.RefObject<HTMLElement | null>;
  className?: string;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;

  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform sampler2D u_image;
  uniform sampler2D u_depth;
  uniform vec2 u_offset;
  uniform vec2 u_threshold;

  varying vec2 v_uv;

  void main() {
    // Iterative depth-map parallax (4 steps) for smooth 2.5D spatial separation
    // Centered around mid-torso depth (0.55) so head moves forward and shoulders anchor naturally
    vec2 uv = v_uv;
    float depth = texture2D(u_depth, uv).r;
    vec2 shift = (depth - 0.55) * u_offset * u_threshold;

    for (int i = 0; i < 3; i++) {
      vec2 sampleUv = clamp(v_uv - shift, 0.002, 0.998);
      float nextDepth = texture2D(u_depth, sampleUv).r;
      depth = mix(depth, nextDepth, 0.5);
      shift = (depth - 0.55) * u_offset * u_threshold;
    }

    vec2 finalUv = v_uv - shift;

    if (finalUv.x < 0.001 || finalUv.x > 0.999 || finalUv.y < 0.001 || finalUv.y > 0.999) {
      gl_FragColor = vec4(0.0);
      return;
    }

    gl_FragColor = texture2D(u_image, finalUv);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function loadTexture(
  gl: WebGLRenderingContext,
  src: string,
  premultiply: boolean
): Promise<WebGLTexture> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const texture = gl.createTexture();
      if (!texture) {
        reject(new Error("Failed to create WebGL texture"));
        return;
      }
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply ? 1 : 0);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      resolve(texture);
    };
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

export default function ParallaxPortrait({
  containerRef,
  className = "",
}: ParallaxPortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (reducedMotionQuery.matches) {
      return;
    }

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      powerPreference: "low-power",
    });

    if (!gl) {
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      return;
    }

    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uImageLoc = gl.getUniformLocation(program, "u_image");
    const uDepthLoc = gl.getUniformLocation(program, "u_depth");
    const uOffsetLoc = gl.getUniformLocation(program, "u_offset");
    const uThresholdLoc = gl.getUniformLocation(program, "u_threshold");

    gl.uniform1i(uImageLoc, 0);
    gl.uniform1i(uDepthLoc, 1);
    // Subtle displacement bounds (X, Y) to preserve facial proportions
    gl.uniform2f(uThresholdLoc, 0.024, 0.018);

    let disposed = false;
    let imageTex: WebGLTexture | null = null;
    let depthTex: WebGLTexture | null = null;
    let rafId = 0;
    let lastTime = performance.now();

    const state = {
      targetX: 0,
      targetY: 0,
      currentX: 0,
      currentY: 0,
      scrollY: 0,
      running: false,
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(rect.width * dpr);
      const height = Math.round(rect.height * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const draw = (now: number) => {
      if (disposed || gl.isContextLost()) {
        state.running = false;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Exponential damping for smooth interpolation & return on leave
      const lerpFactor = 1 - Math.exp(-7.5 * dt);
      const combinedTargetY = state.targetY + state.scrollY;

      state.currentX += (state.targetX - state.currentX) * lerpFactor;
      state.currentY += (combinedTargetY - state.currentY) * lerpFactor;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uOffsetLoc, state.currentX, state.currentY);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      const dx = Math.abs(state.targetX - state.currentX);
      const dy = Math.abs(combinedTargetY - state.currentY);

      if (dx > 0.0005 || dy > 0.0005) {
        rafId = requestAnimationFrame(draw);
      } else {
        state.currentX = state.targetX;
        state.currentY = combinedTargetY;
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uOffsetLoc, state.currentX, state.currentY);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        state.running = false;
      }
    };

    const startLoop = () => {
      if (!state.running && !disposed && !gl.isContextLost()) {
        state.running = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(draw);
      }
    };

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const heroEl = containerRef.current;

    const onPointerMove = (e: PointerEvent) => {
      if (!heroEl || isCoarsePointer) return;
      const rect = heroEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      state.targetX = Math.max(-1, Math.min(1, nx));
      state.targetY = Math.max(-1, Math.min(1, ny));
      startLoop();
    };

    const onPointerLeave = () => {
      state.targetX = 0;
      state.targetY = 0;
      startLoop();
    };

    const onScroll = () => {
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(rect.height, 1)));
      state.scrollY = progress * 0.45;
      startLoop();
    };

    const observer = new ResizeObserver(() => {
      resizeCanvas();
      startLoop();
    });

    const showFallback = () => setWebglReady(false);
    canvas.addEventListener("webglcontextlost", showFallback);

    Promise.all([
      loadTexture(gl, "/images/portrait-cutout.webp", true),
      loadTexture(gl, "/images/portrait-depth.webp", false),
    ])
      .then(([imgT, depthT]) => {
        if (disposed || gl.isContextLost()) {
          gl.deleteTexture(imgT);
          gl.deleteTexture(depthT);
          return;
        }
        imageTex = imgT;
        depthTex = depthT;

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, imageTex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, depthTex);

        resizeCanvas();
        observer.observe(canvas);

        if (heroEl && !isCoarsePointer) {
          heroEl.addEventListener("pointermove", onPointerMove, { passive: true });
          heroEl.addEventListener("pointerleave", onPointerLeave, { passive: true });
        }
        window.addEventListener("scroll", onScroll, { passive: true });

        onScroll();
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uOffsetLoc, 0, state.scrollY);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        setWebglReady(true);
      })
      .catch(() => {
        // Fallback to static image silently
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", showFallback);
      if (heroEl && !isCoarsePointer) {
        heroEl.removeEventListener("pointermove", onPointerMove);
        heroEl.removeEventListener("pointerleave", onPointerLeave);
      }
      window.removeEventListener("scroll", onScroll);
      if (imageTex) gl.deleteTexture(imageTex);
      if (depthTex) gl.deleteTexture(depthTex);
      if (buffer) gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [containerRef]);

  return (
    <div className={`hero-portrait ${className}`.trim()}>
      {/* Static fallback & initial paint (zero CLS, works without WebGL or with reduced motion) */}
      <NextImage
        src="/images/portrait-cutout.webp"
        alt="Portrait of Saptapda Hazarika"
        className={`hero-portrait-fallback${webglReady ? " is-hidden" : ""}`}
        width={1007}
        height={1105}
        priority
        sizes="(max-width: 767px) 36vw, 350px"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`hero-portrait-canvas${webglReady ? " is-ready" : ""}`}
      />
    </div>
  );
}
