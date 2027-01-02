import type { PresalesArtifact } from '../data/presales';
import { stageById } from '../data/stages';
import { STAGE_LEARNING } from '../data/stageLearning';
import type { StageId } from '../types/roadmap';
import type { PdfOptions } from './pdf';

/**
 * Turns a toolkit or stage artifact into the text buildPdf renders.
 * Starters become a form to fill in; examples are marked synthetic on every page.
 */
export type ArtifactKind = 'starter' | 'example';

const KIND = { starter: 'Blank starter', example: 'Completed synthetic example' };
const BYLINE = 'Upendra Kumar | fde.upendrakumar.com';
const SYNTHETIC = 'Synthetic example: invented engagement, not a customer result.';

/** Drops the source's "# " heading; the PDF has its own title. */
const body = (text: string) => text.split('\n').filter((line) => !line.startsWith('# '));

const bullets = (items: string[]) => items.map((item) => `- ${item}`);

function assemble(kind: ArtifactKind, intro: string[], fields: string[], checks: string[]) {
  const starter = kind === 'starter';
  // Long forms get one writing line per field and a shorter follow-up, so each starter prints on one page.
  const long = fields.length > 6;
  const content = [
    ...intro,
    ...(starter ? ['~ Customer | Prepared by', '~ Version | Date', ''] : [SYNTHETIC]),
    '',
    ...fields,
    ...checks,
    ...(starter
      ? ['', '## Decision and follow-up', '^ Outcome: Proceed, Reframe, Defer, Stop', ...(long ? ['~ Next action | Owner | Due'] : ['~ Next action', '~ Owner | Due']), '~ Reviewed by | Date']
      : []),
  ].join('\n');
  const options: PdfOptions = { fill: starter, fieldLines: long ? 1 : 2, footerNote: starter ? BYLINE : `Synthetic example | ${BYLINE}` };
  return { content, options };
}

export function presalesDoc(artifact: PresalesArtifact, kind: ArtifactKind) {
  const fields = body(artifact[kind]).flatMap((line) => {
    // Headings, tables and blank lines are not "label: answer" pairs.
    if (kind === 'starter' || !/^[^|#]+: /.test(line)) return [line];
    const [label, ...answer] = line.split(': ');
    return [`**${label}**`, answer.join(': '), ''];
  });
  return {
    title: artifact.title,
    ...assemble(
      kind,
      [
        `# ${artifact.title}`,
        `${KIND[kind]} | Stage: ${stageById(artifact.stageId).name}`,
        `Reviewer: ${artifact.reviewer}`,
        `**Decision to make:** ${artifact.decision}`,
      ],
      fields,
      ['', '## What good looks like', ...bullets(artifact.good), `**Common mistake:** ${artifact.mistake}`],
    ),
  };
}

export function stageDoc(id: StageId, kind: ArtifactKind) {
  const model = STAGE_LEARNING[id];
  const title = `${stageById(id).name}: ${KIND[kind].toLowerCase()}`;
  return {
    title,
    ...assemble(
      kind,
      [`# ${title}`, `**Decision to make:** ${model.decision}`],
      body(model[kind]),
      ['', '## Quality criteria', ...bullets(model.rubric)],
    ),
  };
}
