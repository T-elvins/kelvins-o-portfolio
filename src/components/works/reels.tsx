import Link from "next/link";
import { Play } from "lucide-react";
import { reels } from "@/data/reels";

export function Reels({ limit }: { limit?: number }) {
  return (
    <section aria-label="Project reels" className="relative z-[1] max-w-6xl mx-auto mt-12 mb-16 px-4">
      <div className="flex items-end justify-between mb-5">
        <h2 className="text-2xl md:text-4xl font-bold">Watch the work</h2>
        <Link href="/reels" className="underline underline-offset-4">Open all reels</Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {reels.slice(0, limit).map((r) => (
          <Link key={r.id} href={`/reels#${r.id}`} className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-black text-white">
            <img src={r.poster} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-3 pt-10 bg-gradient-to-t from-black/90 to-transparent text-sm font-bold">
              <Play className="w-4 h-4 shrink-0 fill-white" aria-hidden />
              {r.title}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
