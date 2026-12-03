export const domainLabels: Record<string, string> = {
  general: 'Generelt',
  frontend: 'Frontend',
  backend: 'Backend',
  platform: 'Plattform',
  auth: 'Sikkerhet / Auth',
  observability: 'Observability',
  testing: 'Testing',
};

export const domainClasses: Record<string, string> = {
  general: 'badge--general',
  frontend: 'badge--frontend',
  backend: 'badge--backend',
  platform: 'badge--platform',
  auth: 'badge--auth',
  observability: 'badge--observability',
  testing: 'badge--testing',
};

export const levelLabels: Record<string, string> = {
  beginner: 'Begynner',
  intermediate: 'Middels',
  advanced: 'Avansert',
};

export const workAreaLabels: Record<string, string> = {
  development: 'Utvikling',
  office: 'Kontor',
  learning: 'Læring',
  automation: 'Automatisering',
};

export const purposeLabels: Record<string, string> = {
  create: 'Lage og sette opp',
  review: 'Gjennomgå og kvalitetssikre',
  plan: 'Planlegge og forstå',
  learn: 'Lære og forbedre arbeidsform',
};

// ── English ──────────────────────────────────────────────────────────────────
export const domainLabelsEn: Record<string, string> = {
  general: 'General', frontend: 'Frontend', backend: 'Backend', platform: 'Platform',
  auth: 'Security / Auth', observability: 'Observability', testing: 'Testing',
};
export const levelLabelsEn: Record<string, string> = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
export const workAreaLabelsEn: Record<string, string> = { development: 'Development', office: 'Office', learning: 'Learning', automation: 'Automation' };
export const purposeLabelsEn: Record<string, string> = {
  create: 'Create and set up', review: 'Review and quality-assure', plan: 'Plan and understand', learn: 'Learn and improve ways of working',
};

export function getLabels(lang: 'nb' | 'en') {
  return lang === 'en'
    ? { domain: domainLabelsEn, level: levelLabelsEn, workArea: workAreaLabelsEn, purpose: purposeLabelsEn }
    : { domain: domainLabels, level: levelLabels, workArea: workAreaLabels, purpose: purposeLabels };
}

/** Språknøytral nøkkel for assistentkategorier (brukes til fargeregler i CSS: data-cat). */
const categoryKeys: Record<string, string> = {
  Tekstbehandling: 'text', 'Text editing': 'text',
  Teknisk: 'technical', Technical: 'technical',
  Planlegging: 'planning', Planning: 'planning',
  Formidling: 'communication', Communication: 'communication',
  Generelt: 'general', General: 'general',
};
export const categoryKey = (category: string): string => categoryKeys[category] ?? 'general';
export const categoryKeyMap = categoryKeys;
