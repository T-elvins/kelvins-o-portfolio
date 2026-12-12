// To add a reel: put the video in public/assets/..., then add one entry here.
const A = "/assets/projects-screenshots";

type Reel = { id: string; title: string; video: string; poster: string; project?: string };

export const reels: Reel[] = [
  { id: "food-scroll", title: "Two-way scroll food site", video: "/reels/food-scroll.mp4", poster: "/reels/food-scroll.jpg" },
  { id: "orla", title: "Orla cinematic site", video: "/reels/orla.mp4", poster: "/reels/orla.jpg" },
  { id: "bakery", title: "Tart shop website", video: "/reels/bakery.mp4", poster: "/reels/bakery.jpg" },
  { id: "birthday", title: "Animated birthday page", video: "/reels/birthday.mp4", poster: "/reels/birthday.jpg" },
  { id: "detailing", title: "Auto detailing site", video: "/reels/detailing.mp4", poster: "/reels/detailing.jpg" },
  { id: "configurator", title: "Car configurator", video: "/reels/configurator.mp4", poster: "/reels/configurator.jpg" },
  { id: "chips", title: "Banana chips brand site", video: "/reels/chips.mp4", poster: "/reels/chips.jpg" },
  { id: "matatu", title: "Matatu customisation game", video: "/reels/matatu.mp4", poster: "/reels/matatu.jpg" },
  { id: "clothing", title: "Clothing brand store", video: "/reels/clothing.mp4", poster: "/reels/clothing.jpg" },
  { id: "equipment", title: "Equipment rental app", video: "/reels/equipment.mp4", poster: "/reels/equipment.jpg" },
  { id: "ticket", title: "Flight ticket app", video: "/reels/ticket.mp4", poster: "/reels/ticket.jpg" },
  { id: "sneakers", title: "Sneaker showcase", video: "/reels/sneakers.mp4", poster: "/reels/sneakers.jpg" },
  { id: "testaments-e98", project: "testaments-e98", title: "Testaments E.98", video: `${A}/testaments/preview.mp4`, poster: `${A}/testaments/1.webp` },
  { id: "arrow-logistics", project: "arrow-logistics", title: "Arrow Shipping", video: `${A}/arrow/preview.mp4`, poster: `${A}/arrow/thumb.jpg` },
  { id: "car-showcase-site", project: "car-showcase-site", title: "AutoShow", video: `${A}/carsite/preview.mp4`, poster: `${A}/carsite/thumb.jpg` },
  { id: "3d-clothing-store", project: "3d-clothing-store", title: "Threadverse 3D Store", video: `${A}/clothing3d/preview.mp4`, poster: `${A}/clothing3d/thumb.jpg` },
  { id: "modern-ecommerce-app", project: "modern-ecommerce-app", title: "Nova Cart", video: `${A}/ecomapp/preview.mp4`, poster: `${A}/ecomapp/thumb.jpg` },
];
