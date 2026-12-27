// The five-step Azure diagram. Every target is a section that already exists on this site.
import { stagePath } from './stages';
import type { StageId } from '../types/roadmap';

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const serviceItem = (stage: StageId, name: string) => `az-svc-${stage}-${slug(name)}`;
export const bookItem = (stage: StageId, title: string) => `az-book-${stage}-${slug(title)}`;
export const practiceItem = (stage: StageId) => `az-practice-${stage}`;

export interface Target {
  path: string;
  item?: string;
  hash?: string;
}

/** A link target with the Azure examples switched on. */
export const toAzure = ({ path, item, hash }: Target) => ({
  pathname: path,
  search: `?examples=azure${item ? `&item=${item}` : ''}`,
  hash: hash ?? '',
});

const page = (stage: StageId, hash: string): Target => ({ path: stagePath(stage), hash });
const service = (stage: StageId, name: string): Target => ({ path: stagePath(stage), item: serviceItem(stage, name) });
const book = (stage: StageId, title: string): Target => ({ path: stagePath(stage), item: bookItem(stage, title) });
const practice = (stage: StageId): Target => ({ path: stagePath(stage), item: practiceItem(stage) });
const gotcha = (anchor: string): Target => ({ path: '/resources/tools/', item: `gotcha-${anchor}` });

export interface DiagramTool {
  label: string;
  /** Name of the service in STAGE_AZURE; its status pill comes from there. */
  service?: string;
  target: Target;
  noStatus?: boolean;
}

export interface DiagramStep {
  stage: StageId;
  cap: string;
  title: string;
  level: string;
  color: string;
  topics: { label: string; target: Target }[];
  tools: DiagramTool[];
}

const tool = (stage: StageId, label: string, name: string, noStatus?: boolean): DiagramTool => ({
  label,
  service: name,
  target: service(stage, name),
  noStatus,
});

