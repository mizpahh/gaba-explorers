"use client";

export default function ComingSoon() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        padding: "40px 24px",
        textAlign: "center",
        gap: 20,
      }}
    >
      {/* Animated globe */}
      <div
        style={{
          fontSize: 72,
          animation: "float 3s ease-in-out infinite",
        }}
      >
        🗺️
      </div>

      <div>
        <h2
          style={{
            fontSize: 24,
            fontWeight: 800,
            background: "linear-gradient(135deg, #f4a261, #e9c46a)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            margin: "0 0 8px",
          }}
        >
          Itinerary Coming Soon!
        </h2>
        <p style={{ color: "#94a3b8", fontSize: 15, margin: 0, lineHeight: 1.6 }}>
          The trip details are being finalized.{"\n"}
          Check back soon for the full adventure plan!
        </p>
      </div>

      {/* Destination cards placeholder */}
      <div style={{ width: "100%", maxWidth: 340, display: "flex", flexDirection: "column", gap: 12, marginTop: 8 }}>
        {["🇯🇵 Japan", "🇹🇭 Thailand", "🇻🇳 Vietnam", "🇧🇦 Bali"].map((dest) => (
          <div
            key={dest}
            style={{
              background: "rgba(30,58,95,0.5)",
              border: "1px dashed rgba(244,162,97,0.3)",
              borderRadius: 14,
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#cbd5e1",
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            <span style={{ fontSize: 20 }}>{dest.split(" ")[0]}</span>
            <span>{dest.split(" ").slice(1).join(" ")}</span>
            <span style={{ marginLeft: "auto", color: "#475569", fontSize: 12 }}>TBD</span>
          </div>
        ))}
      </div>

      <p style={{ color: "#475569", fontSize: 12, marginTop: 8 }}>
        Destinations subject to change ✈️
      </p>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
