import Link from "next/link";
import { ImageSlot, RichText } from "@/components/ui";
import { projectHref, projectLabel, type NumberedProject } from "@/lib/copy";
import { resolveImage } from "@/lib/images";

/** Photos only: diagrams and charts need the full project page to be readable. */
const isPhoto = (src: string) => /\.(jpe?g|webp|avif)(\?|$)/i.test(resolveImage(src) ?? "");

/**
 * One project on the home page: text on the left, a few photos on the right,
 * and a link to the full write-up on the project's own page.
 */
export function ProjectCard({ project }: { project: NumberedProject }) {
  const cover = project.cover && resolveImage(project.cover.src) ? project.cover : null;
  const extras = project.stages
    .flatMap((stage) => stage.images)
    .filter((image) => image.src !== cover?.src && isPhoto(image.src))
    .slice(0, cover ? 2 : 3);
  const pictures = [...(cover ? [cover] : []), ...extras];

  return (
    <article
      id={project.id}
      className="grid gap-10 border-t border-line py-16 first:border-t-0 [h2+&]:border-t-0 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] xl:gap-14 xl:py-20"
    >
      <div className="min-w-0">
        <p className="type-label flex items-center gap-3 text-dim">
          <span className="text-accent">{String(project.number).padStart(2, "0")}</span>
          <span className="h-px w-6 bg-line" aria-hidden />
          {projectLabel(project)}
        </p>
        <h3 className="type-card mt-3 text-ink">{project.title}</h3>
        <p className="type-meta mt-2 text-dim">{project.meta}</p>

        <p className="mt-6 max-w-[60ch] text-[15.5px] leading-[1.8] text-muted">
          <RichText text={project.result} />
        </p>

        {project.tools.length > 0 ? (
          <ul className="mt-6 flex max-w-[60ch] flex-wrap gap-1.5">
            {project.tools.map((tool) => (
              <li
                key={tool}
                className="border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tool}
              </li>
            ))}
          </ul>
        ) : null}

        <Link
          href={projectHref(project)}
          className="group mt-8 inline-flex items-center gap-2 font-serif text-base font-bold text-ink transition-colors hover:text-accent"
        >
          <span className="underline decoration-accent/50 decoration-1 underline-offset-[5px] transition-colors group-hover:decoration-accent">
            Read the full process
          </span>
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
            &rarr;
          </span>
        </Link>
      </div>

      {pictures.length > 0 ? (
        <Link
          href={projectHref(project)}
          aria-label={`${project.title}: open the full project`}
          className="grid min-w-0 grid-cols-2 gap-3 self-start"
        >
          {pictures.map((picture, index) => (
            <ImageSlot
              key={picture.src}
              src={picture.src}
              alt={picture.alt}
              ratio={index === 0 && pictures.length !== 2 ? "16 / 10" : "4 / 3"}
              sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
              className={
                index === 0 && pictures.length !== 2
                  ? "col-span-2 transition-opacity hover:opacity-90"
                  : "transition-opacity hover:opacity-90"
              }
            />
          ))}
        </Link>
      ) : null}
    </article>
  );
}
