"use client";

import { TripDay } from "../data/trips";

interface DayTabsProps {
  days: TripDay[];
  selectedDay: string | null;
  onSelectDay: (id: string) => void;
}

export default function DayTabs({ days, selectedDay, onSelectDay }: DayTabsProps) {
  if (days.length === 0) return null;

  return (
    <div
      style={{
        overflowX: "auto",
        padding: "14px 16px 0",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      <div style={{ display: "flex", gap: 8, minWidth: "max-content", paddingBottom: 14 }}>
        {days.map((day) => {
          const isActive = selectedDay === day.id;
          return (
            <button
              key={day.id}
              onClick={() => onSelectDay(day.id)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "10px 16px",
                borderRadius: 14,
                border: isActive
                  ? "none"
                  : "1px solid rgba(244,162,97,0.25)",
                background: isActive
                  ? "linear-gradient(135deg, #f4a261, #e9c46a)"
                  : "rgba(30,58,95,0.5)",
                color: isActive ? "#0d1b2a" : "#cbd5e1",
                fontWeight: isActive ? 700 : 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
                minWidth: 64,
                WebkitTapHighlightColor: "transparent",
              }}
            >
              <span style={{ fontSize: 18 }}>{day.countryFlag}</span>
              <span style={{ fontSize: 10, marginTop: 2, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Day {day.dayNumber}
              </span>
              <span style={{ fontSize: 11, marginTop: 1 }}>{day.city}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
