export const proseStyles = {
  wrap: "max-w-[68ch] text-lg leading-relaxed [&>h2:first-child]:mt-0",
  h2: "mb-3 mt-12 text-2xl font-semibold tracking-tight md:text-3xl",
  ul: "my-5 list-disc space-y-2 pl-6 marker:text-forest",
  p: "my-4",
};

/** Renders the simple text format used in src/content: "## " headings, "- " lists and **bold**. */
export function Prose({ text }: { text: string }) {
  return (
    <div className={proseStyles.wrap}>
      {text.trim().split(/\n{2,}/).map((block, i) => {
        if (block.startsWith("## ")) return <h2 key={i} className={proseStyles.h2}>{block.slice(3)}</h2>;
        if (block.startsWith("- "))
          return (
            <ul key={i} className={proseStyles.ul}>
              {block.split("\n").map((line) => <li key={line}>{bold(line.slice(2))}</li>)}
            </ul>
          );
        return <p key={i} className={proseStyles.p}>{bold(block)}</p>;
      })}
    </div>
  );
}

const bold = (text: string) => text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-semibold">{part}</strong> : part));
