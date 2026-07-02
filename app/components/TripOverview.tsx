"use client";

import { Trip } from "../data/trips";

interface TripOverviewProps {
  trip: Trip;
}

export default function TripOverview({ trip }: TripOverviewProps) {
  const hasDays = trip.days.length > 0;
  const countryCount = new Set(trip.days.map((d) => d.country)).size;
  const flightCount = trip.days.reduce(
    (sum, d) => sum + d.events.filter((e) => e.type === "flight").length,
    0
  );

  const stats = [
    { icon: "📅", label: "Days", value: hasDays ? String(trip.days.length) : "TBD" },
    { icon: "🌍", label: "Countries", value: hasDays ? String(countryCount) : "TBD" },
    { icon: "🛫", label: "Flights", value: hasDays ? String(flightCount) : "TBD" },
    { icon: "👥", label: "Travelers", value: "GABA" },
  ];

  return (
    <div style={{ padding: "20px 16px 0", maxWidth: 480, margin: "0 auto" }}>
      {/* Hero card */}
      <div
        style={{
          background: "linear-gradient(135deg, rgba(30,58,95,0.8) 0%, rgba(26,71,42,0.6) 100%)",
          border: "1px solid rgba(244,162,97,0.25)",
          borderRadius: 22,
          padding: "24px 20px",
          marginBottom: 16,
          backdropFilter: "blur(12px)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background decoration */}
        <div
          style={{
            position: "absolute",
            top: -20,
            right: -20,
            fontSize: 100,
            opacity: 0.06,
            pointerEvents: "none",
          }}
        >
          🌏
        </div>

        <div style={{ fontSize: 48, marginBottom: 12 }}>✈️</div>
        <h2
          style={{
            fontSize: 26,
            fontWeight: 800,
            margin: "0 0 6px",
            background: "linear-gradient(135deg, #f4a261, #e9c46a)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {trip.name}
        </h2>
        <p style={{ margin: "0 0 4px", color: "#94a3b8", fontSize: 14 }}>{trip.destination}</p>
        <p style={{ margin: 0, color: "#475569", fontSize: 13 }}>
          {trip.startDate === "TBD" ? "📆 Dates to be announced" : `${trip.startDate} → ${trip.endDate}`}
        </p>
      </div>

      {/* Stats grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              background: "rgba(30,58,95,0.5)",
              border: "1px solid rgba(244,162,97,0.15)",
              borderRadius: 16,
              padding: "16px 14px",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span style={{ fontSize: 24 }}>{s.icon}</span>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#f4a261" }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Notice banner */}
      <div
        style={{
          background: "rgba(244,162,97,0.08)",
          border: "1px solid rgba(244,162,97,0.3)",
          borderRadius: 14,
          padding: "14px 16px",
          display: "flex",
          gap: 10,
          alignItems: "flex-start",
        }}
      >
        <span style={{ fontSize: 20, flexShrink: 0 }}>📌</span>
        <p style={{ margin: 0, fontSize: 13, color: "#cbd5e1", lineHeight: 1.6 }}>
          {hasDays ? (
            <>
              <strong style={{ color: "#f4a261" }}>Heads up, GABA crew!</strong> The itinerary is live —
              check the Itinerary tab for the day-by-day plan. Some spots are still TBD, so stay flexible! 🎉
            </>
          ) : (
            <>
              <strong style={{ color: "#f4a261" }}>Heads up, GABA crew!</strong> The full itinerary is coming soon.
              Once finalized, you&apos;ll see daily plans, times, and activities right here. Stay tuned! 🎉
            </>
          )}
        </p>
      </div>
    </div>
  );
}
