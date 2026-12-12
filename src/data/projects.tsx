import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowDownUpIcon, ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiChakraui,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReactquery,
  SiSanity,
  SiShadcnui,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVuedotjs,
  SiVite,
  SiNetlify,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiApachemaven,
  SiCplusplus,
  SiArduino,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
import css from "styled-jsx/css";
const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live }: { live: string }) => {
  if (!live || live === "#") return null;
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link
        className="font-mono underline flex gap-2"
        rel="noopener"
        target="_new"
        href={live}
      >
        <Button variant={"default"} size={"sm"}>
          Visit Website
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
    </div>
  );
};

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="font-mono mb-2 space-y-1.5">
    {items.map((item) => (
      <li key={item} className="flex gap-2">
        <span aria-hidden>•</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const VideoBlock = ({ src, poster }: { src: string; poster?: string }) => (
  <div className="my-6 rounded-lg overflow-hidden border border-border">
    <video
      src={src}
      poster={poster}
      controls
      playsInline
      preload="metadata"
      className="w-full h-auto rounded-lg"
    />
  </div>
);

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  chakra: {
    title: "Chakra UI",
    bg: "black",
    fg: "white",
    icon: <SiChakraui />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  prisma: {
    title: "prisma",
    bg: "black",
    fg: "white",
    icon: <SiPrisma />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  reactQuery: {
    title: "React Query",
    bg: "black",
    fg: "white",
    icon: <SiReactquery />,
  },
  shadcn: {
    title: "ShanCN UI",
    bg: "black",
    fg: "white",
    icon: <SiShadcnui />,
  },
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  sockerio: {
    title: "Socket.io",
    bg: "black",
    fg: "white",
    icon: <SiSocketdotio />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  vue: {
    title: "Vue.js",
    bg: "black",
    fg: "white",
    icon: <SiVuedotjs />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  sanity: {
    title: "Sanity",
    bg: "black",
    fg: "white",
    icon: <SiSanity />,
  },
  spline: {
    title: "Spline",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  gsap: {
    title: "GSAP",
    bg: "black",
    fg: "white",
    icon: "",
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
  supabase: {
    title: "Supabase",
    bg: "black",
    fg: "white",
    icon: <SiSupabase />,
  },
  // +
  vite: {
    title: "Vite",
    bg: "black",
    fg: "white",
    icon: <SiVite />,
  },
  openai: {
    title: "OpenAI",
    bg: "black",
    fg: "white",
    icon: <img src="assets/icons/openai-svgrepo-com_white.svg" alt="OpenAI"/>,
  },
  netlify: {
    title: "Netlify",
    bg: "black",
    fg: "white",
    icon: <SiNetlify/>,
  },
  html: {
    title: "HTML5",
    bg: "black",
    fg: "white",
    icon: <SiHtml5/>,
  },
  css: {
    title: "CSS3",
    bg: "black",
    fg: "white",
    icon: <SiCss3/>,
  },
  bootstrap: {
    title: "Bootstrap",
    bg: "black",
    fg: "white",
    icon: <SiBootstrap/>,
  },
  maven: {
    title: "Maven",
    bg: "black",
    fg: "white",
    icon: <SiApachemaven/>,
  },
  java: {
    title: "Java",
    bg: "black",
    fg: "white",
    icon: <img src="assets/icons/icons8-java.svg" alt="Java"/>,
  },
  cplusplus: {
    title: "C++",
    bg: "black",
    fg: "white",
    icon: <SiCplusplus/>,
  },
  arduino: {
    title: "Arduino",
    bg: "black",
    fg: "white",
    icon: <SiArduino/>,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  live: string;
  /** "web" = browser frame, "mobile" = phone badge, "both" = website + app */
  kind?: "web" | "mobile" | "both";
  /** one-line summary used on cards */
  blurb?: string;
  /** brand colour of the project, used for the card glow */
  accent?: string;
  /** shown in the Featured section on the home page */
  featured?: boolean;
  /** label for the live-link button (default "Visit") */
  liveLabel?: string;
  /** vertical or screen-recording video, shown in the reels */
  video?: string;
};
const projects: Project[] = [
  {
    id: "real-estate-agency",
    title: "Coastal Real Estate Agency",
    category: "Real estate website",
    kind: "web",
    live: "https://real-estate-agency-kohl-ten.vercel.app/",
    accent: "#6e8fa8",
    blurb: "Full-screen real estate website for a coastal home builder, with a cinematic scroll through each stage of a build.",
    src: "/works/realestate.webp",
    screenshots: ["/works/realestate-2.webp"],
    
    featured: true,
    skills: { frontend: [], backend: [] },
    content: "Full-screen real estate website for a coastal home builder, with a cinematic scroll through each stage of a build. Open the live site to try it yourself.",
  },
  {
    id: "fanta-product-site",
    title: "Fanta Product Concept",
    category: "Concept \u00b7 Product website",
    kind: "web",
    live: "https://fanta-web-bice.vercel.app/",
    accent: "#2d6bff",
    blurb: "Colourful soda product site with a flavour carousel, can sizes, quantity picker and add-to-cart.",
    src: "/works/fanta.webp",
    screenshots: ["/works/fanta-2.webp"],
    
    featured: true,
    skills: { frontend: [], backend: [] },
    content: "Colourful soda product site with a flavour carousel, can sizes, quantity picker and add-to-cart. Open the live site to try it yourself.",
  },
  {
    id: "animated-bicycle-shop",
    title: "Animated Bicycle Shop",
    category: "Animated shop website",
    kind: "web",
    live: "https://animated-bycicle-shop.vercel.app/",
    accent: "#d1242f",
    blurb: "Mountain bike shop where the bike rotates and reveals its details as you scroll.",
    src: "/works/bicycle.jpg",
    screenshots: [],
    video: "/works/bicycle.mp4",
    featured: true,
    skills: { frontend: [], backend: [] },
    content: "Mountain bike shop where the bike rotates and reveals its details as you scroll. Open the live site to try it yourself.",
  },
  {
    id: "perfume-shop",
    title: "Perfume Shop",
    category: "E-commerce website",
    kind: "web",
    live: "https://perfume-shop-phi-umber.vercel.app/",
    accent: "#7b6cc4",
    blurb: "Perfume store with a bold landing page, a mood-based fragrance gallery and a smooth, modern layout.",
    src: "/works/perfume.jpg",
    screenshots: [],
    video: "/works/perfume.mp4",
    featured: true,
    skills: { frontend: [], backend: [] },
    content: "Perfume store with a bold landing page, a mood-based fragrance gallery and a smooth, modern layout. Open the live site to try it yourself.",
  },
  {
    id: "sweet-mactreats-cakes",
    title: "Sweet Mac Treats Cakes",
    category: "Bakery website",
    kind: "web",
    live: "https://sweet-mactreats-cakes.vercel.app/",
    accent: "#e07a1f",
    blurb: "Cake and tart shop website with a colourful product grid and clear, appetising product pages.",
    src: "/works/bakery.jpg",
    screenshots: [],
    video: "/works/bakery.mp4",
    featured: true,
    skills: { frontend: [], backend: [] },
    content: "Cake and tart shop website with a colourful product grid and clear, appetising product pages. Open the live site to try it yourself.",
  },
  {
    id: "streetwear-clothing-shop",
    title: "Streetwear Clothing Shop",
    category: "E-commerce website",
    kind: "web",
    live: "https://e-commerce-clothing-shop-ochre.vercel.app/",
    accent: "#22c4c4",
    blurb: "Streetwear online store with large fashion imagery and a clean, fast shopping layout.",
    src: "/works/streetwear.jpg",
    screenshots: [],
    video: "/works/streetwear.mp4",
    featured: true,
    skills: { frontend: [], backend: [] },
    content: "Streetwear online store with large fashion imagery and a clean, fast shopping layout. Open the live site to try it yourself.",
  },
  {
    id: "scrolling-travel-agency",
    title: "Scrolling Travel Agency",
    category: "Travel website",
    kind: "web",
    live: "https://scrolling-traveling-agency.vercel.app/",
    accent: "#2b8fbf",
    blurb: "Travel agency website built around a smooth, story-style scroll.",
    src: "/works/travel.webp",
    screenshots: [],
    
    featured: false,
    skills: { frontend: [], backend: [] },
    content: "Travel agency website built around a smooth, story-style scroll. Open the live site to try it yourself.",
  },
  {
    id: "orla",
    title: "Orla Cinematic Site",
    category: "Landing page",
    kind: "web",
    live: "#",
    accent: "#3b4a6b",
    blurb: "Dark, cinematic brand landing page with smooth animation.",
    src: "/reels/orla.jpg",
    screenshots: [],
    video: "/reels/orla.mp4",
    featured: false,
    skills: { frontend: [], backend: [] },
    content: "Dark, cinematic brand landing page with smooth animation.",
  },
  {
    id: "food-scroll",
    title: "Two-Way Scroll Food Site",
    category: "Animated website",
    kind: "web",
    live: "#",
    accent: "#1f4fd8",
    blurb: "Food website that moves in two directions as you scroll.",
    src: "/reels/food-scroll.jpg",
    screenshots: [],
    video: "/reels/food-scroll.mp4",
    featured: false,
    skills: { frontend: [], backend: [] },
    content: "Food website that moves in two directions as you scroll.",
  },
  {
    id: "detailing",
    title: "Auto Detailing Site",
    category: "Landing page",
    kind: "web",
    live: "#",
    accent: "#c0392b",
    blurb: "Auto detailing landing page with a moving product showcase.",
    src: "/reels/detailing.jpg",
    screenshots: [],
    video: "/reels/detailing.mp4",
    featured: false,
    skills: { frontend: [], backend: [] },
    content: "Auto detailing landing page with a moving product showcase.",
  },
  {
    id: "configurator",
    title: "Car Configurator",
    category: "Interactive website",
    kind: "web",
    live: "#",
    accent: "#12c8d9",
    blurb: "Interactive car configurator with a live build summary.",
    src: "/reels/configurator.jpg",
    screenshots: [],
    video: "/reels/configurator.mp4",
    featured: false,
    skills: { frontend: [], backend: [] },
    content: "Interactive car configurator with a live build summary.",
  },
  {
    id: "chips",
    title: "Banana Chips Brand Site",
    category: "Brand website",
    kind: "web",
    live: "#",
    accent: "#e6b800",
    blurb: "Playful brand site for a banana chips product.",
    src: "/reels/chips.jpg",
    screenshots: [],
    video: "/reels/chips.mp4",
    featured: false,
    skills: { frontend: [], backend: [] },
    content: "Playful brand site for a banana chips product.",
  },
  {
    id: "matatu",
    title: "Matatu Customisation Game",
    category: "3D game",
    kind: "web",
    live: "#",
    accent: "#d6358a",
    blurb: "3D game where players customise their own matatu.",
    src: "/reels/matatu.jpg",
    screenshots: [],
    video: "/reels/matatu.mp4",
    featured: false,
    skills: { frontend: [], backend: [] },
    content: "3D game where players customise their own matatu.",
  },
  {
    id: "clothing",
    title: "Clothing Brand Store",
    category: "E-commerce website",
    kind: "web",
    live: "#",
    accent: "#8a8a8a",
    blurb: "Clothing brand store with a striking video-style intro.",
    src: "/reels/clothing.jpg",
    screenshots: [],
    video: "/reels/clothing.mp4",
    featured: false,
    skills: { frontend: [], backend: [] },
    content: "Clothing brand store with a striking video-style intro.",
  },
  {
    id: "equipment",
    title: "Equipment Rental App",
    category: "Mobile app",
    kind: "mobile",
    live: "#",
    accent: "#f2b705",
    blurb: "Mobile app for renting construction equipment.",
    src: "/reels/equipment.jpg",
    screenshots: [],
    video: "/reels/equipment.mp4",
    featured: false,
    skills: { frontend: [], backend: [] },
    content: "Mobile app for renting construction equipment.",
  },
  {
    id: "ticket",
    title: "Flight Ticket App",
    category: "Mobile app",
    kind: "mobile",
    live: "#",
    accent: "#222222",
    blurb: "Mobile app with an animated flight ticket screen.",
    src: "/reels/ticket.jpg",
    screenshots: [],
    video: "/reels/ticket.mp4",
    featured: false,
    skills: { frontend: [], backend: [] },
    content: "Mobile app with an animated flight ticket screen.",
  },
  {
    id: "sneakers",
    title: "Sneaker Showcase",
    category: "Product website",
    kind: "web",
    live: "#",
    accent: "#e8602c",
    blurb: "Sneaker showcase with a glass-shelf product display.",
    src: "/reels/sneakers.jpg",
    screenshots: [],
    video: "/reels/sneakers.mp4",
    featured: false,
    skills: { frontend: [], backend: [] },
    content: "Sneaker showcase with a glass-shelf product display.",
  },
  {
    id: "birthday",
    title: "Animated Birthday Page",
    category: "Creative website",
    kind: "web",
    live: "#",
    accent: "#e0457b",
    blurb: "A birthday page that grows an animated tree of hearts.",
    src: "/reels/birthday.jpg",
    screenshots: [],
    video: "/reels/birthday.mp4",
    featured: false,
    skills: { frontend: [], backend: [] },
    content: "A birthday page that grows an animated tree of hearts.",
  },
];
export default projects;
