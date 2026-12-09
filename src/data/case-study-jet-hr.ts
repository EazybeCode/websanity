/**
 * Copy for /case-studies/jet-hr, from the JetHR_Eazybe_Case_Study_web deck.
 * Strings only; layout and markup live in the page component.
 *
 * The chat mock-up and Jet HR's mission stay in Italian (their own words).
 * The deck marks every Jet HR quote "TO APPROVE", so those only render once
 * `quotesApproved` is true. Sagar Dewan's quote is Eazybe's own and always shows.
 * Reply time under 30 seconds is a pilot goal; final results are due before
 * Christmas 2026.
 */

export interface Stat {
  value: string
  label: string
  note?: string
}

export interface JetHrQuote {
  quote: string
  by: string
}

export interface JetHrContent {
  meta: { title: string; description: string; ogDescription: string }
  breadcrumb: { home: string; hub: string; current: string }
  /** Jet HR has not approved its quotes yet; they render only once true. */
  quotesApproved: boolean
  hero: {
    eyebrow: string
    h1Pre: string
    h1Company: string
    h1Highlight: string
    h1Tail: string
    h1Bold: string
    subtitle: string
    stats: Stat[]
  }
  about: {
    tag: string
    h2Lead: string
    h2Highlight: string
    bodyPre: string
    bodyBold: string
    bodyMid: string
    bodyBold2: string
    bodyEnd: string
    missionLabel: string
    mission: string
    missionTranslation: string
    lines: string[]
    facts: Stat[]
    fitBold: string
    fitBody: string
    source: string
  }
  opportunity: {
    tag: string
    h2Lead: string
    h2Highlight: string
    body: string
    rows: { value: string; text: string }[]
    photoAlt: string
    source: string
  }
  rule: {
    tag: string
    h2Lead: string
    h2Highlight: string
    quote: JetHrQuote
    cards: { label: string; title: string; body: string }[]
    photoAlt: string
  }
  flow: {
    tag: string
    h2Lead: string
    h2Highlight: string
    subtitle: string
    chatTitle: string
    chatSub: string
    aiLabel: string
    panelTag: string
    beforeLabel: string
    beforeValue: string
    goalLabel: string
    goalValue: string
    steps: { text: string; badge: string }[]
    note: string
  }
  parts: {
    tag: string
    h2Lead: string
    h2Highlight: string
    items: { num: string; status: string; title: string; body: string; foot: string; testing?: boolean }[]
  }
  steps: {
    tag: string
    h2Lead: string
    h2Highlight: string
    photoAlt: string
    note: string
    items: { who: string; title: string; body: string }[]
  }
  mcp: {
    tag: string
    h2Lead: string
    h2Highlight: string
    bodyPre: string
    bodyBold: string
    bodyEnd: string
    quote: JetHrQuote
    setupLabel: string
    setupNote: string
    setup: string[]
    photoAlt: string
  }
  plan: {
    tag: string
    h2Lead: string
    h2Highlight: string
    quote: JetHrQuote
    photoAlt: string
    teamLabel: string
    todayLabel: string
    planLabel: string
    summary: Stat[]
    rows: { team: string; today: string; plan: string }[]
    source: string
  }
  results: {
    tag: string
    h2Lead: string
    h2Highlight: string
    aspectLabel: string
    beforeLabel: string
    afterLabel: string
    rows: { aspect: string; before: string; after: string }[]
    soFarLead: string
    soFarHighlight: string
    quote: JetHrQuote
    stats: Stat[]
    note: string
  }
  why: { tag: string; partners: string; stats: Stat[]; nextLabel: string; next: string[] }
  finalCta: { h2: string; body: string; primary: string; secondary: string; footnote: string; backToHub: string }
}

/** The sample chat from the deck (kept in Italian, it is illustrative). */
export const JETHR_CHAT = [
  { kind: 'sys', text: 'Lead downloaded: Guida cedolini' },
  { kind: 'ai', text: 'Ciao Marco! Ho visto che hai scaricato la guida sui cedolini. Quanti dipendenti avete?', time: '09:00:14' },
  { kind: 'in', text: 'Siamo in 35. Gestiamo tutto con il commercialista.', time: '09:02' },
  { kind: 'ai', text: 'Perfetto. Ti va una demo di 20 minuti? Domani alle 10:00 o alle 15:00?', time: '09:02:21' },
  { kind: 'in', text: 'Domani alle 10 va bene!', time: '09:03' },
  { kind: 'sys', text: 'Demo booked · handed to the rep' },
] as const

const MISSION = '“Essere il sistema operativo delle imprese italiane. Per liberarle dalla burocrazia.”'
const Q_SALES_NUMBER = 'We could have big improvements having the bots texting the leads directly on sales number.'
const Q_BEST_OPTION = 'We already tried to explore other options for our agents, but we saw that this was the best option in general.'
const Q_AGENT = 'Everyone that works on sales needs an agent that helps.'
const Q_MCP = 'Everything can be built from inside the AI that you are already using.'

