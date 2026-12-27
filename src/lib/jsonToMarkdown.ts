const humanize = (key: string) => key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ');

/** Readable form of a JSON template, for the PDF and the on-page preview. */
export function jsonToMarkdown(title: string, json: string): string {
  const out = [`# ${title}`];
  const show = (v: unknown) => (Array.isArray(v) ? v.join(', ') || 'none' : String(v));
  const bullet = ([k, v]: [string, unknown]) => `- **${humanize(k)}:** ${show(v)}`;
  for (const [key, value] of Object.entries(JSON.parse(json) as Record<string, unknown>)) {
    if (Array.isArray(value)) {
      out.push('', `## ${humanize(key)}`);
      for (const { id, ...rest } of value as Record<string, unknown>[]) {
        out.push(`### ${String(id)}`, ...Object.entries(rest).map(bullet));
      }
    } else if (value && typeof value === 'object') {
      out.push('', `## ${humanize(key)}`, ...Object.entries(value).map(bullet));
    } else {
      out.push(bullet([key, value]));
    }
  }
  return out.join('\n');
}
