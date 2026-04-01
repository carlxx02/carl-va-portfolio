"use client";
// app/sections/Tools.tsx
import { useState } from "react";
import { tools } from "../data/portfolio";

type Category = "All" | "Analytics" | "Automation" | "Database" | "Language" | "Platform";

const categoryColors: Record<string, { color: string; bg: string; border: string }> = {
  Analytics:  { color: "#3b82f6", bg: "rgba(59,130,246,0.08)",  border: "rgba(59,130,246,0.2)"  },
  Automation: { color: "#8b5cf6", bg: "rgba(139,92,246,0.08)",  border: "rgba(139,92,246,0.2)"  },
  Database:   { color: "#06b6d4", bg: "rgba(6,182,212,0.08)",   border: "rgba(6,182,212,0.2)"   },
  Language:   { color: "#10b981", bg: "rgba(16,185,129,0.08)",  border: "rgba(16,185,129,0.2)"  },
  Platform:   { color: "#f59e0b", bg: "rgba(245,158,11,0.08)",  border: "rgba(245,158,11,0.2)"  },
};

const proficiencyWidth: Record<string, string> = {
  Expert:     "100%",
  Advanced:   "75%",
  Proficient: "50%",
};

const toolIcons: Record<string, string> = {
  "SQL":                "🗄️",
  "Python":             "🐍",
  "Google Apps Script": "📜",
  "KNIME":              "🔧",
  "Power BI":           "📊",
  "Looker Studio":      "📈",
  "Looker":             "🔍",
  "Snowflake":          "❄️",
  "PostgreSQL":         "🐘",
  "SAP Ariba":          "🏢",
  "SAP HANA S/4":       "⚙️",
  "SharePoint":         "📁",
  "Power Automate":     "⚡",
  "N8N":                "🔄",
  "Excel (Advanced)":   "📗",
  "Google Sheets":      "📋",
};

const categories: Category[] = ["All", "Analytics", "Automation", "Database", "Language", "Platform"];

export default function Tools() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);

  const filtered = activeCategory === "All"
    ? tools
    : tools.filter(t => t.category === activeCategory);

  return (
    <div style={{
      padding: "5rem 3rem",
      borderTop: "1px solid var(--color-dash-border)",
      position: "relative",
    }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", bottom: "20%", left: "-5%",
        width: "300px", height: "300px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(16,185,129,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Section header */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div className="section-label">◇ Stack</div>
        <h2 className="section-title">Tools & Technologies</h2>
        <p className="section-subtitle">
          The tools I use daily to deliver data solutions — from querying
          databases to building live dashboards and automating workflows.
        </p>
      </div>

      {/* Category filter */}
      <div style={{
        display: "flex", flexWrap: "wrap", gap: "0.5rem",
        marginBottom: "2.5rem",
      }}>
        {categories.map(cat => {
          const isActive = activeCategory === cat;
          const c = cat === "All" ? null : categoryColors[cat];
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "0.4rem 1rem",
                borderRadius: "9999px",
                border: `1px solid ${isActive ? (c?.color ?? "#3b82f6") : "var(--color-dash-border)"}`,
                background: isActive ? (c ? c.bg : "rgba(59,130,246,0.1)") : "transparent",
                color: isActive ? (c?.color ?? "#3b82f6") : "var(--color-text-muted)",
                fontSize: "0.8rem", fontFamily: "var(--font-mono)",
                cursor: "pointer", transition: "all 0.2s ease",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Tools grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "1rem",
        marginBottom: "3rem",
      }}>
        {filtered.map(tool => {
          const c = categoryColors[tool.category];
          const isHovered = hoveredTool === tool.name;
          return (
            <div
              key={tool.name}
              onMouseEnter={() => setHoveredTool(tool.name)}
              onMouseLeave={() => setHoveredTool(null)}
              style={{
                background: "var(--color-dash-surface)",
                border: `1px solid ${isHovered ? c.color : "var(--color-dash-border)"}`,
                borderRadius: "0.75rem",
                padding: "1.25rem",
                transition: "all 0.3s ease",
                transform: isHovered ? "translateY(-3px)" : "translateY(0)",
                boxShadow: isHovered ? `0 8px 24px ${c.border}` : "none",
                display: "flex", flexDirection: "column", gap: "0.75rem",
                position: "relative", overflow: "hidden",
              }}
            >
              {/* Top accent */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                background: `linear-gradient(to right, ${c.color}, transparent)`,
                opacity: isHovered ? 1 : 0.3,
                transition: "opacity 0.3s",
              }} />

              {/* Icon + name row */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{
                  width: "36px", height: "36px",
                  background: c.bg, border: `1px solid ${c.border}`,
                  borderRadius: "0.5rem",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.1rem",
                  transition: "transform 0.3s",
                  transform: isHovered ? "scale(1.1)" : "scale(1)",
                }}>
                  {toolIcons[tool.name] ?? "🔷"}
                </div>
                <div>
                  <div style={{
                    fontSize: "0.875rem", fontWeight: 600,
                    color: isHovered ? c.color : "var(--color-text-primary)",
                    transition: "color 0.3s",
                  }}>
                    {tool.name}
                  </div>
                  <div style={{
                    fontSize: "0.65rem", fontFamily: "var(--font-mono)",
                    color: c.color, opacity: 0.8,
                  }}>
                    {tool.category}
                  </div>
                </div>
              </div>

              {/* Proficiency bar */}
              <div>
                <div style={{
                  display: "flex", justifyContent: "space-between",
                  marginBottom: "0.375rem",
                }}>
                  <span style={{
                    fontSize: "0.65rem", fontFamily: "var(--font-mono)",
                    color: "var(--color-text-muted)",
                  }}>
                    Proficiency
                  </span>
                  <span style={{
                    fontSize: "0.65rem", fontFamily: "var(--font-mono)",
                    color: c.color, fontWeight: 600,
                  }}>
                    {tool.proficiency}
                  </span>
                </div>
                <div style={{
                  height: "4px", borderRadius: "9999px",
                  background: "var(--color-dash-border)",
                  overflow: "hidden",
                }}>
                  <div style={{
                    height: "100%",
                    width: proficiencyWidth[tool.proficiency],
                    background: `linear-gradient(to right, ${c.color}, ${c.color}88)`,
                    borderRadius: "9999px",
                    transition: "width 0.6s ease",
                  }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary stats */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        gap: "1rem",
      }}>
        {Object.entries(categoryColors).map(([cat, c]) => {
          const count = tools.filter(t => t.category === cat).length;
          const expertCount = tools.filter(t => t.category === cat && t.proficiency === "Expert").length;
          return (
            <div key={cat} style={{
              background: "var(--color-dash-surface)",
              border: `1px solid ${c.border}`,
              borderRadius: "0.75rem",
              padding: "1rem",
              textAlign: "center",
            }}>
              <div style={{
                fontSize: "1.5rem", fontWeight: 700,
                fontFamily: "var(--font-mono)", color: c.color,
                marginBottom: "0.25rem",
              }}>
                {count}
              </div>
              <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--color-text-primary)", marginBottom: "0.2rem" }}>
                {cat}
              </div>
              <div style={{ fontSize: "0.65rem", color: "var(--color-text-muted)", fontFamily: "var(--font-mono)" }}>
                {expertCount} expert level
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}