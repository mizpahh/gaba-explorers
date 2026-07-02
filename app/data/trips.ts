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
    destination: "Tokyo, Japan",
    startDate: "Apr 2",
    endDate: "Apr 4",
    coverEmoji: "🌏",
    days: [
      {
        id: "day-1",
        date: "Thu, Apr 2",
        dayNumber: 1,
        city: "Tokyo",
        country: "Japan",
        countryFlag: "🇯🇵",
        events: [
          {
            id: "d1-museum",
            time: "Morning",
            title: "Museum",
            description: "Museum visit — exact spot still TBD.",
            type: "activity",
            confirmed: false,
          },
          {
            id: "d1-koenji",
            time: "Afternoon",
            title: "Koenji",
            description: "Wander Koenji — vintage shops, record stores, and cafes.",
            type: "activity",
            location: "Koenji, Tokyo",
            confirmed: false,
          },
          {
            id: "d1-jazz-bar",
            time: "Evening",
            title: "Jazz Bar?",
            description: "Maybe hit a jazz bar afterward — venue still up in the air.",
            type: "food",
            confirmed: false,
          },
        ],
      },
      {
        id: "day-2",
        date: "Fri, Apr 3",
        dayNumber: 2,
        city: "Tokyo",
        country: "Japan",
        countryFlag: "🇯🇵",
        events: [
          {
            id: "d2-harajuku-shibuya",
            time: "Morning",
            title: "Harajuku & Shibuya",
            description: "Shopping and street style in Harajuku, then over to Shibuya.",
            type: "activity",
            location: "Harajuku / Shibuya, Tokyo",
            confirmed: false,
          },
          {
            id: "d2-shrine",
            time: "Midday",
            title: "Shrine",
            description: "Shrine visit near Harajuku.",
            type: "activity",
            confirmed: false,
          },
          {
            id: "d2-dinner",
            time: "Evening",
            title: "Fancy Dinner",
            description: "Nicer dinner out — details TBD.",
            type: "food",
            confirmed: false,
          },
          {
            id: "d2-bars-tiger",
            time: "Night",
            title: "Bars — Tiger",
            description: "Drinks at Tiger to close out the night.",
            type: "activity",
            confirmed: false,
          },
        ],
      },
      {
        id: "day-3",
        date: "Sat, Apr 4",
        dayNumber: 3,
        city: "Tokyo",
        country: "Japan",
        countryFlag: "🇯🇵",
        events: [
          {
            id: "d3-free-day",
            time: "Day",
            title: "Free Day",
            description: "Open day — rest up or do your own thing before tonight.",
            type: "free",
            confirmed: false,
          },
          {
            id: "d3-clubbing",
            time: "Night",
            title: "Clubbing in Shibuya",
            description: "Meet up to go clubbing in Shibuya. Unlimited sours beforehand for pregame — open to anyone who doesn't want to club too.",
            type: "activity",
            location: "Shibuya",
            confirmed: false,
          },
        ],
      },
    ],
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
