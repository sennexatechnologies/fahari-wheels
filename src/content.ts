export const phone = "+254 724 568 989";
export const tel = "tel:+254724568989";
export const address = "Langata, Sultan Suits, Ngong View Road, Nairobi, Kenya";
export const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Fahari Wheels, ${address}`)}`;
export const whatsapp = (
  message = "Hello Fahari Wheels, I would like to enquire about renting a vehicle.",
) => `https://wa.me/254724568989?text=${encodeURIComponent(message)}`;

export const fleet = [
  {
    id: "sedan",
    category: "Sedans",
    name: "Executive Sedan",
    description:
      "An option to consider for city errands, meetings and everyday travel around Nairobi.",
    alt: "Illustrative silver executive sedan against a concrete showroom wall",
  },
  {
    id: "suv",
    category: "SUVs",
    name: "Premium SUV",
    description:
      "Explore an SUV hire option for weekend plans, business travel or a journey beyond the city.",
    alt: "Illustrative graphite SUV in a neutral architectural showroom",
  },
  {
    id: "van",
    category: "Vans",
    name: "Passenger Van",
    description:
      "Explore a van hire option when you need to coordinate travel for a group or bring more luggage.",
    alt: "Illustrative graphite passenger van parked in a concrete showroom",
  },
];

export const services = [
  {
    id: "self-drive",
    title: "Self-Drive Car Hire",
    summary: "Set your own pace, whether you’re heading to a meeting or making a weekend of it.",
    lead: "A vehicle for your plans, with you at the wheel.",
    detail:
      "Tell us about your route, travel dates and the kind of vehicle you prefer. Fahari Wheels can help you explore sedan, SUV or van hire for personal or business travel.",
    action: "Enquire about self-drive",
    alt: "Vehicle on a winding road through Kenyan hills",
  },
  {
    id: "chauffeur",
    title: "Chauffeur Services",
    summary: "Leave the driving to a chauffeur and focus on what’s ahead.",
    lead: "Spend the journey your way.",
    detail:
      "For meetings, personal plans or travel between destinations, enquire about a chauffeur-driven vehicle. Share your itinerary and the number of passengers so Fahari Wheels can discuss suitable options.",
    action: "Request a chauffeur",
    alt: "Chauffeur opening the door of an executive vehicle",
  },
  {
    id: "airport-transfers",
    title: "Airport Transfers",
    summary: "Arrange transport for arrivals and departures in Nairobi.",
    lead: "Arrive with your onward journey in mind.",
    detail:
      "Share your flight timing, pickup point, destination and luggage needs. Fahari Wheels can discuss a transfer that fits your arrival or departure plans.",
    action: "Enquire about a transfer",
    alt: "Passenger van parked outside a glass airport terminal",
  },
  {
    id: "long-term",
    title: "Long-Term Rentals",
    summary: "Discuss vehicle hire for longer assignments and ongoing business or personal needs.",
    lead: "Mobility for the plans that take longer.",
    detail:
      "If you need a vehicle for an extended period, tell Fahari Wheels about the expected duration, your preferred vehicle category and how you will use it. Businesses can also discuss longer-term rental requirements.",
    action: "Discuss a long-term rental",
    alt: "Executive sedan outside a contemporary office building",
  },
];

export function localDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function enquiryMessage(data: FormData) {
  const fields = Object.entries({
    name: "Name",
    phone: "Telephone",
    email: "Email",
    vehicle: "Preferred vehicle",
    service: "Rental type",
    pickup: "Pickup date",
    return: "Return date",
    location: "Pickup location",
    destination: "Destination or intended use",
    notes: "Additional requirements",
  });
  return [
    "Hello Fahari Wheels, I would like to enquire about renting a vehicle.",
    "",
    ...fields.flatMap(([name, label]) => {
      const value = data.get(name)?.toString().trim();
      return value ? [`${label}: ${value}`] : [];
    }),
  ].join("\n");
}
