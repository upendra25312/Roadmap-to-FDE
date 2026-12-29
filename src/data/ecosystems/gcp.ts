import { ECOSYSTEMS_CHECKED_ON } from '../verification';
import { svc } from './service';
import type { Ecosystem } from './types';

const DOCS = 'https://docs.cloud.google.com';
const URL = {
  platform: `${DOCS}/gemini/platform/machine-learning`,
  names: `${DOCS}/gemini/platform/name-changes`,
  adk: 'https://adk.dev/',
  runtime: `${DOCS}/gemini/platform/scale`,
  evals: `${DOCS}/gemini/platform/models/evaluation`,
  armor: `${DOCS}/model-armor/overview`,
  run: `${DOCS}/run/docs/overview/what-is-cloud-run`,
  apigee: `${DOCS}/apigee/docs/api-platform/get-started/what-apigee`,
  iap: `${DOCS}/iap/docs/concepts-overview`,
  logging: `${DOCS}/logging/docs/overview`,
  sdp: `${DOCS}/sensitive-data-protection/docs/sensitive-data-protection-overview`,
  deploy: `${DOCS}/deploy/docs/overview`,
};

const iap = svc('Identity-Aware Proxy', 'Application-level access control for web apps, based on IAM.', URL.iap);
const sdp = svc('Sensitive Data Protection', 'Discovers, classifies and de-identifies sensitive data.', URL.sdp, ['Cloud DLP']);
const logging = svc('Cloud Logging', 'Log management with routing, log-based metrics and alerting.', URL.logging);
const platform = svc('Gemini platform', 'Managed platform for models and agents. Google’s pages use more than one name for it.', URL.platform, ['Vertex AI', 'Gemini Enterprise Agent Platform']);
const run = svc('Cloud Run', 'Runs containers, with gradual rollout and rollback by revision.', URL.run);
const adk = svc('Agent Development Kit (ADK)', 'Open-source framework from Google for building agents.', URL.adk);
const runtime = svc('Agent Runtime', 'Managed runtime for deploying agents, with sessions and tracing.', URL.runtime, ['Vertex AI Agent Engine']);
const search = svc('Agent Search', 'Managed search over your content. Check its permission model for your sources.', URL.names, ['Vertex AI Search']);
const apigee = svc('Apigee', 'API management: security, quotas, traffic control and analytics.', URL.apigee);
const armor = svc('Model Armor', 'Screens prompts and responses for injection, harmful content and sensitive data. It can miss.', URL.armor);

export const GCP: Ecosystem = {
  id: 'gcp',
  label: 'Google Cloud',
  note: `Google Cloud examples. We read the linked pages on ${ECOSYSTEMS_CHECKED_ON}. They did not state a release status for these entries, so every entry says Verify Docs.`,
  stages: {
    hear: { core: [iap, sdp], scaleOut: [logging], replaces: 'Ad-hoc access notes and security intake documents' },
    prototype: { core: [platform, run], scaleOut: [adk], replaces: 'A model gateway and a small API host' },
    build: { core: [adk, runtime, search, iap], scaleOut: [apigee], replaces: 'pgvector, LangGraph hosting and self-run tool gateways' },
    ship: { core: [svc('Gen AI evaluation service', 'Evaluates models and agents against rubrics and computed metrics.', URL.evals), armor, svc('Cloud Deploy', 'Promotes releases through ordered targets with approvals and rollback.', URL.deploy)], scaleOut: [sdp], replaces: 'promptfoo gates, Presidio filters and manual rollback' },
    run: { core: [logging, runtime], scaleOut: [apigee], replaces: 'Langfuse, Grafana and separate alerting' },
  },
  tools: {
    fastapi: { name: 'Cloud Run', layer: 'Hosting platform', docs: URL.run, difference: 'Cloud Run hosts a container; FastAPI is the framework inside it. You usually need both.' },
    litellm: { name: 'Apigee', layer: 'Managed service', docs: URL.apigee, difference: 'A general API platform. Model-aware routing needs extra configuration.' },
    pgvector: { name: 'Agent Search', layer: 'Managed service', docs: URL.names, difference: 'Managed retrieval. Test permission filtering with a user who must be refused.' },
    langgraph: { name: 'Agent Development Kit (ADK)', layer: 'Framework', docs: URL.adk, difference: 'A different programming model from LangGraph; prototype one flow in each before choosing.' },
    promptfoo: { name: 'Gen AI evaluation service', layer: 'Managed service', docs: URL.evals, difference: 'Managed evaluation. You still write the cases and the pass rule.' },
    presidio: { name: 'Sensitive Data Protection', layer: 'Managed service', docs: URL.sdp, difference: 'A managed service; data leaves your process to be inspected.' },
    opentelemetry: { name: 'Agent Runtime tracing', layer: 'Observability tool', docs: URL.runtime, difference: 'Covers agents on the runtime; instrument the rest of your system yourself.' },
  },
  governance: {
    schema: 'Validate model output in your code before any Google Cloud call',
    authz: 'IAM and Identity-Aware Proxy, with source permissions filtered at retrieval',
    policy: 'Rules in your service; quotas and policies in Apigee',
    grounding: 'Evaluation rubrics for groundedness, measured on labelled cases',
    sensitive: 'Sensitive Data Protection, alone or through Model Armor',
    human: 'An approval step in your workflow, recorded in Cloud Logging',
  },
  owasp: {
    LLM01: 'Model Armor prompt screening (can miss) and narrow tools',
    LLM02: 'Filter retrieval by the caller’s permissions; Sensitive Data Protection',
    LLM03: 'Least-privilege service accounts and allow-listed tools',
    LLM04: 'Pinned versions, verified images and reviewed packages in your build',
    LLM05: 'Controlled ingestion sources with audit logs',
    LLM06: 'Apigee quotas, input limits and budget alerts; add a hard spend cap',
    LLM07: 'Grounding rubrics and evaluation gates',
    LLM08: 'Keep secrets and authorisation out of prompts',
    LLM09: 'Permission filtering and source checks on the search index',
    LLM10: 'Treat output as untrusted: validate, encode and parameterise',
  },
};
