export type EventType = "flight" | "hotel" | "food" | "activity" | "transport" | "free";

export interface ItineraryEvent {
  id: string;
  time: string;
  title: string;
  description: string;
  type: EventType;
  location?: string;
  confirmed: boolean;
}

export interface TripDay {
  id: string;
  date: string;
  dayNumber: number;
  city: string;
  country: string;
  countryFlag: string;
  events: ItineraryEvent[];
}

export interface Trip {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  coverEmoji: string;
  days: TripDay[];
}

export const trips: Trip[] = [
  {
    id: "asia-2025",
    name: "Asia Adventure",
    destination: "Southeast Asia",
    startDate: "TBD",
    endDate: "TBD",
    coverEmoji: "🌏",
    days: [],
  },
];

export const typeConfig: Record<EventType, { icon: string; color: string; bg: string }> = {
  flight:    { icon: "✈️",  color: "#60a5fa", bg: "rgba(96,165,250,0.15)" },
  hotel:     { icon: "🏨",  color: "#a78bfa", bg: "rgba(167,139,250,0.15)" },
  food:      { icon: "🍜",  color: "#fb923c", bg: "rgba(251,146,60,0.15)" },
  activity:  { icon: "🎯",  color: "#34d399", bg: "rgba(52,211,153,0.15)" },
  transport: { icon: "🚌",  color: "#fbbf24", bg: "rgba(251,191,36,0.15)" },
  free:      { icon: "🌿",  color: "#94a3b8", bg: "rgba(148,163,184,0.15)" },
};
