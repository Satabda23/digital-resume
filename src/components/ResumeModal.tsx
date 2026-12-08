"use client";

import React, { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    dialog?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialog) {
        const controls = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button, a[href], input, [tabindex="0"]',
          ),
        );
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (
          e.shiftKey &&
          (document.activeElement === first ||
            document.activeElement === dialog)
        ) {
          e.preventDefault();
          last?.focus();
        } else if (
          !e.shiftKey &&
          (document.activeElement === last || document.activeElement === dialog)
        ) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previous?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const copyPlaintextResume = () => {
    const text = `SAPTAPDA HAZARIKA
FULL STACK DEVELOPER
Guwahati, India 781022 | 6001819845 | saptapdahazarika111@gmail.com

OBJECTIVE
Full Stack Developer with 1.5+ years of experience developing and maintaining production web and mobile applications using React, React Native, Next.js, TypeScript, Node.js, RESTful APIs, and SQL databases. Experienced in end-to-end application development, API integration, role-based access, database-driven workflows, dashboards, performance optimization, and production deployment. Currently contributing to a React Native application developed for Guwahati Municipal Corporation (GMC).

TECHNICAL SKILLS
- Frontend: React.js, Next.js, TypeScript, JavaScript, Ant Design
- Mobile: React Native, Expo, Mobile UI Development, API Integration
- Backend: Node.js, RESTful APIs, API Development & Integration
- Databases: MySQL, PostgreSQL
- State Management & Caching: Redux, Redis
- Tools: Git, Swagger

PROFESSIONAL EXPERIENCE
Software Developer | Gratia Technology | Guwahati, India | March 2025 - Present
- Develop and maintain full-stack web applications using Next.js, TypeScript, Node.js, and SQL databases such as PostgreSQL.
- Develop and integrate RESTful APIs to connect frontend applications with backend services and support business workflows.
- Implement role-based access control (RBAC) and workflow-based features to manage user permissions and application processes.
- Develop and maintain React Native mobile applications, including reusable mobile components, responsive screens, API integration, and application workflows.
- Currently contributing to the development of the GMC Swachhata Sakhi mobile application for Guwahati Municipal Corporation, supporting field survey workflows and digital data collection.
- Work with database-driven application features, validation, API communication, debugging, performance optimization, and production support.

Computer Administrator | Indian Institute of Technology | Guwahati, India | Sep 2022 - Sep 2023
- Managed computer hardware, software installations, system configurations, and day-to-day IT operations.
- Monitored network performance and resolved connectivity, hardware, and system-related issues.
- Performed system updates and provided technical support and troubleshooting assistance to faculty and students.

SELECTED PROJECTS
GMC Swachhata Sakhi Household Survey App
Tech Stack: React Native, TypeScript, REST APIs, Expo
- Contributing to a mobile application required by Guwahati Municipal Corporation (GMC) for household survey and field-level operational workflows.
- Developing reusable React Native screens and components for surveyors, with a focus on efficient field data entry and mobile usability.
- Integrating application screens with backend REST APIs for survey data submission, retrieval, validation, and workflow management.
- Working on survey flows including household details, drafts, completed submissions, synchronization, and profile-related functionality.
- Implementing responsive mobile interfaces and application behavior to support reliable field operations.

GMC Swachhata Sakhi Payment App
Tech Stack: React Native, Cashfree Payment Gateway
- Developed a mobile payment application using React Native with Cashfree Payment Gateway integration.
- Implemented secure payment workflows for initiating and processing digital transactions.
- Integrated payment status handling for successful, failed, and pending transactions.
- Designed user-friendly mobile interfaces for a smooth payment experience.

Provincialization Management System (PMS)
Tech Stack: Next.js, TypeScript, Node.js, PostgreSQL
- Developed a web portal supporting the provincialization workflow for Venture Schools and Colleges in Assam.
- Implemented application submission, document verification, approval, validation, and reporting workflows.
- Supported management of data for 10,000+ schools and colleges and 35,000+ teachers.
- Developed role-based modules for applicants, district authorities, and state administrators.
- Implemented secure document-management and data-validation mechanisms.
- The portal was officially launched by the Hon'ble Chief Minister of Assam.

GoodAir Monitoring System & Corporate Website
Tech Stack: Next.js, TypeScript, REST APIs, Redis, PostgreSQL
- Developed the corporate website and integrated real-time Indoor Air Quality (IAQ) monitoring capabilities.
- Integrated live sensor APIs to display environmental data from deployed monitoring devices.
- Built quotation-based enquiry and lead-generation workflows.
- Developed dashboards for air-quality metrics, sensor information, and monitoring reports.
- Implemented responsive interfaces and performance improvements for a smooth user experience.

Scholarship Portal - Mising Autonomous Council
Tech Stack: Next.js, TypeScript, Node.js, MySQL
- Developed a scholarship portal using Next.js/TypeScript frontend with Node.js backend services and MySQL.
- Supported application-oriented workflows and data management for scholarship processing.

EDUCATION
Computer Science and Engineering | Chandigarh University, Punjab | Jan 2022`;

    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      })
      .catch(() => setCopied(false));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Résumé"
      tabIndex={-1}
      ref={dialogRef}
      className="resume-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.75)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
      }}
    >
      {/* Modal Container */}
      <div
        style={{
          background: "var(--surface-primary)",
          width: "100%",
          maxWidth: "860px",
          maxHeight: "90dvh",
          borderRadius: "2px",
          border: "1px solid var(--border-strong)",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Modal Action Header (no-print) */}
        <div
          className="no-print"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "1rem 1.5rem",
            borderBottom: "1px solid var(--border-subtle)",
            background: "var(--surface-secondary)",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "0.9rem",
                fontWeight: 700,
                color: "var(--text-primary)",
              }}
            >
              Official ATS Resume Document
            </span>
            <div
              style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}
            >
              Plain document format for recruiters and ATS parsers
            </div>
          </div>

          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <button
              type="button"
              onClick={handlePrint}
              style={{
                fontSize: "0.78rem",
                padding: "0.4rem 0.8rem",
                whiteSpace: "nowrap",
                borderRadius: "2px",
                border: "none",
                background: "var(--accent-primary)",
                color: "var(--bg-primary)",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Print / Save as PDF
            </button>

            <button
              type="button"
              onClick={copyPlaintextResume}
              style={{
                fontSize: "0.78rem",
                padding: "0.4rem 0.8rem",
                whiteSpace: "nowrap",
                borderRadius: "2px",
                border: "1px solid var(--border-subtle)",
                background: "var(--surface-primary)",
                color: copied ? "var(--color-success)" : "var(--text-primary)",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              {copied ? "Copied Text" : "Copy Plaintext"}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close résumé"
              style={{
                fontSize: "0.85rem",
                minWidth: "44px",
                minHeight: "44px",
                borderRadius: "2px",
                border: "1px solid var(--border-subtle)",
                background: "var(--surface-primary)",
                color: "var(--text-secondary)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              Close
            </button>
          </div>
        </div>

        {/* Modal Printable Sheet Body */}
        <div
          style={{
            padding: "2.5rem",
            overflowY: "auto",
            backgroundColor: "#ffffff",
            color: "#1a1a1a",
            fontFamily: "'Segoe UI', Helvetica, Arial, sans-serif",
            lineHeight: 1.5,
          }}
          id="printable-resume"
          tabIndex={0}
          aria-label="Resume document"
        >
          {/* Header */}
          <div
            style={{
              textAlign: "center",
              marginBottom: "1.5rem",
              borderBottom: "2px solid #222",
              paddingBottom: "1rem",
            }}
          >
            <h1
              style={{
                fontSize: "1.8rem",
                fontWeight: 800,
                letterSpacing: "0.05em",
                color: "#111",
                margin: 0,
                textTransform: "uppercase",
              }}
            >
              Saptapda Hazarika
            </h1>
            <div
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                letterSpacing: "0.05em",
                color: "#333",
                marginTop: "0.25rem",
                textTransform: "uppercase",
              }}
            >
              Full Stack Developer
            </div>
            <div
              style={{
                fontSize: "0.88rem",
                color: "#555",
                marginTop: "0.35rem",
              }}
            >
              Guwahati, India 781022 &nbsp;|&nbsp; 6001819845 &nbsp;|&nbsp;
              saptapdahazarika111@gmail.com
            </div>
          </div>

          {/* Objective */}
          <div style={{ marginBottom: "1.25rem" }}>
            <h2
              style={{
                fontSize: "0.95rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                color: "#111",
                borderBottom: "1px solid #ccc",
                paddingBottom: "0.2rem",
                marginBottom: "0.5rem",
              }}
            >
              Objective
            </h2>
            <p style={{ fontSize: "0.88rem", color: "#222", lineHeight: 1.55 }}>
              Full Stack Developer with 1.5+ years of experience developing and
              maintaining production web and mobile applications using React,
              React Native, Next.js, TypeScript, Node.js, RESTful APIs, and SQL
              databases. Experienced in end-to-end application development, API
              integration, role-based access, database-driven workflows,
              dashboards, performance optimization, and production deployment.
              Currently contributing to a React Native application developed for
              Guwahati Municipal Corporation (GMC).
            </p>
          </div>

          {/* Technical Skills */}
          <div style={{ marginBottom: "1.25rem" }}>
            <h2
              style={{
                fontSize: "0.95rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                color: "#111",
                borderBottom: "1px solid #ccc",
                paddingBottom: "0.2rem",
                marginBottom: "0.5rem",
              }}
            >
              Technical Skills
            </h2>
            <ul
              style={{
                listStyleType: "disc",
                paddingLeft: "1.25rem",
                fontSize: "0.88rem",
                color: "#222",
                lineHeight: 1.6,
              }}
            >
              <li>
                <strong>Frontend:</strong> React.js, Next.js, TypeScript,
                JavaScript, Ant Design
              </li>
              <li>
                <strong>Mobile:</strong> React Native, Expo, Mobile UI
                Development, API Integration
              </li>
              <li>
                <strong>Backend:</strong> Node.js, RESTful APIs, API Development
                &amp; Integration
              </li>
              <li>
                <strong>Databases:</strong> MySQL, PostgreSQL
              </li>
              <li>
                <strong>State Management &amp; Caching:</strong> Redux, Redis
              </li>
              <li>
                <strong>Tools:</strong> Git, Swagger
              </li>
            </ul>
          </div>

          {/* Professional Experience */}
          <div style={{ marginBottom: "1.25rem" }}>
            <h2
              style={{
                fontSize: "0.95rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                color: "#111",
                borderBottom: "1px solid #ccc",
                paddingBottom: "0.2rem",
                marginBottom: "0.75rem",
              }}
            >
              Professional Experience
            </h2>

            {/* Gratia */}
            <div style={{ marginBottom: "1rem" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  color: "#111",
                }}
              >
                <span>Software Developer &nbsp;|&nbsp; Gratia Technology</span>
                <span>March 2025 - Present</span>
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  color: "#555",
                  fontStyle: "italic",
                  marginBottom: "0.35rem",
                }}
              >
                Guwahati, India
              </div>
              <ul
                style={{
                  listStyleType: "disc",
                  paddingLeft: "1.25rem",
                  fontSize: "0.85rem",
                  color: "#222",
                  lineHeight: 1.5,
                }}
              >
                <li>
                  Develop and maintain full-stack web applications using
                  Next.js, TypeScript, Node.js, and SQL databases such as
                  PostgreSQL.
                </li>
                <li>
                  Develop and integrate RESTful APIs to connect frontend
                  applications with backend services and support business
                  workflows.
                </li>
                <li>
                  Implement role-based access control (RBAC) and workflow-based
                  features to manage user permissions and application processes.
                </li>
                <li>
                  Develop and maintain React Native mobile applications,
                  including reusable mobile components, responsive screens, API
                  integration, and application workflows.
                </li>
                <li>
                  Currently contributing to the development of the GMC Swachhata
                  Sakhi mobile application for Guwahati Municipal Corporation,
                  supporting field survey workflows and digital data collection.
                </li>
                <li>
                  Work with database-driven application features, validation,
                  API communication, debugging, performance optimization, and
                  production support.
                </li>
              </ul>
            </div>

            {/* IIT Guwahati */}
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  color: "#111",
                }}
              >
                <span>
                  Computer Administrator &nbsp;|&nbsp; Indian Institute of
                  Technology (IIT)
                </span>
                <span>Sep 2022 - Sep 2023</span>
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  color: "#555",
                  fontStyle: "italic",
                  marginBottom: "0.35rem",
                }}
              >
                Guwahati, India
              </div>
              <ul
                style={{
                  listStyleType: "disc",
                  paddingLeft: "1.25rem",
                  fontSize: "0.85rem",
                  color: "#222",
                  lineHeight: 1.5,
                }}
              >
                <li>
                  Managed computer hardware, software installations, system
                  configurations, and day-to-day IT operations.
                </li>
                <li>
                  Monitored network performance and resolved connectivity,
                  hardware, and system-related issues.
                </li>
                <li>
                  Performed system updates and provided technical support and
                  troubleshooting assistance to faculty and students.
                </li>
              </ul>
            </div>
          </div>

          {/* Selected Projects */}
          <div style={{ marginBottom: "1.25rem" }}>
            <h2
              style={{
                fontSize: "0.95rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                color: "#111",
                borderBottom: "1px solid #ccc",
                paddingBottom: "0.2rem",
                marginBottom: "0.75rem",
              }}
            >
              Selected Projects
            </h2>

            {/* GMC Survey */}
            <div style={{ marginBottom: "0.85rem" }}>
              <div
                style={{ fontWeight: 700, fontSize: "0.9rem", color: "#111" }}
              >
                GMC Swachhata Sakhi Household Survey App
              </div>
              <div
                style={{
                  fontSize: "0.82rem",
                  color: "#444",
                  fontStyle: "italic",
                  marginBottom: "0.25rem",
                }}
              >
                Tech Stack: React Native, TypeScript, REST APIs, Expo
              </div>
              <ul
                style={{
                  listStyleType: "disc",
                  paddingLeft: "1.25rem",
                  fontSize: "0.85rem",
                  color: "#222",
                  lineHeight: 1.5,
                }}
              >
                <li>
                  Contributing to a mobile application required by Guwahati
                  Municipal Corporation (GMC) for household survey and
                  field-level operational workflows.
                </li>
                <li>
                  Developing reusable React Native screens and components for
                  surveyors, with a focus on efficient field data entry and
                  mobile usability.
                </li>
                <li>
                  Integrating application screens with backend REST APIs for
                  survey data submission, retrieval, validation, and workflow
                  management.
                </li>
                <li>
                  Working on survey flows including household details, drafts,
                  completed submissions, synchronization, and profile-related
                  functionality.
                </li>
                <li>
                  Implementing responsive mobile interfaces and application
                  behavior to support reliable field operations.
                </li>
              </ul>
            </div>

            {/* GMC Payment */}
            <div style={{ marginBottom: "0.85rem" }}>
              <div
                style={{ fontWeight: 700, fontSize: "0.9rem", color: "#111" }}
              >
                GMC Swachhata Sakhi Payment App
              </div>
              <div
                style={{
                  fontSize: "0.82rem",
                  color: "#444",
                  fontStyle: "italic",
                  marginBottom: "0.25rem",
                }}
              >
                Tech Stack: React Native, Cashfree Payment Gateway
              </div>
              <ul
                style={{
                  listStyleType: "disc",
                  paddingLeft: "1.25rem",
                  fontSize: "0.85rem",
                  color: "#222",
                  lineHeight: 1.5,
                }}
              >
                <li>
                  Developed a mobile payment application using React Native with
                  Cashfree Payment Gateway integration.
                </li>
                <li>
                  Implemented secure payment workflows for initiating and
                  processing digital transactions.
                </li>
                <li>
                  Integrated payment status handling for successful, failed, and
                  pending transactions.
                </li>
                <li>
                  Designed user-friendly mobile interfaces for a smooth payment
                  experience.
                </li>
              </ul>
            </div>

            {/* PMS */}
            <div style={{ marginBottom: "0.85rem" }}>
              <div
                style={{ fontWeight: 700, fontSize: "0.9rem", color: "#111" }}
              >
                Provincialization Management System (PMS)
              </div>
              <div
                style={{
                  fontSize: "0.82rem",
                  color: "#444",
                  fontStyle: "italic",
                  marginBottom: "0.25rem",
                }}
              >
                Tech Stack: Next.js, TypeScript, Node.js, PostgreSQL
              </div>
              <ul
                style={{
                  listStyleType: "disc",
                  paddingLeft: "1.25rem",
                  fontSize: "0.85rem",
                  color: "#222",
                  lineHeight: 1.5,
                }}
              >
                <li>
                  Developed a web portal supporting the provincialization
                  workflow for Venture Schools and Colleges in Assam.
                </li>
                <li>
                  Implemented application submission, document verification,
                  approval, validation, and reporting workflows.
                </li>
                <li>
                  Supported management of data for 10,000+ schools and colleges
                  and 35,000+ teachers.
                </li>
                <li>
                  Developed role-based modules for applicants, district
                  authorities, and state administrators.
                </li>
                <li>
                  Implemented secure document-management and data-validation
                  mechanisms.
                </li>
                <li>
                  The portal was officially launched by the Hon&apos;ble Chief
                  Minister of Assam.
                </li>
              </ul>
            </div>

            {/* GoodAir */}
            <div style={{ marginBottom: "0.85rem" }}>
              <div
                style={{ fontWeight: 700, fontSize: "0.9rem", color: "#111" }}
              >
                GoodAir Monitoring System &amp; Corporate Website
              </div>
              <div
                style={{
                  fontSize: "0.82rem",
                  color: "#444",
                  fontStyle: "italic",
                  marginBottom: "0.25rem",
                }}
              >
                Tech Stack: Next.js, TypeScript, REST APIs, Redis, PostgreSQL
              </div>
              <ul
                style={{
                  listStyleType: "disc",
                  paddingLeft: "1.25rem",
                  fontSize: "0.85rem",
                  color: "#222",
                  lineHeight: 1.5,
                }}
              >
                <li>
                  Developed the corporate website and integrated real-time
                  Indoor Air Quality (IAQ) monitoring capabilities.
                </li>
                <li>
                  Integrated live sensor APIs to display environmental data from
                  deployed monitoring devices.
                </li>
                <li>
                  Built quotation-based enquiry and lead-generation workflows.
                </li>
                <li>
                  Developed dashboards for air-quality metrics, sensor
                  information, and monitoring reports.
                </li>
                <li>
                  Implemented responsive interfaces and performance improvements
                  for a smooth user experience.
                </li>
              </ul>
            </div>

            {/* MAC */}
            <div>
              <div
                style={{ fontWeight: 700, fontSize: "0.9rem", color: "#111" }}
              >
                Scholarship Portal - Mising Autonomous Council
              </div>
              <div
                style={{
                  fontSize: "0.82rem",
                  color: "#444",
                  fontStyle: "italic",
                  marginBottom: "0.25rem",
                }}
              >
                Tech Stack: Next.js, TypeScript, Node.js, MySQL
              </div>
              <ul
                style={{
                  listStyleType: "disc",
                  paddingLeft: "1.25rem",
                  fontSize: "0.85rem",
                  color: "#222",
                  lineHeight: 1.5,
                }}
              >
                <li>
                  Developed a scholarship portal using Next.js/TypeScript
                  frontend with Node.js backend services and MySQL.
                </li>
                <li>
                  Supported application-oriented workflows and data management
                  for scholarship processing.
                </li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2
              style={{
                fontSize: "0.95rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                color: "#111",
                borderBottom: "1px solid #ccc",
                paddingBottom: "0.2rem",
                marginBottom: "0.5rem",
              }}
            >
              Education
            </h2>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: 700,
                fontSize: "0.88rem",
                color: "#111",
              }}
            >
              <span>
                Computer Science and Engineering &nbsp;|&nbsp; Chandigarh
                University, Punjab
              </span>
              <span>Jan 2022</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
