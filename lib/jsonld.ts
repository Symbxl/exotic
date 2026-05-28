import { site } from "./site";
import { fleet } from "./fleet";

export const faqs = [
  {
    q: "What do I need to rent an exotic car in Miami?",
    a: "A valid driver's license, full-coverage insurance, and a refundable security deposit. Renters must be at least 23 years old.",
  },
  {
    q: "Do you deliver the car to me?",
    a: "Yes. We deliver throughout Miami, Broward and West Palm Beach, including airports and hotels. Delivery is free on rentals of 3 or more days.",
  },
  {
    q: "What are your rental rates?",
    a: "Rates start around $699/day for the Mercedes-AMG G63 and vary by vehicle and length of rental. We offer daily, weekend and weekly pricing — call 786-961-0681 for an exact quote.",
  },
  {
    q: "Do you offer a chauffeur?",
    a: "Yes. Several vehicles, including the Rolls-Royce Ghost and Cullinan, are available with a professional chauffeur for weddings, events and executive transfers.",
  },
  {
    q: "Is a security deposit required?",
    a: "Yes. A refundable security deposit is held for the duration of the rental and returned after the vehicle is returned in its original condition.",
  },
];

export function localBusinessLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name: site.name,
    url: site.url,
    telephone: `+1-${site.phone}`,
    email: site.email,
    image: fleet[0].image,
    priceRange: "$$$",
    areaServed: site.areas.map((a) => ({
      "@type": "City",
      name: `${a}, FL`,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Miami",
      addressRegion: "FL",
      addressCountry: "US",
    },
    sameAs: [site.instagram],
    openingHours: "Mo-Su 08:00-22:00",
  };
}

export function fleetLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Miami Exotic Rentals Fleet",
    itemListElement: fleet.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: c.name,
        brand: { "@type": "Brand", name: c.brand },
        category: c.category,
        description: c.blurb,
        image: c.image,
        offers: {
          "@type": "Offer",
          price: c.fromPerDay,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: c.fromPerDay,
            priceCurrency: "USD",
            unitText: "DAY",
          },
        },
      },
    })),
  };
}

export function faqLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
