"use client";
import { useState } from "react";
import { skillCategories } from "@/lib/data";

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);

  const active = skillCategories[activeTab];

  return (
    <section
      id="skills"
      style={{
        padding: "6rem 2rem",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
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
          Expertise
        </div>
        <h2
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#f0f0f8",
          }}
        >
          Skills &{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Technologies
          </span>
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.45)",
            marginTop: "0.75rem",
            fontSize: "1rem",
          }}
        >
          Click a role to see focused skills — SDE, iOS, AI, or Cloud
        </p>
      </div>

      {/* Role Tabs */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          marginBottom: "2.5rem",
        }}
      >
        {skillCategories.map((cat, i) => (
          <button
            key={cat.name}
            onClick={() => setActiveTab(i)}
            style={{
              background: activeTab === i ? `${cat.color}20` : "rgba(255,255,255,0.04)",
              border: `1px solid ${activeTab === i ? cat.color + "55" : "rgba(255,255,255,0.09)"}`,
              borderRadius: "12px",
              padding: "0.75rem 1.25rem",
              cursor: "pointer",
              transition: "all 0.2s",
              fontFamily: "inherit",
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              transform: activeTab === i ? "translateY(-2px)" : "none",
            }}
          >
            <span style={{ fontSize: "1.2rem" }}>{cat.icon}</span>
            <div style={{ textAlign: "left" }}>
              <div
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  color: activeTab === i ? cat.color : "rgba(255,255,255,0.7)",
                }}
              >
                {cat.name}
              </div>
              <div
                style={{
                  fontSize: "0.72rem",
                  color: "rgba(255,255,255,0.35)",
                  marginTop: "1px",
                }}
              >
                {cat.description}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Active Tab Content */}
      <div
        style={{
          background: "rgba(22,22,31,0.8)",
          border: `1px solid ${active.color}22`,
          borderRadius: "20px",
          padding: "2rem",
        }}
      >
        {/* Skill Bars */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          {active.skills.map((skill) => (
            <div key={skill.name}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.4rem",
                }}
              >
                <span
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.75)",
                  }}
                >
                  {skill.name}
                </span>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: active.color,
                    fontWeight: 600,
                  }}
                >
                  {skill.level}%
                </span>
              </div>
              <div
                style={{
                  height: "6px",
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: "999px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${skill.level}%`,
                    background: `linear-gradient(90deg, ${active.color}, ${active.color}99)`,
                    borderRadius: "999px",
                    transition: "width 0.8s ease",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* All Tech Tags for this category */}
        <div
          style={{
            paddingTop: "1.5rem",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <p
            style={{
              fontSize: "0.72rem",
              color: "rgba(255,255,255,0.3)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}
          >
            Technologies
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {active.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  background: `${active.color}10`,
                  border: `1px solid ${active.color}30`,
                  borderRadius: "8px",
                  padding: "0.3rem 0.8rem",
                  fontSize: "0.8rem",
                  color: "rgba(255,255,255,0.65)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 500,
                  transition: "all 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = `${active.color}22`;
                  (e.currentTarget as HTMLElement).style.color = "white";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = `${active.color}10`;
                  (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)";
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
