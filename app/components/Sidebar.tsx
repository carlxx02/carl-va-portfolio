"use client";
import { useState, useEffect } from "react";

const navItems = [
  { id: "home",     label: "Dashboard",  icon: "⬡" },
  { id: "projects", label: "Projects",   icon: "◈" },
  { id: "services", label: "Services",   icon: "◎" },
  { id: "tools",    label: "Tools",      icon: "◇" },
  { id: "contact",  label: "Contact",    icon: "◉" },
];

export default function Sidebar() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollY = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollY) {
          setActive(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{
          position: "fixed", top: "1rem", left: "1rem", zIndex: 100,
          background: "var(--color-dash-surface)",
          border: "1px solid var(--color-dash-border)",
          borderRadius: "0.5rem", padding: "0.5rem 0.75rem",
          color: "var(--color-text-primary)", cursor: "pointer",
          display: "none",
        }}
        className="mobile-menu-btn"
      >
        ☰
      </button>

      {/* Sidebar */}
      <aside style={{
        position: "fixed", top: 0, left: 0,
        width: "260px", height: "100vh",
        backgroundColor: "var(--color-dash-surface)",
        borderRight: "1px solid var(--color-dash-border)",
        display: "flex", flexDirection: "column",
        zIndex: 50, overflowY: "auto",
      }}>

        {/* Logo */}
        <div style={{
          padding: "1.5rem",
          borderBottom: "1px solid var(--color-dash-border)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.25rem" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "0.5rem",
              background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "1rem", fontWeight: "bold", color: "white",
            }}>C</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--color-text-primary)" }}>
                Carl
              </div>
              <div style={{ fontSize: "0.7rem", color: "var(--color-text-muted)", fontFamily: "var(--font-mono)" }}>
                Data & BI VA
              </div>
            </div>
          </div>
          {/* Status */}
          <div style={{
            marginTop: "0.75rem", display: "flex", alignItems: "center", gap: "0.5rem",
            fontSize: "0.7rem", color: "var(--color-accent-emerald)",
            background: "rgba(16,185,129,0.08)",
            border: "1px solid rgba(16,185,129,0.2)",
            borderRadius: "9999px", padding: "0.25rem 0.75rem",
            width: "fit-content",
          }}>
            <span className="dot-live" />
            Available for Work
          </div>
        </div>

        {/* Nav label */}
        <div style={{
          padding: "1rem 1.5rem 0.5rem",
          fontSize: "0.65rem", fontFamily: "var(--font-mono)",
          color: "var(--color-text-muted)", letterSpacing: "0.12em", textTransform: "uppercase",
        }}>
          Navigation
        </div>

        {/* Nav items */}
        <nav style={{ padding: "0 0.75rem", flex: 1 }}>
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: "0.75rem",
                  padding: "0.65rem 0.75rem", marginBottom: "0.25rem",
                  borderRadius: "0.5rem", border: "none", cursor: "pointer",
                  background: isActive ? "rgba(59,130,246,0.12)" : "transparent",
                  color: isActive ? "var(--color-accent-blue)" : "var(--color-text-secondary)",
                  fontWeight: isActive ? 600 : 400,
                  fontSize: "0.875rem", textAlign: "left",
                  transition: "all 0.2s ease",
                  borderLeft: isActive ? "2px solid var(--color-accent-blue)" : "2px solid transparent",
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.background = "var(--color-dash-hover)";
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-primary)";
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-secondary)";
                  }
                }}
              >
                <span style={{ fontSize: "1rem", opacity: 0.8 }}>{item.icon}</span>
                {item.label}
                {isActive && (
                  <span style={{
                    marginLeft: "auto", width: "6px", height: "6px",
                    borderRadius: "50%", background: "var(--color-accent-blue)",
                  }} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom tools strip */}
        <div style={{
          padding: "1rem 1.5rem",
          borderTop: "1px solid var(--color-dash-border)",
        }}>
          <div style={{ fontSize: "0.65rem", color: "var(--color-text-muted)", marginBottom: "0.5rem", fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>
            TOP SKILLS
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
            {["Power BI", "SQL", "Python", "KNIME", "Looker"].map(skill => (
              <span key={skill} style={{
                fontSize: "0.65rem", padding: "0.2rem 0.5rem",
                background: "var(--color-dash-bg)",
                border: "1px solid var(--color-dash-border)",
                borderRadius: "9999px", color: "var(--color-text-muted)",
                fontFamily: "var(--font-mono)",
              }}>{skill}</span>
            ))}
          </div>
        </div>
      </aside>

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: block !important; }
          aside { transform: translateX(${mobileOpen ? "0" : "-100%"}); transition: transform 0.3s ease; }
        }
      `}</style>
    </>
  );
}