/**
 * Copy for /case-studies/fb-pneu, from the FB_Pneu_Eazybe_Case_Study_web deck.
 * Strings only; layout and markup live in the page component.
 *
 * Chat mock-ups and customer quotes stay in Portuguese (FB Pneu's own words).
 * The deck marks every quote "TO APPROVE", so they only render once
 * `quotesApproved` is true.
 */

export interface Stat {
  value: string
  label: string
  note?: string
}

export interface FbPneuQuote {
  quote: string
  translation: string
  by: string
}

export interface FbPneuContent {
  meta: { title: string; description: string; ogDescription: string }
  breadcrumb: { home: string; hub: string; current: string }
  /** FB Pneu has not approved the quotes yet; they render only once true. */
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
    bodyMid2: string
    bodyBold3: string
    bodyEnd: string
    sloganLabel: string
    slogan: string
    sloganTranslation: string
    lines: string[]
    facts: Stat[]
    photoAlt: string
    source: string
  }
  opportunity: {
    tag: string
    h2Lead: string
    h2Highlight: string
    body: string
    rows: { value: string; text: string }[]
    photoAlt: string
  }
  rule: {
    tag: string
    h2Lead: string
    h2Highlight: string
    quote: FbPneuQuote
    cards: { label: string; title: string; body: string }[]
  }
  week: {
    tag: string
    h2Lead: string
    h2Highlight: string
    subtitle: string
    chatTitle: string
    panelTag: string
    bars: { label: string; value: number }[]
    optOut: string
    oneWeek: string
    note: string
  }
  parts: {
    tag: string
    h2Lead: string
    h2Highlight: string
    items: { num: string; status: string; title: string; body: string; foot: string; later?: boolean }[]
  }
  steps: {
    tag: string
    h2Lead: string
    h2Highlight: string
    items: { who: string; title: string; body: string }[]
  }
  mcp: {
    tag: string
    h2Lead: string
    h2Highlight: string
    body1Pre: string
    body1Bold: string
    body1Mid: string
    body1Bold2: string
    body1End: string
    body2: string
    quote: FbPneuQuote
    boardTitle: string
    boardBadge: string
    columns: { name: string; total: number; cards: { title: string; meta: string }[] }[]
    boardNote: string
  }
  numbers: {
    tag: string
    h2Lead: string
    h2Highlight: string
    cards: { label: string; body: string }[]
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
    quote: FbPneuQuote
    stats: Stat[]
    note: string
  }
  why: { tag: string; partners: string; stats: Stat[]; nextLabel: string; next: string[] }
  finalCta: { h2: string; body: string; primary: string; secondary: string; footnote: string; backToHub: string }
}

/** The outreach chat from the deck (kept in Portuguese, it is a sample). */
export const FBPNEU_CHAT = [
  { dir: 'out', text: 'Olá! A FB Pneu está buscando representantes comerciais na sua região.', button: 'Quero saber mais' },
  { dir: 'in', text: 'Quero saber mais' },
  { dir: 'out', text: 'Ótimo! Nossa equipe vai falar com você para agendar uma conversa.' },
  { dir: 'in', text: 'Pode ser amanhã às 10h?' },
] as const

const QUOTE_EVANDRO_PT = 'A gente já conversa todo mundo com o representante com o mesmo número, não tem o problema de perder o histórico.'
const QUOTE_MCP_PT = 'Eu peguei o MCP de vocês e a partir dele eu fiz tudo.'
const QUOTE_WEEK_PT = 'Isso em uma semana. É assustador para nós.'

