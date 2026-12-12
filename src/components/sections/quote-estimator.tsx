"use client";
import { useState } from "react";
import { config } from "@/data/config";
import CurrencySelect from "@/components/currency-select";
import { cn } from "@/lib/utils";

const TYPES = ["Business website", "Online store", "Booking website", "Mobile app", "Marketplace or fintech"];
const EXTRAS = ["Contact form", "Basic SEO", "Online payments", "Admin dashboard", "User accounts", "Live, real-time data"];
const field = "w-full rounded-md border border-border bg-background px-3 py-2";

const chip = (on: boolean) =>
  cn("rounded-full border px-4 py-2 text-sm", on ? "bg-foreground text-background border-foreground" : "border-border");

export default function QuoteEstimator() {
  const [type, setType] = useState(0);
  const [extras, setExtras] = useState<string[]>([]);
  const [currency, setCurrency] = useState("");
  const [price, setPrice] = useState("");
  const budget = price.trim() ? `${currency.trim()} ${price.trim()}`.trim() : "not sure yet";
  const message = `Hi Kelvins, I need: ${TYPES[type]}. Features: ${extras.join(", ") || "not sure yet"}. My budget: ${budget}.`;

  return (
    <section id="quote" className="relative z-[1] max-w-4xl mx-auto px-4 py-16 md:py-20 scroll-mt-20">
      <h2 className="text-3xl md:text-5xl font-bold mb-8">Get a quote</h2>
      <h3 className="font-bold mb-3">What do you need?</h3>
      <div className="flex flex-wrap gap-2 mb-8">
        {TYPES.map((n, i) => (
          <button key={n} aria-pressed={type === i} onClick={() => setType(i)} className={chip(type === i)}>{n}</button>
        ))}
      </div>
      <h3 className="font-bold mb-3">Which features?</h3>
      <div className="flex flex-wrap gap-2 mb-8">
        {EXTRAS.map((n) => {
          const on = extras.includes(n);
          return (
            <button key={n} aria-pressed={on} onClick={() => setExtras(on ? extras.filter((x) => x !== n) : [...extras, n])} className={chip(on)}>{n}</button>
          );
        })}
      </div>
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="grid grid sm:grid-cols-3 gap-3 mb-5">
          <label>Currency
            <CurrencySelect value={currency} onChange={setCurrency} className={field} />
          </label>
          <label className="sm:col-span-2">Your budget
            <input value={price} onChange={(e) => setPrice(e.target.value)} inputMode="decimal" placeholder="Amount" className={field} />
          </label>
        </div>
        <a href={`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-[#25D366] text-black font-semibold px-6 py-3">
          Send on WhatsApp
        </a>
      </div>
    </section>
  );
}
