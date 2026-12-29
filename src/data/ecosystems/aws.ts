import { ECOSYSTEMS_CHECKED_ON } from '../verification';
import { svc } from './service';
import type { Ecosystem } from './types';

const DOCS = 'https://docs.aws.amazon.com';
const URL = {
  bedrock: 'https://aws.amazon.com/bedrock/',
  guardrails: `${DOCS}/bedrock/latest/userguide/guardrails.html`,
  knowledge: `${DOCS}/bedrock/latest/userguide/knowledge-base.html`,
  agentcore: `${DOCS}/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html`,
  strands: 'https://strandsagents.com/',
  evals: `${DOCS}/bedrock/latest/userguide/evaluation.html`,
  opensearch: `${DOCS}/opensearch-service/latest/developerguide/what-is.html`,
  identity: `${DOCS}/singlesignon/latest/userguide/what-is.html`,
  lambda: `${DOCS}/lambda/latest/dg/welcome.html`,
  fargate: `${DOCS}/AmazonECS/latest/developerguide/AWS_Fargate.html`,
  cloudwatch: `${DOCS}/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html`,
  cloudtrail: `${DOCS}/awscloudtrail/latest/userguide/cloudtrail-user-guide.html`,
  appconfig: `${DOCS}/appconfig/latest/userguide/what-is-appconfig.html`,
  codedeploy: `${DOCS}/codedeploy/latest/userguide/welcome.html`,
};

const identity = svc('AWS IAM Identity Center', 'Single sign-on for your workforce to AWS accounts and applications.', URL.identity, ['AWS Single Sign-On']);
const trail = svc('AWS CloudTrail', 'Records account activity and API calls for audit.', URL.cloudtrail);
const bedrock = svc('Amazon Bedrock', 'Managed access to foundation models from several providers.', URL.bedrock);
const knowledge = svc('Amazon Bedrock Knowledge Bases', 'Managed retrieval over your sources, with citations. Check how access rules carry through for your connector.', URL.knowledge);
const strands = svc('Strands Agents', 'Open-source toolkit from AWS for building agents.', URL.strands);
const core = (part: string, detail: string) => svc(`Amazon Bedrock AgentCore ${part}`, detail, URL.agentcore);