const en: JetHrContent = {
  meta: {
    title: 'Jet HR Case Study - WhatsApp Leads Answered by AI | Eazybe',
    description:
      'How Jet HR, Italian HR and payroll software, runs its own AI agents on its sellers’ WhatsApp numbers with Eazybe, aiming to reply to leads in under 30 seconds.',
    ogDescription:
      'Jet HR’s own AI agents now talk to leads from the sales team’s WhatsApp numbers, through Eazybe. The goal: first reply in under 30 seconds.',
  },
  breadcrumb: { home: 'Home', hub: 'Case Studies', current: 'Jet HR' },
  quotesApproved: false,
  hero: {
    eyebrow: 'Customer story · AI agents · Coexistence · MCP · HR tech · Italy',
    h1Pre: 'How',
    h1Company: 'Jet HR',
    h1Highlight: 'Answers WhatsApp Leads In Seconds',
    h1Tail: 'with',
    h1Bold: 'Eazybe AI Agents',
    subtitle: 'Their own AI agents now talk to leads from the sales team’s WhatsApp numbers, through Eazybe. The goal: first reply in under 30 seconds.',
    stats: [
      { value: '2–4 min → <30 s', label: 'first reply time · pilot goal, results before Christmas' },
      { value: '45', label: 'Eazybe licences live on Jet HR’s workspace today' },
      { value: '100', label: 'licences planned by mid-2027 as the sales team doubles' },
    ],
  },
  about: {
    tag: 'About the customer',
    h2Lead: 'Payroll And HR,',
    h2Highlight: 'Without The Paperwork',
    bodyPre: '',
    bodyBold: 'Jet HR',
    bodyMid: ' is HR and payroll software for Italian companies. It helps them hire, manage and pay their people, from the first hire to large enterprises. It was founded in ',
    bodyBold2: 'Milan in 2022',
    bodyEnd: ' by Marco Ogliengo and Francesco Scalambrino.',
    missionLabel: 'Their mission',
    mission: MISSION,
    missionTranslation: 'To be the operating system of Italian companies, and free them from bureaucracy.',
    lines: ['Payroll · cedolini, stipendi, F24', 'HR · hiring, leave, attendance', 'Recupero AI · AI agents find savings', 'Jet HR Enterprises · since Apr 2026'],
    facts: [
      { label: 'Companies', value: '1,500+', note: 'chose Jet HR' },
      { label: 'Team', value: '250+', note: 'people, 3x in 12 months' },
      { label: 'Payslips', value: '20k+', note: 'processed every month' },
      { label: 'Raised', value: '€41M', note: 'Exor Ventures, Picus, Base10' },
      { label: 'Capterra', value: '4.8/5', note: 'user rating' },
      { label: 'Security', value: 'ISO 27001', note: 'GDPR, EU servers' },
      { label: 'Recupero AI', value: '€1,521', note: 'average recovered per employee, validated by PwC' },
      { label: 'Customer love', value: 'NPS 60+', note: 'net promoter score' },
      { label: 'Ranked', value: 'Sifted 100', note: 'fastest-growing startups in Southern Europe, 2026' },
    ],
    fitBold: 'Where Eazybe fits:',
    fitBody: 'Jet HR’s sales team nurtures leads on WhatsApp. Eazybe connects their AI agents and sellers to those chats.',
    source: 'Sources: jethr.com (Home, Chi siamo) · figures as published by Jet HR',
  },
  opportunity: {
    tag: 'The opportunity',
    h2Lead: 'Leads Download Content.',
    h2Highlight: 'Every Reply Counts',
    body: 'Jet HR shares guides and other content with prospects. When someone downloads one, the sales team follows up on WhatsApp. A fast, personal reply is what turns a download into a demo.',
    rows: [
      { value: '2–4 min', text: 'reply time before, with their own agent through the API' },
      { value: '6–12 months', text: 'sales cycle, as prospects keep downloading content for months' },
      { value: 'Sep–Dec', text: 'high season, the busiest months for their sales team' },
    ],
    photoAlt: 'A business owner reading a downloaded guide on a laptop in a Milan café, with a WhatsApp message on her phone',
    source: 'Source: Jet HR calls with Eazybe, 31 Jul and 18 Nov 2026 · photo is an AI-generated scene',
  },
  rule: {
    tag: 'The one rule',
    h2Lead: 'AI For Sales.',
    h2Highlight: 'On The Seller’s Own Number',
    quote: { quote: Q_SALES_NUMBER, by: 'Giulio Giovanni Altomari · Jet HR' },
    cards: [
      { label: 'The agent’s job', title: 'Only sales, only qualification', body: 'Nurture the lead, understand why they downloaded the content, and book a demo. No customer support on WhatsApp.' },
      { label: 'What Eazybe adds', title: 'Coexistence + webhooks', body: 'Jet HR’s agents run on their own endpoint and talk through Eazybe webhooks. Coexistence puts them on the sales team’s real numbers.' },
    ],
    photoAlt: 'A phone showing an AI reply on WhatsApp to a lead who downloaded a payroll guide',
  },
  flow: {
    tag: 'How it looks',
    h2Lead: 'From Download',
    h2Highlight: 'To Demo Booked',
    subtitle: 'The AI agent replies, qualifies and books. The seller takes over with the full chat in front of them.',
    chatTitle: 'Sales rep · Jet HR',
    chatSub: 'Same number · AI on',
    aiLabel: 'AI agent',
    panelTag: 'First reply time',
    beforeLabel: 'Before · own agent via API',
    beforeValue: '2–4 min',
    goalLabel: 'Goal · with Eazybe',
    goalValue: 'under 30 sec',
    steps: [
      { text: 'Lead qualified by lead magnet', badge: 'AI' },
      { text: 'Demo booked for tomorrow 10:00', badge: 'Demo' },
      { text: 'Rep takes over with full history', badge: 'Same number' },
    ],
    note: 'Illustrative animation · sample chat · reply time shown as the pilot goal',
  },
  parts: {
    tag: 'How Eazybe works for Jet HR',
    h2Lead: 'Four Parts.',
    h2Highlight: 'One Connected Flow',
    items: [
      { num: '01', status: 'Live', title: 'Conversation management', body: '45 licences on Eazybe. Chats and contacts connect to HubSpot.', foot: 'WhatsApp → HubSpot' },
      { num: '02', status: 'Testing', title: 'Outreach', body: 'Broadcasts and templates, now turned on with the Scale Up plan.', foot: 'Templates · Broadcasts', testing: true },
      { num: '03', status: 'Testing', title: 'Sales intelligence', body: 'The Eazybe MCP, to build templates and agents from Claude or Codex.', foot: 'MCP · Claude · Codex', testing: true },
      { num: '04', status: 'Live', title: 'AI agents', body: 'Jet HR’s own agents, on one endpoint, through Eazybe webhooks.', foot: 'Reply · Qualify · Book' },
    ],
  },
  steps: {
    tag: 'Part 4 · AI agents',
    h2Lead: 'The AI Starts.',
    h2Highlight: 'The Seller Closes',
    photoAlt: 'A smiling seller with a headset talking to a prospect in a Milan office',
    note: 'Jet HR also uses WhatsApp agents for meeting reminders and to help BDRs with outbound calls.',
    items: [
      { who: '01 · The lead', title: 'Downloads content', body: 'A guide or other lead magnet from Jet HR' },
      { who: '02 · AI agent', title: 'Writes on WhatsApp', body: 'From the seller’s own number, using coexistence' },
      { who: '03 · AI agent', title: 'Qualifies and books', body: 'Asks the right questions, books the demo, sends reminders' },
      { who: '04 · The seller', title: 'Takes over', body: 'Same number, full history, ready for the demo' },
    ],
  },
  mcp: {
    tag: 'Part 3 · Eazybe MCP',
    h2Lead: 'Build It All',
    h2Highlight: 'From Inside Claude',
    bodyPre: 'With the ',
    bodyBold: 'Eazybe MCP',
    bodyEnd: ', Jet HR can create templates, send them and build agents on top, straight from Claude or Codex. Eazybe’s own team works this way.',
    quote: { quote: Q_MCP, by: 'Sagar Dewan · Eazybe' },
    setupLabel: 'Setting it up',
    setupNote: 'Jet HR is stress-testing the MCP before Christmas.',
    setup: ['Click “MCP connection” in Eazybe', 'Copy the URL', 'Paste it as a connector in Claude or Codex', 'Build templates and agents by chatting'],
    photoAlt: 'A developer asking an AI assistant to create a WhatsApp template, with a WhatsApp, AI agent and CRM flow on a second screen',
  },
  plan: {
    tag: 'The plan for 2027',
    h2Lead: 'A Sales Team That Doubles.',
    h2Highlight: 'One Platform For All Of It',
    quote: { quote: Q_AGENT, by: 'Simone Longo · Jet HR' },
    photoAlt: 'A busy sales floor in Milan with inbound, low-intent and outbound boards on a screen',
    teamLabel: 'Team',
    todayLabel: 'Today',
    planLabel: '2027 plan',
    summary: [
      { value: '15 → 41', label: 'full-cycle sellers, today vs the 2027 plan' },
      { value: '45 → 100', label: 'Eazybe licences by mid-2027' },
    ],
    rows: [
      { team: 'Inbound full cycle', today: '5', plan: '10' },
      { team: 'Low-intent full cycle', today: '5', plan: '15' },
      { team: 'Outbound full cycle', today: '5', plan: '16' },
      { team: 'BDRs', today: '42, not yet on Eazybe', plan: 'Next to move' },
      { team: 'Eazybe licences', today: '45', plan: '100 by mid-2027' },
    ],
    source: 'Source: Jet HR call with Eazybe, 18 Nov 2026 · plans, not final numbers · photo is an AI-generated scene',
  },
  results: {
    tag: 'Before and after',
    h2Lead: 'Same Team. Same Numbers.',
    h2Highlight: 'Faster Replies',
    aspectLabel: 'Area',
    beforeLabel: 'Before',
    afterLabel: 'With Eazybe',
    rows: [
      { aspect: 'First reply', before: '2–4 minutes', after: 'Under 30 seconds (goal)' },
      { aspect: 'Which number', before: 'A separate API number', after: 'The seller’s own number, with coexistence' },
      { aspect: 'AI agents', before: 'Their own agent on the API', after: 'Same agents, one endpoint, Eazybe webhooks' },
      { aspect: 'Chat data', before: 'Tracked by their own service', after: 'Raw chat data by webhook, ready for their analytics' },
      { aspect: 'Templates and agents', before: 'Managed by hand', after: 'Built from Claude or Codex with the MCP (testing)' },
    ],
    soFarLead: 'The Results',
    soFarHighlight: 'So Far',
    quote: { quote: Q_BEST_OPTION, by: 'Giulio Giovanni Altomari · Jet HR' },
    stats: [
      { label: 'Licences', value: '45', note: 'live on Eazybe' },
      { label: 'Coexistence', value: '6', note: 'sellers with AI on their own number' },
      { label: 'Reply time', value: '<30 s', note: 'pilot goal' },
      { label: 'Next rollout', value: '100', note: 'licences planned by mid-2027' },
    ],
    note: 'Pilot goals until Jet HR’s test ends. Final results expected before Christmas 2026.',
  },
  why: {
    tag: 'Why teams choose Eazybe',
    partners: 'Meta Official Business Partner · HubSpot App Partner',
    stats: [
      { value: '30,000+', label: 'users worldwide' },
      { value: '40+', label: 'countries' },
      { value: '4.3★', label: 'HubSpot App Marketplace rating' },
      { value: 'SOC 2 Type II', label: 'GDPR · CCPA · PCI DSS' },
    ],
    nextLabel: 'Next for Jet HR',
    next: ['5 more licences for a low-intent agent', 'Coexistence for the whole sales team', 'MCP for templates and agents'],
  },
  finalCta: {
    h2: 'Every Lead Answered In Seconds, On Your Team’s Own WhatsApp',
    body: 'WhatsApp AI agents for CRM teams. HubSpot, Salesforce, Zoho, Pipedrive, Odoo and more.',
    primary: 'Start 4-day free trial',
    secondary: 'Book a demo',
    footnote: '4-day free trial · no card',
    backToHub: 'All case studies',
  },
}

