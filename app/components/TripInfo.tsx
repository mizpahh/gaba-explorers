"use client";

const tips = [
  { icon: "💰", title: "Money", body: "Bring local cash for markets and street food. Cards work at malls and hotels. Notify your bank before traveling." },
  { icon: "📱", title: "SIM Card", body: "Buy a local SIM at the airport on arrival. Look for AIS, DTAC (Thailand) or Viettel (Vietnam) for good data coverage." },
  { icon: "🏥", title: "Health", body: "Check if vaccines are recommended. Drink bottled water. Carry basic meds for stomach issues — very common when traveling." },
  { icon: "🌡️", title: "Weather", body: "Tropical climate — hot and humid. Pack light breathable clothing. Rain showers are common, bring a small umbrella." },
  { icon: "🚕", title: "Getting Around", body: "Use Grab (like Uber) for rides — it's safe, reliable, and price-fixed. Avoid unmarked taxis." },
  { icon: "🙏", title: "Culture", body: "Dress modestly at temples. Remove shoes when entering homes and some shops. A smile goes a long way!" },
  { icon: "🔒", title: "Safety", body: "Keep a copy of your passport. Use hotel safes for valuables. Stay aware in crowded markets — watch your bags." },
  { icon: "⏰", title: "Time Zones", body: "Most of Southeast Asia is UTC+7 or UTC+8. Japan is UTC+9. Adjust sleep schedules early to beat jet lag." },
];

export default function TripInfo() {
  return (
    <div style={{ padding: "20px 16px 100px", maxWidth: 480, margin: "0 auto" }}>
      <div
        style={{
          background: "linear-gradient(135deg, rgba(30,58,95,0.8), rgba(26,71,42,0.6))",
          border: "1px solid rgba(244,162,97,0.2)",
          borderRadius: 18,
          padding: "18px 20px",
          marginBottom: 20,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 40, marginBottom: 8 }}>🌟</div>
        <h2
          style={{
            fontSize: 20,
            fontWeight: 800,
            margin: "0 0 6px",
            background: "linear-gradient(135deg, #f4a261, #e9c46a)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Travel Tips for GABA
        </h2>
        <p style={{ margin: 0, color: "#94a3b8", fontSize: 13 }}>
          Everything you need to know before you go
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {tips.map((tip) => (
          <div
            key={tip.title}
            style={{
              background: "rgba(30,58,95,0.5)",
              border: "1px solid rgba(244,162,97,0.12)",
              borderRadius: 16,
              padding: "16px",
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
            }}
          >
            <span
              style={{
                fontSize: 28,
                flexShrink: 0,
                width: 44,
                height: 44,
                background: "rgba(244,162,97,0.1)",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {tip.icon}
            </span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#f4a261", marginBottom: 4 }}>{tip.title}</div>
              <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>{tip.body}</div>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 20,
          background: "rgba(244,162,97,0.08)",
          border: "1px solid rgba(244,162,97,0.25)",
          borderRadius: 14,
          padding: "14px 16px",
          textAlign: "center",
        }}
      >
        <p style={{ margin: 0, fontSize: 13, color: "#cbd5e1" }}>
          🛫 Adventure awaits, GABA crew!<br />
          <span style={{ color: "#f4a261", fontWeight: 700 }}>Let&apos;s make memories! 🎉</span>
        </p>
      </div>
    </div>
  );
}
