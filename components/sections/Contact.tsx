import { RichText } from "@/components/ui";
import { site } from "@/content/site";
import { getCopy } from "@/lib/copy";

export function Contact() {
  const { contact } = getCopy();
  const linkedinLabel = site.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const row = "group flex items-baseline justify-between gap-6 border-t border-line py-4 transition-colors";

  return (
    <section
      id="contact"
      aria-label={contact.title}
      className="border-t border-line px-gutter pb-12 pt-20 sm:px-gutter-lg lg:pt-section"
    >
      <div className="mx-auto max-w-content">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <p className="type-label text-dim">Contact</p>
            <h2 className="type-title mt-4 text-ink">{contact.headline}</h2>
            {contact.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-6 max-w-[56ch] text-[15px] leading-[1.8] text-muted">
                <RichText text={paragraph} />
              </p>
            ))}
          </div>

          <div className="self-end border-b border-line">
            <a href={`mailto:${site.email}`} className={row}>
              <span className="type-label text-dim">Email</span>
              <span className="text-ink transition-colors group-hover:text-accent">{site.email}</span>
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className={row}>
              <span className="type-label text-dim">LinkedIn</span>
              <span className="text-ink transition-colors group-hover:text-accent">{linkedinLabel}</span>
            </a>
            <a href={site.resumeHref} target="_blank" rel="noreferrer" className={row}>
              <span className="type-label text-dim">Resume</span>
              <span className="text-ink transition-colors group-hover:text-accent">PDF &darr;</span>
            </a>
          </div>
        </div>

        <footer className="type-label mt-24 flex items-center justify-between gap-4 text-dim">
          <span>&copy; 2026 {site.name}</span>
          <a href="#top" className="transition-colors hover:text-ink">
            Back to top &uarr;
          </a>
        </footer>
      </div>
    </section>
  );
}