/* -------------------------------------------------------------------------- */
/* Brazilian Portuguese                                                        */
/* -------------------------------------------------------------------------- */

const br: JetHrContent = {
  meta: {
    title: 'Case Jet HR - Leads do WhatsApp respondidos por IA | Eazybe',
    description:
      'A Jet HR, software italiano de RH e folha, roda seus agentes de IA nos números de WhatsApp dos vendedores pela Eazybe, com meta de resposta em 30 s.',
    ogDescription:
      'Os agentes de IA da Jet HR falam com os leads pelos números de WhatsApp da equipe de vendas, via Eazybe. Meta: primeira resposta em menos de 30 segundos.',
  },
  breadcrumb: { home: 'Início', hub: 'Casos de Sucesso', current: 'Jet HR' },
  quotesApproved: false,
  hero: {
    eyebrow: 'História de cliente · Agentes de IA · Coexistence · MCP · HR tech · Itália',
    h1Pre: 'Como a',
    h1Company: 'Jet HR',
    h1Highlight: 'responde leads do WhatsApp em segundos',
    h1Tail: 'com os',
    h1Bold: 'agentes de IA da Eazybe',
    subtitle: 'Os agentes de IA da própria Jet HR agora falam com os leads pelos números de WhatsApp da equipe de vendas, via Eazybe. A meta: primeira resposta em menos de 30 segundos.',
    stats: [
      { value: '2–4 min → <30 s', label: 'tempo da primeira resposta · meta do piloto, resultados antes do Natal' },
      { value: '45', label: 'licenças da Eazybe ativas no workspace da Jet HR hoje' },
      { value: '100', label: 'licenças previstas até meados de 2027, com a equipe de vendas dobrando' },
    ],
  },
  about: {
    tag: 'Sobre o cliente',
    h2Lead: 'Folha e RH,',
    h2Highlight: 'sem papelada',
    bodyPre: 'A ',
    bodyBold: 'Jet HR',
    bodyMid: ' é um software de RH e folha de pagamento para empresas italianas. Ajuda a contratar, gerir e pagar as pessoas, da primeira contratação às grandes empresas. Foi fundada em ',
    bodyBold2: 'Milão em 2022',
    bodyEnd: ' por Marco Ogliengo e Francesco Scalambrino.',
    missionLabel: 'A missão deles',
    mission: MISSION,
    missionTranslation: 'Ser o sistema operacional das empresas italianas e libertá-las da burocracia.',
    lines: ['Folha · cedolini, stipendi, F24', 'RH · contratação, férias, ponto', 'Recupero AI · agentes de IA encontram economia', 'Jet HR Enterprises · desde abr 2026'],
    facts: [
      { label: 'Empresas', value: '1.500+', note: 'escolheram a Jet HR' },
      { label: 'Equipe', value: '250+', note: 'pessoas, 3x em 12 meses' },
      { label: 'Holerites', value: '20 mil+', note: 'processados por mês' },
      { label: 'Captação', value: '€41M', note: 'Exor Ventures, Picus, Base10' },
      { label: 'Capterra', value: '4,8/5', note: 'nota dos usuários' },
      { label: 'Segurança', value: 'ISO 27001', note: 'GDPR, servidores na UE' },
      { label: 'Recupero AI', value: '€1.521', note: 'recuperados em média por funcionário, validado pela PwC' },
      { label: 'Satisfação', value: 'NPS 60+', note: 'net promoter score' },
      { label: 'Ranking', value: 'Sifted 100', note: 'startups que mais crescem no Sul da Europa, 2026' },
    ],
    fitBold: 'Onde a Eazybe entra:',
    fitBody: 'a equipe de vendas da Jet HR nutre leads pelo WhatsApp. A Eazybe conecta os agentes de IA e os vendedores a essas conversas.',
    source: 'Fontes: jethr.com (Home, Chi siamo) · números divulgados pela Jet HR',
  },
  opportunity: {
    tag: 'A oportunidade',
    h2Lead: 'Leads baixam conteúdo.',
    h2Highlight: 'Cada resposta conta',
    body: 'A Jet HR compartilha guias e outros conteúdos com prospects. Quando alguém baixa um, a equipe de vendas faz o follow-up pelo WhatsApp. Uma resposta rápida e pessoal é o que transforma um download em demo.',
    rows: [
      { value: '2–4 min', text: 'de resposta antes, com o próprio agente via API' },
      { value: '6–12 meses', text: 'de ciclo de vendas, com prospects baixando conteúdo por meses' },
      { value: 'Set–Dez', text: 'alta temporada, os meses mais intensos da equipe de vendas' },
    ],
    photoAlt: 'Uma empresária lendo um guia baixado no notebook em um café de Milão, com uma mensagem de WhatsApp no celular',
    source: 'Fonte: calls da Jet HR com a Eazybe, 31 jul e 18 nov 2026 · a foto é uma cena gerada por IA',
  },
  rule: {
    tag: 'A única regra',
    h2Lead: 'IA para vendas.',
    h2Highlight: 'No número do próprio vendedor',
    quote: { quote: Q_SALES_NUMBER, by: 'Giulio Giovanni Altomari · Jet HR' },
    cards: [
      { label: 'O trabalho do agente', title: 'Só vendas, só qualificação', body: 'Nutrir o lead, entender por que ele baixou o conteúdo e agendar uma demo. Nada de suporte ao cliente pelo WhatsApp.' },
      { label: 'O que a Eazybe acrescenta', title: 'Coexistence + webhooks', body: 'Os agentes da Jet HR rodam no próprio endpoint e conversam via webhooks da Eazybe. O Coexistence coloca os agentes nos números reais da equipe de vendas.' },
    ],
    photoAlt: 'Um celular mostrando uma resposta de IA no WhatsApp para um lead que baixou um guia de folha',
  },
  flow: {
    tag: 'Como fica',
    h2Lead: 'Do download',
    h2Highlight: 'à demo agendada',
    subtitle: 'O agente de IA responde, qualifica e agenda. O vendedor assume com toda a conversa à frente.',
    chatTitle: 'Vendedor · Jet HR',
    chatSub: 'Mesmo número · IA ativa',
    aiLabel: 'Agente de IA',
    panelTag: 'Tempo da primeira resposta',
    beforeLabel: 'Antes · agente próprio via API',
    beforeValue: '2–4 min',
    goalLabel: 'Meta · com a Eazybe',
    goalValue: 'menos de 30 s',
    steps: [
      { text: 'Lead qualificado pelo conteúdo baixado', badge: 'IA' },
      { text: 'Demo agendada para amanhã às 10:00', badge: 'Demo' },
      { text: 'Vendedor assume com todo o histórico', badge: 'Mesmo número' },
    ],
    note: 'Animação ilustrativa · conversa de exemplo · tempo de resposta mostrado como meta do piloto',
  },
  parts: {
    tag: 'Como a Eazybe funciona para a Jet HR',
    h2Lead: 'Quatro partes.',
    h2Highlight: 'Um fluxo conectado',
    items: [
      { num: '01', status: 'Ativo', title: 'Gestão de conversas', body: '45 licenças na Eazybe. Conversas e contatos conectados ao HubSpot.', foot: 'WhatsApp → HubSpot' },
      { num: '02', status: 'Em teste', title: 'Prospecção', body: 'Disparos e templates, agora ativados com o plano Scale Up.', foot: 'Templates · Disparos', testing: true },
      { num: '03', status: 'Em teste', title: 'Inteligência de vendas', body: 'O MCP da Eazybe, para criar templates e agentes pelo Claude ou pelo Codex.', foot: 'MCP · Claude · Codex', testing: true },
      { num: '04', status: 'Ativo', title: 'Agentes de IA', body: 'Os próprios agentes da Jet HR, em um só endpoint, via webhooks da Eazybe.', foot: 'Responder · Qualificar · Agendar' },
    ],
  },
  steps: {
    tag: 'Parte 4 · Agentes de IA',
    h2Lead: 'A IA começa.',
    h2Highlight: 'O vendedor fecha',
    photoAlt: 'Um vendedor sorrindo com headset conversando com um prospect em um escritório em Milão',
    note: 'A Jet HR também usa agentes no WhatsApp para lembretes de reunião e para ajudar os BDRs nas ligações de prospecção.',
    items: [
      { who: '01 · O lead', title: 'Baixa um conteúdo', body: 'Um guia ou outro material rico da Jet HR' },
      { who: '02 · Agente de IA', title: 'Escreve no WhatsApp', body: 'Do número do próprio vendedor, com coexistence' },
      { who: '03 · Agente de IA', title: 'Qualifica e agenda', body: 'Faz as perguntas certas, agenda a demo e envia lembretes' },
      { who: '04 · O vendedor', title: 'Assume a conversa', body: 'Mesmo número, histórico completo, pronto para a demo' },
    ],
  },
  mcp: {
    tag: 'Parte 3 · MCP da Eazybe',
    h2Lead: 'Construa tudo',
    h2Highlight: 'de dentro do Claude',
    bodyPre: 'Com o ',
    bodyBold: 'MCP da Eazybe',
    bodyEnd: ', a Jet HR pode criar templates, enviá-los e montar agentes sobre eles, direto do Claude ou do Codex. A própria equipe da Eazybe trabalha assim.',
    quote: { quote: Q_MCP, by: 'Sagar Dewan · Eazybe' },
    setupLabel: 'Como configurar',
    setupNote: 'A Jet HR está fazendo um teste de estresse do MCP antes do Natal.',
    setup: ['Clique em “MCP connection” na Eazybe', 'Copie a URL', 'Cole como conector no Claude ou no Codex', 'Crie templates e agentes conversando'],
    photoAlt: 'Um desenvolvedor pedindo a um assistente de IA para criar um template de WhatsApp, com um fluxo WhatsApp, agente de IA e CRM em outra tela',
  },
  plan: {
    tag: 'O plano para 2027',
    h2Lead: 'Uma equipe de vendas que dobra.',
    h2Highlight: 'Uma plataforma para tudo',
    quote: { quote: Q_AGENT, by: 'Simone Longo · Jet HR' },
    photoAlt: 'Uma equipe de vendas em Milão com quadros de inbound, baixa intenção e outbound em uma tela',
    teamLabel: 'Equipe',
    todayLabel: 'Hoje',
    planLabel: 'Plano 2027',
    summary: [
      { value: '15 → 41', label: 'vendedores de ciclo completo, hoje vs plano 2027' },
      { value: '45 → 100', label: 'licenças da Eazybe até meados de 2027' },
    ],
    rows: [
      { team: 'Inbound ciclo completo', today: '5', plan: '10' },
      { team: 'Baixa intenção ciclo completo', today: '5', plan: '15' },
      { team: 'Outbound ciclo completo', today: '5', plan: '16' },
      { team: 'BDRs', today: '42, ainda fora da Eazybe', plan: 'Próximos a migrar' },
      { team: 'Licenças da Eazybe', today: '45', plan: '100 até meados de 2027' },
    ],
    source: 'Fonte: call da Jet HR com a Eazybe, 18 nov 2026 · planos, não números finais · a foto é uma cena gerada por IA',
  },
  results: {
    tag: 'Antes e depois',
    h2Lead: 'Mesma equipe. Mesmos números.',
    h2Highlight: 'Respostas mais rápidas',
    aspectLabel: 'Área',
    beforeLabel: 'Antes',
    afterLabel: 'Com a Eazybe',
    rows: [
      { aspect: 'Primeira resposta', before: '2–4 minutos', after: 'Menos de 30 segundos (meta)' },
      { aspect: 'Qual número', before: 'Um número de API separado', after: 'O número do próprio vendedor, com coexistence' },
      { aspect: 'Agentes de IA', before: 'Agente próprio na API', after: 'Os mesmos agentes, um endpoint, webhooks da Eazybe' },
      { aspect: 'Dados das conversas', before: 'Registrados pelo próprio serviço', after: 'Dados brutos por webhook, prontos para a análise deles' },
      { aspect: 'Templates e agentes', before: 'Gerenciados à mão', after: 'Criados no Claude ou no Codex com o MCP (em teste)' },
    ],
    soFarLead: 'Os resultados',
    soFarHighlight: 'até agora',
    quote: { quote: Q_BEST_OPTION, by: 'Giulio Giovanni Altomari · Jet HR' },
    stats: [
      { label: 'Licenças', value: '45', note: 'ativas na Eazybe' },
      { label: 'Coexistence', value: '6', note: 'vendedores com IA no próprio número' },
      { label: 'Tempo de resposta', value: '<30 s', note: 'meta do piloto' },
      { label: 'Próxima fase', value: '100', note: 'licenças previstas até meados de 2027' },
    ],
    note: 'Metas do piloto até o fim do teste da Jet HR. Resultados finais esperados antes do Natal de 2026.',
  },
  why: {
    tag: 'Por que os times escolhem a Eazybe',
    partners: 'Meta Official Business Partner · HubSpot App Partner',
    stats: [
      { value: '30.000+', label: 'usuários no mundo' },
      { value: '40+', label: 'países' },
      { value: '4.3★', label: 'nota no HubSpot App Marketplace' },
      { value: 'SOC 2 Type II', label: 'GDPR · CCPA · PCI DSS' },
    ],
    nextLabel: 'Próximos passos da Jet HR',
    next: ['Mais 5 licenças para um agente de baixa intenção', 'Coexistence para toda a equipe de vendas', 'MCP para templates e agentes'],
  },
  finalCta: {
    h2: 'Cada lead respondido em segundos, no WhatsApp da sua própria equipe',
    body: 'Agentes de IA para WhatsApp para equipes que usam CRM. HubSpot, Salesforce, Zoho, Pipedrive, Odoo e mais.',
    primary: 'Teste grátis de 4 dias',
    secondary: 'Agendar demo',
    footnote: 'Teste grátis de 4 dias · sem cartão',
    backToHub: 'Todos os casos de sucesso',
  },
}

