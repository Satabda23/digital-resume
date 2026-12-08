"use client";
import { useState } from "react";
import { PORTFOLIO_DATA as data } from "@/data/portfolioData";
import { buildGmailComposeUrl } from "@/utils/Ui-constants/navbar";
export default function ContactSection() {
  const [purpose, setPurpose] = useState("Full-Time Role");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied to clipboard.");
    } catch {
      setStatus("Could not copy. Select the address or use its direct link.");
    }
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    window.location.href = `mailto:${data.personal.email}?subject=${encodeURIComponent(`[${purpose}] Inquiry from ${name}`)}&body=${encodeURIComponent(`Hi Saptapda,\n\n${message}\n\n${name}\n${email}`)}`;
    setStatus(
      "Your email app was requested. Send the message there, or use Open Gmail.",
    );
  }
  return (
    <section id="contact" className="container section-space contact-section">
      <span className="eyebrow">{data.personal.status}</span>
      <h2>
        Let’s build
        <br />
        something useful<span className="accent">.</span>
      </h2>
      <div className="contact-layout">
        <div className="contact-methods">
          <p>
            Have a role or a project in mind?
            <br />
            I’d like to hear about it.
          </p>
          <div>
            <a href={`mailto:${data.personal.email}`}>{data.personal.email}</a>
            <button onClick={() => copy(data.personal.email)}>
              Copy email
            </button>
          </div>
          <div>
            <a href={`tel:${data.personal.phone.replace(/ /g, "")}`}>
              {data.personal.phone}
            </a>
            <button onClick={() => copy(data.personal.phone)}>
              Copy phone
            </button>
          </div>
          <a
            className="text-link"
            target="_blank"
            rel="noopener noreferrer"
            href={buildGmailComposeUrl(
              data.personal.email,
              "Portfolio Inquiry",
              `Hi ${data.personal.name},`,
            )}
          >
            Open Gmail ↗
          </a>
          <p className="contact-location">
            {data.personal.location} {data.personal.postalCode}
          </p>
          <p role="status">{status}</p>
        </div>
        <form onSubmit={submit} className="contact-form">
          <label htmlFor="purpose">Inquiry purpose</label>
          <select
            id="purpose"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
          >
            {[
              "Full-Time Role",
              "Contract / Project",
              "General Tech Inquiry",
            ].map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <div className="form-pair">
            <div>
              <label htmlFor="sender-name">Your name</label>
              <input
                id="sender-name"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="sender-email">Your email</label>
              <input
                id="sender-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <label htmlFor="message">Your message</label>
          <textarea
            id="message"
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button className="text-link" type="submit">
            Compose email ↗
          </button>
          <p className="form-help">
            Opens your email app with this message ready to send.
          </p>
        </form>
      </div>
    </section>
  );
}
