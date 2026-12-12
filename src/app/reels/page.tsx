"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FolderOpen, MessageCircle, Share2, Volume2, VolumeX } from "lucide-react";
import { reels } from "@/data/reels";
import { config } from "@/data/config";

const btn = "p-3 rounded-full bg-black/50 backdrop-blur";

export default function ReelsPage() {
  const [muted, setMuted] = useState(true);
  const feed = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = feed.current!;
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }),
      { root: box, threshold: 0.6 }
    );
    box.querySelectorAll("video").forEach((v) => seen.observe(v));
    return () => seen.disconnect();
  }, []);

  const share = async (id: string) => {
    const url = `${window.location.origin}/reels#${id}`;
    try {
      if (navigator.share) await navigator.share({ url });
      else await navigator.clipboard.writeText(url);
    } catch {}
  };

  return (
    <main className="fixed inset-0 z-[9999] bg-black text-white">
      <Link href="/works" aria-label="Back to works" className={`absolute top-4 left-4 z-10 ${btn}`}>
        <ArrowLeft />
      </Link>
      <div ref={feed} data-lenis-prevent className="h-dvh overflow-y-auto snap-y snap-mandatory">
        {reels.map((r) => (
          <article key={r.id} id={r.id} className="h-dvh snap-start snap-always flex justify-center">
            <div className="relative h-full w-full max-w-[min(100vw,56.25dvh)]">
              <video
                src={r.video}
                poster={r.poster}
                muted={muted}
                loop
                playsInline
                preload="none"
                onClick={(e) => {
                  const v = e.currentTarget;
                  if (v.paused) v.play();
                  else v.pause();
                }}
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  const bar = v.nextElementSibling as HTMLElement;
                  bar.style.width = `${(v.currentTime / v.duration) * 100}%`;
                }}
                className="w-full h-full object-contain"
              />
              <div className="absolute bottom-0 left-0 h-1 bg-white" />
              <p className="absolute left-4 right-20 bottom-6 font-bold drop-shadow-lg">{r.title}</p>
              <div className="absolute right-3 bottom-16 flex flex-col gap-4">
                <button onClick={() => setMuted((m) => !m)} aria-label={muted ? "Turn sound on" : "Turn sound off"} className={btn}>
                  {muted ? <VolumeX /> : <Volume2 />}
                </button>
                <a href={`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`Hi Kelvins, I'd like something like ${r.title}.`)}`} target="_blank" rel="noopener noreferrer" aria-label="I want one like this" className={`${btn} !bg-[#25D366]`}>
                  <MessageCircle />
                </a>
                <button onClick={() => share(r.id)} aria-label="Share this reel" className={btn}>
                  <Share2 />
                </button>
                {r.live && (
                  <a href={r.live} target="_blank" rel="noopener noreferrer" aria-label="Visit live site" className={btn}>
                    <ExternalLink />
                  </a>
                )}
                {r.project && (
                  <Link href={`/works/${r.project}`} aria-label="View project" className={btn}>
                    <FolderOpen />
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
