import { jsPDF } from 'jspdf';
import { SITE_NAME } from '../routes/meta';

// A4 in mm
const MARGIN = 18;
const WIDTH = 210 - MARGIN * 2;
const BOTTOM = 297 - 20;

type Font = [family: string, style: string];
type Segment = { text: string; font: Font; x: number };

const humanize = (key: string) => key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ');

function jsonToMarkdown(title: string, json: string): string {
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

/** Word-wraps a line with **bold**, *italic* and `code` runs into positioned segments. */
function layout(doc: jsPDF, text: string, width: number, size: number, bold = false): Segment[][] {
  const lines: Segment[][] = [[]];
  let x = 0;
  doc.setFontSize(size);
  // Summed per character: doc.text() applies no kerning, so measuring with it would squeeze spaces.
  const widthOf = (s: string) => [...s].reduce((sum, c) => sum + doc.getTextWidth(c), 0);
  for (const run of text.split(/(\*\*.+?\*\*|`[^`]+`|\*[^*\s][^*]*\*)/)) {
    let font: Font = ['helvetica', bold ? 'bold' : 'normal'];
    let body = run;
    if (run.startsWith('**')) [font, body] = [['helvetica', 'bold'], run.slice(2, -2)];
    else if (run.startsWith('`')) [font, body] = [['courier', bold ? 'bold' : 'normal'], run.slice(1, -1)];
    else if (/^\*.+\*$/.test(run)) [font, body] = [['helvetica', 'italic'], run.slice(1, -1)];
    doc.setFont(...font);
    for (let word of body.split(/(\s+)/)) {
      if (!word) continue;
      if (x > 0 && x + widthOf(word) > width) {
        lines.push([]);
        x = 0;
        if (!word.trim()) continue;
      }
      // A word wider than the whole column is cut where it stops fitting.
      while (widthOf(word) > width && word.length > 1) {
        let cut = word.length - 1;
        while (cut > 1 && widthOf(word.slice(0, cut)) > width) cut--;
        lines[lines.length - 1].push({ text: word.slice(0, cut), font, x: 0 });
        lines.push([]);
        word = word.slice(cut);
      }
      lines[lines.length - 1].push({ text: word, font, x });
      x += widthOf(word);
    }
  }
  return lines;
}

/** Renders the markdown subset used by the templates. */
export function buildPdf(title: string, content: string): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  doc.setProperties({ title });
  // The built-in PDF fonts have no arrow glyph.
  const source = (content.trimStart().startsWith('{') ? jsonToMarkdown(title, content) : content).replace(/→/g, '->');
  const rows = source.split('\n');
  let y = MARGIN;

  const lineHeight = (size: number) => size * 0.5;
  const room = (height: number) => {
    if (y + height <= BOTTOM) return false;
    doc.addPage();
    y = MARGIN;
    return true;
  };
  const draw = (segments: Segment[], left: number, top: number, size: number) => {
    doc.setFontSize(size);
    for (const s of segments) {
      doc.setFont(...s.font);
      doc.text(s.text, left + s.x, top, { baseline: 'top' });
    }
  };
  const write = (text: string, size: number, indent = 0, bold = false, marker?: (top: number) => void) => {
    layout(doc, text, WIDTH - indent, size, bold).forEach((line, i) => {
      room(lineHeight(size));
      if (i === 0) marker?.(y);
      draw(line, MARGIN + indent, y, size);
      y += lineHeight(size);
    });
  };
  const label = (text: string) => () => {
    doc.setFont('helvetica', 'normal').setFontSize(10.5);
    doc.text(text, MARGIN + 1, y, { baseline: 'top' });
  };

  const table = (lines: string[]) => {
    const [head, ...body] = lines
      .filter((l) => !/^[\s|:-]+$/.test(l))
      .map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
    const cellWidth = WIDTH / head.length;
    const size = 8.5;
    const measure = (cells: string[], bold: boolean) => {
      const wrapped = cells.map((c) => layout(doc, c, cellWidth - 3, size, bold));
      return { wrapped, height: Math.max(...wrapped.map((w) => w.length)) * lineHeight(size) + 3 };
    };
    const row = ({ wrapped, height }: ReturnType<typeof measure>, shaded: boolean) => {
      wrapped.forEach((cell, c) => {
        const left = MARGIN + c * cellWidth;
        doc.setDrawColor(190).setFillColor(236, 239, 230);
        doc.rect(left, y, cellWidth, height, shaded ? 'FD' : 'S');
        cell.forEach((line, i) => draw(line, left + 1.5, y + 1.5 + i * lineHeight(size), size));
      });
      y += height;
    };
    const header = measure(head, true);
    y += 1;
    room(header.height + (body[0] ? measure(body[0], false).height : 0));
    row(header, true);
    for (const cells of body) {
      const next = measure(cells, false);
      if (room(next.height)) row(header, true);
      row(next, false);
    }
    y += 2;
  };

  for (let i = 0; i < rows.length; i++) {
    const line = rows[i];
    let m: RegExpMatchArray | null;
    if (line.startsWith('|')) {
      const block: string[] = [];
      while (rows[i]?.startsWith('|')) block.push(rows[i++]);
      i--;
      table(block);
    } else if ((m = line.match(/^(#{1,3}) (.*)/))) {
      const size = [17, 12.5, 11][m[1].length - 1];
      if (y > MARGIN) y += m[1].length === 3 ? 2 : 4;
      // Keep a heading with what follows it, and a short "###" block in one piece.
      let items = 0;
      while (m[1].length === 3 && rows[i + 1 + items]?.startsWith('- ')) items++;
      room(lineHeight(size) + Math.max(12, 2 + items * (lineHeight(10.5) + 1)));
      write(m[2], size, 0, true);
      y += 2;
    } else if ((m = line.match(/^- \[ \] (.*)/))) {
      write(m[1], 10.5, 6, false, (top) => doc.setDrawColor(90).rect(MARGIN + 1, top + 0.5, 3, 3));
      y += 1;
    } else if ((m = line.match(/^- (.*)/))) {
      write(m[1], 10.5, 6, false, label('•'));
      y += 1;
    } else if ((m = line.match(/^(\d+\.) (.*)/))) {
      write(m[2], 10.5, 6, false, label(m[1]));
      y += 1;
    } else if (line.trim()) {
      write(line, 10.5);
      y += 1;
    } else {
      y += 1.5;
    }
  }

  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal').setFontSize(8).setTextColor(110);
    doc.text(`${SITE_NAME} - ${title}`, MARGIN, 287);
    doc.text(`Page ${p} of ${pages}`, 210 - MARGIN, 287, { align: 'right' });
  }
  return doc;
}

export function downloadPdf(filename: string, title: string, content: string) {
  buildPdf(title, content).save(filename.replace(/\.\w+$/, '.pdf'));
}
