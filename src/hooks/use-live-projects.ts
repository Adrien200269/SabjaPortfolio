"use client";

import { useCallback, useEffect, useState } from "react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

interface VercelRawProject {
  id?: string;
  name: string;
  framework?: string | null;
  description?: string;
  createdAt?: number;
  updatedAt?: number;
  targets?: {
    production?: {
      url?: string;
      alias?: string[];
    };
  };
  alias?: string[];
  latestDeployments?: Array<{
    url?: string;
    alias?: string[];
  }>;
  link?: {
    type?: string;
    repo?: string;
    org?: string;
  };
}

const EXCLUDED_NAMES = new Set([
  "adrien-personal",
  "adrien_personal",
  "adrien-potfolio",
  "sabjashrestha",
  "vite_react_shadcn_ts",
  "v0-javascript-css-landing-page",
  "adrien_personal-nextjs",
  "sabja-portfolio",
]);

function formatTitle(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getTech(framework?: string | null): string[] {
  const fw = (framework || "").toLowerCase();
  if (fw.includes("next")) return ["Next.js", "React", "TypeScript"];
  if (fw.includes("vite")) return ["Vite", "React", "TypeScript"];
  if (fw.includes("create-react-app")) return ["React", "Tailwind CSS"];
  if (fw.includes("svelte")) return ["Svelte", "JavaScript"];
  if (fw.includes("vue")) return ["Vue.js", "JavaScript"];
  if (fw.includes("astro")) return ["Astro", "Web"];
  return [framework ? formatTitle(framework) : "React", "Web"];
}

const ACCENTS = [
  "#E11D48",
  "#7C3AED",
  "#16A34A",
  "#C84B31",
  "#0284C7",
  "#D97706",
];

export function useLiveProjects() {
  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);
  const [loading, setLoading] = useState(false);
  const [lastSynced, setLastSynced] = useState<string>("");

  const syncProjects = useCallback(async () => {
    const token = process.env.NEXT_PUBLIC_VERCEL_TOKEN?.trim();
    if (!token) return;

    const teamId = process.env.NEXT_PUBLIC_VERCEL_TEAM_ID?.trim();
    const url = new URL("https://api.vercel.com/v9/projects");
    if (teamId) url.searchParams.set("teamId", teamId);
    url.searchParams.set("limit", "50");

    setLoading(true);
    try {
      const res = await fetch(url.toString(), {
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) return;
      const data = await res.json();
      const raw: VercelRawProject[] = data.projects || [];

      const curatedMap = new Map<string, ProjectItem>();
      PROJECTS.forEach((p) => {
        curatedMap.set(p.title.toLowerCase().replace(/[\s_-]+/g, ""), p);
        curatedMap.set(p.id.toLowerCase().replace(/[\s_-]+/g, ""), p);
      });

      const mapped: ProjectItem[] = raw
        .filter((p) => !EXCLUDED_NAMES.has(p.name.toLowerCase()))
        .sort(
          (a, b) =>
            (b.updatedAt || b.createdAt || 0) -
            (a.updatedAt || a.createdAt || 0)
        )
        .map((p, idx) => {
          const key = p.name.toLowerCase().replace(/[\s_-]+/g, "");
          const match = curatedMap.get(key);

          let liveUrl = "";
          if (p.targets?.production?.alias?.[0]) {
            liveUrl = `https://${p.targets.production.alias[0]}`;
          } else if (p.alias?.[0]) {
            liveUrl = `https://${p.alias[0]}`;
          } else if (p.targets?.production?.url) {
            liveUrl = p.targets.production.url.startsWith("http")
              ? p.targets.production.url
              : `https://${p.targets.production.url}`;
          } else if (p.latestDeployments?.[0]?.alias?.[0]) {
            liveUrl = `https://${p.latestDeployments[0].alias[0]}`;
          } else {
            liveUrl = `https://${p.name}.vercel.app`;
          }

          const githubUrl =
            p.link?.type === "github" && p.link.repo
              ? `https://github.com/${p.link.org || "Adrien200269"}/${p.link.repo}`
              : `https://github.com/Adrien200269/${p.name}`;

          const fwLabel = p.framework ? formatTitle(p.framework) : "Web";
          const year = p.updatedAt
            ? String(new Date(p.updatedAt).getFullYear())
            : "2026";

          return {
            id: p.id || p.name,
            title: match?.title || formatTitle(p.name),
            framework: match?.framework || fwLabel,
            description:
              match?.description ||
              p.description ||
              `Modern application built with ${fwLabel} and continuously deployed on Vercel.`,
            liveUrl: match?.liveUrl || liveUrl,
            githubUrl: match?.githubUrl || githubUrl,
            tech: match?.tech || getTech(p.framework),
            accent: match?.accent || ACCENTS[idx % ACCENTS.length],
            year,
          };
        });

      if (mapped.length > 0) {
        setProjects(mapped);
        setLastSynced(
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })
        );
      }
    } catch {
      // Fallback silently to curated PROJECTS
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initial = setTimeout(() => {
      void syncProjects();
    }, 0);

    const onFocus = () => void syncProjects();
    const onVisibility = () => {
      if (document.visibilityState === "visible") void syncProjects();
    };

    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    const interval = setInterval(() => void syncProjects(), 60_000);

    return () => {
      clearTimeout(initial);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
      clearInterval(interval);
    };
  }, [syncProjects]);

  return { projects, loading, lastSynced, refresh: syncProjects };
}