/* -------------------------------------------------------------------------- */
/* Spanish                                                                     */
/* -------------------------------------------------------------------------- */

const es: JetHrContent = {
  meta: {
    title: 'Caso Jet HR - Leads de WhatsApp respondidos con IA | Eazybe',
    description:
      'Cómo Jet HR, software italiano de RR. HH. y nómina, usa sus propios agentes de IA en los números de WhatsApp de sus comerciales con Eazybe, con meta de 30 s.',
    ogDescription:
      'Los agentes de IA de Jet HR hablan con los leads desde los números de WhatsApp del equipo de ventas, con Eazybe. Meta: primera respuesta en menos de 30 s.',
  },
  breadcrumb: { home: 'Inicio', hub: 'Casos de Éxito', current: 'Jet HR' },
  quotesApproved: false,
  hero: {
    eyebrow: 'Historia de cliente · Agentes de IA · Coexistence · MCP · HR tech · Italia',
    h1Pre: 'Cómo',
    h1Company: 'Jet HR',
    h1Highlight: 'responde a los leads de WhatsApp en segundos',
    h1Tail: 'con los',
    h1Bold: 'agentes de IA de Eazybe',
    subtitle: 'Los agentes de IA de Jet HR ya hablan con los leads desde los números de WhatsApp del equipo de ventas, a través de Eazybe. La meta: primera respuesta en menos de 30 segundos.',
    stats: [
      { value: '2–4 min → <30 s', label: 'tiempo de primera respuesta · meta del piloto, resultados antes de Navidad' },
      { value: '45', label: 'licencias de Eazybe activas hoy en el workspace de Jet HR' },
      { value: '100', label: 'licencias previstas para mediados de 2027, con el equipo de ventas duplicado' },
    ],
  },
  about: {
    tag: 'Sobre el cliente',
    h2Lead: 'Nómina y RR. HH.,',
    h2Highlight: 'sin papeleo',
    bodyPre: '',
    bodyBold: 'Jet HR',
    bodyMid: ' es un software de RR. HH. y nómina para empresas italianas. Les ayuda a contratar, gestionar y pagar a su gente, desde la primera contratación hasta las grandes empresas. Se fundó en ',
    bodyBold2: 'Milán en 2022',
    bodyEnd: ' por Marco Ogliengo y Francesco Scalambrino.',
    missionLabel: 'Su misión',
    mission: MISSION,
    missionTranslation: 'Ser el sistema operativo de las empresas italianas y liberarlas de la burocracia.',
    lines: ['Nómina · cedolini, stipendi, F24', 'RR. HH. · contratación, vacaciones, asistencia', 'Recupero AI · agentes de IA que encuentran ahorros', 'Jet HR Enterprises · desde abr 2026'],
    facts: [
      { label: 'Empresas', value: '1.500+', note: 'eligieron Jet HR' },
      { label: 'Equipo', value: '250+', note: 'personas, 3x en 12 meses' },
      { label: 'Nóminas', value: '20.000+', note: 'procesadas cada mes' },
      { label: 'Financiación', value: '€41M', note: 'Exor Ventures, Picus, Base10' },
      { label: 'Capterra', value: '4,8/5', note: 'valoración de usuarios' },
      { label: 'Seguridad', value: 'ISO 27001', note: 'GDPR, servidores en la UE' },
      { label: 'Recupero AI', value: '€1.521', note: 'recuperados de media por empleado, validado por PwC' },
      { label: 'Satisfacción', value: 'NPS 60+', note: 'net promoter score' },
      { label: 'Ranking', value: 'Sifted 100', note: 'startups de mayor crecimiento del sur de Europa, 2026' },
    ],
    fitBold: 'Dónde encaja Eazybe:',
    fitBody: 'el equipo de ventas de Jet HR nutre leads por WhatsApp. Eazybe conecta sus agentes de IA y sus comerciales con esos chats.',
    source: 'Fuentes: jethr.com (Home, Chi siamo) · cifras publicadas por Jet HR',
  },
  opportunity: {
    tag: 'La oportunidad',
    h2Lead: 'Los leads descargan contenido.',
    h2Highlight: 'Cada respuesta cuenta',
    body: 'Jet HR comparte guías y otros contenidos con sus prospectos. Cuando alguien descarga uno, el equipo de ventas hace seguimiento por WhatsApp. Una respuesta rápida y personal es lo que convierte una descarga en una demo.',
    rows: [
      { value: '2–4 min', text: 'de respuesta antes, con su propio agente por la API' },
      { value: '6–12 meses', text: 'de ciclo de ventas, con prospectos que descargan contenido durante meses' },
      { value: 'Sep–Dic', text: 'temporada alta, los meses de más trabajo del equipo de ventas' },
    ],
    photoAlt: 'Una empresaria lee una guía descargada en su portátil en un café de Milán, con un mensaje de WhatsApp en el móvil',
    source: 'Fuente: llamadas de Jet HR con Eazybe, 31 jul y 18 nov 2026 · la foto es una escena generada con IA',
  },
  rule: {
    tag: 'La única regla',
    h2Lead: 'IA para ventas.',
    h2Highlight: 'En el número del propio comercial',
    quote: { quote: Q_SALES_NUMBER, by: 'Giulio Giovanni Altomari · Jet HR' },
    cards: [
      { label: 'El trabajo del agente', title: 'Solo ventas, solo calificación', body: 'Nutrir al lead, entender por qué descargó el contenido y agendar una demo. Nada de atención al cliente por WhatsApp.' },
      { label: 'Lo que añade Eazybe', title: 'Coexistence + webhooks', body: 'Los agentes de Jet HR funcionan en su propio endpoint y se comunican con webhooks de Eazybe. Coexistence los pone en los números reales del equipo de ventas.' },
    ],
    photoAlt: 'Un móvil con una respuesta de IA en WhatsApp a un lead que descargó una guía de nóminas',
  },
  flow: {
    tag: 'Cómo se ve',
    h2Lead: 'De la descarga',
    h2Highlight: 'a la demo agendada',
    subtitle: 'El agente de IA responde, califica y agenda. El comercial toma el relevo con todo el chat delante.',
    chatTitle: 'Comercial · Jet HR',
    chatSub: 'Mismo número · IA activa',
    aiLabel: 'Agente de IA',
    panelTag: 'Tiempo de primera respuesta',
    beforeLabel: 'Antes · agente propio por API',
    beforeValue: '2–4 min',
    goalLabel: 'Meta · con Eazybe',
    goalValue: 'menos de 30 s',
    steps: [
      { text: 'Lead calificado por el contenido descargado', badge: 'IA' },
      { text: 'Demo agendada para mañana a las 10:00', badge: 'Demo' },
      { text: 'El comercial toma el relevo con todo el historial', badge: 'Mismo número' },
    ],
    note: 'Animación ilustrativa · chat de ejemplo · tiempo de respuesta mostrado como meta del piloto',
  },
  parts: {
    tag: 'Cómo funciona Eazybe para Jet HR',
    h2Lead: 'Cuatro partes.',
    h2Highlight: 'Un flujo conectado',
    items: [
      { num: '01', status: 'Activo', title: 'Gestión de conversaciones', body: '45 licencias en Eazybe. Chats y contactos conectados con HubSpot.', foot: 'WhatsApp → HubSpot' },
      { num: '02', status: 'En prueba', title: 'Prospección', body: 'Difusiones y plantillas, ya activadas con el plan Scale Up.', foot: 'Plantillas · Difusiones', testing: true },
      { num: '03', status: 'En prueba', title: 'Inteligencia de ventas', body: 'El MCP de Eazybe, para crear plantillas y agentes desde Claude o Codex.', foot: 'MCP · Claude · Codex', testing: true },
      { num: '04', status: 'Activo', title: 'Agentes de IA', body: 'Los agentes propios de Jet HR, en un solo endpoint, con webhooks de Eazybe.', foot: 'Responder · Calificar · Agendar' },
    ],
  },
  steps: {
    tag: 'Parte 4 · Agentes de IA',
    h2Lead: 'La IA empieza.',
    h2Highlight: 'El comercial cierra',
    photoAlt: 'Un comercial sonriente con auriculares hablando con un prospecto en una oficina de Milán',
    note: 'Jet HR también usa agentes de WhatsApp para recordatorios de reuniones y para ayudar a los BDR con las llamadas salientes.',
    items: [
      { who: '01 · El lead', title: 'Descarga contenido', body: 'Una guía u otro lead magnet de Jet HR' },
      { who: '02 · Agente de IA', title: 'Escribe por WhatsApp', body: 'Desde el número del propio comercial, con coexistence' },
      { who: '03 · Agente de IA', title: 'Califica y agenda', body: 'Hace las preguntas correctas, agenda la demo y envía recordatorios' },
      { who: '04 · El comercial', title: 'Toma el relevo', body: 'Mismo número, historial completo, listo para la demo' },
    ],
  },
  mcp: {
    tag: 'Parte 3 · MCP de Eazybe',
    h2Lead: 'Créalo todo',
    h2Highlight: 'desde Claude',
    bodyPre: 'Con el ',
    bodyBold: 'MCP de Eazybe',
    bodyEnd: ', Jet HR puede crear plantillas, enviarlas y montar agentes encima, directamente desde Claude o Codex. El propio equipo de Eazybe trabaja así.',
    quote: { quote: Q_MCP, by: 'Sagar Dewan · Eazybe' },
    setupLabel: 'Cómo se configura',
    setupNote: 'Jet HR está poniendo a prueba el MCP antes de Navidad.',
    setup: ['Haz clic en “MCP connection” en Eazybe', 'Copia la URL', 'Pégala como conector en Claude o Codex', 'Crea plantillas y agentes chateando'],
    photoAlt: 'Un desarrollador pide a un asistente de IA crear una plantilla de WhatsApp, con un flujo WhatsApp, agente de IA y CRM en otra pantalla',
  },
  plan: {
    tag: 'El plan para 2027',
    h2Lead: 'Un equipo de ventas que se duplica.',
    h2Highlight: 'Una plataforma para todo',
    quote: { quote: Q_AGENT, by: 'Simone Longo · Jet HR' },
    photoAlt: 'Un equipo de ventas en Milán con tableros de inbound, baja intención y outbound en una pantalla',
    teamLabel: 'Equipo',
    todayLabel: 'Hoy',
    planLabel: 'Plan 2027',
    summary: [
      { value: '15 → 41', label: 'comerciales de ciclo completo, hoy vs el plan 2027' },
      { value: '45 → 100', label: 'licencias de Eazybe a mediados de 2027' },
    ],
    rows: [
      { team: 'Inbound ciclo completo', today: '5', plan: '10' },
      { team: 'Baja intención ciclo completo', today: '5', plan: '15' },
      { team: 'Outbound ciclo completo', today: '5', plan: '16' },
      { team: 'BDR', today: '42, aún no en Eazybe', plan: 'Los siguientes' },
      { team: 'Licencias de Eazybe', today: '45', plan: '100 a mediados de 2027' },
    ],
    source: 'Fuente: llamada de Jet HR con Eazybe, 18 nov 2026 · planes, no cifras finales · la foto es una escena generada con IA',
  },
  results: {
    tag: 'Antes y después',
    h2Lead: 'Mismo equipo. Mismos números.',
    h2Highlight: 'Respuestas más rápidas',
    aspectLabel: 'Área',
    beforeLabel: 'Antes',
    afterLabel: 'Con Eazybe',
    rows: [
      { aspect: 'Primera respuesta', before: '2–4 minutos', after: 'Menos de 30 segundos (meta)' },
      { aspect: 'Qué número', before: 'Un número de API aparte', after: 'El número del propio comercial, con coexistence' },
      { aspect: 'Agentes de IA', before: 'Su propio agente en la API', after: 'Los mismos agentes, un endpoint, webhooks de Eazybe' },
      { aspect: 'Datos de los chats', before: 'Registrados por su propio servicio', after: 'Datos en bruto por webhook, listos para su analítica' },
      { aspect: 'Plantillas y agentes', before: 'Gestionados a mano', after: 'Creados desde Claude o Codex con el MCP (en prueba)' },
    ],
    soFarLead: 'Los resultados',
    soFarHighlight: 'hasta ahora',
    quote: { quote: Q_BEST_OPTION, by: 'Giulio Giovanni Altomari · Jet HR' },
    stats: [
      { label: 'Licencias', value: '45', note: 'activas en Eazybe' },
      { label: 'Coexistence', value: '6', note: 'comerciales con IA en su propio número' },
      { label: 'Tiempo de respuesta', value: '<30 s', note: 'meta del piloto' },
      { label: 'Siguiente fase', value: '100', note: 'licencias previstas para mediados de 2027' },
    ],
    note: 'Metas del piloto hasta que termine la prueba de Jet HR. Resultados finales previstos antes de Navidad de 2026.',
  },
  why: {
    tag: 'Por qué los equipos eligen Eazybe',
    partners: 'Meta Official Business Partner · HubSpot App Partner',
    stats: [
      { value: '30.000+', label: 'usuarios en el mundo' },
      { value: '40+', label: 'países' },
      { value: '4.3★', label: 'valoración en HubSpot App Marketplace' },
      { value: 'SOC 2 Type II', label: 'GDPR · CCPA · PCI DSS' },
    ],
    nextLabel: 'Lo que sigue para Jet HR',
    next: ['5 licencias más para un agente de baja intención', 'Coexistence para todo el equipo de ventas', 'MCP para plantillas y agentes'],
  },
  finalCta: {
    h2: 'Cada lead respondido en segundos, desde el WhatsApp de tu equipo',
    body: 'Agentes de IA para WhatsApp para equipos que trabajan con CRM. HubSpot, Salesforce, Zoho, Pipedrive, Odoo y más.',
    primary: 'Prueba gratis de 4 días',
    secondary: 'Reservar demo',
    footnote: 'Prueba gratis de 4 días · sin tarjeta',
    backToHub: 'Todos los casos de éxito',
  },
}

