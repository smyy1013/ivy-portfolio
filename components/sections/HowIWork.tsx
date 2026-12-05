import { ImageSlot, RichText } from "@/components/ui";
import { getCopy } from "@/lib/copy";

export function HowIWork() {
  const { how } = getCopy();

  return (
    <section id="how" className="border-t border-line px-gutter py-20 sm:px-gutter-lg lg:py-section">
      <div className="mx-auto max-w-content">
        <h2 className="type-display text-ink">{how.title}</h2>

        <div className="mt-12 grid gap-16 lg:grid-cols-2 lg:gap-14">
          {how.stories.map((story) => (
            <article key={story.title} className="min-w-0">
              {story.image ? (
                <ImageSlot
                  src={story.image.src}
                  alt={story.image.alt}
                  ratio="16 / 10"
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="mb-7 rounded-md"
                />
              ) : null}
              <h3 className="type-heading mb-4 text-ink">{story.title}</h3>
              {story.paragraphs.map((paragraph) =>
                paragraph.quote ? (
                  <p
                    key={paragraph.text}
                    className="mb-4 border-l-2 border-ink pl-4 font-serif text-lg italic text-ink"
                  >
                    <RichText text={paragraph.text} />
                  </p>
                ) : (
                  <p key={paragraph.text} className="mb-4 text-[15px] leading-[1.8] text-muted">
                    <RichText text={paragraph.text} />
                  </p>
                ),
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
