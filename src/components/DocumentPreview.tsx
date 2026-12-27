import type { ReactNode } from 'react';

/** Shows the markdown subset the templates use as a readable page, not as raw text. */
export function DocumentPreview({ content }: { content: string }) {
  const rows = content.split('\n');
  const blocks: ReactNode[] = [];
  const take = (pattern: RegExp, from: number) => {
    const found: string[] = [];
    while (pattern.test(rows[from + found.length] ?? '')) found.push(rows[from + found.length]);
    return found;
  };

  for (let i = 0; i < rows.length; i++) {
    const line = rows[i];
    let match: RegExpMatchArray | null;
    if (line.startsWith('|')) {
      const lines = take(/^\|/, i);
      i += lines.length - 1;
      const [head, ...body] = lines.filter((l) => !/^[\s|:-]+$/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
      // On a phone each row stacks into a small card, so a wide table never scrolls sideways.
      blocks.push(
        <table key={i} className="block w-full text-left text-xs [overflow-wrap:anywhere] sm:table sm:[overflow-wrap:break-word]">
          <thead className="max-sm:sr-only">
            <tr>{head.map((cell, c) => <th key={c} scope="col" className="border border-[var(--border-subtle)] p-2 align-top">{inline(cell)}</th>)}</tr>
          </thead>
          <tbody className="block sm:table-row-group">
            {body.map((cells, r) => (
              <tr key={r} className="block max-sm:mb-2 max-sm:rounded-lg max-sm:border max-sm:border-[var(--border-subtle)] max-sm:p-2 sm:table-row">
                {cells.map((cell, c) => (
                  <td key={c} className="block align-top sm:table-cell sm:border sm:border-[var(--border-subtle)] sm:p-2">
                    <span className="muted sm:hidden">{head[c]}: </span>{inline(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>,
      );
    } else if (/^- \[ \] /.test(line)) {
      const items = take(/^- \[ \] /, i);
      i += items.length - 1;
      blocks.push(
        <ul key={i} className="space-y-1">
          {items.map((item, n) => <li key={n} className="flex gap-2"><span aria-hidden="true">☐</span><span>{inline(item.slice(6))}</span></li>)}
        </ul>,
      );
    } else if (/^- /.test(line)) {
      const items = take(/^- (?!\[ \])/, i);
      i += items.length - 1;
      blocks.push(<ul key={i} className="list-disc space-y-1 pl-5">{items.map((item, n) => <li key={n}>{inline(item.slice(2))}</li>)}</ul>);
    } else if (/^\d+\. /.test(line)) {
      const items = take(/^\d+\. /, i);
      i += items.length - 1;
      blocks.push(<ol key={i} className="list-decimal space-y-1 pl-5">{items.map((item, n) => <li key={n}>{inline(item.replace(/^\d+\. /, ''))}</li>)}</ol>);
    } else if ((match = line.match(/^(#{2,3}) (.*)/))) {
      const Heading = match[1].length === 2 ? 'h3' : 'h4';
      blocks.push(<Heading key={i} className="pt-2 !text-base font-semibold">{inline(match[2])}</Heading>);
    } else if (line.trim() && !line.startsWith('# ')) {
      // The "# " line repeats the title already shown above the preview.
      blocks.push(<p key={i}>{inline(line)}</p>);
    }
  }
  return <div className="space-y-2 text-sm leading-relaxed [overflow-wrap:anywhere]">{blocks}</div>;
}

/** **bold**, *italic* and `code` within a line. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*.+?\*\*|`[^`]+`|\*[^*\s][^*]*\*)/).map((run, i) => {
    if (run.startsWith('**')) return <strong key={i}>{run.slice(2, -2)}</strong>;
    if (run.startsWith('`')) return <code key={i}>{run.slice(1, -1)}</code>;
    if (/^\*.+\*$/.test(run)) return <em key={i}>{run.slice(1, -1)}</em>;
    return run;
  });
}
