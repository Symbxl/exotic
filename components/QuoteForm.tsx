"use client";

import { useActionState } from "react";
import { submitQuote, type QuoteState } from "@/app/actions";
import { fleet } from "@/lib/fleet";

const initial: QuoteState = { ok: false, message: "" };

export default function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [state, action, pending] = useActionState(submitQuote, initial);

  if (state.ok) {
    return (
      <div className="border border-gold/40 bg-coal/80 p-6 text-center backdrop-blur">
        <p className="font-display text-xl text-gold">Request received</p>
        <p className="mt-2 text-sm text-bone/80">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      action={action}
      className={`border border-white/10 bg-coal/80 p-5 backdrop-blur ${
        compact ? "" : "shadow-2xl"
      }`}
    >
      <p className="mb-1 font-display text-lg text-bone">Reserve your car</p>
      <p className="mb-4 text-xs uppercase tracking-[0.18em] text-gold">
        Instant quote · No obligation
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          name="name"
          required
          placeholder="Full name"
          aria-label="Full name"
          className="bg-ink/70 px-3 py-2.5 text-sm text-bone outline-none ring-1 ring-white/10 placeholder:text-mist focus:ring-gold"
        />
        <input
          name="phone"
          required
          type="tel"
          placeholder="Phone number"
          aria-label="Phone number"
          className="bg-ink/70 px-3 py-2.5 text-sm text-bone outline-none ring-1 ring-white/10 placeholder:text-mist focus:ring-gold"
        />
        <select
          name="car"
          aria-label="Select a car"
          defaultValue=""
          className="bg-ink/70 px-3 py-2.5 text-sm text-bone outline-none ring-1 ring-white/10 focus:ring-gold"
        >
          <option value="" disabled>
            Choose a car
          </option>
          {fleet.map((c) => (
            <option key={c.slug} value={c.name}>
              {c.name}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
        <input
          name="pickup"
          type="date"
          aria-label="Pickup date"
          className="bg-ink/70 px-3 py-2.5 text-sm text-bone outline-none ring-1 ring-white/10 focus:ring-gold"
        />
      </div>

      {state.message && !state.ok && (
        <p className="mt-3 text-xs text-red-400">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-4 w-full bg-gold px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition hover:bg-gold-soft disabled:opacity-60"
      >
        {pending ? "Sending…" : "Get my quote"}
      </button>
      <p className="mt-3 text-center text-[11px] text-mist">
        Or call / text{" "}
        <a href="tel:+17869610681" className="text-gold hover:underline">
          786-961-0681
        </a>
      </p>
    </form>
  );
}
