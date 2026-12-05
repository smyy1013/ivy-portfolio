import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProcessStage, isUnwritten } from "@/components/project/ProcessStage";
import { ImageSlot, RichText } from "@/components/ui";
import { site } from "@/content/site";
import { getProjects, projectHref, projectLabel } from "@/lib/copy";
import { resolveImage } from "@/lib/images";

// One static page per project in content/copy.md.
export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjects().find((item) => item.id === slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${site.name}`,
    description: project.result,
  };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  // The header renders at once; the project itself resolves from the address.
  return (
    <>
      <Suspense fallback={<main className="min-h-svh" />}>
        <ProjectContent params={params} />
      </Suspense>
    </>
  );
}

async function ProjectContent({
  params,
}: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const projects = getProjects();
  const index = projects.findIndex((item) => item.id === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const stages = project.stages.filter(
    (stage) => site.showEmptySlots || !isUnwritten(stage.text),
  );
  const showCover = Boolean(
    project.cover && (resolveImage(project.cover.src) || site.showEmptySlots),
  );

  return (
    <main className="mx-auto max-w-content px-gutter pb-24 pt-10 sm:px-gutter-lg lg:pt-16">
      <Link
        href={`/#${project.id}`}
        className="inline-flex items-center gap-2 text-sm text-dim transition-colors hover:text-ink"
      >
        <span aria-hidden>&larr;</span> All projects
      </Link>

      <header className="mt-10 pb-12">
        <p className="type-label text-dim">
          {projectLabel(project)}
        </p>
        <h1 className="type-title mt-4 text-ink">{project.title}</h1>
        <p className="mt-4 text-sm text-dim">{project.meta}</p>
        <p className="mt-8 max-w-[64ch] text-lg leading-[1.75] text-muted">
          <RichText text={project.result} />
        </p>
        {project.tools.length > 0 ? (
          <ul className="mt-6 flex max-w-[80ch] flex-wrap gap-1.5">
            {project.tools.map((tool) => (
              <li key={tool} className="rounded-full border border-line px-2.5 py-0.5 text-[12px] text-muted">
                {tool}
              </li>
            ))}
          </ul>
        ) : null}

        {showCover && project.cover ? (
          <ImageSlot
            src={project.cover.src}
            alt={project.cover.alt}
            ratio="16 / 10"
            priority
            original
            sizes="(min-width: 768px) 600px, 100vw"
            className="mt-12 max-w-[600px]"
          />
        ) : null}
      </header>

      <ol>
        {stages.map((stage, stageIndex) => (
          <ProcessStage key={stage.label + stageIndex} stage={stage} />
        ))}
      </ol>

      <nav
        aria-label="More projects"
        className="mt-6 flex flex-col justify-between gap-6 border-t border-line pt-10 sm:flex-row"
      >
        {previous ? (
          <Link href={projectHref(previous)} className="group">
            <div className="text-sm text-dim">&larr; Previous</div>
            <div className="mt-1 font-serif text-xl text-ink underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">
              {previous.title}
            </div>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={projectHref(next)} className="group sm:text-right">
            <div className="text-sm text-dim">Next &rarr;</div>
            <div className="mt-1 font-serif text-xl text-ink underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">
              {next.title}
            </div>
          </Link>
        ) : null}
      </nav>
    </main>
  );
}
