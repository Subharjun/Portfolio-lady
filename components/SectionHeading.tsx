import { RevealText } from "./Motion";

/**
 * A monograph section marker: a light ghost numeral, a thin rule and a tracked
 * uppercase label — the calm wayfinding of a printed portfolio rather than an
 * oversized graphic headline.
 */
export function SectionHeading({
  label,
  number,
  note,
  align = "left",
  className = "",
}: {
  label: string;
  number?: string;
  note?: string;
  align?: "left" | "right";
  className?: string;
}) {
  const showNumber = Boolean(number) && /\d/.test(number as string);
  return (
    <div
      className={`px-5 md:px-8 ${align === "right" ? "md:text-right" : ""} ${className}`}
    >
      <div
        className={`flex items-end gap-5 ${
          align === "right" ? "md:flex-row-reverse" : ""
        }`}
      >
        {showNumber && (
          <span className="ghost-num text-[clamp(3.5rem,9vw,8rem)]">
            {number}
          </span>
        )}
        <div className={`flex-1 ${align === "right" ? "md:text-right" : ""}`}>
          <div
            className={`mb-4 h-px bg-terracotta ${
              align === "right" ? "ml-auto w-12" : "w-12"
            }`}
          />
          <RevealText
            as="h2"
            className="label !text-[0.82rem] !tracking-[0.2em] !text-ink/80"
          >
            {label}
          </RevealText>
          {note && (
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink/60">
              {note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
