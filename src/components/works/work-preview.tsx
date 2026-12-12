import Image from "next/image";
import { Monitor, Smartphone } from "lucide-react";
import { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function hostOf(live: string) {
  try {
    return new URL(live).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/** Screenshot inside a small browser frame (websites) or a mobile badge (apps). */
export function WorkPreview({
  project,
  className,
  sizes = "(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw",
}: {
  project: Project;
  className?: string;
  sizes?: string;
}) {
  const isMobile = project.kind === "mobile";
  const isBoth = project.kind === "both";
  // a reference link to someone else's site must not look like the project's own address
  const host = project.liveLabel ? null : hostOf(project.live);
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-neutral-100 dark:bg-neutral-900",
        className
      )}
    >
      {isBoth ? (
        <div className="flex items-center gap-2 px-3 h-8 border-b border-border text-xs font-mono text-muted-foreground">
          <Monitor className="w-3.5 h-3.5" aria-hidden />
          <Smartphone className="w-3.5 h-3.5 -ml-1" aria-hidden />
          Website + mobile app
        </div>
      ) : isMobile ? (
        <div className="flex items-center gap-2 px-3 h-8 border-b border-border text-xs font-mono text-muted-foreground">
          <Smartphone className="w-3.5 h-3.5" aria-hidden />
          Mobile app
        </div>
      ) : (
        <div className="flex items-center gap-1.5 px-3 h-8 border-b border-border">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
          <span className="ml-2 flex-1 truncate rounded-md bg-background/70 px-2 py-0.5 text-[11px] font-mono text-muted-foreground">
            {host ?? "design showcase"}
          </span>
        </div>
      )}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={project.src}
          alt={`${project.title} preview`}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}

export function splitTitle(title: string) {
  const [name, ...rest] = title.split(" - ");
  return { name, subtitle: rest.join(" - ") };
}

export function StackChips({ project, max = 4 }: { project: Project; max?: number }) {
  const items = [...project.skills.frontend, ...project.skills.backend].slice(0, max);
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li
          key={s.title}
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs font-mono text-muted-foreground"
        >
          <span className="text-sm leading-none [&>img]:w-3.5 [&>img]:h-3.5" aria-hidden>
            {s.icon}
          </span>
          {s.title}
        </li>
      ))}
    </ul>
  );
}
