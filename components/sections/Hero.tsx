import { RichText } from "@/components/ui";
import { getCopy, getProjects } from "@/lib/copy";

/** "IVY SOMIN YOON" reads as "Ivy Somin Yoon"; mixed-case headlines are kept as written. */
function titleCase(text: string) {
  if (text !== text.toUpperCase()) return text;
  return text.toLowerCase().replace(/\b\p{L}/gu, (letter) => letter.toUpperCase());
}

export function Hero() {
  const { hero } = getCopy();
  const count = getProjects().length;

  return (
    <section
      id="top"
      className="flex min-h-[calc(100svh-4rem)] flex-col justify-center px-gutter py-20 sm:px-gutter-lg"
    >
      <div className="mx-auto w-full max-w-content">
        {hero.role ? (
          <p className="type-label text-accent">{hero.role.split(" | ").join(" · ")}</p>
        ) : null}
        <h1 className="type-hero mt-5 text-ink">{titleCase(hero.headline)}</h1>
        {hero.tagline ? (
          <p className="mt-7 text-lg font-medium text-ink sm:text-xl">{hero.tagline}</p>
        ) : null}
        {hero.subtitle ? (
          <p className="mt-5 max-w-[62ch] text-[15.5px] leading-[1.8] text-muted">
            <RichText text={hero.subtitle} />
          </p>
        ) : null}

        <a
          href="#work"
          className="type-label mt-14 inline-flex items-center gap-3 text-dim transition-colors hover:text-accent"
        >
          <span className="h-px w-10 bg-current" aria-hidden />
          {String(count).padStart(2, "0")} projects below
        </a>
      </div>
    </section>
  );
}
