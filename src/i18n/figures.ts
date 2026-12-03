import type { Lang } from './ui.ts';

/** Engelske oversettelser av tekst i SVG-figurene (nøkkel = norsk tekst). Norsk brukes som fallback. */
const en: Record<string, string> = {
  // ApiFigure
  'Agent-app': 'Agent app',
  'Agent-app (laptop)': 'Agent app (laptop)',
  'Agenten bruker svaret, for': 'The agent uses the reply, for',
  'eksempel til å endre en fil': 'example to edit a file',
  'Chat-vindu': 'Chat window',
  'Din laptop': 'Your laptop',
  'Du': 'You',
  'Egen app / agent': 'Own app / agent',
  'Forespørsel med prompt og API-nøkkel': 'Request with prompt and API key',
  'Forespørsel: prompt + API-nøkkel': 'Request: prompt + API key',
  'Internett (HTTPS)': 'Internet (HTTPS)',
  'Internett (kryptert, HTTPS)': 'Internet (encrypted, HTTPS)',
  'Sjekker nøkkelen og sender': 'Checks the key and sends',
  'prompten til språkmodellen': 'the prompt to the language model',
  'Språkmodell': 'Language model',
  'Svar med generert tekst': 'Reply with generated text',
  'Svar: generert tekst': 'Reply: generated text',
  'UiOs tjenere': "UiO's servers",
  'avtalt måte å': 'agreed way for',
  'snakke sammen på': 'systems to talk',
  'du setter opp selv': 'you set up yourself',
  'kjører lokalt': 'runs locally',
  'satt opp av andre': 'set up by others',
  'språkmodell (LLM)': 'language model (LLM)',
  'En laptop med en agent-app sender en forespørsel over internett til språkmodellen på gpt.uio.no og får et svar tilbake.':
    'A laptop with an agent app sends a request over the internet to the language model on gpt.uio.no and gets a reply back.',
  'To veier til samme språkmodell: du kan bruke et chat-vindu som andre har satt opp for deg, eller din egen app eller agent som du setter opp selv. Begge kobler seg til språkmodellen gjennom det samme API-et.':
    'Two routes to the same language model: you can use a chat window that others have set up for you, or your own app or agent that you set up yourself. Both connect to the language model through the same API.',
  'Forløp i fire steg: agent-appen sender en forespørsel med API-nøkkel og prompt, gpt.uio.no sjekker nøkkelen og sender prompten til språkmodellen, svaret sendes tilbake over internett, og agenten bruker svaret.':
    'Four steps: the agent app sends a request with an API key and a prompt, gpt.uio.no checks the key and sends the prompt to the language model, the reply is sent back over the internet, and the agent uses the reply.',
  // SkillFigure
  '+ skill: klarspråk': '+ skill: klarsprak',
  '1. Agenten kjenner en kort oversikt': '1. The agent knows a short overview',
  '2. Hele skillen åpnes ved behov': '2. The whole skill opens when needed',
  'Agent': 'Agent',
  'Jobber mot Canvas API': 'Works with the Canvas API',
  'Klar tekst': 'Clear text',
  'Kvalitetssikrer norsk tekst': 'Quality-checks Norwegian text',
  'Lager trusselmodeller': 'Creates threat models',
  'Med skill': 'With skill',
  'Uten skill': 'Without skill',
  'Vanlig svar': 'Ordinary reply',
  'bakgrunn og eksempler ved behov': 'background and examples if needed',
  'følger oppskriften': 'follows the recipe',
  'ikke tilpasset': 'not tailored',
  'navn, beskrivelse og instruksjoner': 'name, description, instructions',
  'passer': 'fits',
  'valgfrie skript agenten kan kjøre': 'optional scripts the agent can run',
  'Til venstre gir en agent uten skill et vanlig svar som ikke er tilpasset. Til høyre er en skill koblet på agenten, og svaret følger skillens oppskrift.':
    'On the left, an agent without a skill gives an ordinary, untailored reply. On the right, a skill is attached to the agent, and the reply follows the recipe in the skill.',
  'Agenten kjenner først bare navn og en kort beskrivelse av hver skill. Når oppgaven passer til skillen klarsprak, åpnes hele skillen med instruksjoner, bakgrunnsmateriale og eventuelle skript.':
    'The agent first knows only the name and a short description of each skill. When the task fits the klarsprak skill, the whole skill opens with its instructions, background material and any scripts.',
  // ModellFigure
  'Inngangen': 'The entrance',
  'Språkmodellene': 'The language models',
  'Interne modeller': 'In-house models',
  'Eksterne modeller': 'External models',
  'én felles port': 'one shared gateway',
  'Kjører på UiOs egne tjenere': "Runs on UiO's own servers",
  'Kjører på NTNUs tjenere': "Runs on NTNU's servers",
  'Microsofts skytjeneste': "Microsoft's cloud service",
  'Claude-modeller': 'Claude models',
  'gpt.uio.no er den felles inngangen. Herfra går det veier til språkmodeller som kjører hos UiO, hos NTNU, i Microsoft Azure og i Google Cloud.':
    'gpt.uio.no is the shared entrance. From here there are routes to language models running at UiO, at NTNU, in Microsoft Azure and in Google Cloud.',
  // KiSkolenOversikt
  'Det du bruker': 'What you use',
  'KI-agent': 'AI agent',
  'KI-assistent': 'AI assistant',
  'Koblingen': 'The connection',
  'Porten': 'The gateway',
  'Skills: oppskrifter': 'Skills: recipes',
  'Verktøy og data': 'Tools and data',
  'avtalt måte': 'agreed way',
  'du chatter med KI': 'you chat with AI',
  'porten til': 'the gateway to',
  'språkmodellene': 'the language models',
  'utfører oppgaver': 'performs tasks',
  'å snakke': 'to talk',
  'sammen på': 'together',
  'KI-assistenter': 'AI assistants',
  'KI-agenter': 'AI agents',
  'Oversikt over hvordan KI-assistent, KI-agent, skills, API, MCP, gpt.uio.no og språkmodellene henger sammen':
    'Overview of how the AI assistant, AI agent, skills, API, MCP, gpt.uio.no and the language models fit together',
};

export function figureText(lang: Lang) {
  return (s: string): string => (lang === 'en' ? (en[s] ?? s) : s);
}
