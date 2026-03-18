"use client";
import { useEffect, useRef, useState } from "react";
import { personalInfo } from "@/lib/data";

const roles = [
  "Full-Stack Engineer",
  "iOS Developer",
  "AI/ML Engineer",
  "Cloud-Native Builder",
  "MERN Stack Developer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = roles[roleIndex];
    if (!deleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(
        () => setDisplayed(current.slice(0, displayed.length + 1)),
        60
      );
    } else if (!deleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(
        () => setDisplayed(displayed.slice(0, -1)),
        35
      );
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayed, deleting, roleIndex]);

  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "6rem 2rem 4rem",
      }}
    >
      {/* Gradient background orbs */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      {/* Grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "900px",
          width: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Status badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            background: "rgba(139,92,246,0.1)",
            border: "1px solid rgba(139,92,246,0.3)",
            borderRadius: "999px",
            padding: "0.35rem 1rem",
            marginBottom: "2rem",
            fontSize: "0.8rem",
            color: "#a78bfa",
            fontWeight: 500,
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#10b981",
              display: "inline-block",
              animation: "pulse 2s infinite",
            }}
          />
          Available for new opportunities · STEM OPT Eligible
        </div>

        {/* Name */}
        <h1
          style={{
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            marginBottom: "1rem",
            background: "linear-gradient(135deg, #f0f0f8 30%, #a78bfa)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Priyanka
          <br />
          Bhadrappanavar
        </h1>

        {/* Typewriter role */}
        <div
          style={{
            fontSize: "clamp(1.2rem, 3vw, 1.75rem)",
            fontWeight: 600,
            marginBottom: "1.5rem",
            minHeight: "2.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            color: "rgba(255,255,255,0.7)",
          }}
        >
          <span style={{ color: "#8b5cf6" }}>{">"}</span>
          <span
            style={{
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {displayed}
          </span>
          <span
            style={{
              display: "inline-block",
              width: "3px",
              height: "1.4em",
              background: "#8b5cf6",
              animation: "blink 1s step-end infinite",
              borderRadius: "1px",
              verticalAlign: "middle",
            }}
          />
        </div>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "1.1rem",
            color: "rgba(255,255,255,0.5)",
            marginBottom: "2.5rem",
            maxWidth: "600px",
            lineHeight: 1.7,
          }}
        >
          3+ years at L&T Technology Services · MS Information Systems @ Northeastern ·
          Boston, MA · {personalInfo.fun}
        </p>

        {/* CTA buttons */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "3rem",
          }}
        >
          <a
            href="#projects"
            style={{
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
              color: "white",
              padding: "0.85rem 2rem",
              borderRadius: "999px",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              transition: "opacity 0.2s, transform 0.2s",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = "0.85";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = "1";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            View My Work →
          </a>
          <a
            href="https://linkedin.com/in/priyanka-bhadrappanavar"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.85)",
              padding: "0.85rem 2rem",
              borderRadius: "999px",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,92,246,0.5)";
              (e.currentTarget as HTMLElement).style.background = "rgba(139,92,246,0.1)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/priyankabhadrappanavar"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.85)",
              padding: "0.85rem 2rem",
              borderRadius: "999px",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,92,246,0.5)";
              (e.currentTarget as HTMLElement).style.background = "rgba(139,92,246,0.1)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            GitHub ↗
          </a>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: "2rem",
            flexWrap: "wrap",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            marginBottom: "2.5rem",
          }}
        >
          {[
            { value: "3+", label: "Years Experience" },
            { value: "9+", label: "Projects Built" },
            { value: "4", label: "Tech Domains" },
            { value: "3.7", label: "GPA @ NEU" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.4)",
                  marginTop: "0.25rem",
                  fontWeight: 500,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* About Me */}
        <div
          style={{
            background: "rgba(22,22,31,0.7)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "16px",
            padding: "1.75rem 2rem",
            borderLeft: "3px solid #8b5cf6",
          }}
        >
          <div
            style={{
              fontSize: "0.72rem",
              fontWeight: 700,
              color: "#8b5cf6",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            About Me
          </div>
          {personalInfo.aboutMe.map((para, i) => (
            <p
              key={i}
              style={{
                fontSize: "0.95rem",
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.75,
                marginBottom: i < personalInfo.aboutMe.length - 1 ? "1rem" : 0,
              }}
            >
              {para}
            </p>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
      `}</style>
    </section>
  );
}
