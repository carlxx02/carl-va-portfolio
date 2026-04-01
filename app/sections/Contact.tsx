"use client";
// app/sections/Contact.tsx
import { useState } from "react";

const contactInfo = [
  { icon: "📧", label: "Email",      value: "carlitom262@gmail.com",         href: "carlitom262@gmail.com" },
  { icon: "💼", label: "LinkedIn",   value: "https://www.linkedin.com/in/carlito-mendoza/", href: "https://www.linkedin.com/in/carlito-mendoza/" },
  { icon: "🌏", label: "Location",   value: "Philippines · Remote",   href: null },
  { icon: "⏰", label: "Availability",value: "Open to Work · Async",  href: null },
];

const services = [
  "Dashboard Development", "Data Automation", "KPI Reporting",
  "BI Analysis", "Data Cleaning", "Technical VA Support",
];

type FormState = { name: string; email: string; service: string; message: string };
type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", service: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate send — wire up to Formspree/EmailJS later
    await new Promise(r => setTimeout(r, 1500));
    setStatus("sent");
    setForm({ name: "", email: "", service: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  const inputStyle = (field: string) => ({
    width: "100%",
    background: "var(--color-dash-bg)",
    border: `1px solid ${focused === field ? "#3b82f6" : "var(--color-dash-border)"}`,
    borderRadius: "0.5rem",
    padding: "0.75rem 1rem",
    color: "var(--color-text-primary)",
    fontSize: "0.875rem",
    fontFamily: "var(--font-sans)",
    outline: "none",
    transition: "border-color 0.2s ease",
    boxSizing: "border-box" as const,
    boxShadow: focused === field ? "0 0 0 3px rgba(59,130,246,0.1)" : "none",
  });

  const labelStyle = {
    display: "block",
    fontSize: "0.75rem",
    fontFamily: "var(--font-mono)" as const,
    color: "var(--color-text-muted)",
    marginBottom: "0.4rem",
    letterSpacing: "0.05em",
    textTransform: "uppercase" as const,
  };

  return (
    <div style={{
      padding: "5rem 3rem",
      borderTop: "1px solid var(--color-dash-border)",
      position: "relative",
    }}>
      {/* Glow */}
      <div style={{
        position: "absolute", top: "20%", right: "5%",
        width: "300px", height: "300px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Header */}
      <div style={{ marginBottom: "3rem" }}>
        <div className="section-label">◉ Contact</div>
        <h2 className="section-title">Let&apos;s Work Together</h2>
        <p className="section-subtitle">
          Ready to turn your data into decisions? Send me a message and
          I&apos;ll get back to you within 24 hours.
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1.6fr",
        gap: "2rem",
        alignItems: "start",
      }}>

        {/* LEFT — Info panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

          {/* Contact cards */}
          {contactInfo.map(item => (
            <div key={item.label} style={{
              background: "var(--color-dash-surface)",
              border: "1px solid var(--color-dash-border)",
              borderRadius: "0.75rem",
              padding: "1rem 1.25rem",
              display: "flex", alignItems: "center", gap: "1rem",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--color-dash-border)")}
            >
              <div style={{
                width: "40px", height: "40px", flexShrink: 0,
                background: "rgba(59,130,246,0.08)",
                border: "1px solid rgba(59,130,246,0.2)",
                borderRadius: "0.5rem",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.1rem",
              }}>
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: "0.7rem", color: "var(--color-text-muted)", fontFamily: "var(--font-mono)", marginBottom: "0.15rem" }}>
                  {item.label}
                </div>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" style={{
                    fontSize: "0.85rem", fontWeight: 500,
                    color: "#3b82f6", textDecoration: "none",
                  }}>
                    {item.value}
                  </a>
                ) : (
                  <div style={{ fontSize: "0.85rem", fontWeight: 500, color: "var(--color-text-primary)" }}>
                    {item.value}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Services I offer */}
          <div style={{
            background: "var(--color-dash-surface)",
            border: "1px solid var(--color-dash-border)",
            borderRadius: "0.75rem",
            padding: "1.25rem",
            marginTop: "0.5rem",
          }}>
            <div style={{
              fontSize: "0.7rem", fontFamily: "var(--font-mono)",
              color: "var(--color-text-muted)", marginBottom: "0.75rem",
              letterSpacing: "0.08em", textTransform: "uppercase",
            }}>
              Services Available
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {services.map(s => (
                <span key={s} style={{
                  fontSize: "0.7rem", padding: "0.25rem 0.6rem",
                  background: "rgba(59,130,246,0.08)",
                  border: "1px solid rgba(59,130,246,0.15)",
                  borderRadius: "9999px",
                  color: "#3b82f6",
                  fontFamily: "var(--font-mono)",
                }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Contact form */}
        <div style={{
          background: "var(--color-dash-surface)",
          border: "1px solid var(--color-dash-border)",
          borderRadius: "1rem",
          padding: "2rem",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Top accent */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: "3px",
            background: "linear-gradient(to right, #3b82f6, #06b6d4, #8b5cf6)",
          }} />

          {status === "sent" ? (
            <div style={{
              textAlign: "center", padding: "3rem 1rem",
              display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem",
            }}>
              <div style={{ fontSize: "3rem" }}>✅</div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-text-primary)" }}>
                Message Sent!
              </h3>
              <p style={{ color: "var(--color-text-secondary)", fontSize: "0.875rem" }}>
                Thanks for reaching out. I&apos;ll reply within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label style={labelStyle}>Your Name</label>
                  <input
                    type="text" required placeholder="Juan dela Cruz"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    style={inputStyle("name")}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email Address</label>
                  <input
                    type="email" required placeholder="you@company.com"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    style={inputStyle("email")}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Service Needed</label>
                <select
                  value={form.service}
                  onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
                  onFocus={() => setFocused("service")}
                  onBlur={() => setFocused(null)}
                  style={{ ...inputStyle("service"), cursor: "pointer" }}
                >
                  <option value="" style={{ background: "#111827" }}>Select a service...</option>
                  {services.map(s => (
                    <option key={s} value={s} style={{ background: "#111827" }}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Your Message</label>
                <textarea
                  required rows={5}
                  placeholder="Tell me about your project, what data you have, and what insights you need..."
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  style={{ ...inputStyle("message"), resize: "vertical", minHeight: "120px" }}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                style={{
                  width: "100%", padding: "0.875rem",
                  background: status === "sending"
                    ? "rgba(59,130,246,0.5)"
                    : "linear-gradient(to right, #3b82f6, #06b6d4)",
                  color: "white", fontWeight: 600, fontSize: "0.95rem",
                  border: "none", borderRadius: "0.5rem",
                  cursor: status === "sending" ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem",
                }}
              >
                {status === "sending" ? (
                  <>
                    <span style={{
                      width: "16px", height: "16px", border: "2px solid white",
                      borderTopColor: "transparent", borderRadius: "50%",
                      display: "inline-block", animation: "spin 0.8s linear infinite",
                    }} />
                    Sending...
                  </>
                ) : (
                  "Send Message →"
                )}
              </button>

              <p style={{
                fontSize: "0.7rem", color: "var(--color-text-muted)",
                textAlign: "center", fontFamily: "var(--font-mono)",
              }}>
                🔒 Your info is safe. No spam, ever.
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        marginTop: "4rem", paddingTop: "2rem",
        borderTop: "1px solid var(--color-dash-border)",
        display: "flex", flexWrap: "wrap",
        justifyContent: "space-between", alignItems: "center", gap: "1rem",
      }}>
        <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", fontFamily: "var(--font-mono)" }}>
          © 2026 Carl · Data & BI Virtual Assistant · Philippines
        </div>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {["Dashboard", "Projects", "Services", "Tools"].map(item => (
            <button
              key={item}
              onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
              style={{
                fontSize: "0.8rem", color: "var(--color-text-muted)",
                background: "none", border: "none", cursor: "pointer",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "#3b82f6")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--color-text-muted)")}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}