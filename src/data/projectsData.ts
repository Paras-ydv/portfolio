import type { ComponentType } from "react";
import { Network, Search, Radio, Sparkles, MousePointerClick } from "lucide-react";
import {
  SiNextdotjs,
  SiTypescript,
  SiReact,
  SiThreedotjs,
  SiLangchain,
  SiNodedotjs,
  SiTailwindcss,
  SiGithub,
  SiFastapi,
  SiRedis,
  SiPython,
  SiKotlin,
  SiAndroid,
  SiJetpackcompose,
  SiEclipsemosquitto,
  SiSupabase,
  SiDatabricks,
  SiPostgresql,
  SiDocker,
  SiGrafana,
  SiPrometheus,
  SiScikitlearn,
  SiQdrant,
  SiGooglechrome,
  SiGradle,
  SiJunit5,
  SiCplusplus,
  SiApple,
  SiHomebrew,
  SiGnubash,
} from "react-icons/si";

export type TechIcon = ComponentType<{ className?: string }>;
export type TechKey =
  | "next" | "ts" | "react" | "three" | "langchain" | "langgraph" | "rag"
  | "node" | "tailwind" | "github" | "fastapi" | "redis" | "python"
  | "kotlin" | "android" | "compose" | "mqtt" | "supabase" | "databricks"
  | "postgres" | "docker" | "grafana" | "prometheus" | "sklearn" | "qdrant"
  | "chrome" | "gradle" | "junit" | "playwright" | "websockets" | "llm"
  | "cpp" | "macos" | "homebrew" | "shell";

export type TechItem = TechKey | { label: string; tooltip?: string; };

export type ProjectStatus = "live" | "building" | "research" | "archived";

export interface Project {
  slug: string;
  title: string;
  imageTitle: string;
  src: string;
  lightModeSrc?: string;
  description: string;
  tech: TechItem[];
  github: string;
  /** Omit when there is nothing working to link to. */
  live?: string;
  /**
   * A demo reel for the detail page, shown in place of `src`. It carries a
   * voice-over, so it is never autoplayed - `src` becomes its poster frame.
   */
  video?: string;
  status: ProjectStatus;
  starsText?: string;
  backgroundImage?: string;
  hasPin: boolean;
}

export const iconMap: Record<TechKey, TechIcon> = {
  next: SiNextdotjs, ts: SiTypescript, react: SiReact, three: SiThreedotjs,
  langchain: SiLangchain, langgraph: Network, rag: Search, node: SiNodedotjs,
  tailwind: SiTailwindcss, github: SiGithub, fastapi: SiFastapi, redis: SiRedis,
  python: SiPython, kotlin: SiKotlin, android: SiAndroid, compose: SiJetpackcompose,
  mqtt: SiEclipsemosquitto, supabase: SiSupabase, databricks: SiDatabricks,
  postgres: SiPostgresql, docker: SiDocker, grafana: SiGrafana, prometheus: SiPrometheus,
  sklearn: SiScikitlearn, qdrant: SiQdrant, chrome: SiGooglechrome, gradle: SiGradle,
  junit: SiJunit5, playwright: MousePointerClick, websockets: Radio, llm: Sparkles,
  cpp: SiCplusplus, macos: SiApple, homebrew: SiHomebrew, shell: SiGnubash,
};

export const techNames: Record<TechKey, string> = {
  next: "Next.js", ts: "TypeScript", react: "React", three: "Three.js",
  langchain: "LangChain", langgraph: "LangGraph", rag: "RAG", node: "Node.js",
  tailwind: "Tailwind CSS", github: "GitHub API", fastapi: "FastAPI", redis: "Redis",
  python: "Python", kotlin: "Kotlin", android: "Android", compose: "Jetpack Compose",
  mqtt: "MQTT", supabase: "Supabase", databricks: "Databricks", postgres: "PostgreSQL",
  docker: "Docker", grafana: "Grafana", prometheus: "Prometheus", sklearn: "scikit-learn",
  qdrant: "Qdrant", chrome: "Chrome Extension", gradle: "Gradle", junit: "JUnit",
  playwright: "Playwright", websockets: "WebSockets", llm: "LLM",
  cpp: "C++", macos: "macOS", homebrew: "Homebrew", shell: "Shell",
};

