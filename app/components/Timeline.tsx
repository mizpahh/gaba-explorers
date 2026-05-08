"use client";

import { useState } from "react";
import { TripDay, typeConfig } from "../data/trips";

interface TimelineProps {
  day: TripDay;
}

export default function Timeline({ day }: TimelineProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div style={{ padding: "20px 16px", maxWidth: 480, margin: "0 auto" }}>
      {/* Day header */}
      <div
        style={{
          background: "rgba(30,58,95,0.6)",
          border: "1px solid rgba(244,162,97,0.2)",
          borderRadius: 18,
          padding: "16px 20px",
          marginBottom: 24,
          backdropFilter: "blur(12px)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 36 }}>{day.countryFlag}</span>
          <div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                background: "linear-gradient(135deg, #f4a261, #e9c46a)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Day {day.dayNumber} — {day.city}
            </div>
            <div style={{ fontSize: 13, color: "#94a3b8" }}>{day.date} · {day.country}</div>
          </div>
        </div>
      </div>

      {/* Timeline events */}
      {day.events.length === 0 ? (
        <div style={{ textAlign: "center", color: "#475569", padding: "32px 0" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
          <p style={{ fontSize: 15 }}>No events planned yet for this day.</p>
        </div>
      ) : (
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: 24,
              top: 8,
              bottom: 8,
              width: 2,
              background: "linear-gradient(to bottom, #f4a261, rgba(45,106,79,0.3))",
              borderRadius: 2,
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {day.events.map((event, idx) => {
              const cfg = typeConfig[event.type];
              const isExpanded = expanded === event.id;
              const isLast = idx === day.events.length - 1;

              return (
                <div key={event.id} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  {/* Timeline dot */}
                  <div style={{ position: "relative", zIndex: 1, flexShrink: 0 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: cfg.bg,
                        border: `2px solid ${cfg.color}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 20,
                        boxShadow: isLast ? `0 0 12px ${cfg.color}66` : "none",
                      }}
                    >
                      {cfg.icon}
                    </div>
                    <div
                      style={{
                        fontSize: 9,
                        color: cfg.color,
                        textAlign: "center",
                        marginTop: 3,
                        fontWeight: 700,
                        letterSpacing: "0.03em",
                      }}
                    >
                      {event.time}
                    </div>
                  </div>

                  {/* Event card */}
                  <button
                    onClick={() => setExpanded(isExpanded ? null : event.id)}
                    style={{
                      flex: 1,
                      background: isExpanded ? "rgba(30,58,95,0.9)" : "rgba(30,58,95,0.5)",
                      border: `1px solid ${isExpanded ? cfg.color : "rgba(244,162,97,0.15)"}`,
                      borderRadius: 16,
                      padding: "14px 16px",
                      textAlign: "left",
                      cursor: "pointer",
                      transition: "all 0.25s ease",
                      WebkitTapHighlightColor: "transparent",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: "#f0f4f8" }}>{event.title}</div>
                        {event.location && (
                          <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>
                            📍 {event.location}
                          </div>
                        )}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        {event.confirmed && (
                          <span
                            style={{
                              fontSize: 10,
                              background: "rgba(52,211,153,0.15)",
                              color: "#34d399",
                              border: "1px solid rgba(52,211,153,0.3)",
                              borderRadius: 6,
                              padding: "2px 7px",
                              fontWeight: 700,
                            }}
                          >
                            ✓
                          </span>
                        )}
                        <span style={{ color: "#475569", fontSize: 14, transition: "transform 0.2s", display: "block", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)" }}>
                          ▾
                        </span>
                      </div>
                    </div>

                    {isExpanded && (
                      <div
                        style={{
                          marginTop: 12,
                          paddingTop: 12,
                          borderTop: "1px solid rgba(244,162,97,0.15)",
                          fontSize: 14,
                          color: "#94a3b8",
                          lineHeight: 1.6,
                          animation: "fadeSlideIn 0.2s ease",
                        }}
                      >
                        {event.description}
                      </div>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