export const AWS: Ecosystem = {
  id: 'aws',
  label: 'AWS',
  note: `AWS examples. We read each linked page on ${ECOSYSTEMS_CHECKED_ON}. Those pages did not state a release status, so every entry says Verify Docs.`,
  stages: {
    hear: { core: [identity, trail], scaleOut: [core('Identity', 'Identity and access for agents, working with existing identity providers.')], replaces: 'Ad-hoc access notes and security intake documents' },
    prototype: { core: [bedrock, knowledge, svc('AWS Fargate with Amazon ECS', 'Runs containers without managing servers.', URL.fargate)], scaleOut: [strands, svc('AWS Lambda', 'Serverless functions for small, event-driven steps.', URL.lambda)], replaces: 'A model gateway, a small API host and a hand-built retrieval store' },
    build: { core: [knowledge, core('Runtime', 'Serverless runtime for agents and tools with session isolation.'), core('Gateway', 'Turns APIs and Lambda functions into MCP-compatible tools.'), strands], scaleOut: [core('Policy', 'Deterministic rules that intercept tool calls through Gateway.'), core('Memory', 'Short-term and long-term agent memory.'), svc('Amazon OpenSearch Service', 'Managed OpenSearch for search and vector retrieval.', URL.opensearch)], replaces: 'pgvector, LangGraph hosting and self-run MCP servers' },
    ship: { core: [svc('Amazon Bedrock evaluations', 'Model and RAG evaluation jobs: automatic, model-judged or human.', URL.evals), svc('Amazon Bedrock Guardrails', 'Content, topic, sensitive-information and grounding checks. They reduce risk and can miss.', URL.guardrails), svc('AWS AppConfig', 'Changes prompts, model settings and feature flags with alarm-based rollback.', URL.appconfig)], scaleOut: [svc('AWS CodeDeploy', 'Blue/green and staged deployments with rollback.', URL.codedeploy), core('Evaluations', 'Evaluation of agent sessions and traces.')], replaces: 'promptfoo gates, Presidio filters and manual rollback' },
    run: { core: [svc('Amazon CloudWatch', 'Metrics, logs, alarms and dashboards.', URL.cloudwatch), core('Observability', 'Agent traces in OpenTelemetry-compatible form, backed by CloudWatch.')], scaleOut: [trail], replaces: 'Langfuse, Grafana and separate alerting' },
  },
  tools: {
    fastapi: { name: 'AWS Fargate with Amazon ECS', layer: 'Hosting platform', docs: URL.fargate, difference: 'Fargate hosts a container; FastAPI is the framework inside it. You usually need both.' },
    litellm: { name: 'Amazon Bedrock', layer: 'Managed service', docs: URL.bedrock, difference: 'One AWS endpoint for several model providers, not a gateway to every vendor.' },
    pgvector: { name: 'Amazon Bedrock Knowledge Bases', layer: 'Managed service', docs: URL.knowledge, difference: 'Manages ingestion and retrieval. Test permission filtering with a user who must be refused.' },
    mcp: { name: 'Amazon Bedrock AgentCore Gateway', layer: 'Managed service', docs: URL.agentcore, difference: 'Exposes APIs as MCP tools. MCP stays the protocol.' },
    langgraph: { name: 'Strands Agents', layer: 'Framework', docs: URL.strands, difference: 'A different programming model from LangGraph; prototype one flow in each before choosing.' },
    promptfoo: { name: 'Amazon Bedrock evaluations', layer: 'Managed service', docs: URL.evals, difference: 'Managed evaluation jobs. You still write the cases and the pass rule.' },
    presidio: { name: 'Amazon Bedrock Guardrails', layer: 'Managed service', docs: URL.guardrails, difference: 'Filters sensitive information in prompts and responses, not in your logs or stores.' },
    opentelemetry: { name: 'Amazon Bedrock AgentCore Observability', layer: 'Observability tool', docs: URL.agentcore, difference: 'Consumes OpenTelemetry-style traces; your code still has to emit useful spans.' },
    grafana: { name: 'Amazon CloudWatch dashboards', layer: 'Observability tool', docs: URL.cloudwatch, difference: 'Built into AWS. Grafana spans more sources.' },
    pagerduty: { name: 'Amazon CloudWatch alarms', layer: 'Observability tool', docs: URL.cloudwatch, difference: 'Raises the alarm; on-call rotas need a paging tool.' },
  },
  governance: {
    schema: 'Validate model output in your code before any AWS call',
    authz: 'IAM Identity Center for people, AgentCore Identity for agents, and source permissions filtered at retrieval',
    policy: 'AgentCore Policy on Gateway tool calls, plus rules in your service',
    grounding: 'Bedrock Guardrails contextual grounding checks',
    sensitive: 'Bedrock Guardrails sensitive-information filters',
    human: 'An approval step in your workflow, recorded with CloudTrail',
  },
  owasp: {
    LLM01: 'Bedrock Guardrails prompt-attack filtering (can miss) and narrow Gateway tools',
    LLM02: 'Filter retrieval by the caller’s permissions; Guardrails sensitive-information filters',
    LLM03: 'AgentCore Policy and least-privilege identities for tools',
    LLM04: 'Pinned versions, signed images and reviewed packages in your build',
    LLM05: 'Controlled ingestion sources with CloudTrail records',
    LLM06: 'Service quotas, input limits and CloudWatch alarms; add a hard spend cap',
    LLM07: 'Grounding checks and evaluation gates',
    LLM08: 'Keep secrets and authorisation out of prompts',
    LLM09: 'Permission filtering and source checks on the knowledge base or index',
    LLM10: 'Treat output as untrusted: validate, encode and parameterise',
  },
};
