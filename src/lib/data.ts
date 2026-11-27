export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export type Room = {
  name: string;
  price: number;
  beds: string;
  size: number;
  guests: number;
  image: string;
};

export type Hotel = {
  id: string;
  name: string;
  city: string;
  country: string;
  type: "Resort" | "Hotel" | "Villa" | "Boutique";
  price: number;
  rating: number;
  reviews: number;
  stars: number;
  tag?: string;
  images: string[];
  amenities: string[];
  description: string;
  rooms: Room[];
};

const R = {
  deluxe: img("1618773928121-c32242e63f39", 800),
  suite: img("1590490360182-c33d57733427", 800),
  classic: img("1611892440504-42a792e24d32", 800),
  loft: img("1631049307264-da0ec9d70304", 800),
  cosy: img("1505693416388-ac5ce068fe85", 800),
  grand: img("1578683010236-d716f9a3f461", 800),
};

const rooms = (base: number): Room[] => [
  { name: "Classic Room", price: base, beds: "1 Queen bed", size: 28, guests: 2, image: R.classic },
  { name: "Deluxe Ocean View", price: Math.round(base * 1.4), beds: "1 King bed", size: 38, guests: 2, image: R.deluxe },
  { name: "Family Suite", price: Math.round(base * 1.9), beds: "1 King + 2 Singles", size: 56, guests: 4, image: R.suite },
];

export const hotels: Hotel[] = [
  {
    id: "azure-bay-resort",
    name: "Azure Bay Resort & Spa",
    city: "Malé",
    country: "Maldives",
    type: "Resort",
    price: 420,
    rating: 4.9,
    reviews: 1284,
    stars: 5,
    tag: "Top rated",
    images: [img("1514282401047-d79a71a590e8"), img("1540541338287-41700207dee6"), img("1520250497591-112f2f40a3f4"), R.deluxe],
    amenities: ["Infinity pool", "Spa", "Free Wi-Fi", "Beachfront", "Breakfast", "Airport shuttle"],
    description:
      "Overwater villas set above a turquoise lagoon, with private sun decks, a reef you can snorkel straight from your stairs, and a spa that runs from sunrise to the last light of the evening.",
    rooms: rooms(420),
  },
  {
    id: "maison-lumiere",
    name: "Maison Lumière",
    city: "Paris",
    country: "France",
    type: "Boutique",
    price: 260,
    rating: 4.7,
    reviews: 932,
    stars: 4,
    tag: "City pick",
    images: [img("1502602898657-3e91760cbb34"), img("1582719508461-905c673771fd"), R.grand, R.cosy],
    amenities: ["Free Wi-Fi", "Breakfast", "Bar", "Concierge", "Air conditioning"],
    description:
      "A restored Haussmann townhouse five minutes from the Seine. Tall windows, herringbone floors and a rooftop bar that looks across the zinc roofs to the Eiffel Tower.",
    rooms: rooms(260),
  },
  {
    id: "ubud-jungle-villas",
    name: "Ubud Jungle Villas",
    city: "Bali",
    country: "Indonesia",
    type: "Villa",
    price: 185,
    rating: 4.8,
    reviews: 2110,
    stars: 5,
    tag: "Best value",
    images: [img("1537996194471-e657df975ab4"), img("1584132967334-10e028bd69f7"), img("1571896349842-33c89424de2d"), R.loft],
    amenities: ["Private pool", "Spa", "Free Wi-Fi", "Breakfast", "Yoga deck"],
    description:
      "Private pool villas hidden in the rainforest above the Ayung river. Morning yoga, rice-terrace walks and dinners lit by lanterns among the trees.",
    rooms: rooms(185),
  },
  {
    id: "shibuya-sky-hotel",
    name: "Shibuya Sky Hotel",
    city: "Tokyo",
    country: "Japan",
    type: "Hotel",
    price: 210,
    rating: 4.6,
    reviews: 1570,
    stars: 4,
    images: [img("1540959733332-eab4deabeeaf"), img("1542314831-068cd1dbfeeb"), R.classic, R.grand],
    amenities: ["Free Wi-Fi", "Gym", "Bar", "Air conditioning", "Restaurant"],
    description:
      "Floor-to-ceiling views of the city, an onsen-style bath on the 30th floor, and the Shibuya crossing two minutes from the lobby.",
    rooms: rooms(210),
  },
  {
    id: "desert-pearl",
    name: "The Desert Pearl",
    city: "Dubai",
    country: "UAE",
    type: "Resort",
    price: 360,
    rating: 4.8,
    reviews: 1845,
    stars: 5,
    tag: "Luxury",
    images: [img("1512453979798-5ea266f8880c"), img("1566073771259-6a8506099945"), img("1551882547-ff40c63fe5fa"), R.suite],
    amenities: ["Infinity pool", "Spa", "Gym", "Free Wi-Fi", "Restaurant", "Airport shuttle"],
    description:
      "A palm-lined resort between the dunes and the gulf, with three pools, a private beach and a skyline view that lights up after dark.",
    rooms: rooms(360),
  },
  {
    id: "caldera-cliff-suites",
    name: "Caldera Cliff Suites",
    city: "Santorini",
    country: "Greece",
    type: "Boutique",
    price: 310,
    rating: 4.9,
    reviews: 764,
    stars: 5,
    tag: "Romantic",
    images: [img("1533105079780-92b9be482077"), img("1564501049412-61c2a3083791"), R.cosy, R.deluxe],
    amenities: ["Private pool", "Breakfast", "Free Wi-Fi", "Sea view", "Concierge"],
    description:
      "Whitewashed cave suites cut into the cliff at Oia, each with a plunge pool facing the caldera and the most talked-about sunset in the Aegean.",
    rooms: rooms(310),
  },
  {
    id: "lakeside-lodge",
    name: "Lakeside Alpine Lodge",
    city: "Vevey",
    country: "Switzerland",
    type: "Hotel",
    price: 240,
    rating: 4.7,
    reviews: 488,
    stars: 4,
    images: [img("1476514525535-07fb3b4ae5f1"), img("1445019980597-93fa8acb246c"), R.loft, R.classic],
    amenities: ["Lake view", "Free Wi-Fi", "Restaurant", "Spa", "Parking"],
    description:
      "A timber-and-stone lodge on the shore of Lake Geneva, with the Alps across the water, wood fires in winter and boats to Montreux in summer.",
    rooms: rooms(240),
  },
  {
    id: "coral-coast-hotel",
    name: "Coral Coast Hotel",
    city: "Raja Ampat",
    country: "Indonesia",
    type: "Resort",
    price: 230,
    rating: 4.8,
    reviews: 356,
    stars: 4,
    tag: "Eco stay",
    images: [img("1507525428034-b723cf961d3e"), img("1506929562872-bb421503ef21"), img("1596394516093-501ba68a0ba6"), R.cosy],
    amenities: ["Beachfront", "Diving center", "Breakfast", "Free Wi-Fi", "Airport shuttle"],
    description:
      "Solar-powered bungalows on a quiet island, with some of the richest coral reefs on Earth a short swim from the sand.",
    rooms: rooms(230),
  },
];

