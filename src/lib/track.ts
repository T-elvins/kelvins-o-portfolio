import { track as vercelTrack } from "@vercel/analytics";

/** Sends an event to Vercel (paid plans) and Umami (if configured). */
export function track(event: string, data?: Record<string, string>) {
  vercelTrack(event, data);
  (window as any).umami?.track(event, data);
}
