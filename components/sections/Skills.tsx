import { site } from "@/content/site";

/** Tools and methods from the resume, in four groups. */
export function Skills() {
  return (
    <section id="skills" className="border-t border-line px-gutter py-20 sm:px-gutter-lg">
      <div className="mx-auto max-w-content">
        <h2 className="type-display text-ink">Skills</h2>
        <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {site.skills.map((group) => (
            <div key={group.title}>
              <p className="type-label mb-4 text-dim">{group.title}</p>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-line bg-panel px-3 py-1.5 text-[13.5px] text-ink"
                  >
                    {item}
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
