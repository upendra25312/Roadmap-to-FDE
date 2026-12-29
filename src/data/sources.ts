import type { SourceCitation } from '../types/roadmap';

export const SOURCES_REGISTRY: SourceCitation[] = [
  {
    id: 'src-air-canada',
    category: 'Case Study',
    title: 'Moffatt v. Air Canada (2024 BCCRT 149)',
    details:
      "British Columbia Civil Resolution Tribunal ruling (CA$812.02 in damages, interest, and fees) finding Air Canada liable for negligent misrepresentation by its website chatbot. The ruling does not establish why the chatbot gave the wrong answer.",
    links: [
      { label: 'Deeth Williams Wall summary', url: 'https://dww.com/articles/bc-tribunal-finds-air-canada-liable-for-inaccurate-advice-given-by-website-chatbot' },
      { label: 'Business Law Today (ABA)', url: 'https://businesslawtoday.org/?p=24320' },
    ],
  },
  {
    id: 'src-klarna',
    category: 'Case Study',
    title: 'Klarna Customer Service Strategy Shift (May 2025)',
    details:
      "In May 2025 Klarna's CEO said its AI-focused customer-service approach had produced lower quality and that customers would always be able to reach a human.",
    links: [
      { label: 'Entrepreneur, May 2025', url: 'https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/491396' },
    ],
  },
  {
    id: 'src-rite-aid',
    category: 'Case Study',
    title: 'FTC action on Rite Aid facial recognition (December 2023)',
    details:
      'The FTC alleged that Rite Aid used AI facial recognition without reasonable safeguards, and announced a proposed five-year ban on its use for surveillance.',
    links: [
      { label: 'FTC press release, 19 December 2023', url: 'https://www.ftc.gov/news-events/news/press-releases/2023/12/rite-aid-banned-using-ai-facial-recognition-after-ftc-says-retailer-deployed-technology-without' },
      { label: 'FTC case page', url: 'https://www.ftc.gov/legal-library/browse/cases-proceedings/072-3121-c-4308-rite-aid-corporation-matter' },
    ],
  },
  {
    id: 'src-deployco',
    category: 'Market Context',
    title: 'May 2026 Enterprise Deployment Ventures',
    details:
      "OpenAI Deployment Company: more than $4 billion of initial investment from 19 firms, led by TPG. Anthropic's services company with Blackstone, Hellman & Friedman, and Goldman Sachs was reported (Wall Street Journal, via TechCrunch) to be valued at $1.5 billion.",
    links: [
      { label: 'OpenAI announcement', url: 'https://openai.com/index/openai-launches-the-deployment-company/' },
      { label: 'Anthropic announcement', url: 'https://www.anthropic.com/news/enterprise-ai-services-company' },
      { label: 'TechCrunch, May 4 2026', url: 'https://techcrunch.com/2026/05/04/anthropic-and-openai-are-both-launching-joint-ventures-for-enterprise-ai-services/' },
    ],
  },
  {
    id: 'src-india-comp',
    category: 'Market Context',
    title: 'India FDE Pay: One Published Article',
    details:
      "Not checked by us. The linked article reports these figures; we show no estimates of our own.",
    links: [
      { label: 'Simpliaxis salary article', url: 'https://www.simpliaxis.com/resources/forward-deployed-engineer-salary-in-india' },
    ],
  },
  {
    id: 'src-owasp-2026',
    category: 'Technical Standard',
    title: 'OWASP GenAI LLM Top 10 (2026 Edition)',
    details:
      "Published August 4, 2026. Reference taxonomy for LLM01–LLM10 enterprise risk mitigation and red-teaming.",
    links: [
      { label: 'Official 2026 source (GitHub)', url: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/tree/main/2026' },
      { label: 'OWASP GenAI project page', url: 'https://genai.owasp.org/top-10-for-llm-applications-2026/' },
    ],
  },
  {
    id: 'src-mcp-2026',
    category: 'Technical Standard',
    title: 'Model Context Protocol (2026-07-28 Specification)',
    details:
      "Stateless protocol core, server discovery, multi round-trip requests, and authorization hardening.",
    links: [
      { label: 'MCP blog: 2026-07-28 specification', url: 'https://blog.modelcontextprotocol.io/posts/2026-07-28/' },
    ],
  },
];
