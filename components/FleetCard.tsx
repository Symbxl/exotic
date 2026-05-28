import Image from "next/image";
import { site } from "@/lib/site";
import type { Car } from "@/lib/fleet";

export default function FleetCard({ car }: { car: Car }) {
  return (
    <article className="card-hover group flex flex-col overflow-hidden border border-white/10 bg-coal">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={car.image}
          alt={`${car.name} available for rent in Miami`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 bg-ink/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-gold backdrop-blur">
          {car.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-mist">
              {car.brand}
            </p>
            <h3 className="font-display text-xl text-bone">{car.name}</h3>
          </div>
          <div className="text-right">
            <p className="font-display text-lg text-gold">
              ${car.fromPerDay.toLocaleString()}
            </p>
            <p className="text-[10px] uppercase tracking-wide text-mist">/ day</p>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-bone/70">{car.blurb}</p>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-xs">
          <Spec label="Engine" value={car.specs.engine} />
          <Spec label="Power" value={car.specs.horsepower} />
          <Spec label="0–60" value={car.specs.zeroToSixty} />
          <Spec label="Top speed" value={car.specs.topSpeed} />
          <Spec label="Drive" value={car.specs.drivetrain} />
          <Spec label="Seats" value={car.specs.seats} />
        </dl>

        <a
          href={site.phoneHref}
          className="mt-5 block bg-ash px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-bone transition hover:bg-gold hover:text-ink"
        >
          Book the {car.brand}
        </a>
      </div>
    </article>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-wide text-mist">{label}</dt>
      <dd className="text-bone">{value}</dd>
    </div>
  );
}