export const projectsData: Project[] = [
  {
    slug: "resourcehive",
    title: "ResourceHive",
    imageTitle: "Resources worth your time, hand-picked.",
    src: "/project-image/resourcehive.webp",
    description: "Search for the best system design resources and you get SEO. ResourceHive is the opposite: 180+ resources across 15 shelves - DSA, CS core, system design, AI engineering, security - each one hand-picked because somebody actually used it, and ranked on its shelf by Hive score. Suggest one by tagging @resourcehivebot on X.",
    tech: ["next", "react", "ts", "tailwind"],
    video: "/project-video/resourcehive.mp4",
    github: "",
    live: "https://resourcehive.dev",
    status: "live",
    backgroundImage: "/project-hover-resourcehive.webp",
    hasPin: true,
  },
  {
    slug: "olderr",
    title: "Olderr",
    imageTitle: "Which came first?",
    src: "/project-image/olderr.webp",
    description: "Two cards, one question: which came first? In Endless a single wrong tap ends the run, and the pairs get closer together as the streak grows. Plain HTML, CSS and JS - no framework and no build step for the app itself, just a data pipeline that validates every pair before it ships.",
    tech: [{ label: "Vanilla JS" }, { label: "Cloudflare Pages" }, { label: "Cloudflare D1" }],
    github: "",
    live: "https://olderr.pages.dev",
    status: "live",
    backgroundImage: "/project-hover-olderr.webp",
    hasPin: true,
  },
  {
    slug: "haul",
    title: "Haul",
    imageTitle: "Send huge files straight to anyone",
    src: "/project-image/haul.webp",
    description: "Sending an 8 GB video meant slow uploads, dropped connections and forced signups. Haul skips the upload entirely: files go browser to browser over WebRTC, and when a network blocks that the same bytes take an encrypted relay. No account, nothing stored on a server.",
    tech: ["ts", { label: "WebRTC" }, { label: "Cloudflare Pages" }, { label: "Vite" }],
    github: "https://github.com/Paras-ydv/bighaul",
    live: "https://bighaul.pages.dev",
    status: "live",
    backgroundImage: "/project-hover-haul.webp",
    hasPin: true,
  },
  {
    slug: "drop-the-lore",
    title: "Drop the Lore",
    imageTitle: "Everyone has lore",
    src: "/project-image/lore.webp",
    description: "Anonymous stories, posted without a sign-up, then voted real or cap and put on trial in Lore Court. Built as a supermarket tabloid - newsprint, a red nameplate, condensed headlines. Pages Functions over D1 with full-text search, and a Lore Map pinned from a bundled city list so no geocoder is ever called.",
    tech: [{ label: "Cloudflare D1" }, { label: "Pages Functions" }, { label: "SQLite FTS5" }, { label: "Vanilla JS" }],
    github: "",
    live: "https://drop-the-lore.pages.dev",
    status: "live",
    backgroundImage: "/project-hover-lore.webp",
    hasPin: false,
  },
  {
    slug: "cp-mac",
    title: "cp-mac",
    imageTitle: "Same code. Now it runs.",
    src: "/project-image/cp-mac.webp",
    description: "On macOS, g++ is really Apple Clang, so competitive programming code that passes every judge fails locally. cp-mac makes bits/stdc++.h, pb_ds, rope and __gcd work under Apple Clang - plus a judge-size stack for deep recursion - in one install, with no GCC and no editor reconfiguration.",
    tech: ["cpp", "macos", "homebrew", "shell"],
    video: "/project-video/cp-mac.mp4",
    github: "https://github.com/Paras-ydv/cp-mac",
    status: "live",
    backgroundImage: "/project-hover-cp-mac.webp",
    hasPin: true,
  },
  {
    slug: "testpilot-ai",
    title: "TestPilot AI",
    imageTitle: "Agent Dashboard",
    src: "/project-image/testpilot-ui.png",
    description: "An autonomous agent that explores a running web app, decides what to do next from live runtime behaviour, and reports what broke — with no pre-written test scripts.",
    tech: ["ts", "langgraph", "playwright", "qdrant", "node"],
    github: "https://github.com/Paras-ydv/TestPilot_AI",
    live: "",
    status: "live",
    backgroundImage: "/project-hover-testpilot-ai.webp",
    hasPin: true,
  },
  {
    slug: "campusquest",
    title: "CampusQuest",
    imageTitle: "Campus Engine",
    src: "/project-image/campusquest-ui.png",
    description: "Databricks Hackathon finalist. A campus career engine with a what-if skill simulator, quests and XP, gap-based people matching, and Ask Genie over campus data. The Databricks workspace was decommissioned after the event, so the demo is offline and the code is the record.",
    tech: ["next", "supabase", "databricks", "ts", "postgres"],
    github: "https://github.com/Paras-ydv/CampusQuest",
    status: "archived",
    backgroundImage: "/project-hover-campusquest.webp",
    hasPin: true,
  },
  {
    slug: "wifi-rtt",
    title: "Wi-Fi RTT Ranging",
    imageTitle: "Ranging App",
    src: "/project-image/wifirtt-devices.png",
    description: "The Samsung PRISM research app behind 600+ labelled measurements — Wi-Fi Aware and IEEE 802.11mc ranging, feeding a model that hit MAE 0.443 m and 87% within 1 m.",
    tech: ["kotlin", "compose", "python", "sklearn", "fastapi"],
    github: "https://github.com/Paras-ydv/wifi_rtt_measurement",
    live: "",
    status: "research",
    backgroundImage: "/project-hover-wifi-rtt.webp",
    hasPin: false,
  },
  {
    slug: "unslop",
    title: "Unslop",
    imageTitle: "Feed Scoring",
    src: "/project-image/unslop-card.png",
    description: "A Chrome extension that flags low-value and AI-slop posts in your LinkedIn feed in real time, scored on-device. No post ever leaves the browser.",
    tech: ["ts", "chrome", "node"],
    github: "https://github.com/Paras-ydv/Unslop",
    live: "",
    status: "building",
    backgroundImage: "/project-hover-unslop.webp",
    hasPin: false,
  },
];
