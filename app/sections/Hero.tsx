"use client";
// app/sections/Hero.tsx
import { kpiCards } from "../data/portfolio";

const accentStyles: Record<string, { color: string; bg: string; border: string }> = {
  "accent-blue":    { color: "#3b82f6", bg: "rgba(59,130,246,0.08)",  border: "rgba(59,130,246,0.2)"  },
  "accent-cyan":    { color: "#06b6d4", bg: "rgba(6,182,212,0.08)",   border: "rgba(6,182,212,0.2)"   },
  "accent-violet":  { color: "#8b5cf6", bg: "rgba(139,92,246,0.08)",  border: "rgba(139,92,246,0.2)"  },
  "accent-emerald": { color: "#10b981", bg: "rgba(16,185,129,0.08)",  border: "rgba(16,185,129,0.2)"  },
  "accent-amber":   { color: "#f59e0b", bg: "rgba(245,158,11,0.08)",  border: "rgba(245,158,11,0.2)"  },
};

export default function Hero() {
  return (
    <div style={{
      minHeight: "100vh",
      padding: "0 3rem",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "32px 32px",
      }} />

      {/* Glow orbs */}
      <div style={{
        position: "absolute", top: "20%", left: "10%",
        width: "400px", height: "400px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)",
        zIndex: 0,
      }} />
      <div style={{
        position: "absolute", bottom: "20%", right: "10%",
        width: "300px", height: "300px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)",
        zIndex: 0,
      }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: "900px" }}>

        {/* Status badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "0.5rem",
          fontSize: "0.75rem", fontFamily: "var(--font-mono)",
          color: "#06b6d4",
          background: "rgba(6,182,212,0.08)",
          border: "1px solid rgba(6,182,212,0.2)",
          borderRadius: "9999px", padding: "0.35rem 1rem",
          marginBottom: "1.5rem",
          letterSpacing: "0.08em", textTransform: "uppercase",
        }}>
          <span style={{
            width: "6px", height: "6px", borderRadius: "50%",
            background: "#10b981",
            boxShadow: "0 0 6px 2px rgba(16,185,129,0.5)",
            display: "inline-block",
          }} />
          Open to VA Opportunities · Remote · Async-Ready
        </div>

        {/* Name */}
        <h1 style={{
          fontSize: "clamp(2.5rem, 6vw, 4rem)",
          fontWeight: 800,
          color: "var(--color-text-primary)",
          lineHeight: 1.1,
          marginBottom: "0.5rem",
        }}>
          Hi, I&apos;m{" "}
          <span style={{
            background: "linear-gradient(to right, #3b82f6, #06b6d4, #8b5cf6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            Carl
          </span>
        </h1>

        {/* Role */}
        <h2 style={{
          fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
          fontWeight: 500,
          color: "var(--color-text-secondary)",
          marginBottom: "1.25rem",
          fontFamily: "var(--font-mono)",
        }}>
          Data Analyst · BI Developer · Automation Specialist
        </h2>

        {/* Description */}
        <p style={{
          fontSize: "1rem",
          color: "var(--color-text-secondary)",
          lineHeight: 1.8,
          maxWidth: "620px",
          marginBottom: "2rem",
        }}>
          I help businesses turn messy data into clean dashboards, automate
          repetitive workflows, and build BI systems that deliver real-time
          insights — so you can focus on decisions, not spreadsheets.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "4rem" }}>
          <a href="#projects" className="btn-primary" onClick={e => {
            e.preventDefault();
            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          }}>
            View My Work →
          </a>
          <a href="#contact" className="btn-ghost" onClick={e => {
            e.preventDefault();
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          }}>
            Hire Me
          </a>
        </div>

        {/* KPI Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "1rem",
        }}>
          {kpiCards.map((card) => {
            const style = accentStyles[card.accentColor] ?? accentStyles["accent-blue"];
            return (
              <div key={card.label} style={{
                background: "var(--color-dash-surface)",
                border: `1px solid ${style.border}`,
                borderRadius: "0.75rem",
                padding: "1.25rem",
                transition: "all 0.3s ease",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 32px ${style.border}`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
              >
                {/* Top accent bar */}
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0,
                  height: "2px",
                  background: `linear-gradient(to right, ${style.color}, transparent)`,
                }} />

                {/* Icon */}
                <div style={{
                  fontSize: "1.25rem", marginBottom: "0.5rem",
                  background: style.bg,
                  width: "36px", height: "36px",
                  borderRadius: "0.5rem",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {card.icon}
                </div>

                {/* Value */}
                <div style={{
                  fontSize: "2rem", fontWeight: 700,
                  fontFamily: "var(--font-mono)",
                  color: style.color,
                  lineHeight: 1,
                  marginBottom: "0.25rem",
                }}>
                  {card.value}
                  <span style={{ fontSize: "1rem" }}>{card.suffix}</span>
                </div>

                {/* Label */}
                <div style={{
                  fontSize: "0.8rem", fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: "0.25rem",
                }}>
                  {card.label}
                </div>

                {/* Description */}
                <div style={{
                  fontSize: "0.7rem",
                  color: "var(--color-text-muted)",
                  lineHeight: 1.4,
                }}>
                  {card.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}