const en: FbPneuContent = {
  meta: {
    title: 'FB Pneu Case Study - 4 New Sales Reps in a Week | Eazybe',
    description:
      'How FB Pneu, a Brazilian tyre maker, sent 120 WhatsApp messages from its own number with Eazybe and got 48 interested reps, 14 interviews and 4 hires in one week.',
    ogDescription:
      '120 WhatsApp messages. 48 interested reps. 14 interviews. 4 new sales reps in one week, from FB Pneu’s own number.',
  },
  breadcrumb: { home: 'Home', hub: 'Case Studies', current: 'FB Pneu' },
  quotesApproved: false,
  hero: {
    eyebrow: 'Customer story · Outreach · MCP · Manufacturing · Brazil',
    h1Pre: 'How',
    h1Company: 'FB Pneu',
    h1Highlight: 'Found 4 New Sales Reps',
    h1Tail: 'in one week on WhatsApp with',
    h1Bold: 'Eazybe',
    subtitle: 'A list of almost 2,000 rep contacts. One week of WhatsApp outreach from their own number. 14 interviews booked.',
    stats: [
      { value: '120 → 48', label: 'messages → reps who said “tell me more”' },
      { value: '14', label: 'interviews booked in the same week' },
      { value: '4', label: 'new reps being hired after one week' },
    ],
  },
  about: {
    tag: 'About the customer',
    h2Lead: 'Tyres That Never Go Flat,',
    h2Highlight: 'Made In Brazil',
    bodyPre: '',
    bodyBold: 'FB Pneu',
    bodyMid: ' makes puncture-proof tyres and wheels for wheelbarrows and cargo carts. Its factory is in ',
    bodyBold2: 'Canelinha, Santa Catarina',
    bodyMid2: ', and every product is 100% Brazilian, from design to raw material. They sell through ',
    bodyBold3: 'external sales reps',
    bodyEnd: ' across Brazil.',
    sloganLabel: 'Their promise',
    slogan: '“Com produtos FB Pneu, sua obra roda sem furos!”',
    sloganTranslation: 'With FB Pneu products, your job site rolls without flats.',
    lines: ['Flex Border · airless tyres', 'Pneumáticos · air tyres and wheels', 'Blindados · anti-puncture shield', 'Carrinhos de mão · wheelbarrows'],
    facts: [
      { label: 'Since', value: '2016' },
      { label: 'Tyres rolling', value: '400k+' },
      { label: 'Patents in', value: '47+', note: 'countries' },
      { label: 'Recycled', value: '952 t', note: 'material' },
      { label: 'Product lines', value: '4' },
      { label: 'Sales reach', value: '27', note: 'states + export' },
    ],
    photoAlt: 'FB Pneu puncture-proof wheelbarrow tyres with the anti-puncture shield',
    source: 'Sources: fbpneu.com (Home, Sobre a FB Pneu) · figures and product photo by FB Pneu',
  },
  opportunity: {
    tag: 'The opportunity',
    h2Lead: 'Great Products.',
    h2Highlight: 'Ready For More Reps',
    body: 'FB Pneu grows through its external reps. They wanted to bring new reps on board, and they already had the list.',
    rows: [
      { value: '~2,000', text: 'rep contacts, ready to reach on WhatsApp' },
      { value: '1 week', text: 'to test it with Eazybe on a small group' },
      { value: '3', text: 'people to run it: Alexandre, Vitória and Evandro' },
    ],
    photoAlt: 'Hands fitting an FB Pneu anti-puncture shield inside a tyre',
  },
  rule: {
    tag: 'The one rule',
    h2Lead: 'Start Small.',
    h2Highlight: 'Keep Sales Safe',
    quote: { quote: QUOTE_EVANDRO_PT, translation: 'We all talk to the rep on the same number, so we never lose the history.', by: 'Evandro Cardoso · FB Pneu' },
    cards: [
      { label: 'The test', title: '30–50 messages a day', body: 'A small group first, so nothing could affect sales.' },
      { label: 'What Eazybe built', title: 'Outreach from FB Pneu’s own number', body: 'Eazybe Coexistence keeps one number on the WhatsApp app and the API. Up to 3 people share it.' },
    ],
  },
  week: {
    tag: 'The first week',
    h2Lead: '120 Messages.',
    h2Highlight: '4 New Reps',
    subtitle: 'What one week of WhatsApp outreach with Eazybe looked like.',
    chatTitle: 'Candidate · Sales rep',
    panelTag: 'First week on Eazybe',
    bars: [
      { label: 'WhatsApp messages sent', value: 120 },
      { label: 'Reps interested', value: 48 },
      { label: 'Interviews booked', value: 14 },
      { label: 'New reps being hired', value: 4 },
    ],
    optOut: 'Only 8% opted out',
    oneWeek: 'All in one week',
    note: 'Numbers from FB Pneu’s CRM, shown on the 16 Nov 2026 call · chat text is a sample',
  },
  parts: {
    tag: 'How Eazybe works for FB Pneu',
    h2Lead: 'Four Parts.',
    h2Highlight: 'One Connected Flow',
    items: [
      { num: '01', status: 'Live', title: 'Conversation management', body: 'Every chat syncs to WhatsApp Business, WhatsApp Web, Eazybe and FB.AI.', foot: 'WhatsApp → FB.AI' },
      { num: '02', status: 'Live', title: 'Outreach', body: 'Meta-approved templates, 30 to 50 reps a day, from their own number.', foot: 'Templates · Broadcasts' },
      { num: '03', status: 'Live · MCP', title: 'Sales intelligence', body: 'Through the Eazybe MCP, FB.AI sorts replies and passes leads on.', foot: 'MCP · Claude · FB.AI' },
      { num: '04', status: 'Later', title: 'AI agents', body: '“One step at a time.” AI agents are an option for the next phase.', foot: 'Reply · Qualify · Hand over', later: true },
    ],
  },
  steps: {
    tag: 'Part 1 + 2 · Outreach and conversation management',
    h2Lead: 'One Message. Three People.',
    h2Highlight: 'One Hire',
    items: [
      { who: '01 · Alexandre', title: 'Sends the message', body: 'Meta-approved template, 30 to 50 reps a day' },
      { who: '02 · The rep', title: 'Taps “Quero saber mais”', body: '“I want to know more.” An automatic reply goes out' },
      { who: '03 · Vitória', title: 'Checks and books', body: 'Pre-qualifies the rep and books an interview' },
      { who: '04 · Evandro', title: 'Interviews and hires', body: 'Same number, full chat history in front of him' },
    ],
  },
  mcp: {
    tag: 'Part 3 · Eazybe MCP',
    h2Lead: 'Their Own CRM.',
    h2Highlight: 'Built In 4 Claude Chats',
    body1Pre: 'Alexandre connected Claude to the ',
    body1Bold: 'Eazybe MCP',
    body1Mid: '. In four chats, Claude built every screen of ',
    body1Bold2: 'FB.AI',
    body1End: ', FB Pneu’s own CRM.',
    body2: 'Templates made in FB.AI show up in Eazybe on their own.',
    quote: { quote: QUOTE_MCP_PT, translation: 'I took your MCP and built everything from it.', by: 'Alexandre Turozi · FB Pneu' },
    boardTitle: 'FB.AI · Rep hiring board',
    boardBadge: 'Synced with Eazybe',
    columns: [
      { name: 'Interested', total: 48, cards: [{ title: 'Rep · Paraná', meta: 'Quero saber mais' }, { title: 'Rep · Goiás', meta: 'Quero saber mais' }, { title: 'Rep · Bahia', meta: 'Quero saber mais' }] },
      { name: 'Interview', total: 14, cards: [{ title: 'Rep · São Paulo', meta: 'Tomorrow 10:00' }, { title: 'Rep · Minas Gerais', meta: 'Thu 14:30' }] },
      { name: 'Hiring', total: 4, cards: [{ title: 'Rep · Santa Catarina', meta: 'Contract sent' }] },
    ],
    boardNote: 'Illustrative mock-up · real column totals, sample cards',
  },
  numbers: {
    tag: 'What the numbers say',
    h2Lead: 'Almost Everyone',
    h2Highlight: 'Wrote Back',
    cards: [
      { label: '40% interested', body: '48 of 120 messages turned into interested reps.' },
      { label: '30 sent · 30 replies', body: 'On some days, every single message got an answer.' },
      { label: 'Only 8% opted out', body: 'A healthy number in Meta’s eyes, so outreach can grow.' },
    ],
  },
  results: {
    tag: 'Before and after',
    h2Lead: 'Same Team. One Number.',
    h2Highlight: 'A Different Week',
    aspectLabel: 'Area',
    beforeLabel: 'Starting point',
    afterLabel: 'With Eazybe, week one',
    rows: [
      { aspect: 'Rep hiring', before: 'Ready to restart', after: '14 interviews, 4 reps being hired' },
      { aspect: 'Reaching reps', before: 'A list of ~2,000 contacts', after: '30–50 messages a day, almost all answered' },
      { aspect: 'CRM', before: 'Ready to build their own', after: 'FB.AI, built on the Eazybe MCP' },
      { aspect: 'Team', before: 'Each person on own phone', after: 'One shared number, full history' },
      { aspect: 'Plan', before: 'Trial', after: 'Annual Scaler plan, 4 seats' },
    ],
    soFarLead: 'The Results',
    soFarHighlight: 'So Far',
    quote: { quote: QUOTE_WEEK_PT, translation: 'That’s in one week. It’s almost scary for us.', by: 'Alexandre Turozi · FB Pneu' },
    stats: [
      { label: 'Interested reps', value: '48', note: 'from 120 messages' },
      { label: 'Interviews', value: '14', note: 'booked in one week' },
      { label: 'New reps', value: '4', note: 'being hired' },
      { label: 'Opt-outs', value: '8%', note: 'healthy WhatsApp number' },
    ],
    note: 'All results are from FB Pneu’s review call with Eazybe on 16 November 2026.',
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
    nextLabel: 'Next for FB Pneu',
    next: ['Start chats from FB.AI', 'Calls from the CRM through the MCP', 'The same setup for the sales team'],
  },
  finalCta: {
    h2: 'Reach The Right People, On Your Team’s Own WhatsApp',
    body: 'WhatsApp outreach, CRM sync, MCP and AI agents for sales teams. HubSpot, Salesforce, Zoho, Pipedrive, Odoo and more.',
    primary: 'Start 4-day free trial',
    secondary: 'Book a demo',
    footnote: '4-day free trial · no card',
    backToHub: 'All case studies',
  },
}

