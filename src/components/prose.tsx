export const proseStyles = {
  wrap: "max-w-[68ch] text-lg leading-relaxed [&>h2:first-child]:mt-0",
  h2: "mb-3 mt-12 text-2xl font-semibold tracking-tight md:text-3xl",
  ul: "my-5 list-disc space-y-2 pl-6 marker:text-forest",
  p: "my-4",
};

/** Renders the simple text format described in src/content/legal.ts. */
export function Prose({ text }: { text: string }) {
  return (
    <div className={`${proseStyles.wrap} wrap-break-word`}>
      {text.trim().split(/\n{2,}/).map((block, i) => {
        const lines = block.split("\n");
        if (block.startsWith("## ")) return <h2 key={i} className={proseStyles.h2}>{block.slice(3)}</h2>;
        if (block.startsWith("### ")) return <h3 key={i} className="mb-2 mt-8 text-xl font-semibold tracking-tight">{block.slice(4)}</h3>;
        if (block.startsWith("- ")) return <ul key={i} className={proseStyles.ul}>{lines.map((line) => <li key={line}>{inline(line.slice(2))}</li>)}</ul>;
        if (block.startsWith("> ")) return <div key={i} className="my-8 space-y-3 rounded-3xl bg-cloud p-6 md:p-8">{lines.map((line) => <p key={line}>{inline(line.slice(2))}</p>)}</div>;
        if (block.startsWith("|| ")) return <Table key={i} rows={lines.map((line) => line.slice(3).split(" || "))} />;
        return <p key={i} className={proseStyles.p}>{inline(block)}</p>;
      })}
    </div>
  );
}

/** Two columns are a list of details. More columns have a header row, and scroll sideways inside their own box on small screens. */
function Table({ rows }: { rows: string[][] }) {
  if (rows[0].length === 2)
    return (
      <dl className="my-6 divide-y divide-ink/15 border-y border-ink/15 text-base">
        {rows.map(([label, value]) => <div key={label} className="grid grid-cols-1 gap-1 py-4 md:grid-cols-[14rem_1fr] md:gap-6"><dt>{inline(label)}</dt><dd className="min-w-0">{inline(value)}</dd></div>)}
      </dl>
    );
  const [head, ...body] = rows;
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-ink/15" role="region" aria-label={head[0].replaceAll("**", "")} tabIndex={0}>
      <table className="w-full min-w-3xl text-left text-sm leading-relaxed">
        <thead className="bg-cloud"><tr>{head.map((cell) => <th key={cell} scope="col" className="p-4 align-top">{inline(cell)}</th>)}</tr></thead>
        <tbody className="divide-y divide-ink/15">
          {body.map(([first, ...rest]) => <tr key={first}><th scope="row" className="p-4 align-top font-normal">{inline(first)}</th>{rest.map((cell) => <td key={cell} className="p-4 align-top">{inline(cell)}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

const inline = (text: string) => text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-semibold">{linked(part)}</strong> : linked(part)));

/** Web and email addresses become links. The wording stays the same. */
const linked = (text: string) =>
  text.split(/(https?:\/\/[^\s\])]*[^\s\]).,;]|[\w.]+@[\w-]+(?:\.[\w-]+)+)/).map((part, i) =>
    i % 2 ? <a key={i} href={part.startsWith("http") ? part : `mailto:${part}`} className="text-forest underline underline-offset-4">{part}</a> : part,
  );
