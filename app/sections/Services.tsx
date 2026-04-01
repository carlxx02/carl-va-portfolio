"use client";
// app/sections/Services.tsx
import { useState } from "react";
import { services } from "../data/portfolio";

const accent: Record<string, { color: string; bg: string; border: string }> = {
  "accent-blue":    { color: "#3b82f6", bg: "rgba(59,130,246,0.08)",  border: "rgba(59,130,246,0.2)"  },
  "accent-cyan":    { color: "#06b6d4", bg: "rgba(6,182,212,0.08)",   border: "rgba(6,182,212,0.2)"   },
  "accent-violet":  { color: "#8b5cf6", bg: "rgba(139,92,246,0.08)",  border: "rgba(139,92,246,0.2)"  },
  "accent-emerald": { color: "#10b981", bg: "rgba(16,185,129,0.08)",  border: "rgba(16,185,129,0.2)"  },
  "accent-amber":   { color: "#f59e0b", bg: "rgba(245,158,11,0.08)",  border: "rgba(245,158,11,0.2)"  },
};

export default function Services() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div style={{
      padding: "5rem 3rem",
      borderTop: "1px solid var(--color-dash-border)",
      position: "relative",
    }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", top: "30%", right: "-5%",
        width: "350px", height: "350px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Section header */}
      <div style={{ marginBottom: "3rem" }}>
        <div className="section-label">◎ Services</div>
        <h2 className="section-title">What I Can Do For You</h2>
        <p className="section-subtitle">
          End-to-end data services delivered remotely — from raw data to
          polished dashboards and fully automated workflows.
        </p>
      </div>

      {/* Services grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
        gap: "1.25rem",
        marginBottom: "3rem",
      }}>
        {services.map(service => {
          const a = accent[service.accentColor] ?? accent["accent-blue"];
          const isHovered = hovered === service.id;

          return (
            <div
              key={service.id}
              onMouseEnter={() => setHovered(service.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: "var(--color-dash-surface)",
                border: `1px solid ${isHovered ? a.color : "var(--color-dash-border)"}`,
                borderRadius: "0.75rem",
                padding: "1.75rem",
                transition: "all 0.3s ease",
                transform: isHovered ? "translateY(-4px)" : "translateY(0)",
                boxShadow: isHovered ? `0 12px 40px ${a.border}` : "none",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {/* Accent bar */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                background: `linear-gradient(to right, ${a.color}, transparent)`,
                opacity: isHovered ? 1 : 0.4,
                transition: "opacity 0.3s",
              }} />

              {/* Icon */}
              <div style={{
                width: "48px", height: "48px",
                background: a.bg,
                border: `1px solid ${a.border}`,
                borderRadius: "0.75rem",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.5rem",
                transition: "all 0.3s ease",
                transform: isHovered ? "scale(1.1)" : "scale(1)",
              }}>
                {service.icon}
              </div>

              {/* Title */}
              <div>
                <h3 style={{
                  fontSize: "1rem", fontWeight: 700,
                  color: isHovered ? a.color : "var(--color-text-primary)",
                  marginBottom: "0.4rem",
                  transition: "color 0.3s",
                }}>
                  {service.title}
                </h3>
                <p style={{
                  fontSize: "0.825rem",
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.6,
                }}>
                  {service.description}
                </p>
              </div>

              {/* Features list */}
              <ul style={{
                listStyle: "none", padding: 0, margin: 0,
                display: "flex", flexDirection: "column", gap: "0.4rem",
                flex: 1,
              }}>
                {service.features.map(feature => (
                  <li key={feature} style={{
                    display: "flex", alignItems: "flex-start", gap: "0.5rem",
                    fontSize: "0.8rem",
                    color: "var(--color-text-secondary)",
                  }}>
                    <span style={{ color: a.color, marginTop: "1px", flexShrink: 0 }}>▸</span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div style={{
                paddingTop: "0.75rem",
                borderTop: `1px solid ${isHovered ? a.border : "var(--color-dash-border)"}`,
                transition: "border-color 0.3s",
              }}>
                <button
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  style={{
                    fontSize: "0.8rem", fontWeight: 600,
                    color: a.color,
                    background: "transparent",
                    border: "none", cursor: "pointer",
                    padding: 0,
                    display: "flex", alignItems: "center", gap: "0.375rem",
                    transition: "gap 0.2s ease",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.gap = "0.625rem")}
                  onMouseLeave={e => (e.currentTarget.style.gap = "0.375rem")}
                >
                  Get Started →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA banner */}
      <div style={{
        background: "var(--color-dash-surface)",
        border: "1px solid rgba(59,130,246,0.2)",
        borderRadius: "1rem",
        padding: "2rem 2.5rem",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1.5rem",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Glow */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at 0% 50%, rgba(59,130,246,0.05) 0%, transparent 60%)",
          pointerEvents: "none",
        }} />

        <div style={{ position: "relative" }}>
          <h3 style={{
            fontSize: "1.25rem", fontWeight: 700,
            color: "var(--color-text-primary)",
            marginBottom: "0.375rem",
          }}>
            Need a custom solution?
          </h3>
          <p style={{ fontSize: "0.875rem", color: "var(--color-text-secondary)" }}>
            I work with clients on tailored data projects. Let&apos;s discuss your needs.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", position: "relative" }}>
          <button
            className="btn-primary"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Start a Conversation →
          </button>
                 <button
                className="btn-ghost"
                onClick={() => window.location.href = "mailto:carlitom262@gmail.com"}
                >
                carlitom262@gmail.com
                </button>
        </div>
      </div>
    </div>
  );
}