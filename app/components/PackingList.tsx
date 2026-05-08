"use client";

import { useState } from "react";

const categories = [
  {
    label: "Documents",
    icon: "📄",
    items: ["Passport", "Travel insurance", "Printed bookings", "Emergency contacts", "Visa documents"],
  },
  {
    label: "Clothing",
    icon: "👕",
    items: ["Light shirts", "Comfortable walking shoes", "Rain jacket", "Sandals", "Swimwear", "Sunglasses"],
  },
  {
    label: "Tech",
    icon: "🔌",
    items: ["Phone + charger", "Power bank", "Universal adapter", "Camera", "Earbuds"],
  },
  {
    label: "Health",
    icon: "💊",
    items: ["Sunscreen SPF 50+", "Insect repellent", "Hand sanitizer", "Basic medications", "First aid kit"],
  },
  {
    label: "Essentials",
    icon: "🎒",
    items: ["Local cash", "Reusable water bottle", "Snacks", "Travel pillow", "Eye mask"],
  },
];

export default function PackingList() {
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const toggle = (item: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });
  };

  const total = categories.flatMap((c) => c.items).length;
  const done = checked.size;
  const pct = Math.round((done / total) * 100);

  return (
    <div style={{ padding: "20px 16px 100px", maxWidth: 480, margin: "0 auto" }}>
      {/* Progress */}
      <div
        style={{
          background: "rgba(30,58,95,0.6)",
          border: "1px solid rgba(244,162,97,0.2)",
          borderRadius: 18,
          padding: "16px 20px",
          marginBottom: 20,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontWeight: 700, fontSize: 16, color: "#f0f4f8" }}>🎒 Packing Progress</span>
          <span style={{ fontSize: 14, color: "#f4a261", fontWeight: 700 }}>{done}/{total}</span>
        </div>
        <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 8, height: 8, overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              width: `${pct}%`,
              background: "linear-gradient(90deg, #f4a261, #e9c46a)",
              borderRadius: 8,
              transition: "width 0.4s ease",
            }}
          />
        </div>
        <p style={{ margin: "8px 0 0", fontSize: 12, color: "#64748b" }}>
          {pct === 100 ? "✅ All packed! You're ready!" : `${pct}% packed`}
        </p>
      </div>

      {categories.map((cat) => (
        <div key={cat.label} style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, paddingLeft: 4 }}>
            <span style={{ fontSize: 20 }}>{cat.icon}</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: "#cbd5e1" }}>{cat.label}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {cat.items.map((item) => {
              const isDone = checked.has(item);
              return (
                <button
                  key={item}
                  onClick={() => toggle(item)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    background: isDone ? "rgba(52,211,153,0.08)" : "rgba(30,58,95,0.5)",
                    border: `1px solid ${isDone ? "rgba(52,211,153,0.3)" : "rgba(244,162,97,0.12)"}`,
                    borderRadius: 13,
                    padding: "13px 16px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    WebkitTapHighlightColor: "transparent",
                    textAlign: "left",
                  }}
                >
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 7,
                      border: `2px solid ${isDone ? "#34d399" : "rgba(244,162,97,0.4)"}`,
                      background: isDone ? "#34d399" : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transition: "all 0.2s ease",
                      fontSize: 12,
                    }}
                  >
                    {isDone && "✓"}
                  </div>
                  <span
                    style={{
                      fontSize: 14,
                      color: isDone ? "#64748b" : "#cbd5e1",
                      textDecoration: isDone ? "line-through" : "none",
                      transition: "all 0.2s ease",
                      fontWeight: 500,
                    }}
                  >
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
