import Image from "next/image";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  highlighted?: boolean;
}

export default function ProjectCard({ project, highlighted = false }: ProjectCardProps) {
  return (
    <article className="h-full overflow-hidden rounded-[10px] bg-white shadow-card">
      <div className="relative aspect-[256/126]">
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(min-width: 1024px) 256px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-4 top-2 rounded bg-white px-3 py-1 text-[9px]">{project.badge}</span>
        <span className="absolute bottom-0 left-4 h-6 w-12 bg-white">
          <Image src={project.developerLogo} alt="" fill sizes="48px" className="object-contain p-1" />
        </span>
      </div>

      <div className="px-4 pb-3 pt-2">
        <h3 className="truncate text-base font-medium">{project.name}</h3>
        <p className="mt-1 text-xs text-gray-400">{project.location}</p>
        <p className="mt-1 text-base font-medium">
          {project.price} <span className="text-xs font-normal text-gray-400">Onwards</span>
        </p>
        <p className="text-[10px] text-gray-400">{project.config}</p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="text-[10px] text-gray-400">Possession: {project.possession}</p>
          <p className="rounded-full border border-green-600 px-2 text-[0.4rem] leading-4 text-green-700">
            Increment Score : {project.score}/10
          </p>
        </div>
        <button
          type="button"
          className={`mt-2 flex h-8 w-full items-center justify-between rounded-[3px] px-3 text-[11px] text-white transition-colors hover:bg-brand ${
            highlighted ? "bg-brand" : "bg-[#a3a3a3]"
          }`}
        >
          View Details <span aria-hidden className="text-base">→</span>
        </button>
      </div>
    </article>
  );
}
