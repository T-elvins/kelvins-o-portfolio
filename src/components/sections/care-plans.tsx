import { config } from "@/data/config";

// Add a monthly price to any plan, for example price: "$30 / month"
const PLANS = [
  { name: "Basic care", price: "Price on request", items: ["Monthly updates", "Monthly backup"] },
  { name: "Standard care", price: "Price on request", items: ["Monthly updates", "Weekly backups", "Small fixes"] },
];

export default function CarePlans() {
  return (
    <section id="care" className="relative z-[1] max-w-4xl mx-auto px-4 py-20">
      <h2 className="text-3xl md:text-5xl font-bold mb-3">Care plans</h2>
      <p className="text-muted-foreground mb-8">I keep your site or app updated and backed up after launch.</p>
      <div className="grid sm:grid-cols-2 gap-5">
        {PLANS.map((p) => (
          <div key={p.name} className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className="my-2 font-semibold">{p.price}</p>
            <ul className="list-disc pl-5 mb-5 text-muted-foreground">
              {p.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
            <a href={`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`Hi Kelvins, I'm interested in ${p.name}.`)}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 font-semibold">
              Ask about {p.name.toLowerCase()}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