/* -------------------------------------------------------------------------- */
/* Brazilian Portuguese (FB Pneu's own language: quotes need no translation)  */
/* -------------------------------------------------------------------------- */

const br: FbPneuContent = {
  meta: {
    title: 'Case FB Pneu - 4 novos representantes em 1 semana | Eazybe',
    description:
      'Como a FB Pneu, fabricante brasileira de pneus, enviou 120 mensagens no WhatsApp do próprio número com a Eazybe e teve 48 interessados, 14 entrevistas e 4 contratações.',
    ogDescription:
      '120 mensagens no WhatsApp. 48 representantes interessados. 14 entrevistas. 4 novos representantes em uma semana, do próprio número da FB Pneu.',
  },
  breadcrumb: { home: 'Início', hub: 'Casos de Sucesso', current: 'FB Pneu' },
  quotesApproved: false,
  hero: {
    eyebrow: 'História de cliente · Prospecção · MCP · Indústria · Brasil',
    h1Pre: 'Como a',
    h1Company: 'FB Pneu',
    h1Highlight: 'encontrou 4 novos representantes',
    h1Tail: 'em uma semana no WhatsApp com a',
    h1Bold: 'Eazybe',
    subtitle: 'Uma lista de quase 2.000 contatos de representantes. Uma semana de prospecção no WhatsApp pelo próprio número. 14 entrevistas agendadas.',
    stats: [
      { value: '120 → 48', label: 'mensagens → representantes que disseram “quero saber mais”' },
      { value: '14', label: 'entrevistas agendadas na mesma semana' },
      { value: '4', label: 'novos representantes sendo contratados após uma semana' },
    ],
  },
  about: {
    tag: 'Sobre o cliente',
    h2Lead: 'Pneus que nunca furam,',
    h2Highlight: 'feitos no Brasil',
    bodyPre: 'A ',
    bodyBold: 'FB Pneu',
    bodyMid: ' fabrica pneus e rodas antifuro para carrinhos de mão e carrinhos de carga. A fábrica fica em ',
    bodyBold2: 'Canelinha, Santa Catarina',
    bodyMid2: ', e todo produto é 100% brasileiro, do projeto à matéria-prima. A empresa vende por meio de ',
    bodyBold3: 'representantes comerciais externos',
    bodyEnd: ' em todo o Brasil.',
    sloganLabel: 'A promessa deles',
    slogan: '“Com produtos FB Pneu, sua obra roda sem furos!”',
    sloganTranslation: '',
    lines: ['Flex Border · pneus sem ar', 'Pneumáticos · pneus e rodas com ar', 'Blindados · proteção antifuro', 'Carrinhos de mão'],
    facts: [
      { label: 'Desde', value: '2016' },
      { label: 'Pneus rodando', value: '400 mil+' },
      { label: 'Patentes em', value: '47+', note: 'países' },
      { label: 'Reciclados', value: '952 t', note: 'de material' },
      { label: 'Linhas de produto', value: '4' },
      { label: 'Alcance de vendas', value: '27', note: 'estados + exportação' },
    ],
    photoAlt: 'Pneus antifuro FB Pneu para carrinho de mão com a proteção blindada',
    source: 'Fontes: fbpneu.com (Home, Sobre a FB Pneu) · números e foto do produto pela FB Pneu',
  },
  opportunity: {
    tag: 'A oportunidade',
    h2Lead: 'Ótimos produtos.',
    h2Highlight: 'Prontos para mais representantes',
    body: 'A FB Pneu cresce por meio dos representantes externos. Queriam trazer novos representantes, e a lista já existia.',
    rows: [
      { value: '~2.000', text: 'contatos de representantes, prontos para o WhatsApp' },
      { value: '1 semana', text: 'para testar com a Eazybe em um grupo pequeno' },
      { value: '3', text: 'pessoas na operação: Alexandre, Vitória e Evandro' },
    ],
    photoAlt: 'Mãos encaixando a proteção antifuro FB Pneu dentro de um pneu',
  },
  rule: {
    tag: 'A única regra',
    h2Lead: 'Começar pequeno.',
    h2Highlight: 'Proteger as vendas',
    quote: { quote: QUOTE_EVANDRO_PT, translation: '', by: 'Evandro Cardoso · FB Pneu' },
    cards: [
      { label: 'O teste', title: '30–50 mensagens por dia', body: 'Primeiro um grupo pequeno, para nada afetar as vendas.' },
      { label: 'O que a Eazybe montou', title: 'Prospecção pelo próprio número da FB Pneu', body: 'O Coexistence da Eazybe mantém um só número no app do WhatsApp e na API. Até 3 pessoas o compartilham.' },
    ],
  },
  week: {
    tag: 'A primeira semana',
    h2Lead: '120 mensagens.',
    h2Highlight: '4 novos representantes',
    subtitle: 'Como foi uma semana de prospecção no WhatsApp com a Eazybe.',
    chatTitle: 'Candidato · Representante',
    panelTag: 'Primeira semana na Eazybe',
    bars: [
      { label: 'Mensagens enviadas no WhatsApp', value: 120 },
      { label: 'Representantes interessados', value: 48 },
      { label: 'Entrevistas agendadas', value: 14 },
      { label: 'Novos representantes em contratação', value: 4 },
    ],
    optOut: 'Só 8% saíram da lista',
    oneWeek: 'Tudo em uma semana',
    note: 'Números do CRM da FB Pneu, mostrados na call de 16 nov 2026 · o texto do chat é um exemplo',
  },
  parts: {
    tag: 'Como a Eazybe funciona para a FB Pneu',
    h2Lead: 'Quatro partes.',
    h2Highlight: 'Um fluxo conectado',
    items: [
      { num: '01', status: 'Ativo', title: 'Gestão de conversas', body: 'Cada conversa sincroniza com WhatsApp Business, WhatsApp Web, Eazybe e FB.AI.', foot: 'WhatsApp → FB.AI' },
      { num: '02', status: 'Ativo', title: 'Prospecção', body: 'Templates aprovados pela Meta, 30 a 50 representantes por dia, do próprio número.', foot: 'Templates · Disparos' },
      { num: '03', status: 'Ativo · MCP', title: 'Inteligência de vendas', body: 'Pelo MCP da Eazybe, o FB.AI organiza as respostas e encaminha os leads.', foot: 'MCP · Claude · FB.AI' },
      { num: '04', status: 'Depois', title: 'Agentes de IA', body: '“Um passo de cada vez.” Agentes de IA são uma opção para a próxima fase.', foot: 'Responder · Qualificar · Passar adiante', later: true },
    ],
  },
  steps: {
    tag: 'Partes 1 + 2 · Prospecção e gestão de conversas',
    h2Lead: 'Uma mensagem. Três pessoas.',
    h2Highlight: 'Uma contratação',
    items: [
      { who: '01 · Alexandre', title: 'Envia a mensagem', body: 'Template aprovado pela Meta, 30 a 50 representantes por dia' },
      { who: '02 · O representante', title: 'Toca em “Quero saber mais”', body: 'Uma resposta automática é enviada' },
      { who: '03 · Vitória', title: 'Confere e agenda', body: 'Pré-qualifica o representante e agenda uma entrevista' },
      { who: '04 · Evandro', title: 'Entrevista e contrata', body: 'Mesmo número, todo o histórico da conversa à frente' },
    ],
  },
  mcp: {
    tag: 'Parte 3 · MCP da Eazybe',
    h2Lead: 'O próprio CRM.',
    h2Highlight: 'Feito em 4 chats com o Claude',
    body1Pre: 'Alexandre conectou o Claude ao ',
    body1Bold: 'MCP da Eazybe',
    body1Mid: '. Em quatro chats, o Claude construiu todas as telas do ',
    body1Bold2: 'FB.AI',
    body1End: ', o CRM próprio da FB Pneu.',
    body2: 'Os templates criados no FB.AI aparecem na Eazybe sozinhos.',
    quote: { quote: QUOTE_MCP_PT, translation: '', by: 'Alexandre Turozi · FB Pneu' },
    boardTitle: 'FB.AI · Quadro de contratação',
    boardBadge: 'Sincronizado com a Eazybe',
    columns: [
      { name: 'Interessados', total: 48, cards: [{ title: 'Repr. · Paraná', meta: 'Quero saber mais' }, { title: 'Repr. · Goiás', meta: 'Quero saber mais' }, { title: 'Repr. · Bahia', meta: 'Quero saber mais' }] },
      { name: 'Entrevista', total: 14, cards: [{ title: 'Repr. · São Paulo', meta: 'Amanhã 10:00' }, { title: 'Repr. · Minas Gerais', meta: 'Qui 14:30' }] },
      { name: 'Contratação', total: 4, cards: [{ title: 'Repr. · Santa Catarina', meta: 'Contrato enviado' }] },
    ],
    boardNote: 'Mock-up ilustrativo · totais reais das colunas, cartões de exemplo',
  },
  numbers: {
    tag: 'O que os números dizem',
    h2Lead: 'Quase todo mundo',
    h2Highlight: 'respondeu',
    cards: [
      { label: '40% interessados', body: '48 de 120 mensagens viraram representantes interessados.' },
      { label: '30 enviadas · 30 respostas', body: 'Em alguns dias, todas as mensagens tiveram resposta.' },
      { label: 'Só 8% saíram', body: 'Um número saudável para a Meta, então a prospecção pode crescer.' },
    ],
  },
  results: {
    tag: 'Antes e depois',
    h2Lead: 'Mesmo time. Um número.',
    h2Highlight: 'Uma semana diferente',
    aspectLabel: 'Área',
    beforeLabel: 'Ponto de partida',
    afterLabel: 'Com a Eazybe, semana um',
    rows: [
      { aspect: 'Contratação de representantes', before: 'Pronta para recomeçar', after: '14 entrevistas, 4 representantes em contratação' },
      { aspect: 'Contato com representantes', before: 'Uma lista de ~2.000 contatos', after: '30–50 mensagens por dia, quase todas respondidas' },
      { aspect: 'CRM', before: 'Prontos para criar o próprio', after: 'FB.AI, feito sobre o MCP da Eazybe' },
      { aspect: 'Time', before: 'Cada um no próprio celular', after: 'Um número compartilhado, histórico completo' },
      { aspect: 'Plano', before: 'Teste', after: 'Plano Scaler anual, 4 usuários' },
    ],
    soFarLead: 'Os resultados',
    soFarHighlight: 'até agora',
    quote: { quote: QUOTE_WEEK_PT, translation: '', by: 'Alexandre Turozi · FB Pneu' },
    stats: [
      { label: 'Representantes interessados', value: '48', note: 'de 120 mensagens' },
      { label: 'Entrevistas', value: '14', note: 'agendadas em uma semana' },
      { label: 'Novos representantes', value: '4', note: 'em contratação' },
      { label: 'Saídas da lista', value: '8%', note: 'número de WhatsApp saudável' },
    ],
    note: 'Todos os resultados vêm da call de revisão da FB Pneu com a Eazybe em 16 de novembro de 2026.',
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
    nextLabel: 'Próximos passos da FB Pneu',
    next: ['Iniciar conversas a partir do FB.AI', 'Ligações pelo CRM via MCP', 'A mesma estrutura para o time de vendas'],
  },
  finalCta: {
    h2: 'Fale com as pessoas certas, no WhatsApp do seu próprio time',
    body: 'Prospecção no WhatsApp, sync com CRM, MCP e agentes de IA para times de vendas. HubSpot, Salesforce, Zoho, Pipedrive, Odoo e mais.',
    primary: 'Teste grátis de 4 dias',
    secondary: 'Agendar demo',
    footnote: 'Teste grátis de 4 dias · sem cartão',
    backToHub: 'Todos os casos de sucesso',
  },
}

