import Image from "next/image";
import { RichText } from "@/components/ui";
import { resolveImage } from "@/lib/images";
import { getCopy, getProjects } from "@/lib/copy";

/** "IVY SOMIN YOON" reads as "Ivy Somin Yoon"; mixed-case headlines are kept as written. */
function titleCase(text: string) {
  if (text !== text.toUpperCase()) return text;
  return text.toLowerCase().replace(/\b\p{L}/gu, (letter) => letter.toUpperCase());
}

export function Hero() {
  const { hero } = getCopy();
  const count = getProjects().length;
  // Save a photo as public/images/profile.jpg (or .png) and it appears beside the intro.
  const headshot = "images/profile.jpg";
  const headshotUrl = resolveImage(headshot);

  return (
    <section
      id="top"
      className="flex min-h-[calc(100svh-4rem)] flex-col justify-center px-gutter py-20 sm:px-gutter-lg"
    >
      <div
        className={
          headshotUrl
            ? "mx-auto grid w-full max-w-content items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-20"
            : "mx-auto w-full max-w-content"
        }
      >
        {headshotUrl ? (
          <div className="relative aspect-[4/5] w-full max-w-[11rem] overflow-hidden border border-line bg-panel md:order-2 md:max-w-none">
            {/* Zoomed toward the face, since the photo is a half-length portrait. */}
            <Image
              src={headshotUrl}
              alt="Ivy Somin Yoon"
              fill
              priority
              sizes="(min-width: 1024px) 520px, (min-width: 768px) 420px, 260px"
              className="origin-[50%_28%] scale-[1.45] object-cover object-[50%_28%]"
            />
          </div>
        ) : null}
        <div className="min-w-0">
        {hero.role ? (
          <p className="type-label text-accent">{hero.role.split(" | ").join(" · ")}</p>
        ) : null}
        <h1 className="type-hero mt-5 text-ink">{titleCase(hero.headline)}</h1>
        {hero.tagline ? (
          <p className="mt-7 font-serif text-xl text-ink sm:text-2xl">{hero.tagline}</p>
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
      </div>
    </section>
  );
}
