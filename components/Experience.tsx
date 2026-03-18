"use client";
import { experience, education, certifications } from "@/lib/data";

export default function Experience() {
  return (
    <section
      id="experience"
      style={{
        padding: "6rem 2rem",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      {/* Section Header */}
      <div style={{ marginBottom: "3.5rem" }}>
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
          Background
        </div>
        <h2
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#f0f0f8",
          }}
        >
          Experience &{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Education
          </span>
        </h2>
      </div>

      {/* Work Experience */}
      <div style={{ marginBottom: "4rem" }}>
        <h3
          style={{
            fontSize: "0.85rem",
            fontWeight: 700,
            color: "#8b5cf6",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <span
            style={{
              width: "40px",
              height: "1px",
              background: "linear-gradient(to right, #8b5cf6, transparent)",
              display: "inline-block",
            }}
          />
          Work Experience
        </h3>

        {experience.map((job, i) => (
          <div
            key={i}
            style={{
              background: "rgba(22,22,31,0.8)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "16px",
              padding: "2rem",
              marginBottom: "1.5rem",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,92,246,0.35)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 10px 40px rgba(139,92,246,0.1)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "1rem",
                marginBottom: "1.5rem",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "0.4rem",
                  }}
                >
                  <span style={{ fontSize: "1.5rem" }}>{job.logo}</span>
                  <h4
                    style={{
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      color: "#f0f0f8",
                    }}
                  >
                    {job.company}
                  </h4>
                </div>
                <p
                  style={{
                    color: "#8b5cf6",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    marginBottom: "0.25rem",
                  }}
                >
                  {job.role}
                </p>
                <p
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontSize: "0.85rem",
                  }}
                >
                  📍 {job.location}
                </p>
              </div>
              <div
                style={{
                  background: "rgba(139,92,246,0.1)",
                  border: "1px solid rgba(139,92,246,0.2)",
                  borderRadius: "999px",
                  padding: "0.3rem 0.9rem",
                  fontSize: "0.8rem",
                  color: "#a78bfa",
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                }}
              >
                {job.period}
              </div>
            </div>

            <ul style={{ listStyle: "none", padding: 0, marginBottom: "1.5rem" }}>
              {job.highlights.map((h, j) => (
                <li
                  key={j}
                  style={{
                    display: "flex",
                    gap: "0.75rem",
                    marginBottom: "0.85rem",
                    color: "rgba(255,255,255,0.65)",
                    fontSize: "0.9rem",
                    lineHeight: 1.6,
                  }}
                >
                  <span
                    style={{
                      color: "#8b5cf6",
                      marginTop: "0.35rem",
                      flexShrink: 0,
                      fontSize: "0.6rem",
                    }}
                  >
                    ◆
                  </span>
                  <span dangerouslySetInnerHTML={{ __html: h.replace(/(\b(Android AOSP|Jenkins|Docker|CI\/CD|Java|TDD|Git|DevOps|Google|Qualcomm|Sonarqube|JUnit|Test-Driven Development|static code analysis)\b)/g, '<strong style="color:#e0e0f0; font-weight:600;">$1</strong>') }} />
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "6px",
                    padding: "0.25rem 0.7rem",
                    fontSize: "0.75rem",
                    color: "rgba(255,255,255,0.55)",
                    fontWeight: 500,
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

      {/* Education */}
      <div style={{ marginBottom: "4rem" }}>
        <h3
          style={{
            fontSize: "0.85rem",
            fontWeight: 700,
            color: "#06b6d4",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <span
            style={{
              width: "40px",
              height: "1px",
              background: "linear-gradient(to right, #06b6d4, transparent)",
              display: "inline-block",
            }}
          />
          Education
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {education.map((edu, i) => (
            <div
              key={i}
              style={{
                background: "rgba(22,22,31,0.8)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "16px",
                padding: "1.75rem",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(6,182,212,0.35)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: "1.8rem", marginBottom: "0.75rem" }}>
                🎓
              </div>
              <h4
                style={{
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "#f0f0f8",
                  marginBottom: "0.3rem",
                }}
              >
                {edu.school}
              </h4>
              <p
                style={{
                  color: "#06b6d4",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  marginBottom: "0.5rem",
                }}
              >
                {edu.degree}
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.5rem",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                }}
              >
                <span
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontSize: "0.8rem",
                  }}
                >
                  📍 {edu.location}
                </span>
                <span
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontSize: "0.8rem",
                  }}
                >
                  {edu.period}
                </span>
              </div>
              {edu.gpa && (
                <div
                  style={{
                    display: "inline-block",
                    background: "rgba(16,185,129,0.1)",
                    border: "1px solid rgba(16,185,129,0.2)",
                    borderRadius: "999px",
                    padding: "0.2rem 0.7rem",
                    fontSize: "0.78rem",
                    color: "#34d399",
                    fontWeight: 600,
                    marginBottom: "1rem",
                  }}
                >
                  GPA: {edu.gpa}
                </div>
              )}
              {edu.courses.length > 0 && (
                <div>
                  <p
                    style={{
                      fontSize: "0.72rem",
                      color: "rgba(255,255,255,0.35)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginBottom: "0.6rem",
                      fontWeight: 600,
                    }}
                  >
                    Key Courses
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {edu.courses.map((c) => (
                      <span
                        key={c}
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          borderRadius: "5px",
                          padding: "0.2rem 0.5rem",
                          fontSize: "0.7rem",
                          color: "rgba(255,255,255,0.45)",
                        }}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
