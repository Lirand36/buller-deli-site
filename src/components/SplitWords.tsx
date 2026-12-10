import { Fragment, type CSSProperties } from "react";

/**
 * Word-by-word masked reveal for headings. Put `aria-label={text}` on the heading itself:
 * the split spans are presentation only.
 * mode "load": plays on page load, `base` delays the start (ms).
 * mode "scroll": plays as the heading enters the viewport.
 */
export default function SplitWords({
  text,
  mode = "load",
  base = 0,
}: {
  text: string;
  mode?: "load" | "scroll";
  base?: number;
}) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="word" aria-hidden>
            <span
              className={mode === "scroll" ? "word-scroll" : "word-load"}
              style={{ "--i": i, "--base": `${base}ms` } as CSSProperties}
            >
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </>
  );
}
