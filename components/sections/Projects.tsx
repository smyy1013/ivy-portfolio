import Link from "next/link";
import { ProjectCard } from "@/components/project/ProjectCard";
import { getCopy, getProjects } from "@/lib/copy";

export function Projects() {
  const { work } = getCopy();
  const projects = getProjects();

  return (
    <section id="work" aria-label={work.title} className="px-gutter sm:px-gutter-lg">
      <div className="mx-auto max-w-content">
        {/* Index: every project at a glance, grouped, each a jump link. */}
        <nav
          aria-label="Project index"
          className="grid gap-x-10 gap-y-8 border-y border-line py-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {work.groups.map((group) => (
            <div key={group.title}>
              <p className="type-label mb-3 text-dim">{group.title}</p>
              <ul className="space-y-1.5">
                {projects
                  .filter((project) => project.group === group.title)
                  .map((project) => (
                    <li key={project.id}>
                      <Link
                        href={`#${project.id}`}
                        className="group flex gap-3 text-[14px] leading-snug text-muted transition-colors hover:text-ink"
                      >
                        <span className="w-5 shrink-0 pt-px font-mono text-[11px] text-dim group-hover:text-accent">
                          {String(project.number).padStart(2, "0")}
                        </span>
                        <span>{project.title}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </nav>

        {work.groups.map((group, index) => (
          <div key={group.title} className={index === 0 ? "pt-14" : "border-t border-line pt-14"}>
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
