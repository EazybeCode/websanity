/**
 * Copy for /case-studies/lokmaxltda, from the Lokmax_Eazybe_Case_Study 10-page
 * deck (Dec 2026). Strings only; layout and markup live in the page component.
 *
 * Chat mock-ups stay in Portuguese (Lokmax's own language, they are samples).
 * The deck marks Vanessa Andrade's quote "to approve", so it only renders once
 * `quoteApproved` is true. Customer since April 2026.
 */

export interface Stat {
  value: string
  label: string
}

export interface LokmaxContent {
  meta: { title: string; description: string; ogDescription: string }
  breadcrumb: { home: string; hub: string; current: string }
  /** Lokmax has not approved the quote yet; it renders only once true. */
  quoteApproved: boolean
  hero: {
    eyebrow: string
    h1Pre: string
    h1Company: string
    h1Highlight: string
    h1Tail: string
    h1Bold: string
    subPre: string
    subBold: string
    subEnd: string
    stats: Stat[]
  }
  meet: {
    tag: string
    h2Lead: string
    h2Highlight: string
    bodyPre: string
    bodyBold: string
    bodyMid: string
    bodyBold2: string
    bodyEnd: string
    facts: Stat[]
    machines: string
    source: string
    diffLabel: string
    diffs: string[]
    photoAlt: string
    photoSource: string
  }
  challenge: {
    tag: string
    h2Lead: string
    h2Highlight: string
    quote: string
    quoteBy: string
    beforeBadge: string
    beforeTitle: string
    beforeSteps: string[]
    beforeQuote: string
    afterBadge: string
    afterTitle: string
    afterSteps: string[]
    afterNote: string
    illoNote: string
    cards: { title: string; body: string }[]
  }
  benefits: {
    tag: string
    h2Lead: string
    h2Highlight: string
    chatTitle: string
    chatSub: string
    synced: string
    items: { title: string; body: string }[]
  }
  how: {
    tag: string
    h2Lead: string
    h2Highlight: string
    chatSub: string
    syncLabel: string
    crmTitle: string
    crmBadge: string
    rows: string[]
    stats: Stat[]
    note: string
    steps: string[]
  }
  teams: {
    tag: string
    bigLabel: string
    bodyParts: { bold: string; rest: string }[]
    bodyEnd: string
    cardTag: string
    cardTitle: string
    items: { badge: string; title: string; body: string }[]
    footLabel: string
    footValue: string
  }
  supervisor: {
    tag: string
    h2Lead: string
    h2Highlight: string
    bodyPre: string
    bodyBold: string
    bodyEnd: string
    checks: string[]
    inboxTitle: string
    inboxBadge: string
    chats: { who: string; sub: string }[]
    replyPlaceholder: string
    takeOver: string
  }
  compare: {
    tag: string
    h2Lead: string
    h2Highlight: string
    rows: { aspect: string; before: string; after: string }[]
  }
  result: {
    tag: string
    big: string
    bigLabel: string
    bodyPre: string
    bodyBold: string
    bodyMid: string
    bodyBold2: string
    bodyEnd: string
    stats: Stat[]
    note: string
    photoAlt: string
  }
  why: { tag: string; partners: string; stats: Stat[] }
  finalCta: { h2Lead: string; h2Highlight: string; body: string; primary: string; secondary: string; footnote: string; backToHub: string }
}

/** Sample chats from the deck (kept in Portuguese). */
export const LOKMAX_BENEFIT_CHAT = [
  { dir: 'in', text: 'Preciso de uma mini escavadeira 3,5t.' },
  { dir: 'out', text: 'Temos! Envio o orçamento 📄' },
  { dir: 'in', text: 'Com operador, 2 semanas.' },
] as const

export const LOKMAX_FIELD_CHAT = [
  { dir: 'in', text: 'Preciso de uma mini escavadeira 3,5t.' },
  { dir: 'out', text: 'Temos! Para quando?' },
  { dir: 'in', text: 'Segunda, com operador.' },
  { dir: 'out', text: 'Envio o orçamento 📄' },
] as const

export const LOKMAX_INBOX_CHAT = [
  { dir: 'in', text: 'Qual o valor com operador?' },
  { dir: 'out', text: 'Envio agora 📄' },
] as const

const QUOTE = '“Meu principal canal de vendas hoje é o WhatsApp. Todos os meus clientes usam WhatsApp.”'