/* -------------------------------------------------------------------------- */
/* Turkish                                                                     */
/* -------------------------------------------------------------------------- */

const tr: JetHrContent = {
  meta: {
    title: "Jet HR: WhatsApp Lead'lerine Yapay Zekâ Yanıtı | Eazybe",
    description:
      "İtalyan İK ve bordro yazılımı Jet HR, kendi yapay zekâ ajanlarını Eazybe ile satış temsilcilerinin WhatsApp numaralarında çalıştırıyor; hedef 30 sn altı yanıt.",
    ogDescription:
      "Jet HR'ın kendi yapay zekâ ajanları artık Eazybe üzerinden satış ekibinin WhatsApp numaralarından lead'lerle konuşuyor. Hedef: 30 saniyenin altında ilk yanıt.",
  },
  breadcrumb: { home: 'Ana Sayfa', hub: 'Başarı Hikayeleri', current: 'Jet HR' },
  quotesApproved: false,
  hero: {
    eyebrow: 'Müşteri hikayesi · Yapay zekâ ajanları · Coexistence · MCP · İK teknolojisi · İtalya',
    h1Pre: '',
    h1Company: 'Jet HR',
    h1Highlight: "WhatsApp lead'lerine saniyeler içinde yanıt veriyor",
    h1Tail: 'Eazybe',
    h1Bold: 'yapay zekâ ajanlarıyla',
    subtitle: "Jet HR'ın kendi yapay zekâ ajanları artık Eazybe üzerinden satış ekibinin WhatsApp numaralarından lead'lerle konuşuyor. Hedef: 30 saniyenin altında ilk yanıt.",
    stats: [
      { value: '2–4 dk → <30 sn', label: 'ilk yanıt süresi · pilot hedefi, sonuçlar Noel öncesi' },
      { value: '45', label: "bugün Jet HR'ın çalışma alanında aktif Eazybe lisansı" },
      { value: '100', label: "satış ekibi ikiye katlanırken 2027 ortasına kadar planlanan lisans" },
    ],
  },
  about: {
    tag: 'Müşteri hakkında',
    h2Lead: 'Bordro ve İK,',
    h2Highlight: 'evrak işi olmadan',
    bodyPre: '',
    bodyBold: 'Jet HR',
    bodyMid: ', İtalyan şirketleri için bir İK ve bordro yazılımıdır. İlk işe alımdan büyük kurumlara kadar çalışanlarını işe almalarına, yönetmelerine ve ödeme yapmalarına yardım eder. Marco Ogliengo ve Francesco Scalambrino tarafından ',
    bodyBold2: "2022'de Milano'da",
    bodyEnd: ' kuruldu.',
    missionLabel: 'Misyonları',
    mission: MISSION,
    missionTranslation: 'İtalyan şirketlerinin işletim sistemi olmak ve onları bürokrasiden kurtarmak.',
    lines: ['Bordro · cedolini, stipendi, F24', 'İK · işe alım, izin, devam takibi', 'Recupero AI · yapay zekâ ajanları tasarruf bulur', "Jet HR Enterprises · Nisan 2026'dan beri"],
    facts: [
      { label: 'Şirket', value: '1.500+', note: "Jet HR'ı seçti" },
      { label: 'Ekip', value: '250+', note: 'kişi, 12 ayda 3 kat' },
      { label: 'Bordro', value: '20 bin+', note: 'her ay işleniyor' },
      { label: 'Yatırım', value: '€41M', note: 'Exor Ventures, Picus, Base10' },
      { label: 'Capterra', value: '4,8/5', note: 'kullanıcı puanı' },
      { label: 'Güvenlik', value: 'ISO 27001', note: 'GDPR, AB sunucuları' },
      { label: 'Recupero AI', value: '€1.521', note: 'çalışan başına ortalama geri kazanım, PwC onaylı' },
      { label: 'Müşteri memnuniyeti', value: 'NPS 60+', note: 'net tavsiye skoru' },
      { label: 'Sıralama', value: 'Sifted 100', note: "Güney Avrupa'nın en hızlı büyüyen startup'ları, 2026" },
    ],
    fitBold: 'Eazybe nerede devreye giriyor:',
    fitBody: "Jet HR'ın satış ekibi lead'leri WhatsApp'ta besliyor. Eazybe, yapay zekâ ajanlarını ve satış temsilcilerini bu sohbetlere bağlıyor.",
    source: 'Kaynaklar: jethr.com (Home, Chi siamo) · rakamlar Jet HR tarafından yayımlandı',
  },
  opportunity: {
    tag: 'Fırsat',
    h2Lead: "Lead'ler içerik indiriyor.",
    h2Highlight: 'Her yanıt önemli',
    body: "Jet HR, potansiyel müşterilerle rehberler ve başka içerikler paylaşıyor. Biri bir içerik indirdiğinde satış ekibi WhatsApp'tan takip ediyor. Bir indirmeyi demoya dönüştüren şey hızlı ve kişisel bir yanıttır.",
    rows: [
      { value: '2–4 dk', text: 'önceki yanıt süresi, API üzerindeki kendi ajanlarıyla' },
      { value: '6–12 ay', text: 'satış döngüsü; potansiyel müşteriler aylarca içerik indiriyor' },
      { value: 'Eyl–Ara', text: 'yoğun sezon, satış ekibinin en yoğun ayları' },
    ],
    photoAlt: "Milano'da bir kafede dizüstü bilgisayarında indirdiği rehberi okuyan, telefonunda WhatsApp mesajı olan bir iş insanı",
    source: 'Kaynak: Jet HR ile Eazybe görüşmeleri, 31 Tem ve 18 Kas 2026 · fotoğraf yapay zekâ ile üretilmiş bir sahne',
  },
  rule: {
    tag: 'Tek kural',
    h2Lead: 'Satış için yapay zekâ.',
    h2Highlight: 'Temsilcinin kendi numarasından',
    quote: { quote: Q_SALES_NUMBER, by: 'Giulio Giovanni Altomari · Jet HR' },
    cards: [
      { label: 'Ajanın görevi', title: 'Yalnızca satış, yalnızca nitelendirme', body: "Lead'i beslemek, içeriği neden indirdiğini anlamak ve demo ayarlamak. WhatsApp'ta müşteri desteği yok." },
      { label: 'Eazybe ne katıyor', title: 'Coexistence + webhook', body: "Jet HR'ın ajanları kendi uç noktalarında çalışır ve Eazybe webhook'ları üzerinden konuşur. Coexistence onları satış ekibinin gerçek numaralarına taşır." },
    ],
    photoAlt: "Bordro rehberi indiren bir lead'e WhatsApp'ta yapay zekâ yanıtı gösteren bir telefon",
  },
  flow: {
    tag: 'Nasıl görünüyor',
    h2Lead: 'İndirmeden',
    h2Highlight: 'ayarlanan demoya',
    subtitle: 'Yapay zekâ ajanı yanıt verir, nitelendirir ve randevu ayarlar. Temsilci tüm sohbet önündeyken devralır.',
    chatTitle: 'Satış temsilcisi · Jet HR',
    chatSub: 'Aynı numara · Yapay zekâ açık',
    aiLabel: 'Yapay zekâ ajanı',
    panelTag: 'İlk yanıt süresi',
    beforeLabel: 'Önce · API üzerinde kendi ajanı',
    beforeValue: '2–4 dk',
    goalLabel: 'Hedef · Eazybe ile',
    goalValue: '30 sn altı',
    steps: [
      { text: 'Lead, indirdiği içeriğe göre nitelendirildi', badge: 'YZ' },
      { text: 'Demo yarın 10:00 için ayarlandı', badge: 'Demo' },
      { text: 'Temsilci tüm geçmişle devralıyor', badge: 'Aynı numara' },
    ],
    note: 'Temsili animasyon · örnek sohbet · yanıt süresi pilot hedefi olarak gösterildi',
  },
  parts: {
    tag: 'Eazybe Jet HR için nasıl çalışıyor',
    h2Lead: 'Dört parça.',
    h2Highlight: 'Tek bağlı akış',
    items: [
      { num: '01', status: 'Canlı', title: 'Konuşma yönetimi', body: "Eazybe'de 45 lisans. Sohbetler ve kişiler HubSpot'a bağlı.", foot: 'WhatsApp → HubSpot' },
      { num: '02', status: 'Testte', title: 'Erişim', body: 'Yayınlar ve şablonlar, Scale Up planıyla artık açık.', foot: 'Şablonlar · Yayınlar', testing: true },
      { num: '03', status: 'Testte', title: 'Satış zekâsı', body: "Claude veya Codex'ten şablon ve ajan oluşturmak için Eazybe MCP.", foot: 'MCP · Claude · Codex', testing: true },
      { num: '04', status: 'Canlı', title: 'Yapay zekâ ajanları', body: "Jet HR'ın kendi ajanları, tek uç noktada, Eazybe webhook'ları üzerinden.", foot: 'Yanıtla · Nitele · Randevu ver' },
    ],
  },
  steps: {
    tag: 'Bölüm 4 · Yapay zekâ ajanları',
    h2Lead: 'Yapay zekâ başlatır.',
    h2Highlight: 'Temsilci kapatır',
    photoAlt: "Milano'daki bir ofiste kulaklıkla potansiyel müşteriyle konuşan gülümseyen bir satış temsilcisi",
    note: "Jet HR, WhatsApp ajanlarını toplantı hatırlatmaları için ve BDR'lara giden aramalarda yardım için de kullanıyor.",
    items: [
      { who: '01 · Lead', title: 'İçerik indirir', body: "Jet HR'dan bir rehber veya başka bir lead magnet" },
      { who: '02 · Yapay zekâ ajanı', title: "WhatsApp'tan yazar", body: 'Temsilcinin kendi numarasından, coexistence ile' },
      { who: '03 · Yapay zekâ ajanı', title: 'Nitelendirir ve randevu verir', body: 'Doğru soruları sorar, demoyu ayarlar, hatırlatma gönderir' },
      { who: '04 · Temsilci', title: 'Devralır', body: 'Aynı numara, tüm geçmiş, demoya hazır' },
    ],
  },
  mcp: {
    tag: 'Bölüm 3 · Eazybe MCP',
    h2Lead: 'Her şeyi',
    h2Highlight: "Claude'un içinden kurun",
    bodyPre: '',
    bodyBold: 'Eazybe MCP',
    bodyEnd: " ile Jet HR, doğrudan Claude veya Codex'ten şablon oluşturabilir, gönderebilir ve bunların üzerine ajan kurabilir. Eazybe'nin kendi ekibi de böyle çalışıyor.",
    quote: { quote: Q_MCP, by: 'Sagar Dewan · Eazybe' },
    setupLabel: 'Kurulum',
    setupNote: "Jet HR, MCP'yi Noel öncesinde yoğun şekilde test ediyor.",
    setup: ["Eazybe'de “MCP connection”a tıklayın", "URL'yi kopyalayın", 'Claude veya Codex’e bağlayıcı olarak yapıştırın', 'Sohbet ederek şablon ve ajan oluşturun'],
    photoAlt: 'Bir yapay zekâ asistanından WhatsApp şablonu oluşturmasını isteyen bir geliştirici; ikinci ekranda WhatsApp, yapay zekâ ajanı ve CRM akışı',
  },
  plan: {
    tag: '2027 planı',
    h2Lead: 'İkiye katlanan bir satış ekibi.',
    h2Highlight: 'Hepsi için tek platform',
    quote: { quote: Q_AGENT, by: 'Simone Longo · Jet HR' },
    photoAlt: "Milano'da ekranda inbound, düşük niyet ve outbound panoları olan yoğun bir satış ofisi",
    teamLabel: 'Ekip',
    todayLabel: 'Bugün',
    planLabel: '2027 planı',
    summary: [
      { value: '15 → 41', label: 'tam döngü temsilci, bugün ve 2027 planı' },
      { value: '45 → 100', label: '2027 ortasına kadar Eazybe lisansı' },
    ],
    rows: [
      { team: 'Inbound tam döngü', today: '5', plan: '10' },
      { team: 'Düşük niyet tam döngü', today: '5', plan: '15' },
      { team: 'Outbound tam döngü', today: '5', plan: '16' },
      { team: "BDR'lar", today: "42, henüz Eazybe'de değil", plan: 'Sıradaki' },
      { team: 'Eazybe lisansı', today: '45', plan: '2027 ortasına kadar 100' },
    ],
    source: 'Kaynak: Jet HR ile Eazybe görüşmesi, 18 Kas 2026 · planlar, kesin rakamlar değil · fotoğraf yapay zekâ ile üretilmiş bir sahne',
  },
  results: {
    tag: 'Önce ve sonra',
    h2Lead: 'Aynı ekip. Aynı numaralar.',
    h2Highlight: 'Daha hızlı yanıtlar',
    aspectLabel: 'Alan',
    beforeLabel: 'Önce',
    afterLabel: 'Eazybe ile',
    rows: [
      { aspect: 'İlk yanıt', before: '2–4 dakika', after: '30 saniyenin altı (hedef)' },
      { aspect: 'Hangi numara', before: 'Ayrı bir API numarası', after: 'Temsilcinin kendi numarası, coexistence ile' },
      { aspect: 'Yapay zekâ ajanları', before: 'API üzerinde kendi ajanları', after: "Aynı ajanlar, tek uç nokta, Eazybe webhook'ları" },
      { aspect: 'Sohbet verisi', before: 'Kendi servisleriyle takip', after: 'Webhook ile ham sohbet verisi, analize hazır' },
      { aspect: 'Şablonlar ve ajanlar', before: 'Elle yönetiliyor', after: "MCP ile Claude veya Codex'ten oluşturuluyor (testte)" },
    ],
    soFarLead: 'Şimdiye kadarki',
    soFarHighlight: 'sonuçlar',
    quote: { quote: Q_BEST_OPTION, by: 'Giulio Giovanni Altomari · Jet HR' },
    stats: [
      { label: 'Lisans', value: '45', note: "Eazybe'de aktif" },
      { label: 'Coexistence', value: '6', note: 'kendi numarasında yapay zekâ olan temsilci' },
      { label: 'Yanıt süresi', value: '<30 sn', note: 'pilot hedefi' },
      { label: 'Sonraki aşama', value: '100', note: '2027 ortasına kadar planlanan lisans' },
    ],
    note: "Jet HR'ın testi bitene kadar pilot hedefleri. Kesin sonuçlar 2026 Noel'inden önce bekleniyor.",
  },
  why: {
    tag: 'Ekipler neden Eazybe’yi seçiyor',
    partners: 'Meta Official Business Partner · HubSpot App Partner',
    stats: [
      { value: '30.000+', label: 'dünya genelinde kullanıcı' },
      { value: '40+', label: 'ülke' },
      { value: '4.3★', label: 'HubSpot App Marketplace puanı' },
      { value: 'SOC 2 Type II', label: 'GDPR · CCPA · PCI DSS' },
    ],
    nextLabel: 'Jet HR için sırada ne var',
    next: ['Düşük niyetli lead ajanı için 5 lisans daha', 'Tüm satış ekibi için coexistence', 'Şablonlar ve ajanlar için MCP'],
  },
  finalCta: {
    h2: 'Her lead saniyeler içinde yanıt alsın, ekibinizin kendi WhatsApp’ından',
    body: 'CRM ekipleri için WhatsApp yapay zekâ ajanları. HubSpot, Salesforce, Zoho, Pipedrive, Odoo ve daha fazlası.',
    primary: '4 günlük ücretsiz deneme',
    secondary: 'Demo planla',
    footnote: '4 günlük ücretsiz deneme · kart gerekmez',
    backToHub: 'Tüm başarı hikayeleri',
  },
}

export const JETHR_CONTENT_BY_LOCALE: Record<string, JetHrContent> = { en, br, es, tr }

export function getJetHrContent(locale: string): JetHrContent {
  return JETHR_CONTENT_BY_LOCALE[locale] ?? en
}

export function jetHrHeadline(t: JetHrContent): string {
  const h = t.hero
  return [h.h1Pre, h.h1Company, h.h1Highlight, h.h1Tail, h.h1Bold].filter(Boolean).join(' ')
}
