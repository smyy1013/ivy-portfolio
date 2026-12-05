import { ProjectCard } from "@/components/project/ProjectCard";
import { getCopy, getProjects } from "@/lib/copy";

export function Projects() {
  const { work } = getCopy();
  const projects = getProjects();

  return (
    <section id="work" aria-label={work.title} className="px-gutter sm:px-gutter-lg">
      <div className="mx-auto max-w-content">
        {work.groups.map((group) => (
          <div key={group.title} className="border-t border-line pt-14 first:border-t-0">
            <h2 className="type-label text-dim">{group.title}</h2>
            {projects
              .filter((project) => project.group === group.title)
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
        ))}
      </div>
    </section>
  );
}