const en: LokmaxContent = {
  meta: {
    title: 'Lokmax Case Study - WhatsApp Chats Synced to HubSpot | Eazybe',
    description:
      'How Lokmax, a Brazilian construction machine rental company, stopped copying WhatsApp chats into HubSpot: 11 users, 3 teams, every chat synced in 3–5 minutes.',
    ogDescription:
      'Lokmax’s sellers keep using the WhatsApp app in the field. Every chat reaches HubSpot on its own, in 3–5 minutes.',
  },
  breadcrumb: { home: 'Home', hub: 'Case Studies', current: 'Lokmax' },
  quoteApproved: false,
  hero: {
    eyebrow: 'Customer story · WhatsApp + HubSpot · Equipment rental · Brazil',
    h1Pre: 'How',
    h1Company: 'Lokmax',
    h1Highlight: 'Stopped Copying WhatsApp Chats',
    h1Tail: 'into HubSpot',
    h1Bold: 'with Eazybe',
    subPre: 'Lokmax’s sellers keep using the WhatsApp app in the field. Every chat reaches ',
    subBold: 'HubSpot',
    subEnd: ' on its own.',
    stats: [
      { value: '11', label: 'users on WhatsApp + HubSpot' },
      { value: '3', label: 'teams on one setup' },
      { value: '3–5 min', label: 'to sync each chat' },
    ],
  },
  meet: {
    tag: 'Meet Lokmax',
    h2Lead: 'Machines For',
    h2Highlight: 'Every Job Site',
    bodyPre: '',
    bodyBold: 'Lokmax',
    bodyMid: ' rents construction machines in Brazil, with or without an operator. Based in ',
    bodyBold2: 'Nova Lima, Minas Gerais',
    bodyEnd: ', it serves clients across the country.',
    facts: [
      { value: '16 years', label: 'renting machines' },
      { value: 'National', label: 'coverage in Brazil' },
      { value: '7', label: 'industries served' },
      { value: '1 week', label: 'minimum rental' },
    ],
    machines: 'Mini excavators · Loaders · Rollers · Dumpers · Trenchers',
    source: 'Source: lokmax.com.br',
    diffLabel: 'Diferenciais Lokmax',
    diffs: ['Minimum rental of 1 week', 'With or without operator', 'Preventive & corrective maintenance', 'Training for the client’s operator'],
    photoAlt: 'Lokmax’s yellow mini excavators and loaders lined up in its machine yard',
    photoSource: 'Photo and facts: lokmax.com.br',
  },
  challenge: {
    tag: 'The challenge',
    h2Lead: 'Every WhatsApp Chat',
    h2Highlight: 'Was Typed Twice',
    quote: QUOTE,
    quoteBy: 'Vanessa Andrade, Commercial Supervisor · Lokmax',
    beforeBadge: 'Before',
    beforeTitle: 'Duplicate work',
    beforeSteps: ['Chat with client on WhatsApp', 'Stop the day to type it again', 'HubSpot updated late'],
    beforeQuote: '“É um trabalho duplicado.”',
    afterBadge: 'With Eazybe',
    afterTitle: 'One step',
    afterSteps: ['Chat with client on WhatsApp', 'Eazybe syncs it', 'HubSpot in 3–5 min'],
    afterNote: 'No copying. No lost chats.',
    illoNote: 'Illustration · before and with Eazybe',
    cards: [
      { title: 'Duplicate work', body: 'Sellers chatted on WhatsApp, then copied it into HubSpot.' },
      { title: 'Sellers in the field', body: 'Weak internet at job sites. A CRM app is heavy.' },
      { title: 'Keep the WhatsApp app', body: 'HubSpot’s own WhatsApp would move chats inside HubSpot only.' },
    ],
  },
  benefits: {
    tag: 'What Eazybe gives Lokmax',
    h2Lead: '6 Benefits',
    h2Highlight: 'Around One Chat',
    chatTitle: 'Cliente · Obra BH',
    chatSub: 'Lokmax seller · WhatsApp',
    synced: 'Synced to HubSpot',
    items: [
      { title: 'No more copying', body: 'WhatsApp syncs to HubSpot on its own.' },
      { title: 'HubSpot in 3–5 min', body: 'Fresh data, not day-old notes.' },
      { title: 'Same WhatsApp app', body: 'Field sellers keep phone and number.' },
      { title: 'Project groups saved', body: 'After-sales groups backed up.' },
      { title: 'Tasks from WhatsApp', body: 'Follow-ups next to the chat.' },
      { title: 'Team inbox', body: 'A supervisor sees chats and steps in.' },
    ],
  },
  how: {
    tag: 'How Eazybe works',
    h2Lead: 'Chat In The Field.',
    h2Highlight: 'HubSpot Updates Itself',
    chatSub: 'Field seller · weak signal',
    syncLabel: 'Eazybe cloud sync',
    crmTitle: 'HubSpot · Cliente Obra BH',
    crmBadge: 'Synced',
    rows: ['Message saved · mini escavadeira 3,5t', 'Message saved · reply from seller', 'Message saved · com operador', 'Task created · send quote'],
    stats: [
      { value: '3–5 min', label: 'sync time' },
      { value: '0', label: 'chats copied by hand' },
      { value: '11', label: 'users synced' },
    ],
    note: 'Illustration · sample chat · real numbers (11 users, 3–5 min sync)',
    steps: ['Seller chats on the WhatsApp app', 'Eazybe cloud sync picks it up', 'HubSpot in 3–5 minutes'],
  },
  teams: {
    tag: 'One setup, 3 teams',
    bigLabel: 'Teams Sharing One HubSpot',
    bodyParts: [
      { bold: 'Pre-sales', rest: ' qualifies leads. ' },
      { bold: 'Sales', rest: ' quotes and closes. ' },
      { bold: 'After-sales', rest: ' runs project groups.' },
    ],
    bodyEnd: ' All on WhatsApp.',
    cardTag: 'Lokmax on Eazybe · 3 teams',
    cardTitle: 'One setup for every team',
    items: [
      { badge: 'Pré-venda', title: 'BDRs', body: 'Qualify leads, then hand them to a seller' },
      { badge: 'Vendas', title: 'Field sellers', body: 'Quote and close on the WhatsApp app' },
      { badge: 'Pós-venda', title: 'After sales', body: 'Project groups backed up to HubSpot' },
    ],
    footLabel: 'All chats in one HubSpot',
    footValue: '11 users',
  },
  supervisor: {
    tag: 'For the supervisor',
    h2Lead: 'See Every Chat.',
    h2Highlight: 'Step In When Needed',
    bodyPre: 'With Eazybe’s ',
    bodyBold: 'team inbox',
    bodyEnd: ', a supervisor sees sellers’ live WhatsApp chats and can take over a deal. For the client, nothing changes.',
    checks: ['Filter by seller or team', 'AI marks the hottest deals'],
    inboxTitle: 'Team inbox · live chats',
    inboxBadge: 'Supervisor view',
    chats: [
      { who: 'Seller A · Obra BH', sub: 'Mini escavadeira 3,5t' },
      { who: 'Seller B · Mineração', sub: 'Mini rolo · 1 semana' },
      { who: 'Pós-venda · Projeto', sub: 'Grupo da obra' },
    ],
    replyPlaceholder: 'Reply as Seller A…',
    takeOver: 'Take over',
  },
  compare: {
    tag: 'Same WhatsApp. No double work.',
    h2Lead: 'Before',
    h2Highlight: 'With Eazybe',
    rows: [
      { aspect: 'CRM updates', before: 'Typed by hand', after: 'Automatic' },
      { aspect: 'Speed', before: 'Up to a day late', after: '3–5 minutes' },
      { aspect: 'Field sellers', before: 'Heavy CRM app', after: 'Normal WhatsApp app' },
      { aspect: 'Project groups', before: 'Not in the CRM', after: 'Backed up to HubSpot' },
    ],
  },
  result: {
    tag: 'The result',
    big: '0',
    bigLabel: 'chats copied by hand',
    bodyPre: 'Lokmax’s sellers chat on WhatsApp. ',
    bodyBold: 'Eazybe',
    bodyMid: ' puts every chat in ',
    bodyBold2: 'HubSpot',
    bodyEnd: ', for every team.',
    stats: [
      { value: '11', label: 'users' },
      { value: '3', label: 'teams, one setup' },
      { value: '3–5 min', label: 'to HubSpot' },
    ],
    note: 'Lokmax × Eazybe · customer since Apr 2026',
    photoAlt: 'A Lokmax mini excavator in the machine yard',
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
  },
  finalCta: {
    h2Lead: 'Stop Copying WhatsApp Into Your CRM,',
    h2Highlight: 'Like Lokmax',
    body: 'Every chat in HubSpot. Same WhatsApp app. Built for teams in the field.',
    primary: 'Start 4-day free trial',
    secondary: 'Book a demo',
    footnote: '4-day free trial · no card',
    backToHub: 'All case studies',
  },
}