/* -------------------------------------------------------------------------- */
/* Spanish                                                                     */
/* -------------------------------------------------------------------------- */

const es: FbPneuContent = {
  meta: {
    title: 'Caso FB Pneu - 4 nuevos representantes en 1 semana | Eazybe',
    description:
      'Cómo FB Pneu, fabricante brasileño de neumáticos, envió 120 mensajes de WhatsApp desde su propio número con Eazybe y logró 48 interesados, 14 entrevistas y 4 contrataciones.',
    ogDescription:
      '120 mensajes de WhatsApp. 48 representantes interesados. 14 entrevistas. 4 nuevos representantes en una semana, desde el propio número de FB Pneu.',
  },
  breadcrumb: { home: 'Inicio', hub: 'Casos de Éxito', current: 'FB Pneu' },
  quotesApproved: false,
  hero: {
    eyebrow: 'Historia de cliente · Prospección · MCP · Industria · Brasil',
    h1Pre: 'Cómo',
    h1Company: 'FB Pneu',
    h1Highlight: 'encontró 4 nuevos representantes',
    h1Tail: 'en una semana por WhatsApp con',
    h1Bold: 'Eazybe',
    subtitle: 'Una lista de casi 2.000 contactos de representantes. Una semana de prospección por WhatsApp desde su propio número. 14 entrevistas agendadas.',
    stats: [
      { value: '120 → 48', label: 'mensajes → representantes que dijeron “quiero saber más”' },
      { value: '14', label: 'entrevistas agendadas la misma semana' },
      { value: '4', label: 'nuevos representantes en contratación tras una semana' },
    ],
  },
  about: {
    tag: 'Sobre el cliente',
    h2Lead: 'Neumáticos que nunca se pinchan,',
    h2Highlight: 'hechos en Brasil',
    bodyPre: '',
    bodyBold: 'FB Pneu',
    bodyMid: ' fabrica neumáticos y ruedas antipinchazos para carretillas y carros de carga. Su fábrica está en ',
    bodyBold2: 'Canelinha, Santa Catarina',
    bodyMid2: ', y cada producto es 100% brasileño, del diseño a la materia prima. Vende a través de ',
    bodyBold3: 'representantes comerciales externos',
    bodyEnd: ' en todo Brasil.',
    sloganLabel: 'Su promesa',
    slogan: '“Com produtos FB Pneu, sua obra roda sem furos!”',
    sloganTranslation: 'Con los productos FB Pneu, tu obra rueda sin pinchazos.',
    lines: ['Flex Border · neumáticos sin aire', 'Pneumáticos · neumáticos y ruedas con aire', 'Blindados · protección antipinchazos', 'Carrinhos de mão · carretillas'],
    facts: [
      { label: 'Desde', value: '2016' },
      { label: 'Neumáticos rodando', value: '400 mil+' },
      { label: 'Patentes en', value: '47+', note: 'países' },
      { label: 'Reciclado', value: '952 t', note: 'de material' },
      { label: 'Líneas de producto', value: '4' },
      { label: 'Alcance de ventas', value: '27', note: 'estados + exportación' },
    ],
    photoAlt: 'Neumáticos antipinchazos FB Pneu para carretilla con la protección blindada',
    source: 'Fuentes: fbpneu.com (Home, Sobre a FB Pneu) · cifras y foto del producto de FB Pneu',
  },
  opportunity: {
    tag: 'La oportunidad',
    h2Lead: 'Grandes productos.',
    h2Highlight: 'Listos para más representantes',
    body: 'FB Pneu crece con sus representantes externos. Querían sumar nuevos representantes, y ya tenían la lista.',
    rows: [
      { value: '~2.000', text: 'contactos de representantes, listos para WhatsApp' },
      { value: '1 semana', text: 'para probarlo con Eazybe en un grupo pequeño' },
      { value: '3', text: 'personas al frente: Alexandre, Vitória y Evandro' },
    ],
    photoAlt: 'Manos colocando la protección antipinchazos de FB Pneu dentro de un neumático',
  },
  rule: {
    tag: 'La única regla',
    h2Lead: 'Empezar pequeño.',
    h2Highlight: 'Cuidar las ventas',
    quote: { quote: QUOTE_EVANDRO_PT, translation: 'Todos hablamos con el representante desde el mismo número, así nunca perdemos el historial.', by: 'Evandro Cardoso · FB Pneu' },
    cards: [
      { label: 'La prueba', title: '30–50 mensajes al día', body: 'Primero un grupo pequeño, para que nada afectara las ventas.' },
      { label: 'Lo que montó Eazybe', title: 'Prospección desde el propio número de FB Pneu', body: 'Eazybe Coexistence mantiene un solo número en la app de WhatsApp y en la API. Hasta 3 personas lo comparten.' },
    ],
  },
  week: {
    tag: 'La primera semana',
    h2Lead: '120 mensajes.',
    h2Highlight: '4 nuevos representantes',
    subtitle: 'Así fue una semana de prospección por WhatsApp con Eazybe.',
    chatTitle: 'Candidato · Representante',
    panelTag: 'Primera semana en Eazybe',
    bars: [
      { label: 'Mensajes de WhatsApp enviados', value: 120 },
      { label: 'Representantes interesados', value: 48 },
      { label: 'Entrevistas agendadas', value: 14 },
      { label: 'Nuevos representantes en contratación', value: 4 },
    ],
    optOut: 'Solo 8% se dio de baja',
    oneWeek: 'Todo en una semana',
    note: 'Cifras del CRM de FB Pneu, mostradas en la llamada del 16 nov 2026 · el texto del chat es un ejemplo',
  },
  parts: {
    tag: 'Cómo funciona Eazybe para FB Pneu',
    h2Lead: 'Cuatro partes.',
    h2Highlight: 'Un flujo conectado',
    items: [
      { num: '01', status: 'Activo', title: 'Gestión de conversaciones', body: 'Cada chat se sincroniza con WhatsApp Business, WhatsApp Web, Eazybe y FB.AI.', foot: 'WhatsApp → FB.AI' },
      { num: '02', status: 'Activo', title: 'Prospección', body: 'Plantillas aprobadas por Meta, 30 a 50 representantes al día, desde su propio número.', foot: 'Plantillas · Difusiones' },
      { num: '03', status: 'Activo · MCP', title: 'Inteligencia de ventas', body: 'Con el MCP de Eazybe, FB.AI ordena las respuestas y deriva los leads.', foot: 'MCP · Claude · FB.AI' },
      { num: '04', status: 'Después', title: 'Agentes de IA', body: '“Paso a paso.” Los agentes de IA son una opción para la siguiente fase.', foot: 'Responder · Calificar · Derivar', later: true },
    ],
  },
  steps: {
    tag: 'Partes 1 + 2 · Prospección y gestión de conversaciones',
    h2Lead: 'Un mensaje. Tres personas.',
    h2Highlight: 'Una contratación',
    items: [
      { who: '01 · Alexandre', title: 'Envía el mensaje', body: 'Plantilla aprobada por Meta, 30 a 50 representantes al día' },
      { who: '02 · El representante', title: 'Toca “Quero saber mais”', body: '“Quiero saber más.” Sale una respuesta automática' },
      { who: '03 · Vitória', title: 'Revisa y agenda', body: 'Precalifica al representante y agenda una entrevista' },
      { who: '04 · Evandro', title: 'Entrevista y contrata', body: 'Mismo número, todo el historial del chat delante' },
    ],
  },
  mcp: {
    tag: 'Parte 3 · MCP de Eazybe',
    h2Lead: 'Su propio CRM.',
    h2Highlight: 'Hecho en 4 chats con Claude',
    body1Pre: 'Alexandre conectó Claude al ',
    body1Bold: 'MCP de Eazybe',
    body1Mid: '. En cuatro chats, Claude construyó todas las pantallas de ',
    body1Bold2: 'FB.AI',
    body1End: ', el CRM propio de FB Pneu.',
    body2: 'Las plantillas creadas en FB.AI aparecen solas en Eazybe.',
    quote: { quote: QUOTE_MCP_PT, translation: 'Tomé su MCP y a partir de él lo hice todo.', by: 'Alexandre Turozi · FB Pneu' },
    boardTitle: 'FB.AI · Tablero de contratación',
    boardBadge: 'Sincronizado con Eazybe',
    columns: [
      { name: 'Interesados', total: 48, cards: [{ title: 'Repr. · Paraná', meta: 'Quero saber mais' }, { title: 'Repr. · Goiás', meta: 'Quero saber mais' }, { title: 'Repr. · Bahia', meta: 'Quero saber mais' }] },
      { name: 'Entrevista', total: 14, cards: [{ title: 'Repr. · São Paulo', meta: 'Mañana 10:00' }, { title: 'Repr. · Minas Gerais', meta: 'Jue 14:30' }] },
      { name: 'Contratación', total: 4, cards: [{ title: 'Repr. · Santa Catarina', meta: 'Contrato enviado' }] },
    ],
    boardNote: 'Mock-up ilustrativo · totales reales por columna, tarjetas de ejemplo',
  },
  numbers: {
    tag: 'Lo que dicen los números',
    h2Lead: 'Casi todos',
    h2Highlight: 'respondieron',
    cards: [
      { label: '40% interesados', body: '48 de 120 mensajes se convirtieron en representantes interesados.' },
      { label: '30 enviados · 30 respuestas', body: 'Algunos días, cada mensaje recibió respuesta.' },
      { label: 'Solo 8% de bajas', body: 'Una cifra sana para Meta, así la prospección puede crecer.' },
    ],
  },
  results: {
    tag: 'Antes y después',
    h2Lead: 'Mismo equipo. Un número.',
    h2Highlight: 'Una semana distinta',
    aspectLabel: 'Área',
    beforeLabel: 'Punto de partida',
    afterLabel: 'Con Eazybe, semana uno',
    rows: [
      { aspect: 'Contratación de representantes', before: 'Lista para retomar', after: '14 entrevistas, 4 representantes en contratación' },
      { aspect: 'Contacto con representantes', before: 'Una lista de ~2.000 contactos', after: '30–50 mensajes al día, casi todos respondidos' },
      { aspect: 'CRM', before: 'Listos para crear el suyo', after: 'FB.AI, construido sobre el MCP de Eazybe' },
      { aspect: 'Equipo', before: 'Cada uno en su teléfono', after: 'Un número compartido, historial completo' },
      { aspect: 'Plan', before: 'Prueba', after: 'Plan Scaler anual, 4 usuarios' },
    ],
    soFarLead: 'Los resultados',
    soFarHighlight: 'hasta ahora',
    quote: { quote: QUOTE_WEEK_PT, translation: 'Esto en una semana. Casi nos asusta.', by: 'Alexandre Turozi · FB Pneu' },
    stats: [
      { label: 'Representantes interesados', value: '48', note: 'de 120 mensajes' },
      { label: 'Entrevistas', value: '14', note: 'agendadas en una semana' },
      { label: 'Nuevos representantes', value: '4', note: 'en contratación' },
      { label: 'Bajas', value: '8%', note: 'número de WhatsApp sano' },
    ],
    note: 'Todos los resultados son de la llamada de revisión de FB Pneu con Eazybe del 16 de noviembre de 2026.',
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
    nextLabel: 'Lo que sigue para FB Pneu',
    next: ['Iniciar chats desde FB.AI', 'Llamadas desde el CRM con el MCP', 'La misma configuración para el equipo de ventas'],
  },
  finalCta: {
    h2: 'Llega a las personas correctas, desde el WhatsApp de tu equipo',
    body: 'Prospección por WhatsApp, sync con CRM, MCP y agentes de IA para equipos de ventas. HubSpot, Salesforce, Zoho, Pipedrive, Odoo y más.',
    primary: 'Prueba gratis de 4 días',
    secondary: 'Reservar demo',
    footnote: 'Prueba gratis de 4 días · sin tarjeta',
    backToHub: 'Todos los casos de éxito',
  },
}

