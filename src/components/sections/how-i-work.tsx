const STEPS = [
  ["Talk", "You tell me what you need and your budget. I reply with a quote."],
  ["Build", "I design and build it, and you can follow the progress with me on WhatsApp."],
  ["Launch", "Your site or app goes live, and I can look after it with a care plan."],
];

export default function HowIWork() {
  return (
    <section id="process" className="relative z-[1] max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-3xl md:text-5xl font-bold mb-8">How I work</h2>
      <ol className="grid md:grid-cols-3 gap-6 ">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="border-t border-border pt-4">
            <h3 className="font-bold text-xl">{i + 1}. {t}</h3>
            <p className="text-muted-foreground mt-2">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
