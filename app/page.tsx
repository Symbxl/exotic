import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FleetCard from "@/components/FleetCard";
import QuoteForm from "@/components/QuoteForm";
import { site } from "@/lib/site";
import { fleet } from "@/lib/fleet";
import { localBusinessLd, fleetLd, faqLd, faqs } from "@/lib/jsonld";

export default function Home() {
  return (
    <>
      <JsonLd data={localBusinessLd()} />
      <JsonLd data={fleetLd()} />
      <JsonLd data={faqLd()} />

      <Header />

      <main>
        <Hero />
        <TrustBar />
        <Fleet />
        <HowItWorks />
        <WhyUs />
        <Faq />
        <Cta />
      </main>

      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <Image
        src={fleet[0].image}
        alt="Lamborghini Urus exotic rental in Miami"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="hero-overlay absolute inset-0" />

      <div className="wrap relative grid min-h-screen items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <div className="animate-fade-up">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">
            {site.areas.join(" · ")}
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] text-bone text-balance sm:text-5xl lg:text-6xl">
            Drive the exotic.
            <span className="block text-gold">Own the streets.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone/80">
            Miami&apos;s premier exotic & luxury car rentals — Lamborghini,
            Ferrari, Rolls-Royce, Porsche and McLaren, delivered across Miami,
            Broward and West Palm Beach.
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-bone/80">
            {site.perks.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#fleet"
              className="bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition hover:bg-gold-soft"
            >
              View the fleet
            </a>
            <a
              href={site.phoneHref}
              className="border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-bone transition hover:border-gold hover:text-gold"
            >
              Call {site.phone}
            </a>
          </div>
        </div>

        <div className="animate-fade-up lg:justify-self-end lg:max-w-md">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const stats = [
    { v: "8+", l: "Exotic models" },
    { v: "3", l: "Counties served" },
    { v: "24/7", l: "Booking & support" },
    { v: "Free", l: "Delivery on 3+ days" },
  ];
  return (
    <section className="border-y border-white/10 bg-coal">
      <div className="wrap grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="text-center">
            <p className="font-display text-3xl text-gold">{s.v}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-mist">
              {s.l}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Fleet() {
  return (
    <section id="fleet" className="scroll-mt-20 py-20">
      <div className="wrap">
        <SectionHead
          kicker="The Fleet"
          title="Hand-picked exotics, ready to drive"
          sub="Every vehicle is meticulously detailed and fully insured. Reserve by phone or request a quote — delivery available across South Florida."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fleet.map((car) => (
            <FleetCard key={car.slug} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      t: "Choose your car",
      d: "Browse the fleet and pick the exotic that fits your moment — supercar, SUV or chauffeured sedan.",
    },
    {
      n: "02",
      t: "Reserve in minutes",
      d: "Call, text or send the quote form. We confirm availability, rates and delivery on the spot.",
    },
    {
      n: "03",
      t: "We deliver",
      d: "Bring your license, insurance and deposit. We deliver to your home, hotel or the airport — free on 3+ day rentals.",
    },
  ];
  return (
    <section id="how" className="scroll-mt-20 border-t border-white/10 bg-coal py-20">
      <div className="wrap">
        <SectionHead
          kicker="How it works"
          title="From pick to pavement in three steps"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.n}
              className="border border-white/10 bg-ink p-7 card-hover"
            >
              <p className="font-display text-4xl text-gold/40">{s.n}</p>
              <h3 className="mt-4 font-display text-xl text-bone">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-bone/70">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const points = [
    {
      t: "Newest exotic inventory",
      d: "Late-model Lamborghini, Ferrari, Rolls-Royce, Porsche and McLaren — kept in showroom condition.",
    },
    {
      t: "Transparent pricing",
      d: "Clear daily, weekend and weekly rates. No surprise fees, no games.",
    },
    {
      t: "White-glove delivery",
      d: "We bring the car to you across Miami, Broward and West Palm Beach — free on 3+ day rentals.",
    },
    {
      t: "Chauffeur option",
      d: "Add a professional driver for weddings, events and executive transfers.",
    },
    {
      t: "Fully insured fleet",
      d: "Every vehicle is covered and meticulously maintained for your peace of mind.",
    },
    {
      t: "Real local service",
      d: "A Miami team that answers the phone and treats every booking like a VIP.",
    },
  ];
  return (
    <section id="why" className="scroll-mt-20 py-20">
      <div className="wrap">
        <SectionHead
          kicker="Why Miami Exotic"
          title="Luxury, without the friction"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p) => (
            <div
              key={p.t}
              className="border-l-2 border-gold/40 bg-coal p-6"
            >
              <h3 className="font-display text-lg text-bone">{p.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-bone/70">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-white/10 bg-coal py-20">
      <div className="wrap max-w-3xl">
        <SectionHead kicker="FAQ" title="Good to know before you book" />
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-bone">
                <span className="font-medium">{f.q}</span>
                <span className="text-gold transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-bone/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="py-20">
      <div className="wrap">
        <div className="relative overflow-hidden border border-gold/30 bg-coal p-10 text-center md:p-16">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">
            Ready to ride
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl text-bone text-balance md:text-4xl">
            Reserve your exotic for this weekend
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-bone/70">
            Call or text {site.phone} for instant availability, or send the
            quote form and we&apos;ll get right back to you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={site.phoneHref}
              className="bg-gold px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition hover:bg-gold-soft"
            >
              Call {site.phone}
            </a>
            <a
              href={site.instagram}
              className="border border-white/20 px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-bone transition hover:border-gold hover:text-gold"
            >
              {site.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHead({
  kicker,
  title,
  sub,
}: {
  kicker: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl text-bone text-balance md:text-4xl">
        {title}
      </h2>
      {sub && <p className="mt-4 text-bone/70">{sub}</p>}
    </div>
  );
}

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
