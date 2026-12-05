import Image from "next/image";
import { ProjectCard } from "@/components/project/ProjectCard";
import { site } from "@/content/site";
import { getCopy, getProjects, type NumberedProject } from "@/lib/copy";

/** Splits the internship list by company; other groups stay as one list. */
function companies(items: NumberedProject[], group: string) {
  if (!/intern|startup/i.test(group)) return [{ org: null as string | null, items }];
  const names = Array.from(new Set(items.map((item) => item.org ?? "")));
  return names.map((org) => ({
    org: org || null,
    items: items.filter((item) => (item.org ?? "") === org),
  }));
}

/** Company name with its logo, above that company's internship projects. */
function Company({ org }: { org: string }) {
  const logo = site.logos[org];
  return (
    <div className="mb-1 flex items-center gap-2.5">
      {logo ? (
        <Image src={logo} alt="" width={96} height={96} className="h-6 w-auto" unoptimized />
      ) : null}
      <span className="text-[15px] font-semibold tracking-tight text-ink">{org.replace(/ Corporation$/, "")}</span>
    </div>
  );
}

export function Projects() {
  const { work } = getCopy();
  const projects = getProjects();

  return (
    <section id="work" aria-label={work.title} className="px-gutter pb-20 sm:px-gutter-lg">
      <div className="mx-auto max-w-content space-y-10 border-t border-line pt-10">
        {work.groups.map((group) => (
          <div key={group.title}>
            <h2 className="mb-5 font-serif text-[1.6rem] font-bold leading-tight text-ink">{group.title}</h2>
            <div className="space-y-6">
              {companies(
                projects.filter((project) => project.group === group.title),
                group.title,
              ).map((company) => (
                <div key={company.org ?? "all"}>
                  {company.org ? <Company org={company.org} /> : null}
                  <div className="grid gap-x-10 md:grid-cols-2">
                    {company.items.map((project) => (
                      <ProjectCard key={project.id} project={project} showOrg={!company.org} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