/* -------------------------------------------------------------------------- */
/* Brazilian Portuguese (Lokmax's own language)                                */
/* -------------------------------------------------------------------------- */

const br: LokmaxContent = {
  meta: {
    title: 'Case Lokmax - Conversas do WhatsApp no HubSpot | Eazybe',
    description:
      'Como a Lokmax, locadora de máquinas para obras, parou de copiar conversas do WhatsApp para o HubSpot: 11 usuários, 3 equipes e cada conversa sincronizada em 3–5 min.',
    ogDescription:
      'Os vendedores da Lokmax seguem usando o app do WhatsApp em campo. Cada conversa chega ao HubSpot sozinha, em 3 a 5 minutos.',
  },
  breadcrumb: { home: 'Início', hub: 'Casos de Sucesso', current: 'Lokmax' },
  quoteApproved: false,
  hero: {
    eyebrow: 'História de cliente · WhatsApp + HubSpot · Locação de equipamentos · Brasil',
    h1Pre: 'Como a',
    h1Company: 'Lokmax',
    h1Highlight: 'parou de copiar conversas do WhatsApp',
    h1Tail: 'para o HubSpot',
    h1Bold: 'com a Eazybe',
    subPre: 'Os vendedores da Lokmax seguem usando o app do WhatsApp em campo. Cada conversa chega ao ',
    subBold: 'HubSpot',
    subEnd: ' sozinha.',
    stats: [
      { value: '11', label: 'usuários no WhatsApp + HubSpot' },
      { value: '3', label: 'equipes em uma só configuração' },
      { value: '3–5 min', label: 'para sincronizar cada conversa' },
    ],
  },
  meet: {
    tag: 'Conheça a Lokmax',
    h2Lead: 'Máquinas para',
    h2Highlight: 'cada obra',
    bodyPre: 'A ',
    bodyBold: 'Lokmax',
    bodyMid: ' aluga máquinas para obras no Brasil, com ou sem operador. Com sede em ',
    bodyBold2: 'Nova Lima, Minas Gerais',
    bodyEnd: ', atende clientes no país inteiro.',
    facts: [
      { value: '16 anos', label: 'locando máquinas' },
      { value: 'Nacional', label: 'atendimento em todo o Brasil' },
      { value: '7', label: 'setores atendidos' },
      { value: '1 semana', label: 'de locação mínima' },
    ],
    machines: 'Miniescavadeiras · Carregadeiras · Rolos · Dumpers · Valetadeiras',
    source: 'Fonte: lokmax.com.br',
    diffLabel: 'Diferenciais Lokmax',
    diffs: ['Locação mínima de 1 semana', 'Com ou sem operador', 'Manutenção preventiva e corretiva', 'Treinamento para o operador do cliente'],
    photoAlt: 'Miniescavadeiras e carregadeiras amarelas da Lokmax enfileiradas no pátio de máquinas',
    photoSource: 'Foto e dados: lokmax.com.br',
  },
  challenge: {
    tag: 'O desafio',
    h2Lead: 'Cada conversa do WhatsApp',
    h2Highlight: 'era digitada duas vezes',
    quote: QUOTE,
    quoteBy: 'Vanessa Andrade, Supervisora Comercial · Lokmax',
    beforeBadge: 'Antes',
    beforeTitle: 'Trabalho duplicado',
    beforeSteps: ['Conversa com o cliente no WhatsApp', 'Para o dia para digitar de novo', 'HubSpot atualizado com atraso'],
    beforeQuote: '“É um trabalho duplicado.”',
    afterBadge: 'Com a Eazybe',
    afterTitle: 'Um só passo',
    afterSteps: ['Conversa com o cliente no WhatsApp', 'A Eazybe sincroniza', 'HubSpot em 3–5 min'],
    afterNote: 'Sem copiar. Sem conversas perdidas.',
    illoNote: 'Ilustração · antes e com a Eazybe',
    cards: [
      { title: 'Trabalho duplicado', body: 'Os vendedores conversavam no WhatsApp e depois copiavam tudo para o HubSpot.' },
      { title: 'Vendedores em campo', body: 'Internet fraca nas obras. Um app de CRM é pesado.' },
      { title: 'Manter o app do WhatsApp', body: 'O WhatsApp do próprio HubSpot levaria as conversas só para dentro do HubSpot.' },
    ],
  },
  benefits: {
    tag: 'O que a Eazybe entrega à Lokmax',
    h2Lead: '6 benefícios',
    h2Highlight: 'em torno de uma conversa',
    chatTitle: 'Cliente · Obra BH',
    chatSub: 'Vendedor Lokmax · WhatsApp',
    synced: 'Sincronizado com o HubSpot',
    items: [
      { title: 'Fim das cópias', body: 'O WhatsApp sincroniza com o HubSpot sozinho.' },
      { title: 'HubSpot em 3–5 min', body: 'Dados frescos, não anotações do dia anterior.' },
      { title: 'O mesmo app do WhatsApp', body: 'Os vendedores em campo mantêm celular e número.' },
      { title: 'Grupos de obra salvos', body: 'Grupos do pós-venda com backup.' },
      { title: 'Tarefas a partir do WhatsApp', body: 'Follow-ups ao lado da conversa.' },
      { title: 'Caixa de entrada da equipe', body: 'Uma supervisora vê as conversas e entra quando precisa.' },
    ],
  },
  how: {
    tag: 'Como a Eazybe funciona',
    h2Lead: 'Conversa em campo.',
    h2Highlight: 'O HubSpot se atualiza sozinho',
    chatSub: 'Vendedor em campo · sinal fraco',
    syncLabel: 'Sync na nuvem da Eazybe',
    crmTitle: 'HubSpot · Cliente Obra BH',
    crmBadge: 'Sincronizado',
    rows: ['Mensagem salva · mini escavadeira 3,5t', 'Mensagem salva · resposta do vendedor', 'Mensagem salva · com operador', 'Tarefa criada · enviar orçamento'],
    stats: [
      { value: '3–5 min', label: 'tempo de sync' },
      { value: '0', label: 'conversas copiadas à mão' },
      { value: '11', label: 'usuários sincronizados' },
    ],
    note: 'Ilustração · conversa de exemplo · números reais (11 usuários, sync em 3–5 min)',
    steps: ['O vendedor conversa no app do WhatsApp', 'O sync na nuvem da Eazybe captura', 'HubSpot em 3–5 minutos'],
  },
  teams: {
    tag: 'Uma configuração, 3 equipes',
    bigLabel: 'equipes no mesmo HubSpot',
    bodyParts: [
      { bold: 'A pré-venda', rest: ' qualifica os leads. ' },
      { bold: 'Vendas', rest: ' faz o orçamento e fecha. ' },
      { bold: 'O pós-venda', rest: ' cuida dos grupos de obra.' },
    ],
    bodyEnd: ' Tudo no WhatsApp.',
    cardTag: 'Lokmax na Eazybe · 3 equipes',
    cardTitle: 'Uma configuração para cada equipe',
    items: [
      { badge: 'Pré-venda', title: 'BDRs', body: 'Qualificam os leads e passam para um vendedor' },
      { badge: 'Vendas', title: 'Vendedores em campo', body: 'Orçam e fecham pelo app do WhatsApp' },
      { badge: 'Pós-venda', title: 'Pós-venda', body: 'Grupos de obra com backup no HubSpot' },
    ],
    footLabel: 'Todas as conversas em um só HubSpot',
    footValue: '11 usuários',
  },
  supervisor: {
    tag: 'Para a supervisora',
    h2Lead: 'Veja cada conversa.',
    h2Highlight: 'Entre quando precisar',
    bodyPre: 'Com a ',
    bodyBold: 'caixa de entrada da equipe',
    bodyEnd: ' da Eazybe, a supervisora vê as conversas de WhatsApp dos vendedores em tempo real e pode assumir uma negociação. Para o cliente, nada muda.',
    checks: ['Filtro por vendedor ou equipe', 'A IA marca as negociações mais quentes'],
    inboxTitle: 'Caixa da equipe · conversas ao vivo',
    inboxBadge: 'Visão da supervisora',
    chats: [
      { who: 'Vendedor A · Obra BH', sub: 'Mini escavadeira 3,5t' },
      { who: 'Vendedor B · Mineração', sub: 'Mini rolo · 1 semana' },
      { who: 'Pós-venda · Projeto', sub: 'Grupo da obra' },
    ],
    replyPlaceholder: 'Responder como Vendedor A…',
    takeOver: 'Assumir',
  },
  compare: {
    tag: 'O mesmo WhatsApp. Sem trabalho dobrado.',
    h2Lead: 'Antes',
    h2Highlight: 'Com a Eazybe',
    rows: [
      { aspect: 'Atualizações do CRM', before: 'Digitadas à mão', after: 'Automáticas' },
      { aspect: 'Velocidade', before: 'Até um dia de atraso', after: '3–5 minutos' },
      { aspect: 'Vendedores em campo', before: 'App de CRM pesado', after: 'App normal do WhatsApp' },
      { aspect: 'Grupos de obra', before: 'Fora do CRM', after: 'Backup no HubSpot' },
    ],
  },
  result: {
    tag: 'O resultado',
    big: '0',
    bigLabel: 'conversas copiadas à mão',
    bodyPre: 'Os vendedores da Lokmax conversam no WhatsApp. A ',
    bodyBold: 'Eazybe',
    bodyMid: ' coloca cada conversa no ',
    bodyBold2: 'HubSpot',
    bodyEnd: ', para todas as equipes.',
    stats: [
      { value: '11', label: 'usuários' },
      { value: '3', label: 'equipes, uma configuração' },
      { value: '3–5 min', label: 'até o HubSpot' },
    ],
    note: 'Lokmax × Eazybe · cliente desde abr 2026',
    photoAlt: 'Uma miniescavadeira da Lokmax no pátio de máquinas',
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
  },
  finalCta: {
    h2Lead: 'Pare de copiar o WhatsApp para o seu CRM,',
    h2Highlight: 'como a Lokmax',
    body: 'Cada conversa no HubSpot. O mesmo app do WhatsApp. Feito para equipes em campo.',
    primary: 'Teste grátis de 4 dias',
    secondary: 'Agendar demo',
    footnote: 'Teste grátis de 4 dias · sem cartão',
    backToHub: 'Todos os casos de sucesso',
  },
}

