import { site } from "@/content/site";
import { skillIcons } from "@/lib/skill-icons";

function Icon({ name }: { name: string }) {
  const icon = skillIcons[name];
  if (!icon) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[18px] w-[18px] shrink-0 text-ink"
      fill={icon.stroke ? "none" : "currentColor"}
      stroke={icon.stroke ? "currentColor" : undefined}
      strokeWidth={icon.stroke ? 1.6 : undefined}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icon.d} />
    </svg>
  );
}

/** Tools and methods from the resume, in four groups, each with its program logo or a small glyph. */
export function Skills() {
  return (
    <section id="skills" className="border-t border-line px-gutter py-20 sm:px-gutter-lg">
      <div className="mx-auto max-w-content">
        <h2 className="type-display text-ink">Skills</h2>
        <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {site.skills.map((group) => (
            <div key={group.title}>
              <p className="type-label mb-4 flex items-center gap-3 text-accent">
                {group.title}
                <span className="h-px flex-1 bg-line" />
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[14px] text-ink">
                    <Icon name={item} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
