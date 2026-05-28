import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="wrap grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-xl text-bone">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm text-mist">
            Exotic & luxury car rentals across {site.areas.join(", ")}. Where
            luxury meets the streets.
          </p>
          <a
            href={site.phoneHref}
            className="mt-4 inline-block font-display text-2xl text-gold"
          >
            {site.phone}
          </a>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Service area</p>
          <ul className="mt-3 space-y-2 text-sm text-mist">
            {site.areas.map((a) => (
              <li key={a}>{a}, FL</li>
            ))}
            <li>{site.hours}</li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Connect</p>
          <ul className="mt-3 space-y-2 text-sm text-mist">
            <li>
              <a href={site.instagram} className="hover:text-gold">
                Instagram {site.instagramHandle}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="hover:text-gold">
                Call / Text
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-gold">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col items-center justify-between gap-2 py-6 text-xs text-mist sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>Valid driver&apos;s license, insurance & deposit required.</p>
        </div>
      </div>
    </footer>
  );
}
