"use client";

export default function Header() {
  return (
    <header
      style={{
        background: "linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 100%)",
        borderBottom: "1px solid rgba(244,162,97,0.25)",
        position: "sticky",
        top: 0,
        zIndex: 50,
        padding: "16px 20px 12px",
      }}
    >
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 28 }}>🌏</span>
          <div>
            <h1
              style={{
                fontSize: 22,
                fontWeight: 800,
                background: "linear-gradient(135deg, #f4a261, #e9c46a)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              GABA Explorers
            </h1>
            <p style={{ margin: 0, fontSize: 11, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Asia Adventure 2025
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
