import { ECOSYSTEMS_CHECKED_ON } from '../verification';
import { svc } from './service';
import type { Ecosystem } from './types';

const URL = {
  kubernetes: 'https://kubernetes.io/docs/concepts/overview/',
  vllm: 'https://docs.vllm.ai/en/latest/',
  kserve: 'https://kserve.github.io/website/',
  langgraph: 'https://docs.langchain.com/oss/python/langgraph/overview',
  mcp: 'https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro',
  pgvector: 'https://github.com/pgvector/pgvector',
  qdrant: 'https://qdrant.tech/documentation/',
  opa: 'https://www.openpolicyagent.org/docs/',
  keycloak: 'https://www.keycloak.org/documentation',
  otel: 'https://opentelemetry.io/docs/',
  langfuse: 'https://langfuse.com/docs',
  promptfoo: 'https://www.promptfoo.dev/docs/intro/',
  argocd: 'https://argo-cd.readthedocs.io/en/stable/',
  rollouts: 'https://argoproj.github.io/rollouts/',
};

const keycloak = svc('Keycloak', 'Identity and access management server.', URL.keycloak);
const opa = svc('Open Policy Agent', 'Policy engine: rules written as code and checked outside the application.', URL.opa);
const vllm = svc('vLLM', 'Library for serving language models. You supply the GPUs and operate it.', URL.vllm);
const langgraph = svc('LangGraph', 'Framework and runtime for long-running, stateful agents.', URL.langgraph);
const pgvector = svc('pgvector', 'Vector similarity search inside PostgreSQL.', URL.pgvector);
const otel = svc('OpenTelemetry', 'Vendor-neutral traces, metrics and logs.', URL.otel);
const kubernetes = svc('Kubernetes', 'Runs and manages containerised workloads.', URL.kubernetes);

export const OSS: Ecosystem = {
  id: 'oss',
  label: 'Open source',
  note: `Open-source examples. We read the linked project pages on ${ECOSYSTEMS_CHECKED_ON}. They did not state a release status, so every entry says Verify Docs. You operate and patch these yourself.`,
  stages: {
    hear: { core: [keycloak, opa], scaleOut: [kubernetes], replaces: 'Ad-hoc access notes and security intake documents' },
    prototype: { core: [vllm, langgraph, pgvector], scaleOut: [svc('KServe', 'Model inference platform on Kubernetes.', URL.kserve)], replaces: 'A hosted model endpoint and a managed database, when data must stay in your environment' },
    build: { core: [pgvector, langgraph, svc('Model Context Protocol', 'Open standard for connecting applications to tools and data.', URL.mcp), opa], scaleOut: [svc('Qdrant', 'Vector and semantic search engine.', URL.qdrant), keycloak], replaces: 'Managed retrieval, agent hosting and policy services' },
    ship: { core: [svc('promptfoo', 'Evaluates and red-teams model applications from the command line.', URL.promptfoo), svc('Argo CD', 'GitOps continuous delivery for Kubernetes.', URL.argocd)], scaleOut: [svc('Argo Rollouts', 'Canary and blue-green releases with automated analysis and rollback.', URL.rollouts)], replaces: 'Managed evaluation and deployment services' },
    run: { core: [otel, svc('Langfuse', 'Self-hostable tracing, prompt management and evaluation.', URL.langfuse)], scaleOut: [kubernetes], replaces: 'Managed tracing and dashboards' },
  },
  tools: {
    fastapi: { name: 'FastAPI on Kubernetes', layer: 'Hosting platform', docs: URL.kubernetes, difference: 'Kubernetes hosts the container; it is much more to operate than a managed container service.' },
    litellm: { name: 'vLLM', layer: 'Developer tool', docs: URL.vllm, difference: 'Serves models you host. It is not a gateway to vendor APIs.' },
    pgvector: { name: 'pgvector or Qdrant', layer: 'Database extension', docs: URL.pgvector, difference: 'pgvector stays inside PostgreSQL; Qdrant is a separate engine to run.' },
    mcp: { name: 'Model Context Protocol', layer: 'Protocol', docs: URL.mcp, difference: 'A protocol, not a security control: authorise every tool call yourself.' },
    langgraph: { name: 'LangGraph', layer: 'Framework', docs: URL.langgraph, difference: 'The same framework as the general option.' },
    promptfoo: { name: 'promptfoo', layer: 'Developer tool', docs: URL.promptfoo, difference: 'The same tool as the general option.' },
    langfuse: { name: 'Langfuse (self-hosted)', layer: 'Observability tool', docs: URL.langfuse, difference: 'Self-hosting keeps traces in your environment and makes their upkeep yours.' },
    opentelemetry: { name: 'OpenTelemetry', layer: 'Open standard', docs: URL.otel, difference: 'The same standard as the general option.' },
  },
  governance: {
    schema: 'JSON Schema or Pydantic validation in your service',
    authz: 'Keycloak for identity, with source permissions filtered at retrieval',
    policy: 'Open Policy Agent rules checked before each action',
    grounding: 'promptfoo checks on labelled cases, plus citation checks in code',
    sensitive: 'Presidio or a similar detector, tested on your own data',
    human: 'An approval step in your workflow, with an audit log you keep',
  },
  owasp: {
    LLM01: 'Narrow MCP tools, OPA checks and red-team cases in promptfoo',
    LLM02: 'Filter retrieval by the caller’s permissions; redact before logging',
    LLM03: 'OPA allow-lists and short-lived, scoped tokens',
    LLM04: 'Pinned versions, signed images and reviewed model files',
    LLM05: 'Versioned data with controlled ingestion',
    LLM06: 'Rate and size limits at your gateway and resource quotas in Kubernetes',
    LLM07: 'Evaluation gates and citation checks',
    LLM08: 'Keep secrets and authorisation out of prompts',
    LLM09: 'Permission filtering and source checks on the index',
    LLM10: 'Treat output as untrusted: validate, encode and parameterise',
  },
};