export const destinations = [
  { name: "Raja Ampat", country: "Indonesia", image: "/images/raja-ampat.png", hotels: 48 },
  { name: "Fanjingshan", country: "China", image: "/images/fanjingshan.png", hotels: 31 },
  { name: "Vevey", country: "Switzerland", image: "/images/vevey.png", hotels: 64 },
  { name: "Skadar", country: "Montenegro", image: "/images/skadar.png", hotels: 22 },
];

export const allAmenities = Array.from(new Set(hotels.flatMap((h) => h.amenities))).sort();
export const hotelTypes = ["Resort", "Hotel", "Villa", "Boutique"] as const;

export const getHotel = (id: string) => hotels.find((h) => h.id === id);

export const testimonials = [
  {
    name: "Amara Okafor",
    role: "Honeymoon in Santorini",
    quote: "Booking took two minutes, and the suite was even better than the photos. Traveloo made the whole trip feel easy.",
    avatar: img("1494790108377-be9c29b29330", 200),
  },
  {
    name: "Daniel Reyes",
    role: "Family trip to Bali",
    quote: "Filtering by private pool and breakfast found us the perfect villa. The kids still talk about it.",
    avatar: img("1500648767791-00dcc994a43e", 200),
  },
  {
    name: "Mei Tanaka",
    role: "Work trip to Paris",
    quote: "Clean, fast and honest pricing. I've booked four trips since and never once had a surprise at check-in.",
    avatar: img("1438761681033-6461ffad8d80", 200),
  },
];
