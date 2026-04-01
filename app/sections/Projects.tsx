"use client";
// app/sections/Projects.tsx
import { useState } from "react";
import { projects } from "../data/portfolio";
import type { Project } from "../types";

const accent: Record<string, { color: string; bg: string; border: string }> = {
  "accent-blue":    { color: "#3b82f6", bg: "rgba(59,130,246,0.08)",  border: "rgba(59,130,246,0.25)"  },
  "accent-cyan":    { color: "#06b6d4", bg: "rgba(6,182,212,0.08)",   border: "rgba(6,182,212,0.25)"   },
  "accent-violet":  { color: "#8b5cf6", bg: "rgba(139,92,246,0.08)",  border: "rgba(139,92,246,0.25)"  },
  "accent-emerald": { color: "#10b981", bg: "rgba(16,185,129,0.08)",  border: "rgba(16,185,129,0.25)"  },
  "accent-amber":   { color: "#f59e0b", bg: "rgba(245,158,11,0.08)",  border: "rgba(245,158,11,0.25)"  },
};

const categories = ["All", "BI", "Dashboard", "Automation", "Data", "Reporting"];

function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);
  const a = accent[project.accentColor] ?? accent["accent-blue"];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--color-dash-surface)",
        border: `1px solid ${hovered ? a.color : "var(--color-dash-border)"}`,
        borderRadius: "0.75rem",
        padding: "1.5rem",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? `0 12px 40px ${a.border}` : "none",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      {/* Top accent bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "3px",
        background: `linear-gradient(to right, ${a.color}, transparent)`,
        opacity: hovered ? 1 : 0.5,
        transition: "opacity 0.3s ease",
      }} />

      {/* Header row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{
          fontSize: "0.65rem", fontFamily: "var(--font-mono)",
          color: a.color, background: a.bg,
          border: `1px solid ${a.border}`,
          borderRadius: "9999px", padding: "0.2rem 0.6rem",
          textTransform: "uppercase", letterSpacing: "0.08em",
        }}>
          {project.category}
        </span>
        {project.featured && (
          <span style={{
            fontSize: "0.6rem", fontFamily: "var(--font-mono)",
            color: "#f59e0b", background: "rgba(245,158,11,0.08)",
            border: "1px solid rgba(245,158,11,0.2)",
            borderRadius: "9999px", padding: "0.2rem 0.6rem",
          }}>
            ★ Featured
          </span>
        )}
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: "1rem", fontWeight: 700,
        color: "var(--color-text-primary)",
        lineHeight: 1.3,
      }}>
        {project.title}
      </h3>

      {/* Description */}
      <p style={{
        fontSize: "0.825rem",
        color: "var(--color-text-secondary)",
        lineHeight: 1.6, flex: 1,
      }}>
        {project.description}
      </p>

      {/* Impact */}
      <div style={{
        background: a.bg,
        border: `1px solid ${a.border}`,
        borderRadius: "0.5rem",
        padding: "0.6rem 0.75rem",
        fontSize: "0.75rem",
        color: a.color,
        lineHeight: 1.4,
      }}>
        🎯 {project.impact}
      </div>

      {/* Tools */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
        {project.tools.map(tool => (
          <span key={tool} className="tech-badge">{tool}</span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div style={{
      padding: "5rem 3rem",
      borderTop: "1px solid var(--color-dash-border)",
    }}>
      {/* Section header */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div className="section-label">◈ Portfolio</div>
        <h2 className="section-title">Projects & Work</h2>
        <p className="section-subtitle">
          Real work delivered for real clients — dashboards, automations,
          and BI systems that made a measurable difference.
        </p>
      </div>

      {/* Filter tabs */}
      <div style={{
        display: "flex", flexWrap: "wrap", gap: "0.5rem",
        marginBottom: "2rem",
      }}>
        {categories.map(cat => {
          const isActive = activeFilter === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                padding: "0.4rem 1rem",
                borderRadius: "9999px",
                border: `1px solid ${isActive ? "#3b82f6" : "var(--color-dash-border)"}`,
                background: isActive ? "rgba(59,130,246,0.12)" : "transparent",
                color: isActive ? "#3b82f6" : "var(--color-text-muted)",
                fontSize: "0.8rem", fontFamily: "var(--font-mono)",
                cursor: "pointer", transition: "all 0.2s ease",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Project grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "1.25rem",
      }}>
        {filtered.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Stats bar */}
      <div style={{
        marginTop: "3rem",
        padding: "1.25rem 1.5rem",
        background: "var(--color-dash-surface)",
        border: "1px solid var(--color-dash-border)",
        borderRadius: "0.75rem",
        display: "flex", flexWrap: "wrap", gap: "2rem",
        alignItems: "center",
      }}>
        <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", fontFamily: "var(--font-mono)" }}>
          SHOWING {filtered.length} OF {projects.length} PROJECTS
        </div>
        {["Dashboard", "Automation", "BI", "Data"].map(cat => {
          const count = projects.filter(p => p.category === cat).length;
          return (
            <div key={cat} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", fontFamily: "var(--font-mono)" }}>{cat}</span>
              <span style={{
                fontSize: "0.75rem", fontWeight: 700,
                color: "#3b82f6", fontFamily: "var(--font-mono)",
              }}>{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}