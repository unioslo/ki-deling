// Språk og engelske visningstekster for skills.
// SKILL.md-filene er publisert innhold (ZIP/index.json) og oversettes ikke; her ligger i stedet
//  - `lang`: språket selve skill-teksten (SKILL.md) er skrevet på (vises som språk-merke),
//  - `en`: engelsk tittel/beskrivelse som brukes i den engelske katalogen (kortene).
export type SkillLang = 'nb' | 'en';

export const skillMeta: Record<string, { lang: SkillLang; en?: { title?: string; description: string } }> = {
  'accessibility': { lang: 'en', en: { title: 'Accessibility (a11y)', description: 'Audit and improve web accessibility following WCAG 2.2 guidelines. Use when asked to "improve accessibility", "a11y audit", "WCAG compliance", "screen reader support", "keyboard navigation", or "make accessible".' } },
  'canvas-api': { lang: 'nb', en: { description: 'Use when an agent needs to work with the UiO Canvas LMS API from scratch, including bearer-token authentication, developer-key integrations, user-specific permissions and safe read-before-write workflows against `/api/v1` endpoints.' } },
  'deliberate-ai-use': { lang: 'nb', en: { title: 'Deliberate use of AI', description: 'Use AI deliberately: assess the data level, keep professional responsibility, verify the result and learn from the work process.' } },
  'dependency-upgrade': { lang: 'en', en: { title: 'Dependency upgrade', description: 'Upgrade direct dependencies in Go, npm, Gradle and .NET projects with the repo\'s locked package manager, check each new version against the package registry, run build and tests, hold back tool pins and major jumps on database and infrastructure unless you ask for them, set up Dependabot groups in .github/dependabot.yml, and find and remove unused dependencies.' } },
  'java-to-kotlin': { lang: 'en', en: { description: 'Step-by-step Java-to-Kotlin migration with framework-aware transformations for Spring and Ktor.' } },
  'klarsprak': { lang: 'nb', en: { description: 'Edit and quality-assure Norwegian text: plain language (klarspråk), AI markers, anglicisms, technical terms and Nynorsk/Swedish interference.' } },
  'nettskjema-api': { lang: 'nb', en: { description: 'Use when an agent needs to work with the Nettskjema API v3 from scratch, including OAuth 2.1 client-credentials authentication, form permissions, creating forms, exporting answers and uploading attachments.' } },
  'playwright-testing': { lang: 'en', en: { description: 'Generate and run Playwright E2E tests for web applications with page objects, auth fixtures and accessibility tests.' } },
  'readme-review': { lang: 'nb', en: { title: 'README review', description: 'Review or create READMEs for services, libraries, monorepos, background jobs and documentation projects.' } },
  'security-review': { lang: 'en', en: { title: 'Security check before commit and PR', description: 'Use before commit, push or pull request to check that the code is safe to merge.' } },
  'threat-model': { lang: 'en', en: { title: 'Threat modelling', description: 'STRIDE-A threat modelling for Nais microservices — data flow, trust boundaries and risk assessment.' } },
  'web-design-reviewer': { lang: 'nb', en: { description: 'Visual inspection of web pages to identify and fix design problems.' } },
  'workstation-security': { lang: 'nb', en: { title: 'Secure developer workstation', description: 'Check macOS developer machines for updates, firewall, disk encryption, SSH, Git, secrets and network.' } },
};

export const skillLangName = { nb: { nb: 'Norsk', en: 'Norwegian' }, en: { nb: 'Engelsk', en: 'English' } } as const;
