import Image from "next/image";
import Link from "next/link";
import { projectHref, projectLabel, type NumberedProject } from "@/lib/copy";
import { resolveImage } from "@/lib/images";

/** "[sand dispensing](/projects/...)" reads as "sand dispensing" inside a card. */
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/==([^=]+)==/g, "$1");

/**
 * One project on the home page: a small photo, the title and the result in
 * a compact card, so every project fits within a scroll or two. The whole
 * card opens the full write-up.
 */
export function ProjectCard({
  project,
  showOrg = true,
  showMeta = true,
}: {
  project: NumberedProject;
  /** Off under a company heading, where the company is already named. */
  showOrg?: boolean;
  /** Off for internships, where the company column already gives the role and dates. */
  showMeta?: boolean;
}) {
  const cover = project.cover ? resolveImage(project.cover.src) : null;

  return (
    <article id={project.id} className="min-w-0">
      <Link
        href={projectHref(project)}
        className="group flex h-full gap-4"
      >
        <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden bg-panel sm:w-32">
          {cover ? (
            <Image
              src={cover}
              alt={project.cover?.alt ?? ""}
              fill
              sizes="(min-width: 640px) 128px, 96px"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : null}
        </div>

        <div className="min-w-0 flex-1">
          <p className="type-label flex items-center gap-2 text-[10px] text-dim">
            <span className="shrink-0 text-accent">{String(project.number).padStart(2, "0")}</span>
            {showOrg ? <span className="truncate">{projectLabel(project)}</span> : null}
          </p>
          <h3 className="mt-1.5 font-serif text-[1.2rem] font-bold leading-snug text-ink transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          {showMeta ? <p className="mt-0.5 text-[12px] text-dim">{project.meta}</p> : null}
          <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-muted">
            {plain(project.result)}
          </p>
        </div>
      </Link>
    </article>
  );
}
