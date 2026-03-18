"use client";
import { useState } from "react";
import { projects } from "@/lib/data";

const categories = ["All", "Full Stack", "iOS", "AI/ML", "Backend", "Data", "Systems"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      style={{
        padding: "6rem 2rem",
        background: "rgba(255,255,255,0.012)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Section Header */}
        <div style={{ marginBottom: "3rem" }}>
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "#8b5cf6",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            Portfolio
          </div>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#f0f0f8",
              marginBottom: "1rem",
            }}
          >
            Featured{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Projects
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "1rem", maxWidth: "500px" }}>
            9 projects spanning full-stack, iOS, AI, cloud, and data engineering
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          style={{
            display: "flex",
            gap: "0.6rem",
            flexWrap: "wrap",
            marginBottom: "2.5rem",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                background:
                  activeCategory === cat
                    ? "linear-gradient(135deg, #8b5cf6, #06b6d4)"
                    : "rgba(255,255,255,0.05)",
                border:
                  activeCategory === cat
                    ? "1px solid transparent"
                    : "1px solid rgba(255,255,255,0.1)",
                borderRadius: "999px",
                padding: "0.4rem 1.1rem",
                fontSize: "0.8rem",
                color: activeCategory === cat ? "white" : "rgba(255,255,255,0.55)",
                cursor: "pointer",
                fontWeight: activeCategory === cat ? 600 : 500,
                transition: "all 0.2s",
                fontFamily: "inherit",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {filtered.map((project, i) => (
            <div
              key={project.name}
              onMouseEnter={() => setHoveredProject(i)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{
                background: "rgba(22,22,31,0.9)",
                border: `1px solid ${hoveredProject === i ? project.color + "55" : "rgba(255,255,255,0.07)"}`,
                borderRadius: "16px",
                padding: "1.75rem",
                transition: "all 0.3s ease",
                transform: hoveredProject === i ? "translateY(-4px)" : "translateY(0)",
                boxShadow: hoveredProject === i ? `0 20px 50px ${project.color}22` : "none",
                cursor: "default",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {/* Project Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: `${project.color}18`,
                      border: `1px solid ${project.color}33`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.3rem",
                    }}
                  >
                    {project.icon}
                  </div>
                  <div>
                    <span
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        color: project.color,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        display: "block",
                      }}
                    >
                      {project.category}
                    </span>
                    <h3
                      style={{
                        fontSize: "1rem",
                        fontWeight: 700,
                        color: "#f0f0f8",
                        lineHeight: 1.2,
                      }}
                    >
                      {project.shortName}
                    </h3>
                  </div>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    padding: "0.4rem 0.7rem",
                    color: "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    fontSize: "0.8rem",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "white";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </a>
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.65,
                  flexGrow: 1,
                }}
              >
                {project.description}
              </p>

              {/* Key Highlights */}
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {project.highlights.map((h) => (
                  <span
                    key={h}
                    style={{
                      background: `${project.color}12`,
                      border: `1px solid ${project.color}30`,
                      borderRadius: "6px",
                      padding: "0.2rem 0.6rem",
                      fontSize: "0.72rem",
                      color: project.color,
                      fontWeight: 600,
                    }}
                  >
                    {h}
                  </span>
                ))}
              </div>

              {/* Tech Stack */}
              <div
                style={{
                  paddingTop: "0.75rem",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                  display: "flex",
                  gap: "0.4rem",
                  flexWrap: "wrap",
                }}
              >
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "5px",
                      padding: "0.18rem 0.5rem",
                      fontSize: "0.68rem",
                      color: "rgba(255,255,255,0.4)",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
