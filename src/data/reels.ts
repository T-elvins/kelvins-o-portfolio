import projects from "./projects";

export const reels = projects
  .filter((p) => p.video)
  .map((p) => ({ id: p.id, title: p.title, video: p.video!, poster: p.src, project: p.id, live: p.live !== "#" ? p.live : undefined }));
