import { Fragment } from "react";

const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;
const MARK = /^==([^=]+)==$/;

/** Keywords get a soft color highlight instead of an underline. */
const highlight =
  "rounded-[3px] bg-accent/12 px-1 py-px text-ink [box-decoration-break:clone] dark:bg-accent/15";

/**
 * Renders copy text. [text](url) becomes a highlighted link, and ==text== a
 * highlighted keyword without a link. Unfinished placeholders such as
 * "[to add: ...]" are highlighted so they are not published by accident.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\[[^\]]+\]|==[^=]+==)/g);
  return (
    <>
      {parts.map((part, index) => {
        const link = part.match(LINK);
        if (link) {
          const external = /^https?:/.test(link[2]);
          return (
            <a
              key={index}
              href={link[2]}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className={`${highlight} transition-colors hover:bg-accent/25 hover:text-ink`}
            >
              {link[1]}
            </a>
          );
        }
        const mark = part.match(MARK);
        if (mark) {
          return (
            <span key={index} className={highlight}>
              {mark[1]}
            </span>
          );
        }
        return /^\[[^\]]+\]$/.test(part) ? (
          <mark key={index} className="todo">
            {part}
          </mark>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        );
      })}
    </>
  );
}
