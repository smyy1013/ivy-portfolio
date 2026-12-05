import Image from "next/image";
import { ProjectCard } from "@/components/project/ProjectCard";
import { site } from "@/content/site";
import { getCopy, getProjects, type NumberedProject } from "@/lib/copy";

/** Splits a group's projects by company or team, keeping page order. */
function byOrg(items: NumberedProject[]) {
  const names = Array.from(new Set(items.map((item) => item.org ?? "")));
  return names.map((org) => ({
    org: org || null,
    items: items.filter((item) => (item.org ?? "") === org),
  }));
}

/** Left column: the company or team, its logo, and for internships the shared role and dates. */
function Org({ org, meta }: { org: string | null; meta?: string }) {
  const logo = org ? site.logos[org] : undefined;
  return (
    <div className="mb-3 md:sticky md:top-24 md:mb-0 md:self-start">
      <div className="flex items-center gap-2 md:block">
        {logo ? (
          <Image
            src={logo}
            alt=""
            width={96}
            height={96}
            className={org === "Koine Adaptive" ? "h-5 w-auto md:mb-2 dark:invert" : "h-5 w-auto md:mb-2"}
            unoptimized
          />
        ) : null}
        <p className="text-[13px] font-semibold leading-snug text-ink">
          {org ? org.replace(/ Corporation$/, "") : "Independent"}
        </p>
      </div>
      {meta ? (
        <p className="mt-1 text-[12px] leading-snug text-dim md:leading-relaxed">
          {meta.split(" · ").map((part, i) => (
            <span key={i} className="block">
              {part}
            </span>
          ))}
        </p>
      ) : null}
    </div>
  );
}

export function Projects() {
  const { work } = getCopy();
  const projects = getProjects();

  return (
    <section id="work" aria-label={work.title} className="px-gutter pb-20 sm:px-gutter-lg">
      <div className="mx-auto max-w-content space-y-12 pt-10">
        {work.groups.map((group) => {
          const intern = /intern/i.test(group.title);
          return (
            <div key={group.title}>
              <h2 className="type-label mb-3 flex items-center gap-3 text-dim">
                <span className="text-accent">{group.title}</span>
                <span className="h-px flex-1 bg-line" />
              </h2>
              {byOrg(projects.filter((project) => project.group === group.title)).map((org) => (
                <div
                  key={org.org ?? "none"}
                  className="grid border-b border-line py-5 last:border-b-0 md:py-6 md:grid-cols-[9.5rem_1fr] md:gap-x-10"
                >
                  <Org org={org.org} meta={intern ? org.items[0]?.meta : undefined} />
                  <div className="divide-y divide-line">
                    {org.items.map((project) => (
                      <div key={project.id} className="py-4 first:pt-0 last:pb-0">
                        <ProjectCard project={project} showOrg={false} showMeta={!intern} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
