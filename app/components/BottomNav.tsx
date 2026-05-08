"use client";

type Tab = "overview" | "itinerary" | "packing" | "info";

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const tabs: { id: Tab; icon: string; label: string }[] = [
  { id: "overview", icon: "🏠", label: "Home" },
  { id: "itinerary", icon: "🗓️", label: "Itinerary" },
  { id: "packing", icon: "🎒", label: "Packing" },
  { id: "info", icon: "ℹ️", label: "Info" },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "rgba(13,27,42,0.95)",
        borderTop: "1px solid rgba(244,162,97,0.2)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        display: "flex",
        justifyContent: "space-around",
        padding: "10px 0 calc(10px + env(safe-area-inset-bottom))",
        zIndex: 100,
      }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "6px 16px",
              borderRadius: 12,
              transition: "all 0.2s ease",
              WebkitTapHighlightColor: "transparent",
            }}
          >
            <span
              style={{
                fontSize: 22,
                filter: isActive ? "none" : "grayscale(0.6) opacity(0.5)",
                transform: isActive ? "scale(1.15)" : "scale(1)",
                transition: "all 0.2s ease",
                display: "block",
              }}
            >
              {tab.icon}
            </span>
            <span
              style={{
                fontSize: 10,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? "#f4a261" : "#475569",
                transition: "color 0.2s ease",
                letterSpacing: "0.04em",
              }}
            >
              {tab.label}
            </span>
            {isActive && (
              <div
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: "#f4a261",
                  position: "absolute",
                  bottom: "calc(8px + env(safe-area-inset-bottom))",
                }}
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
