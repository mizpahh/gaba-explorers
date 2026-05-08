"use client";

import { useState } from "react";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import TripOverview from "./components/TripOverview";
import DayTabs from "./components/DayTabs";
import Timeline from "./components/Timeline";
import ComingSoon from "./components/ComingSoon";
import PackingList from "./components/PackingList";
import TripInfo from "./components/TripInfo";
import { trips } from "./data/trips";

type Tab = "overview" | "itinerary" | "packing" | "info";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const trip = trips[0];
  const currentDay = trip.days.find((d) => d.id === selectedDay) ?? trip.days[0] ?? null;

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <TripOverview trip={trip} />;
      case "itinerary":
        return (
          <>
            <DayTabs
              days={trip.days}
              selectedDay={selectedDay ?? currentDay?.id ?? null}
              onSelectDay={setSelectedDay}
            />
            {currentDay ? (
              <Timeline day={currentDay} />
            ) : (
              <ComingSoon />
            )}
          </>
        );
      case "packing":
        return <PackingList />;
      case "info":
        return <TripInfo />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0d1b2a" }}>
      <Header />
      <main style={{ paddingBottom: 80 }}>
        {renderContent()}
      </main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
