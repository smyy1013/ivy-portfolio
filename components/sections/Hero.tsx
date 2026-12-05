import { RichText } from "@/components/ui";
import { getCopy } from "@/lib/copy";

/** "IVY SOMIN YOON" reads as "Ivy Somin Yoon"; mixed-case headlines are kept as written. */
function titleCase(text: string) {
  if (text !== text.toUpperCase()) return text;
  return text.toLowerCase().replace(/\b\p{L}/gu, (letter) => letter.toUpperCase());
}

export function Hero() {
  const { hero } = getCopy();

  return (
    <section
      id="top"
      className="flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center px-gutter py-20 text-center sm:px-gutter-lg lg:min-h-svh"
    >
      <h1 className="type-hero text-ink">{titleCase(hero.headline)}</h1>
      {hero.role ? (
        <p className="type-label mt-5 text-accent">
          {hero.role.split(" | ").join(" · ")}
        </p>
      ) : null}
      {hero.tagline ? (
        <p className="mt-10 font-serif text-xl italic text-ink sm:text-2xl">{hero.tagline}</p>
      ) : null}
      {hero.subtitle ? (
        <p className="mx-auto mt-6 max-w-[62ch] text-[15px] leading-[1.8] text-muted">
          <RichText text={hero.subtitle} />
        </p>
      ) : null}

      <a
        href="#work"
        className="type-label mt-16 flex flex-col items-center gap-2 text-dim transition-colors hover:text-accent"
      >
        Scroll to see projects
        <svg width="12" height="16" viewBox="0 0 12 16" fill="none" aria-hidden className="animate-bounce">
          <path d="M6 1v13M1 9l5 5 5-5" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </a>
    </section>
  );
}
