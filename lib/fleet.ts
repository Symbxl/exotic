export type Car = {
  slug: string;
  name: string;
  brand: string;
  category: "Supercar" | "Luxury SUV" | "Luxury Sedan" | "Convertible";
  fromPerDay: number;
  blurb: string;
  image: string;
  specs: {
    engine: string;
    horsepower: string;
    zeroToSixty: string;
    topSpeed: string;
    drivetrain: string;
    seats: string;
  };
  tags: string[];
};

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

export const fleet: Car[] = [
  {
    slug: "lamborghini-urus",
    name: "Lamborghini Urus",
    brand: "Lamborghini",
    category: "Luxury SUV",
    fromPerDay: 899,
    blurb:
      "Clean, aggressive, understated power. The super-SUV that owns Brickell to South Beach without saying a word.",
    image: img("photo-1621135802920-133df287f89c"),
    specs: {
      engine: "4.0L Twin-Turbo V8",
      horsepower: "641 HP",
      zeroToSixty: "3.5 sec",
      topSpeed: "190 MPH",
      drivetrain: "AWD",
      seats: "5 seats",
    },
    tags: ["Most booked", "Family-friendly", "All-wheel drive"],
  },
  {
    slug: "porsche-911-gt3-rs",
    name: "Porsche 911 GT3 RS",
    brand: "Porsche",
    category: "Supercar",
    fromPerDay: 1499,
    blurb:
      "A track weapon with a license plate. Naturally aspirated flat-six, race aero, and surgical precision.",
    image: img("photo-1503376780353-7e6692767b70"),
    specs: {
      engine: "4.0L NA Flat-6",
      horsepower: "518 HP",
      zeroToSixty: "3.0 sec",
      topSpeed: "184 MPH",
      drivetrain: "RWD",
      seats: "2 seats",
    },
    tags: ["Track-bred", "Collector spec"],
  },
  {
    slug: "rolls-royce-cullinan",
    name: "Rolls-Royce Cullinan",
    brand: "Rolls-Royce",
    category: "Luxury SUV",
    fromPerDay: 1499,
    blurb:
      "The most exclusive SUV on the planet. Effortless V12 power wrapped in hand-stitched serenity.",
    image: img("photo-1605559424843-9e4c228bf1c2"),
    specs: {
      engine: "6.75L Twin-Turbo V12",
      horsepower: "563 HP",
      zeroToSixty: "4.9 sec",
      topSpeed: "155 MPH",
      drivetrain: "AWD",
      seats: "5 seats",
    },
    tags: ["Chauffeur-ready", "Statement arrival"],
  },
  {
    slug: "ferrari-f8-tributo",
    name: "Ferrari F8 Tributo",
    brand: "Ferrari",
    category: "Supercar",
    fromPerDay: 1399,
    blurb:
      "The purest expression of Maranello's twin-turbo V8 — a homage to the most powerful V8 Ferrari has ever built.",
    image: img("photo-1592198084033-aade902d1aae"),
    specs: {
      engine: "3.9L Twin-Turbo V8",
      horsepower: "710 HP",
      zeroToSixty: "2.9 sec",
      topSpeed: "211 MPH",
      drivetrain: "RWD",
      seats: "2 seats",
    },
    tags: ["Italian icon", "Bucket-list drive"],
  },
  {
    slug: "lamborghini-huracan-evo",
    name: "Lamborghini Huracán EVO",
    brand: "Lamborghini",
    category: "Supercar",
    fromPerDay: 1199,
    blurb:
      "A screaming V10 and razor handling. The most exhilarating way to make an entrance on Ocean Drive.",
    image: img("photo-1544636331-e26879cd4d9b"),
    specs: {
      engine: "5.2L NA V10",
      horsepower: "631 HP",
      zeroToSixty: "2.9 sec",
      topSpeed: "202 MPH",
      drivetrain: "AWD",
      seats: "2 seats",
    },
    tags: ["V10 soundtrack", "Crowd favorite"],
  },
  {
    slug: "mclaren-720s",
    name: "McLaren 720S",
    brand: "McLaren",
    category: "Supercar",
    fromPerDay: 1299,
    blurb:
      "British engineering at its most extreme. Featherweight carbon construction and otherworldly acceleration.",
    image: img("photo-1614162692292-7ac56d7f7f1e"),
    specs: {
      engine: "4.0L Twin-Turbo V8",
      horsepower: "710 HP",
      zeroToSixty: "2.8 sec",
      topSpeed: "212 MPH",
      drivetrain: "RWD",
      seats: "2 seats",
    },
    tags: ["Carbon chassis", "Fastest in class"],
  },
  {
    slug: "rolls-royce-ghost",
    name: "Rolls-Royce Ghost",
    brand: "Rolls-Royce",
    category: "Luxury Sedan",
    fromPerDay: 1299,
    blurb:
      "Whisper-quiet V12 luxury for weddings, executive transfers, and unforgettable nights out.",
    image: img("photo-1631295868223-63265b40d9e4"),
    specs: {
      engine: "6.75L Twin-Turbo V12",
      horsepower: "563 HP",
      zeroToSixty: "4.6 sec",
      topSpeed: "155 MPH",
      drivetrain: "AWD",
      seats: "5 seats",
    },
    tags: ["Wedding-ready", "Chauffeur option"],
  },
  {
    slug: "mercedes-amg-g63",
    name: "Mercedes-AMG G63",
    brand: "Mercedes-Benz",
    category: "Luxury SUV",
    fromPerDay: 699,
    blurb:
      "The icon. Hand-built AMG V8 muscle in the most recognizable silhouette in Miami.",
    image: img("photo-1520031441872-265e4ff70366"),
    specs: {
      engine: "4.0L Twin-Turbo V8",
      horsepower: "577 HP",
      zeroToSixty: "4.5 sec",
      topSpeed: "149 MPH",
      drivetrain: "AWD",
      seats: "5 seats",
    },
    tags: ["Best value", "Daily driver"],
  },
];

export const getCar = (slug: string) => fleet.find((c) => c.slug === slug);