/* -------------------------------------------------------------------------- */
/* Spanish                                                                     */
/* -------------------------------------------------------------------------- */

const es: LokmaxContent = {
  meta: {
    title: 'Caso Lokmax - Chats de WhatsApp en HubSpot | Eazybe',
    description:
      'Cómo Lokmax, empresa brasileña de alquiler de maquinaria de obra, dejó de copiar chats de WhatsApp a HubSpot: 11 usuarios, 3 equipos y cada chat sincronizado en 3–5 min.',
    ogDescription:
      'Los comerciales de Lokmax siguen usando la app de WhatsApp en campo. Cada chat llega solo a HubSpot, en 3 a 5 minutos.',
  },
  breadcrumb: { home: 'Inicio', hub: 'Casos de Éxito', current: 'Lokmax' },
  quoteApproved: false,
  hero: {
    eyebrow: 'Historia de cliente · WhatsApp + HubSpot · Alquiler de equipos · Brasil',
    h1Pre: 'Cómo',
    h1Company: 'Lokmax',
    h1Highlight: 'dejó de copiar chats de WhatsApp',
    h1Tail: 'a HubSpot',
    h1Bold: 'con Eazybe',
    subPre: 'Los comerciales de Lokmax siguen usando la app de WhatsApp en campo. Cada chat llega solo a ',
    subBold: 'HubSpot',
    subEnd: '.',
    stats: [
      { value: '11', label: 'usuarios en WhatsApp + HubSpot' },
      { value: '3', label: 'equipos con una sola configuración' },
      { value: '3–5 min', label: 'para sincronizar cada chat' },
    ],
  },
  meet: {
    tag: 'Conoce a Lokmax',
    h2Lead: 'Máquinas para',
    h2Highlight: 'cada obra',
    bodyPre: '',
    bodyBold: 'Lokmax',
    bodyMid: ' alquila maquinaria de construcción en Brasil, con o sin operador. Con sede en ',
    bodyBold2: 'Nova Lima, Minas Gerais',
    bodyEnd: ', atiende a clientes de todo el país.',
    facts: [
      { value: '16 años', label: 'alquilando máquinas' },
      { value: 'Nacional', label: 'cobertura en Brasil' },
      { value: '7', label: 'sectores atendidos' },
      { value: '1 semana', label: 'de alquiler mínimo' },
    ],
    machines: 'Miniexcavadoras · Cargadoras · Rodillos · Dúmperes · Zanjadoras',
    source: 'Fuente: lokmax.com.br',
    diffLabel: 'Diferenciais Lokmax',
    diffs: ['Alquiler mínimo de 1 semana', 'Con o sin operador', 'Mantenimiento preventivo y correctivo', 'Formación para el operador del cliente'],
    photoAlt: 'Miniexcavadoras y cargadoras amarillas de Lokmax alineadas en su patio de máquinas',
    photoSource: 'Foto y datos: lokmax.com.br',
  },
  challenge: {
    tag: 'El reto',
    h2Lead: 'Cada chat de WhatsApp',
    h2Highlight: 'se escribía dos veces',
    quote: QUOTE,
    quoteBy: 'Vanessa Andrade, Supervisora Comercial · Lokmax',
    beforeBadge: 'Antes',
    beforeTitle: 'Trabajo duplicado',
    beforeSteps: ['Chatear con el cliente por WhatsApp', 'Parar el día para volver a escribirlo', 'HubSpot actualizado tarde'],
    beforeQuote: '“É um trabalho duplicado.”',
    afterBadge: 'Con Eazybe',
    afterTitle: 'Un solo paso',
    afterSteps: ['Chatear con el cliente por WhatsApp', 'Eazybe lo sincroniza', 'HubSpot en 3–5 min'],
    afterNote: 'Sin copiar. Sin chats perdidos.',
    illoNote: 'Ilustración · antes y con Eazybe',
    cards: [
      { title: 'Trabajo duplicado', body: 'Los comerciales chateaban por WhatsApp y luego lo copiaban a HubSpot.' },
      { title: 'Comerciales en campo', body: 'Internet débil en las obras. Una app de CRM pesa demasiado.' },
      { title: 'Mantener la app de WhatsApp', body: 'El WhatsApp propio de HubSpot llevaría los chats solo dentro de HubSpot.' },
    ],
  },
  benefits: {
    tag: 'Lo que Eazybe aporta a Lokmax',
    h2Lead: '6 beneficios',
    h2Highlight: 'alrededor de un chat',
    chatTitle: 'Cliente · Obra BH',
    chatSub: 'Comercial de Lokmax · WhatsApp',
    synced: 'Sincronizado con HubSpot',
    items: [
      { title: 'Se acabó copiar', body: 'WhatsApp se sincroniza solo con HubSpot.' },
      { title: 'HubSpot en 3–5 min', body: 'Datos frescos, no notas del día anterior.' },
      { title: 'La misma app de WhatsApp', body: 'Los comerciales en campo conservan teléfono y número.' },
      { title: 'Grupos de obra guardados', body: 'Grupos de posventa con copia de seguridad.' },
      { title: 'Tareas desde WhatsApp', body: 'Seguimientos junto al chat.' },
      { title: 'Bandeja de equipo', body: 'Una supervisora ve los chats e interviene.' },
    ],
  },
  how: {
    tag: 'Cómo funciona Eazybe',
    h2Lead: 'Chatea en campo.',
    h2Highlight: 'HubSpot se actualiza solo',
    chatSub: 'Comercial en campo · poca señal',
    syncLabel: 'Sincronización en la nube de Eazybe',
    crmTitle: 'HubSpot · Cliente Obra BH',
    crmBadge: 'Sincronizado',
    rows: ['Mensaje guardado · mini escavadeira 3,5t', 'Mensaje guardado · respuesta del comercial', 'Mensaje guardado · com operador', 'Tarea creada · enviar presupuesto'],
    stats: [
      { value: '3–5 min', label: 'tiempo de sincronización' },
      { value: '0', label: 'chats copiados a mano' },
      { value: '11', label: 'usuarios sincronizados' },
    ],
    note: 'Ilustración · chat de ejemplo · cifras reales (11 usuarios, sincronización en 3–5 min)',
    steps: ['El comercial chatea en la app de WhatsApp', 'La sincronización en la nube de Eazybe lo recoge', 'HubSpot en 3–5 minutos'],
  },
  teams: {
    tag: 'Una configuración, 3 equipos',
    bigLabel: 'equipos con un mismo HubSpot',
    bodyParts: [
      { bold: 'Preventa', rest: ' califica los leads. ' },
      { bold: 'Ventas', rest: ' presupuesta y cierra. ' },
      { bold: 'Posventa', rest: ' gestiona los grupos de obra.' },
    ],
    bodyEnd: ' Todo por WhatsApp.',
    cardTag: 'Lokmax en Eazybe · 3 equipos',
    cardTitle: 'Una configuración para cada equipo',
    items: [
      { badge: 'Pré-venda', title: 'BDR', body: 'Califican los leads y los pasan a un comercial' },
      { badge: 'Vendas', title: 'Comerciales en campo', body: 'Presupuestan y cierran en la app de WhatsApp' },
      { badge: 'Pós-venda', title: 'Posventa', body: 'Grupos de obra con copia en HubSpot' },
    ],
    footLabel: 'Todos los chats en un solo HubSpot',
    footValue: '11 usuarios',
  },
  supervisor: {
    tag: 'Para la supervisora',
    h2Lead: 'Ve cada chat.',
    h2Highlight: 'Interviene cuando haga falta',
    bodyPre: 'Con la ',
    bodyBold: 'bandeja de equipo',
    bodyEnd: ' de Eazybe, una supervisora ve en directo los chats de WhatsApp de los comerciales y puede tomar el control de una venta. Para el cliente, nada cambia.',
    checks: ['Filtra por comercial o equipo', 'La IA marca las ventas más calientes'],
    inboxTitle: 'Bandeja de equipo · chats en directo',
    inboxBadge: 'Vista de supervisión',
    chats: [
      { who: 'Comercial A · Obra BH', sub: 'Mini escavadeira 3,5t' },
      { who: 'Comercial B · Mineração', sub: 'Mini rolo · 1 semana' },
      { who: 'Pós-venda · Projeto', sub: 'Grupo da obra' },
    ],
    replyPlaceholder: 'Responder como Comercial A…',
    takeOver: 'Tomar el control',
  },
  compare: {
    tag: 'El mismo WhatsApp. Sin trabajo doble.',
    h2Lead: 'Antes',
    h2Highlight: 'Con Eazybe',
    rows: [
      { aspect: 'Actualizaciones del CRM', before: 'Escritas a mano', after: 'Automáticas' },
      { aspect: 'Velocidad', before: 'Hasta un día de retraso', after: '3–5 minutos' },
      { aspect: 'Comerciales en campo', before: 'App de CRM pesada', after: 'App normal de WhatsApp' },
      { aspect: 'Grupos de obra', before: 'Fuera del CRM', after: 'Copia en HubSpot' },
    ],
  },
  result: {
    tag: 'El resultado',
    big: '0',
    bigLabel: 'chats copiados a mano',
    bodyPre: 'Los comerciales de Lokmax chatean por WhatsApp. ',
    bodyBold: 'Eazybe',
    bodyMid: ' lleva cada chat a ',
    bodyBold2: 'HubSpot',
    bodyEnd: ', para todos los equipos.',
    stats: [
      { value: '11', label: 'usuarios' },
      { value: '3', label: 'equipos, una configuración' },
      { value: '3–5 min', label: 'hasta HubSpot' },
    ],
    note: 'Lokmax × Eazybe · cliente desde abr 2026',
    photoAlt: 'Una miniexcavadora de Lokmax en el patio de máquinas',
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
  },
  finalCta: {
    h2Lead: 'Deja de copiar WhatsApp a tu CRM,',
    h2Highlight: 'como Lokmax',
    body: 'Cada chat en HubSpot. La misma app de WhatsApp. Hecho para equipos en campo.',
    primary: 'Prueba gratis de 4 días',
    secondary: 'Reservar demo',
    footnote: 'Prueba gratis de 4 días · sin tarjeta',
    backToHub: 'Todos los casos de éxito',
  },
}

