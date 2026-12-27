# Pre-merge verification checklist (Azure Enterprise lens, Dec 2026)

## Learning-journey update, 2026-12-27

Checked the Build lab and Azure tip against [Microsoft's document-level access overview](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview) and [security-filter pattern](https://learn.microsoft.com/en-us/azure/search/search-security-trimming-for-azure-search). Native ACL trimming depends on a supported source and current permission metadata. A security filter is application managed: the application must authenticate callers, supply trusted identity values and apply the filter on every query. The lab asks learners to test refusal and permission-update lag. This check does not verify the separate Azure release claims listed below.

Sign off each item by hand before merging `feat/azure-enterprise-hardening` into `main`.
Line numbers move; search the file for the quoted text.

## Required items

1. **Foundry IQ Serverless GA status.** Shown as `Verify Docs`. `src/data/azure.ts` ("Foundry IQ serverless prototyping")
   - [ ] Verified
2. **SharePoint permissions-only resync payload.** No literal REST payload is printed. `src/data/azure.ts` (gotcha `sharepoint-drift`)
   - [ ] Verified
3. **Spotlighting API scope and token limits.** No figures are printed. `src/data/azure.ts` (gotcha `spotlighting`, "Prompt Shields + Spotlighting")
   - [ ] Verified
4. **Defender for AI Services / Foundry Tools status.** Shown as `Verify Docs`, not GA. `src/data/azure.ts` ("Defender for AI Services / Foundry posture")
   - [ ] Verified
5. **Web IQ $8 / 1,000 tier.** Not printed on the site. A spot-check of `microsoft.com/en-us/webiq` on 2026-12-26 read $8 as the `Auto` API and $9 as `Auto Advanced`. `src/data/azure.ts` ("Web IQ")
   - [ ] Verified
6. **Hosted agents on AKS, and Managed Foundry IQ.** AKS shown as `Verify`; Managed Foundry IQ is not mentioned. `src/data/azure.ts` ("Foundry Agent Service")
   - [ ] Verified
7. **`avm/ptn/ai-ml/ai-foundry` AVM module name.** Not printed anywhere on the site. `src/data/azure.ts` ("Azure AI Landing Zones")
   - [ ] Verified
8. **Microsoft-managed voice recording retention and BYO private-endpoint behaviour.** `src/data/azure.ts` (gotcha `hosted-state`)
   - [ ] Verified
9. **External URLs outside the allowlist** (for example `azure/foundry/concepts/architecture`, `agent-framework/overview`). The six links added on 2026-12-26 are listed under Links. `tests/e2e/link-allowlist.txt`, `src/data/azure.ts` (`LINKS`)
   - [ ] Verified
10. **January 11, 2027 exam updates (AB-100, AB-731).** Re-check study guides and skills measured after that date. `src/data/azure.ts` (`EXAM_UPDATE`)
    - [ ] Verified
11. **"See How Far One Agent Goes in Copilot Studio" deep link.** Links to the AI Skills Navigator home with a search hint. `src/data/azure.ts` (`PRACTICE_LINKS.prototype`)
    - [ ] Verified

## Found while building

- [ ] Verified: **Azure SQL indexed knowledge source status.** The brief marks it GA in one section and gives no status in another. Shown as `Verify`. `src/data/azure.ts` ("Foundry IQ (Azure AI Search)")
- [ ] Verified: **Agent Framework "MIT license".** Not printed. The spot-check found it only in a comment reply on the release post, not in the post body.
- [ ] Verified: **AI Gateway free quota wording.** The GA post's intro says "per gateway", its pricing footnote says "per subscription". The site uses per subscription. `src/data/azure.ts` (`GATEWAY`), `src/data/templates.ts`
- [ ] Verified: **Everything else in the Azure lens.** The text comes from the hardening brief. Only the list below was spot-checked against its source page on 2026-12-26.

## Spot-checked on 2026-12-26 (matched the source)

AI Gateway GA, free quota, billing date, price tiers and region count; the five Foundry role names; Model Router `Auto` preview and Global Standard processing; Model Router not in Azure Government; Web IQ $1 and $7 prices; Agent Framework 1.0 date and migration assistants; AB-100 and AB-731 January 11, 2027 updates; AI-103 as an AB-100 prerequisite.

## Links

All 36 allowlisted URLs returned HTTP 200 on 2026-12-26. That shows the pages load, not that their content matches. AI Skills Navigator is a single-page app, so its 200 does not prove a playlist exists.
Added after the first release: Well-Architected AI guidance, Plan for AI adoption, Foundry toolbox, the Defender for Cloud and Purview learning paths, and the Frontier badge page. Module counts and times come from Microsoft's public Learn catalog. Learn Plans were left out because Microsoft retires them on March 1, 2027.
- [ ] Verified: who can earn the Frontier badge outside a Microsoft partner. The page and its FAQ only say access varies by partner program; the site tells readers to check. The page lists GH-300 or GH-600, its FAQ lists only GH-300.
- [ ] Verified: Foundry toolbox GA/Preview status. Shown as `Verify Docs`.
- [ ] Verified: both playlist links open the named playlist in a signed-in browser.

## Redesign fact-check, December 26, 2026

Confirmed against primary sources: OWASP GenAI LLM Top 10 2026 (published August 4, 2026; names and order), MCP 2026-07-28 (stateless), Azure AI Gateway as a standalone product alongside AI gateway features in Azure API Management, and Azure AI Search document-level access (security filters and native trimming; Purview labels still preview).

Still unverified:
- [ ] Moffatt v. Air Canada: confirmed from secondary reporting only; the decision itself (CanLII, tribunal site) could not be opened.
- [ ] Klarna: quotes taken from Entrepreneur; the Bloomberg interview was not read.
- [ ] Documentation links in `src/data/tools.ts` returned HTTP 200; not every page was read against the description beside it.
- [ ] India pay figures: one article, not checked.