/* -------------------------------------------------------------------------- */
/* Turkish                                                                     */
/* -------------------------------------------------------------------------- */

const tr: FbPneuContent = {
  meta: {
    title: 'FB Pneu: 1 Haftada 4 Yeni Satış Temsilcisi | Eazybe',
    description:
      "Brezilyalı lastik üreticisi FB Pneu, Eazybe ile kendi numarasından 120 WhatsApp mesajı gönderdi; bir haftada 48 ilgili temsilci, 14 mülakat ve 4 işe alım.",
    ogDescription:
      "120 WhatsApp mesajı. 48 ilgili temsilci. 14 mülakat. FB Pneu'nun kendi numarasından bir haftada 4 yeni satış temsilcisi.",
  },
  breadcrumb: { home: 'Ana Sayfa', hub: 'Başarı Hikayeleri', current: 'FB Pneu' },
  quotesApproved: false,
  hero: {
    eyebrow: 'Müşteri hikayesi · Erişim · MCP · Üretim · Brezilya',
    h1Pre: '',
    h1Company: 'FB Pneu',
    h1Highlight: '4 yeni satış temsilcisini',
    h1Tail: 'Eazybe ile WhatsApp’ta bir haftada nasıl buldu',
    h1Bold: '',
    subtitle: 'Yaklaşık 2.000 temsilci kişisinden oluşan bir liste. Kendi numaralarından bir haftalık WhatsApp erişimi. 14 mülakat ayarlandı.',
    stats: [
      { value: '120 → 48', label: 'mesaj → “daha fazla bilgi” diyen temsilci' },
      { value: '14', label: 'aynı hafta ayarlanan mülakat' },
      { value: '4', label: 'bir hafta sonra işe alınan yeni temsilci' },
    ],
  },
  about: {
    tag: 'Müşteri hakkında',
    h2Lead: 'Hiç patlamayan lastikler,',
    h2Highlight: "Brezilya'da üretildi",
    bodyPre: '',
    bodyBold: 'FB Pneu',
    bodyMid: ', el arabaları ve yük arabaları için patlamaz lastik ve tekerlek üretiyor. Fabrikası ',
    bodyBold2: 'Canelinha, Santa Catarina',
    bodyMid2: "'da; tasarımdan hammaddeye her ürün %100 Brezilya üretimi. Satışları Brezilya genelindeki ",
    bodyBold3: 'harici satış temsilcileri',
    bodyEnd: ' üzerinden yapıyor.',
    sloganLabel: 'Verdikleri söz',
    slogan: '“Com produtos FB Pneu, sua obra roda sem furos!”',
    sloganTranslation: 'FB Pneu ürünleriyle şantiyeniz patlak lastik olmadan döner.',
    lines: ['Flex Border · havasız lastikler', 'Pneumáticos · havalı lastik ve tekerlekler', 'Blindados · patlamaz koruma', 'Carrinhos de mão · el arabaları'],
    facts: [
      { label: 'Kuruluş', value: '2016' },
      { label: 'Yolda lastik', value: '400 bin+' },
      { label: 'Patent', value: '47+', note: 'ülkede' },
      { label: 'Geri dönüştürülen', value: '952 t', note: 'malzeme' },
      { label: 'Ürün grubu', value: '4' },
      { label: 'Satış ağı', value: '27', note: 'eyalet + ihracat' },
    ],
    photoAlt: 'Patlamaz koruma bandıyla FB Pneu el arabası lastikleri',
    source: 'Kaynaklar: fbpneu.com (Home, Sobre a FB Pneu) · rakamlar ve ürün fotoğrafı FB Pneu’dan',
  },
  opportunity: {
    tag: 'Fırsat',
    h2Lead: 'Harika ürünler.',
    h2Highlight: 'Daha fazla temsilciye hazır',
    body: 'FB Pneu harici temsilcileriyle büyüyor. Yeni temsilciler eklemek istediler ve liste zaten ellerindeydi.',
    rows: [
      { value: '~2.000', text: "temsilci kişisi, WhatsApp'tan ulaşılmaya hazır" },
      { value: '1 hafta', text: 'Eazybe ile küçük bir grupta denemek için' },
      { value: '3', text: 'kişilik ekip: Alexandre, Vitória ve Evandro' },
    ],
    photoAlt: 'Bir lastiğin içine FB Pneu patlamaz koruma bandını yerleştiren eller',
  },
  rule: {
    tag: 'Tek kural',
    h2Lead: 'Küçük başla.',
    h2Highlight: 'Satışları koru',
    quote: { quote: QUOTE_EVANDRO_PT, translation: 'Temsilciyle hepimiz aynı numaradan konuşuyoruz, bu yüzden geçmişi hiç kaybetmiyoruz.', by: 'Evandro Cardoso · FB Pneu' },
    cards: [
      { label: 'Deneme', title: 'Günde 30–50 mesaj', body: 'Önce küçük bir grup, böylece satışlar hiç etkilenmedi.' },
      { label: 'Eazybe ne kurdu', title: "FB Pneu'nun kendi numarasından erişim", body: "Eazybe Coexistence tek numarayı hem WhatsApp uygulamasında hem API'de tutar. 3 kişiye kadar paylaşılır." },
    ],
  },
  week: {
    tag: 'İlk hafta',
    h2Lead: '120 mesaj.',
    h2Highlight: '4 yeni temsilci',
    subtitle: 'Eazybe ile bir haftalık WhatsApp erişimi böyle geçti.',
    chatTitle: 'Aday · Satış temsilcisi',
    panelTag: "Eazybe'de ilk hafta",
    bars: [
      { label: 'Gönderilen WhatsApp mesajı', value: 120 },
      { label: 'İlgilenen temsilci', value: 48 },
      { label: 'Ayarlanan mülakat', value: 14 },
      { label: 'İşe alınan yeni temsilci', value: 4 },
    ],
    optOut: 'Yalnızca %8 abonelikten çıktı',
    oneWeek: 'Hepsi bir haftada',
    note: "Rakamlar FB Pneu'nun CRM'inden, 16 Kas 2026 görüşmesinde gösterildi · sohbet metni örnektir",
  },
  parts: {
    tag: 'Eazybe FB Pneu için nasıl çalışıyor',
    h2Lead: 'Dört parça.',
    h2Highlight: 'Tek bağlı akış',
    items: [
      { num: '01', status: 'Canlı', title: 'Konuşma yönetimi', body: 'Her sohbet WhatsApp Business, WhatsApp Web, Eazybe ve FB.AI ile senkronlanır.', foot: 'WhatsApp → FB.AI' },
      { num: '02', status: 'Canlı', title: 'Erişim', body: 'Meta onaylı şablonlar, günde 30 ila 50 temsilci, kendi numaralarından.', foot: 'Şablonlar · Yayınlar' },
      { num: '03', status: 'Canlı · MCP', title: 'Satış zekâsı', body: "Eazybe MCP sayesinde FB.AI yanıtları ayırır ve lead'leri iletir.", foot: 'MCP · Claude · FB.AI' },
      { num: '04', status: 'Sonra', title: 'Yapay Zeka ajanları', body: '“Adım adım.” Yapay Zeka ajanları bir sonraki aşama için bir seçenek.', foot: 'Yanıtla · Nitele · Devret', later: true },
    ],
  },
  steps: {
    tag: 'Bölüm 1 + 2 · Erişim ve konuşma yönetimi',
    h2Lead: 'Bir mesaj. Üç kişi.',
    h2Highlight: 'Bir işe alım',
    items: [
      { who: '01 · Alexandre', title: 'Mesajı gönderir', body: 'Meta onaylı şablon, günde 30 ila 50 temsilci' },
      { who: '02 · Temsilci', title: '“Quero saber mais”e dokunur', body: '“Daha fazla bilgi istiyorum.” Otomatik yanıt gider' },
      { who: '03 · Vitória', title: 'Kontrol eder ve randevu verir', body: 'Temsilciyi ön elemeden geçirir ve mülakat ayarlar' },
      { who: '04 · Evandro', title: 'Mülakat yapar ve işe alır', body: 'Aynı numara, tüm sohbet geçmişi önünde' },
    ],
  },
  mcp: {
    tag: 'Bölüm 3 · Eazybe MCP',
    h2Lead: 'Kendi CRM’leri.',
    h2Highlight: '4 Claude sohbetinde kuruldu',
    body1Pre: "Alexandre, Claude'u ",
    body1Bold: 'Eazybe MCP',
    body1Mid: "'ye bağladı. Dört sohbette Claude, FB Pneu'nun kendi CRM'i ",
    body1Bold2: 'FB.AI',
    body1End: "'ın tüm ekranlarını kurdu.",
    body2: "FB.AI'da hazırlanan şablonlar Eazybe'de kendiliğinden görünüyor.",
    quote: { quote: QUOTE_MCP_PT, translation: "MCP'nizi aldım ve her şeyi onunla yaptım.", by: 'Alexandre Turozi · FB Pneu' },
    boardTitle: 'FB.AI · Temsilci işe alım panosu',
    boardBadge: 'Eazybe ile senkron',
    columns: [
      { name: 'İlgilenen', total: 48, cards: [{ title: 'Temsilci · Paraná', meta: 'Quero saber mais' }, { title: 'Temsilci · Goiás', meta: 'Quero saber mais' }, { title: 'Temsilci · Bahia', meta: 'Quero saber mais' }] },
      { name: 'Mülakat', total: 14, cards: [{ title: 'Temsilci · São Paulo', meta: 'Yarın 10:00' }, { title: 'Temsilci · Minas Gerais', meta: 'Per 14:30' }] },
      { name: 'İşe alım', total: 4, cards: [{ title: 'Temsilci · Santa Catarina', meta: 'Sözleşme gönderildi' }] },
    ],
    boardNote: 'Temsili görsel · sütun toplamları gerçek, kartlar örnek',
  },
  numbers: {
    tag: 'Rakamlar ne söylüyor',
    h2Lead: 'Neredeyse herkes',
    h2Highlight: 'yanıt verdi',
    cards: [
      { label: '%40 ilgili', body: '120 mesajın 48’i ilgilenen temsilciye dönüştü.' },
      { label: '30 gönderildi · 30 yanıt', body: 'Bazı günlerde her mesaj yanıt aldı.' },
      { label: 'Yalnızca %8 çıktı', body: 'Meta açısından sağlıklı bir oran, erişim büyüyebilir.' },
    ],
  },
  results: {
    tag: 'Önce ve sonra',
    h2Lead: 'Aynı ekip. Tek numara.',
    h2Highlight: 'Bambaşka bir hafta',
    aspectLabel: 'Alan',
    beforeLabel: 'Başlangıç noktası',
    afterLabel: 'Eazybe ile ilk hafta',
    rows: [
      { aspect: 'Temsilci alımı', before: 'Yeniden başlamaya hazır', after: '14 mülakat, 4 temsilci işe alınıyor' },
      { aspect: 'Temsilcilere ulaşma', before: '~2.000 kişilik bir liste', after: 'Günde 30–50 mesaj, neredeyse hepsi yanıtlandı' },
      { aspect: 'CRM', before: 'Kendilerininkini kurmaya hazır', after: 'Eazybe MCP üzerine kurulu FB.AI' },
      { aspect: 'Ekip', before: 'Herkes kendi telefonunda', after: 'Tek ortak numara, tüm geçmiş' },
      { aspect: 'Plan', before: 'Deneme', after: 'Yıllık Scaler planı, 4 kullanıcı' },
    ],
    soFarLead: 'Şimdiye kadarki',
    soFarHighlight: 'sonuçlar',
    quote: { quote: QUOTE_WEEK_PT, translation: 'Bu bir haftada oldu. Bizim için neredeyse korkutucu.', by: 'Alexandre Turozi · FB Pneu' },
    stats: [
      { label: 'İlgilenen temsilci', value: '48', note: '120 mesajdan' },
      { label: 'Mülakat', value: '14', note: 'bir haftada ayarlandı' },
      { label: 'Yeni temsilci', value: '4', note: 'işe alınıyor' },
      { label: 'Abonelikten çıkış', value: '%8', note: 'sağlıklı WhatsApp numarası' },
    ],
    note: "Tüm sonuçlar FB Pneu'nun 16 Kasım 2026'da Eazybe ile yaptığı değerlendirme görüşmesinden.",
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
    nextLabel: 'FB Pneu için sırada ne var',
    next: ["FB.AI'dan sohbet başlatmak", "MCP ile CRM'den arama", 'Aynı kurulum satış ekibi için'],
  },
  finalCta: {
    h2: 'Doğru kişilere, ekibinizin kendi WhatsApp’ından ulaşın',
    body: 'Satış ekipleri için WhatsApp erişimi, CRM senkronu, MCP ve Yapay Zeka ajanları. HubSpot, Salesforce, Zoho, Pipedrive, Odoo ve daha fazlası.',
    primary: '4 günlük ücretsiz deneme',
    secondary: 'Demo planla',
    footnote: '4 günlük ücretsiz deneme · kart gerekmez',
    backToHub: 'Tüm başarı hikayeleri',
  },
}

export const FBPNEU_CONTENT_BY_LOCALE: Record<string, FbPneuContent> = { en, br, es, tr }

export function getFbPneuContent(locale: string): FbPneuContent {
  return FBPNEU_CONTENT_BY_LOCALE[locale] ?? en
}

export function fbPneuHeadline(t: FbPneuContent): string {
  const h = t.hero
  return [h.h1Pre, h.h1Company, h.h1Highlight, h.h1Tail, h.h1Bold].filter(Boolean).join(' ')
}
