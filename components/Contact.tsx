"use client";
import { useState } from "react";
import { personalInfo } from "@/lib/data";

const contactLinks = [
  {
    label: "Email",
    value: "bhadrappanavar.p@northeastern.edu",
    href: "mailto:bhadrappanavar.p@northeastern.edu",
    icon: "✉️",
    color: "#8b5cf6",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/priyanka-bhadrappanavar",
    href: "https://linkedin.com/in/priyanka-bhadrappanavar",
    icon: "💼",
    color: "#06b6d4",
  },
  {
    label: "GitHub",
    value: "github.com/priyankabhadrappanavar",
    href: "https://github.com/priyankabhadrappanavar",
    icon: "🐙",
    color: "#10b981",
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("bhadrappanavar.p@northeastern.edu");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      style={{
        padding: "6rem 2rem",
        background: "rgba(255,255,255,0.012)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative gradient */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "300px",
          background:
            "radial-gradient(ellipse at center bottom, rgba(139,92,246,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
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
          Get In Touch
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
          Let&apos;s{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Build Something
          </span>
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: "1rem",
            lineHeight: 1.7,
            marginBottom: "3rem",
            maxWidth: "480px",
            margin: "0 auto 3rem",
          }}
        >
          I&apos;m actively looking for new opportunities. Whether you have a role, a project,
          or just want to say hi — my inbox is always open!
        </p>

        {/* Primary CTA */}
        <div style={{ marginBottom: "3rem" }}>
          <a
            href="mailto:bhadrappanavar.p@northeastern.edu"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
              color: "white",
              padding: "1rem 2.5rem",
              borderRadius: "999px",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "1rem",
              transition: "all 0.2s",
              boxShadow: "0 0 40px rgba(139,92,246,0.3)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = "0.88";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 8px 50px rgba(139,92,246,0.45)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = "1";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 0 40px rgba(139,92,246,0.3)";
            }}
          >
            ✉️ Say Hello
          </a>
        </div>

        {/* Contact Cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.85rem",
          }}
        >
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              style={{
                background: "rgba(22,22,31,0.8)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "14px",
                padding: "1.1rem 1.5rem",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = link.color + "55";
                (e.currentTarget as HTMLElement).style.transform = "translateX(4px)";
                (e.currentTarget as HTMLElement).style.background = `${link.color}10`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLElement).style.transform = "translateX(0)";
                (e.currentTarget as HTMLElement).style.background = "rgba(22,22,31,0.8)";
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  background: `${link.color}15`,
                  border: `1px solid ${link.color}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.1rem",
                  flexShrink: 0,
                }}
              >
                {link.icon}
              </div>
              <div style={{ textAlign: "left", flex: 1 }}>
                <div
                  style={{
                    fontSize: "0.72rem",
                    color: link.color,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: "0.15rem",
                  }}
                >
                  {link.label}
                </div>
                <div style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.65)" }}>
                  {link.value}
                </div>
              </div>
              <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "1rem" }}>↗</span>
            </a>
          ))}
        </div>

        {/* Copy email helper */}
        <button
          onClick={copyEmail}
          style={{
            marginTop: "1.5rem",
            background: "none",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "999px",
            padding: "0.5rem 1.2rem",
            color: "rgba(255,255,255,0.4)",
            fontSize: "0.8rem",
            cursor: "pointer",
            transition: "all 0.2s",
            fontFamily: "inherit",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,92,246,0.4)";
            (e.currentTarget as HTMLElement).style.color = "#a78bfa";
          }}
          onMouseLeave={(e) => {
            if (!copied) {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
              (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.4)";
            }
          }}
        >
          {copied ? "✓ Email copied!" : "📋 Copy email"}
        </button>

        {/* Footer */}
        <div
          style={{
            marginTop: "4rem",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            color: "rgba(255,255,255,0.25)",
            fontSize: "0.8rem",
          }}
        >
          <p>
            Designed & built by{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontWeight: 600,
              }}
            >
              Priyanka Bhadrappanavar
            </span>{" "}
            · 2025 · Boston, MA
          </p>
          <p style={{ marginTop: "0.5rem" }}>Built with Next.js · Deployed on Vercel</p>
        </div>
      </div>
    </section>
  );
}