export const DIAGRAM_STEPS: DiagramStep[] = [
  {
    stage: 'hear',
    cap: 'Step 1 · Hear',
    title: 'Discovery, Policy & Landing Zone',
    level: 'Foundation',
    color: '#0E9F8E',
    topics: [
      { label: 'Sponsor, ownership & forbidden promises', target: page('hear', 'deliverables') },
      { label: 'Residency: Global vs. Data Zone vs. Regional', target: book('hear', 'Week-1 long-lead blockers') },
      { label: '5 Foundry RBAC roles (use GUIDs in IaC)', target: service('hear', 'Microsoft Foundry (ai.azure.com)') },
      { label: 'Week-1 security, RAI & abuse-monitoring intake', target: book('hear', 'Week-1 long-lead blockers') },
      { label: 'Business-leader track (AB-731, update Jan 11, 2027)', target: practice('hear') },
    ],
    tools: [
      tool('hear', 'Microsoft Foundry', 'Microsoft Foundry (ai.azure.com)'),
      tool('hear', 'Entra Agent ID', 'Microsoft Entra Agent ID sponsor'),
      tool('hear', 'Purview DSPM for AI', 'Microsoft Purview DSPM for AI intake'),
      tool('hear', 'AI Landing Zones', 'Azure AI Landing Zones'),
    ],
  },
  {
    stage: 'prototype',
    cap: 'Step 2 · Prototype',
    title: 'Fast Slice, Cost & Model Selection',
    level: 'Beginner → Int.',
    color: '#0284C7',
    topics: [
      { label: 'Low-code slice vs. messy-data code spike', target: page('prototype', 'why') },
      { label: 'Locked-down VDI / sandbox fallback', target: book('prototype', 'Field tip: locked-down VDI fallback') },
      { label: 'Early cost-per-task & PTU vs. pay-as-you-go', target: { path: '/resources/calculator/' } },
      { label: 'Model Router Auto (Preview): Global Standard only', target: gotcha('model-router') },
      { label: '45-min Foundry Agents lab (72-hr cooldown)', target: practice('prototype') },
    ],
    tools: [
      { label: 'Copilot Studio', target: { path: '/resources/tools/', item: 'azure-platforms' } },
      tool('prototype', 'Model Catalog (11k+)', 'Microsoft Foundry Model Catalog'),
      tool('prototype', 'Foundry IQ', 'Foundry IQ serverless prototyping'),
      tool('prototype', 'Azure AI Gateway (billing Jan 1, 2027)', 'Azure AI Gateway'),
    ],
  },
  {
    stage: 'build',
    cap: 'Step 3 · Build',
    title: 'Workflows, Retrieval & MCP Tools',
    level: 'Intermediate',
    color: '#2563EB',
    topics: [
      { label: 'Single agent first, then graph multi-agent workflows', target: { path: '/example/', hash: 'build' } },
      { label: 'Index-time ACL trimming & SharePoint drift', target: gotcha('sharepoint-drift') },
      { label: '3-plane identity: MI / Agent ID / OBO', target: book('build', '3-plane identity') },
      { label: 'Idempotency, durable approval & tool tiering', target: book('build', 'Transactional tool safety') },
      { label: '45-min MCP tools lab (72-hr cooldown)', target: practice('build') },
    ],
    tools: [
      tool('build', 'Agent Framework 1.0', 'Microsoft Agent Framework 1.0'),
      tool('build', 'Foundry IQ', 'Foundry IQ (Azure AI Search)'),
      tool('build', 'Fabric IQ', 'Fabric IQ', true),
      tool('build', 'Azure AI Gateway', 'Azure AI Gateway'),
    ],
  },
  {
    stage: 'ship',
    cap: 'Step 4 · Ship',
    title: 'Evals, Red-Teaming & Release Gates',
    level: 'Int. → Adv.',
    color: '#4F46E5',
    topics: [
      { label: 'Golden datasets & multi-turn evals', target: page('ship', 'deliverables') },
      { label: 'Synthetic red-teaming & success-rate caveats', target: service('ship', 'AI Red Teaming Agent') },
      { label: 'Spotlighting base64 trade-offs (Preview)', target: gotcha('spotlighting') },
      { label: 'Dev → UAT → Prod & the SOW Preview rule', target: book('ship', 'Environment promotion and release hygiene') },
      { label: 'AI-103 path (AI-102 retired Jun 2026)', target: practice('ship') },
    ],
    tools: [
      tool('ship', 'Foundry Evaluations', 'Microsoft Foundry Evaluations'),
      tool('ship', 'AI Red Teaming Agent', 'AI Red Teaming Agent'),
      tool('ship', 'Purview DLP', 'Microsoft Purview DLP'),
      tool('ship', 'Defender for AI', 'Defender for AI Services / Foundry posture'),
    ],
  },
  {
    stage: 'run',
    cap: 'Step 5 · Run',
    title: 'Observability, FinOps & Fleet Control',
    level: 'Advanced',
    color: '#334155',
    topics: [
      { label: 'Trace-based continuous evals & drift', target: page('run', 'why') },
      { label: '“No trace data found”: 5 root checks', target: gotcha('trace-data') },
      { label: 'Idle memory & BYO voice storage limits', target: gotcha('hosted-memory') },
      { label: 'Chargeback tags, Tokenomics & BCDR', target: { path: '/resources/calculator/', item: 'azure-finops' } },
      { label: '4 handover exit drills & AB-100 (Jan 11, 2027)', target: book('run', '4 handover exit drills (the client team does each one alone)') },
    ],
    tools: [
      tool('run', 'App Insights / OTel', 'OpenTelemetry to Azure Monitor and Application Insights'),
      tool('run', 'Foundry Insights', 'Foundry Insights'),
      tool('run', 'Microsoft Agent 365', 'Microsoft Agent 365'),
      tool('run', 'Azure AI Gateway', 'Azure AI Gateway budget limits'),
    ],
  },
];

export const RECOMMENDATIONS: { label: string; target: Target }[] = [
  { label: 'Hands-on labs & the AI-103 / AB-100 path', target: { path: '/resources/tools/', item: 'azure-certs' } },
  { label: 'One agent first, deterministic workflows', target: { path: '/example/', hash: 'build' } },
  { label: 'Check 5 Azure gotchas & Jan 2027 billing', target: { path: '/resources/tools/', item: 'azure-gotchas' } },
];