/* -------------------------------------------------------------------------- */
/* Turkish                                                                     */
/* -------------------------------------------------------------------------- */

const tr: LokmaxContent = {
  meta: {
    title: "Lokmax: WhatsApp Sohbetleri HubSpot'a Kendiliğinden | Eazybe",
    description:
      "Brezilyalı inşaat makinesi kiralama şirketi Lokmax, WhatsApp sohbetlerini HubSpot'a kopyalamayı bıraktı: 11 kullanıcı, 3 ekip, her sohbet 3–5 dakikada senkron.",
    ogDescription:
      "Lokmax'ın satış temsilcileri sahada WhatsApp uygulamasını kullanmaya devam ediyor. Her sohbet 3–5 dakikada kendiliğinden HubSpot'a ulaşıyor.",
  },
  breadcrumb: { home: 'Ana Sayfa', hub: 'Başarı Hikayeleri', current: 'Lokmax' },
  quoteApproved: false,
  hero: {
    eyebrow: 'Müşteri hikayesi · WhatsApp + HubSpot · Ekipman kiralama · Brezilya',
    h1Pre: '',
    h1Company: 'Lokmax',
    h1Highlight: "WhatsApp sohbetlerini HubSpot'a kopyalamayı",
    h1Tail: 'Eazybe ile',
    h1Bold: 'nasıl bıraktı',
    subPre: "Lokmax'ın satış temsilcileri sahada WhatsApp uygulamasını kullanmaya devam ediyor. Her sohbet kendiliğinden ",
    subBold: "HubSpot'a",
    subEnd: ' ulaşıyor.',
    stats: [
      { value: '11', label: 'WhatsApp + HubSpot kullanıcısı' },
      { value: '3', label: 'ekip, tek kurulum' },
      { value: '3–5 dk', label: 'her sohbetin senkronu' },
    ],
  },
  meet: {
    tag: "Lokmax'la tanışın",
    h2Lead: 'Her şantiye için',
    h2Highlight: 'makine',
    bodyPre: '',
    bodyBold: 'Lokmax',
    bodyMid: ", Brezilya'da operatörlü veya operatörsüz inşaat makinesi kiralıyor. ",
    bodyBold2: 'Nova Lima, Minas Gerais',
    bodyEnd: "'te bulunan şirket, ülkenin her yerindeki müşterilere hizmet veriyor.",
    facts: [
      { value: '16 yıl', label: 'makine kiralama' },
      { value: 'Ulusal', label: 'Brezilya geneli hizmet' },
      { value: '7', label: 'sektöre hizmet' },
      { value: '1 hafta', label: 'minimum kiralama' },
    ],
    machines: 'Mini ekskavatörler · Yükleyiciler · Silindirler · Damperler · Kanal açıcılar',
    source: 'Kaynak: lokmax.com.br',
    diffLabel: 'Diferenciais Lokmax',
    diffs: ['Minimum 1 hafta kiralama', 'Operatörlü veya operatörsüz', 'Önleyici ve düzeltici bakım', 'Müşterinin operatörüne eğitim'],
    photoAlt: "Lokmax'ın makine sahasında sıralanmış sarı mini ekskavatörleri ve yükleyicileri",
    photoSource: 'Fotoğraf ve bilgiler: lokmax.com.br',
  },
  challenge: {
    tag: 'Zorluk',
    h2Lead: 'Her WhatsApp sohbeti',
    h2Highlight: 'iki kez yazılıyordu',
    quote: QUOTE,
    quoteBy: 'Vanessa Andrade, Ticari Süpervizör · Lokmax',
    beforeBadge: 'Önce',
    beforeTitle: 'Çifte iş',
    beforeSteps: ["Müşteriyle WhatsApp'ta yazış", 'Günü durdurup tekrar yaz', 'HubSpot geç güncellenir'],
    beforeQuote: '“É um trabalho duplicado.”',
    afterBadge: 'Eazybe ile',
    afterTitle: 'Tek adım',
    afterSteps: ["Müşteriyle WhatsApp'ta yazış", 'Eazybe senkronlar', "3–5 dakikada HubSpot'ta"],
    afterNote: 'Kopyalama yok. Kaybolan sohbet yok.',
    illoNote: 'Temsili görsel · önce ve Eazybe ile',
    cards: [
      { title: 'Çifte iş', body: "Temsilciler WhatsApp'ta yazışıyor, sonra hepsini HubSpot'a kopyalıyordu." },
      { title: 'Sahadaki temsilciler', body: 'Şantiyelerde internet zayıf. Bir CRM uygulaması ağır kalıyor.' },
      { title: 'WhatsApp uygulamasını korumak', body: "HubSpot'un kendi WhatsApp'ı sohbetleri yalnızca HubSpot'un içine taşırdı." },
    ],
  },
  benefits: {
    tag: "Eazybe'nin Lokmax'a kattıkları",
    h2Lead: 'Tek sohbet etrafında',
    h2Highlight: '6 fayda',
    chatTitle: 'Cliente · Obra BH',
    chatSub: 'Lokmax temsilcisi · WhatsApp',
    synced: 'HubSpot ile senkronlandı',
    items: [
      { title: 'Artık kopyalama yok', body: "WhatsApp kendiliğinden HubSpot'a senkronlanır." },
      { title: "3–5 dakikada HubSpot'ta", body: 'Bir gün önceki notlar değil, taze veri.' },
      { title: 'Aynı WhatsApp uygulaması', body: 'Sahadaki temsilciler telefonunu ve numarasını korur.' },
      { title: 'Proje grupları kayıtlı', body: 'Satış sonrası gruplar yedeklenir.' },
      { title: "WhatsApp'tan görevler", body: 'Takipler sohbetin hemen yanında.' },
      { title: 'Ekip gelen kutusu', body: 'Süpervizör sohbetleri görür ve gerekince devreye girer.' },
    ],
  },
  how: {
    tag: 'Eazybe nasıl çalışır',
    h2Lead: 'Sahada yazışın.',
    h2Highlight: 'HubSpot kendini günceller',
    chatSub: 'Sahadaki temsilci · zayıf sinyal',
    syncLabel: 'Eazybe bulut senkronu',
    crmTitle: 'HubSpot · Cliente Obra BH',
    crmBadge: 'Senkron',
    rows: ['Mesaj kaydedildi · mini escavadeira 3,5t', 'Mesaj kaydedildi · temsilcinin yanıtı', 'Mesaj kaydedildi · com operador', 'Görev oluşturuldu · teklif gönder'],
    stats: [
      { value: '3–5 dk', label: 'senkron süresi' },
      { value: '0', label: 'elle kopyalanan sohbet' },
      { value: '11', label: 'senkronlanan kullanıcı' },
    ],
    note: 'Temsili görsel · örnek sohbet · gerçek rakamlar (11 kullanıcı, 3–5 dk senkron)',
    steps: ['Temsilci WhatsApp uygulamasında yazışır', 'Eazybe bulut senkronu alır', "3–5 dakikada HubSpot'ta"],
  },
  teams: {
    tag: 'Tek kurulum, 3 ekip',
    bigLabel: "ekip, tek HubSpot'ta",
    bodyParts: [
      { bold: 'Satış öncesi', rest: " lead'leri nitelendirir. " },
      { bold: 'Satış', rest: ' teklif verir ve kapatır. ' },
      { bold: 'Satış sonrası', rest: ' proje gruplarını yürütür.' },
    ],
    bodyEnd: " Hepsi WhatsApp'ta.",
    cardTag: "Eazybe'de Lokmax · 3 ekip",
    cardTitle: 'Her ekip için tek kurulum',
    items: [
      { badge: 'Pré-venda', title: "BDR'lar", body: "Lead'leri nitelendirir, sonra bir temsilciye devreder" },
      { badge: 'Vendas', title: 'Saha temsilcileri', body: 'WhatsApp uygulamasında teklif verir ve kapatır' },
      { badge: 'Pós-venda', title: 'Satış sonrası', body: "Proje grupları HubSpot'a yedeklenir" },
    ],
    footLabel: "Tüm sohbetler tek HubSpot'ta",
    footValue: '11 kullanıcı',
  },
  supervisor: {
    tag: 'Süpervizör için',
    h2Lead: 'Her sohbeti görün.',
    h2Highlight: 'Gerekince devreye girin',
    bodyPre: "Eazybe'nin ",
    bodyBold: 'ekip gelen kutusu',
    bodyEnd: " ile süpervizör, temsilcilerin canlı WhatsApp sohbetlerini görür ve bir satışı devralabilir. Müşteri için hiçbir şey değişmez.",
    checks: ['Temsilciye veya ekibe göre filtreleme', 'Yapay zekâ en sıcak fırsatları işaretler'],
    inboxTitle: 'Ekip gelen kutusu · canlı sohbetler',
    inboxBadge: 'Süpervizör görünümü',
    chats: [
      { who: 'Temsilci A · Obra BH', sub: 'Mini escavadeira 3,5t' },
      { who: 'Temsilci B · Mineração', sub: 'Mini rolo · 1 semana' },
      { who: 'Pós-venda · Projeto', sub: 'Grupo da obra' },
    ],
    replyPlaceholder: 'Temsilci A olarak yanıtla…',
    takeOver: 'Devral',
  },
  compare: {
    tag: 'Aynı WhatsApp. Çifte iş yok.',
    h2Lead: 'Önce',
    h2Highlight: 'Eazybe ile',
    rows: [
      { aspect: 'CRM güncellemeleri', before: 'Elle yazılıyor', after: 'Otomatik' },
      { aspect: 'Hız', before: 'Bir güne kadar gecikme', after: '3–5 dakika' },
      { aspect: 'Saha temsilcileri', before: 'Ağır CRM uygulaması', after: 'Normal WhatsApp uygulaması' },
      { aspect: 'Proje grupları', before: "CRM'de yok", after: "HubSpot'a yedekli" },
    ],
  },
  result: {
    tag: 'Sonuç',
    big: '0',
    bigLabel: 'elle kopyalanan sohbet',
    bodyPre: "Lokmax'ın temsilcileri WhatsApp'ta yazışıyor. ",
    bodyBold: 'Eazybe',
    bodyMid: ' her sohbeti her ekip için ',
    bodyBold2: "HubSpot'a",
    bodyEnd: ' taşıyor.',
    stats: [
      { value: '11', label: 'kullanıcı' },
      { value: '3', label: 'ekip, tek kurulum' },
      { value: '3–5 dk', label: "HubSpot'a" },
    ],
    note: "Lokmax × Eazybe · Nisan 2026'dan beri müşteri",
    photoAlt: 'Makine sahasında bir Lokmax mini ekskavatörü',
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
  },
  finalCta: {
    h2Lead: "Lokmax gibi, WhatsApp'ı CRM'inize",
    h2Highlight: 'kopyalamayı bırakın',
    body: "Her sohbet HubSpot'ta. Aynı WhatsApp uygulaması. Sahadaki ekipler için tasarlandı.",
    primary: '4 günlük ücretsiz deneme',
    secondary: 'Demo planla',
    footnote: '4 günlük ücretsiz deneme · kart gerekmez',
    backToHub: 'Tüm başarı hikayeleri',
  },
}

export const LOKMAX_CONTENT_BY_LOCALE: Record<string, LokmaxContent> = { en, br, es, tr }

export function getLokmaxContent(locale: string): LokmaxContent {
  return LOKMAX_CONTENT_BY_LOCALE[locale] ?? en
}

export function lokmaxHeadline(t: LokmaxContent): string {
  const h = t.hero
  return [h.h1Pre, h.h1Company, h.h1Highlight, h.h1Tail, h.h1Bold].filter(Boolean).join(' ')
}
