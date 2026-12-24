"use client"; 

import { useState } from "react";
import ProjectCard from "@/components/ui/ProjectCard";
import { projectFilters } from "@/lib/data";
import type { Project, ProjectFilterKey } from "@/types";

export default function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ProjectFilterKey>("newest");
  const visible = projects.filter((p) => p.categories.includes(active));

  return (
    <>
      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-base text-brand">Feature Projects</p>
          <h2 className="text-xl font-medium sm:text-2xl">
            Featured Project in Gurgaon <span aria-hidden className="text-base text-brand">▼</span>
          </h2>
          <p className="text-xs text-gray-400">Curated opportunities matching your search.</p>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-1 lg:gap-[21px]">
          {projectFilters.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={active === key}
              onClick={() => setActive(key)}
              className={`h-[30px] shrink-0 rounded-[3px] border px-3 text-[10px] ${
                active === key ? "border-brand bg-brand text-white" : "border-gray-200"
              }`}
            >
              {label}
            </button>
          ))}
          <a href="#" className="shrink-0 text-[13px] text-brand">
            View All Projects <span aria-hidden className="ml-2">→</span>
          </a>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-sm text-gray-500">No projects in this category yet.</p>
      ) : (
        <ul className="grid gap-[25px] sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((project, index) => (
            <li key={project.id}>
              <ProjectCard project={project} highlighted={index === 0} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
