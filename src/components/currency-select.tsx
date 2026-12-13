"use client";
import { useEffect, useState } from "react";

const FALLBACK = ["USD", "EUR", "GBP", "KES", "TZS", "UGX", "NGN", "GHS", "ZAR", "INR", "AED", "CAD", "AUD"];

/** Dropdown with every currency the browser knows, shown as "KES – Kenyan Shilling". */
export default function CurrencySelect({ value, onChange, className }: { value: string; onChange: (v: string) => void; className?: string }) {
  const [list, setList] = useState<[string, string][]>(FALLBACK.map((c) => [c, c]));
  useEffect(() => {
    try {
      const codes: string[] = (Intl as any).supportedValuesOf("currency");
      const names = new Intl.DisplayNames(["en"], { type: "currency" });
      setList(codes.map((c) => [c, names.of(c) ?? c]));
    } catch {}
  }, []);
  return (
    <select aria-label="Currency" value={value} onChange={(e) => onChange(e.target.value)} className={`${className ?? ""} w-full max-w-full min-w-0 truncate`}>
      <option value="">Select currency</option>
      {list.map(([c, n]) => (
        <option key={c} value={c}>{c === n ? c : `${c} – ${n}`}</option>
      ))}
    </select>
  );
}
