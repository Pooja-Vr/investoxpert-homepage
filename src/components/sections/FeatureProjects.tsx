import ProjectExplorer from "@/components/sections/ProjectExplorer";
import { projects } from "@/lib/data";

// Server Component: gets the data and passes it to the interactive part.
export default function FeaturedProjects() {
  return (
    <section className="px-4 py-14 lg:py-[104px]">
      <div className="mx-auto max-w-[1099px]">
        <ProjectExplorer projects={projects} />
      </div>
    </section>
  );
}