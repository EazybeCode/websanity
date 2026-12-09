/**
 * Localized copy for /case-studies. Same shape as the other static marketing
 * pages: strings only, icons/markup stay in the page component.
 *
 * Only real, approved customer stories belong here (the sample cards were
 * removed 2026-08-31). A card with no `href` renders without a "Read the
 * story" link, so a card can ship before its full write-up exists.
 */

export interface CaseStudyCard {
  /** Two-letter monogram for the avatar tile. */
  initials: string
  company: string
  industry: string
  headline: string
  summary: string
  /** Link to the full write-up. Omit while it doesn't exist yet. */
  href?: string
  /** Shown as a chip on the card cover. */
  country?: string
  /** The story's headline number, shown large on the card cover. */
  stat?: { value: string; label: string }
}

export interface CaseStudiesPageContent {
  meta: { title: string; description: string; ogDescription: string }
  breadcrumb: { home: string; current: string }
  hero: {
    tag: string
    h1Lead: string
    h1Highlight: string
    subtitle: string
    cta: string
    footnote: string
  }
  /** The newest published story, shown large above the grid. */
  featured: { tag: string; badge: string; cta: string }
  grid: { h2: string; subtitle: string; readStory: string }
  cards: CaseStudyCard[]
  finalCta: { h2: string; body: string; primary: string; secondary: string }
}

const en: CaseStudiesPageContent = {
  meta: {
    title: 'Customer Case Studies - WhatsApp Sales Results | Eazybe',
    description:
      'How sales teams use Eazybe to sync WhatsApp with their CRM, share team inboxes and put AI agents on their busiest conversations, so deals stop hiding in chats.',
    ogDescription:
      'How sales teams run WhatsApp with Eazybe: CRM sync, team inboxes and AI agents on the conversations that close deals.',
  },
  breadcrumb: { home: 'Home', current: 'Case Studies' },
  hero: {
    tag: 'Customer Stories',
    h1Lead: 'Teams That Made WhatsApp Their',
    h1Highlight: 'Best Sales Channel',
    subtitle:
      'Every story here starts the same way: deals happening in WhatsApp and a CRM that never heard about them. What changes is what each team did next.',
    cta: 'Read the stories',
    footnote: 'Eazybe works on the WhatsApp your reps already use, so there is nothing to migrate and no new number to adopt.',
  },
  featured: { tag: 'Featured story', badge: 'New', cta: 'Read the story' },
  grid: {
    h2: 'Pick A Story',
    subtitle: 'Different industries, same problem: revenue living in chats nobody could see.',
    readStory: 'Read the story',
  },
  cards: [
    // Real customer story (referred by Hook Digital) — keep first.
    {
      initials: 'LK',
      company: 'Lokmax',
      industry: 'Equipment rental',
      headline: 'From fragmented chats to a predictable revenue engine',
      summary:
        'Brazil’s compact machinery rental specialist unified WhatsApp and HubSpot: quotes went from 24–48 hours to under 3, and lease extensions stopped depending on rep memory.',
      href: '/case-studies/lokmaxltda',
      country: 'Brazil',
      stat: { value: '<3h', label: 'quote turnaround, down from 24–48h' },
    },
    {
      initials: 'BH',
      company: 'BMC Hyundai',
      industry: 'Heavy machinery',
      headline: 'Replying 4x Faster To WhatsApp Leads With AI Agents',
      summary:
        'Hyundai’s machinery partner in Brazil put Eazybe AI agents on its sellers’ own WhatsApp numbers: leads get a reply in seconds, details land in HubSpot, and no customer had to learn a new number.',
      href: '/case-studies/bmc-hyundai',
      country: 'Brazil',
      stat: { value: '4x', label: 'faster replies · pilot goal' },
    },
    {
      initials: 'IT',
      company: 'ITECSUR',
      industry: 'Higher education',
      headline: 'Turning WhatsApp Enquiries Into Enrolments With AI',
      summary:
        'An accredited institute in Ecuador uses Eazybe AI to tag every WhatsApp applicant by enrolment stage, so 5 advisors work from one inbox, know who to call first and keep HubSpot current.',
      href: '/case-studies/itecsur',
      country: 'Ecuador',
      stat: { value: '5 → 1', label: 'advisors, one shared inbox' },
    },
    {
      initials: 'BU',
      company: 'BlendUs',
      industry: 'Health tech',
      headline: 'Saving Every WhatsApp Deal Talk In HubSpot',
      summary:
        'A Brazilian health tech with 140+ health plan clients and 3 sellers now saves every WhatsApp deal talk in HubSpot, one clean block per day, so no history leaves when people do.',
      href: '/case-studies/blendus',
      country: 'Brazil',
      stat: { value: '140+', label: 'health plan clients, every chat in HubSpot' },
    },
    {
      initials: 'FB',
      company: 'FB Pneu',
      industry: 'Manufacturing',
      headline: 'Finding 4 New Sales Reps In One Week On WhatsApp',
      summary:
        'A Brazilian maker of puncture-proof tyres sent 120 WhatsApp messages from its own number: 48 reps said “tell me more”, 14 interviews were booked and 4 new reps are being hired. Their own CRM was built on the Eazybe MCP.',
      href: '/case-studies/fb-pneu',
      country: 'Brazil',
      stat: { value: '120 → 48', label: 'messages → interested reps in one week' },
    },
    {
      initials: 'JH',
      company: 'Jet HR',
      industry: "HR tech",
      headline: "Answering WhatsApp Leads In Seconds With Their Own AI Agents",
      summary:
        "An Italian HR and payroll software company runs its own AI agents on its sellers’ WhatsApp numbers through Eazybe coexistence and webhooks. 45 licences live today, 100 planned by mid-2027.",
      href: '/case-studies/jet-hr',
      country: "Italy",
      stat: { value: "2–4 min → <30 s", label: "first reply time · pilot goal" },
    },
  ],
  finalCta: {
    h2: 'Your Team Could Be The Next Story',
    body:
      'Eazybe syncs WhatsApp conversations into HubSpot, Salesforce, Zoho, Pipedrive and more, so the deals your reps close in chat show up where the business can see them.',
    primary: 'Start free',
    secondary: 'Book a demo',
  },
}

const br: CaseStudiesPageContent = {
  meta: {
    title: 'Casos de Sucesso - Resultados de Vendas no WhatsApp | Eazybe',
    description:
      'Como times de vendas usam a Eazybe para sincronizar o WhatsApp com o CRM, compartilhar caixas de entrada e colocar agentes de IA nas conversas mais movimentadas.',
    ogDescription:
      'Como times de vendas rodam o WhatsApp com a Eazybe: sync com CRM, caixa de entrada de equipe e agentes de IA nas conversas que fecham negócios.',
  },
  breadcrumb: { home: 'Início', current: 'Casos de Sucesso' },
  hero: {
    tag: 'Histórias de Clientes',
    h1Lead: 'Times Que Fizeram do WhatsApp Seu',
    h1Highlight: 'Melhor Canal de Vendas',
    subtitle:
      'Toda história aqui começa igual: negócios acontecendo no WhatsApp e um CRM que nunca ficou sabendo. O que muda é o que cada time fez em seguida.',
    cta: 'Ler as histórias',
    footnote: 'A Eazybe funciona no WhatsApp que seus vendedores já usam, sem precisar migrar nada nem adotar um número novo.',
  },
  featured: { tag: 'História em destaque', badge: 'Novo', cta: 'Ler a história' },
  grid: {
    h2: 'Escolha uma história',
    subtitle: 'Setores diferentes, mesmo problema: receita vivendo em conversas que ninguém enxergava.',
    readStory: 'Ler a história',
  },
  cards: [
    {
      initials: 'LK',
      company: 'Lokmax',
      industry: 'Locação de equipamentos',
      headline: 'De conversas fragmentadas a um motor de receita previsível',
      summary:
        'A especialista brasileira em locação de máquinas compactas unificou WhatsApp e HubSpot: cotações caíram de 24–48 horas para menos de 3, e as extensões de contrato deixaram de depender da memória do vendedor.',
      href: '/case-studies/lokmaxltda',
      country: 'Brasil',
      stat: { value: '<3h', label: 'para cotar, antes 24–48h' },
    },
    {
      initials: 'BH',
      company: 'BMC Hyundai',
      industry: 'Máquinas pesadas',
      headline: 'Respondendo leads do WhatsApp 4x mais rápido com agentes de IA',
      summary:
        'A parceira da Hyundai em máquinas no Brasil colocou agentes de IA da Eazybe nos números de WhatsApp dos próprios vendedores: os leads recebem resposta em segundos, os dados vão para o HubSpot e nenhum cliente precisou aprender um número novo.',
      href: '/case-studies/bmc-hyundai',
      country: 'Brasil',
      stat: { value: '4x', label: 'respostas mais rápidas · meta do piloto' },
    },
    {
      initials: 'IT',
      company: 'ITECSUR',
      industry: 'Ensino superior',
      headline: 'Transformando conversas no WhatsApp em matrículas com IA',
      summary:
        'Um instituto credenciado no Equador usa a IA da Eazybe para classificar cada candidato do WhatsApp por etapa de matrícula: 5 consultores trabalham em uma só caixa de entrada, sabem quem chamar primeiro e mantêm o HubSpot em dia.',
      href: '/case-studies/itecsur',
      country: 'Equador',
      stat: { value: '5 → 1', label: 'consultores, uma caixa compartilhada' },
    },
    {
      initials: 'BU',
      company: 'BlendUs',
      industry: 'Healthtech',
      headline: 'Salvando cada conversa de venda do WhatsApp no HubSpot',
      summary:
        'Uma healthtech brasileira com 140+ operadoras clientes e 3 vendedores agora salva cada conversa de venda do WhatsApp no HubSpot, um bloco limpo por dia, e o histórico não vai embora quando as pessoas saem.',
      href: '/case-studies/blendus',
      country: 'Brasil',
      stat: { value: '140+', label: 'operadoras clientes, cada conversa no HubSpot' },
    },
    {
      initials: 'FB',
      company: 'FB Pneu',
      industry: 'Indústria',
      headline: 'Encontrando 4 novos representantes em uma semana no WhatsApp',
      summary:
        'Uma fabricante brasileira de pneus antifuro enviou 120 mensagens no WhatsApp pelo próprio número: 48 representantes disseram “quero saber mais”, 14 entrevistas foram agendadas e 4 novos representantes estão sendo contratados. O CRM próprio foi feito sobre o MCP da Eazybe.',
      href: '/case-studies/fb-pneu',
      country: 'Brasil',
      stat: { value: '120 → 48', label: 'mensagens → interessados em uma semana' },
    },
    {
      initials: 'JH',
      company: 'Jet HR',
      industry: "HR tech",
      headline: "Respondendo leads do WhatsApp em segundos com agentes de IA próprios",
      summary:
        "Um software italiano de RH e folha roda os próprios agentes de IA nos números de WhatsApp dos vendedores, via coexistence e webhooks da Eazybe. 45 licenças ativas hoje, 100 previstas até meados de 2027.",
      href: '/case-studies/jet-hr',
      country: "Itália",
      stat: { value: "2–4 min → <30 s", label: "tempo da primeira resposta · meta do piloto" },
    },
  ],
  finalCta: {
    h2: 'Seu time pode ser a próxima história',
    body:
      'A Eazybe sincroniza conversas do WhatsApp com HubSpot, Salesforce, Zoho, Pipedrive e outros, para os negócios fechados no chat aparecerem onde a empresa enxerga.',
    primary: 'Começar grátis',
    secondary: 'Agendar demo',
  },
}

const es: CaseStudiesPageContent = {
  meta: {
    title: 'Casos de Éxito - Resultados de Ventas en WhatsApp | Eazybe',
    description:
      'Cómo los equipos de ventas usan Eazybe para sincronizar WhatsApp con su CRM, compartir bandejas de equipo y poner agentes de IA en sus conversaciones más activas.',
    ogDescription:
      'Cómo los equipos de ventas gestionan WhatsApp con Eazybe: sync con CRM, bandejas de equipo y agentes de IA en las conversaciones que cierran ventas.',
  },
  breadcrumb: { home: 'Inicio', current: 'Casos de Éxito' },
  hero: {
    tag: 'Historias de Clientes',
    h1Lead: 'Equipos Que Hicieron de WhatsApp Su',
    h1Highlight: 'Mejor Canal de Ventas',
    subtitle:
      'Todas las historias aquí empiezan igual: ventas ocurriendo en WhatsApp y un CRM que nunca se enteró. Lo que cambia es lo que hizo cada equipo después.',
    cta: 'Leer las historias',
    footnote: 'Eazybe funciona en el WhatsApp que tus reps ya usan, sin tener que migrar nada ni estrenar número.',
  },
  featured: { tag: 'Historia destacada', badge: 'Nuevo', cta: 'Leer la historia' },
  grid: {
    h2: 'Elige una historia',
    subtitle: 'Sectores distintos, mismo problema: ingresos viviendo en chats que nadie podía ver.',
    readStory: 'Leer la historia',
  },
  cards: [
    {
      initials: 'LK',
      company: 'Lokmax',
      industry: 'Alquiler de equipos',
      headline: 'De chats fragmentados a un motor de ingresos predecible',
      summary:
        'El especialista brasileño en alquiler de maquinaria compacta unificó WhatsApp y HubSpot: las cotizaciones pasaron de 24–48 horas a menos de 3, y las extensiones de contrato dejaron de depender de la memoria del vendedor.',
      href: '/case-studies/lokmaxltda',
      country: 'Brasil',
      stat: { value: '<3h', label: 'para cotizar, antes 24–48h' },
    },
    {
      initials: 'BH',
      company: 'BMC Hyundai',
      industry: 'Maquinaria pesada',
      headline: 'Respondiendo 4x más rápido a los leads de WhatsApp con agentes de IA',
      summary:
        'El socio de Hyundai en maquinaria en Brasil puso agentes de IA de Eazybe en los números de WhatsApp de sus propios vendedores: los leads reciben respuesta en segundos, los datos llegan a HubSpot y ningún cliente tuvo que aprender un número nuevo.',
      href: '/case-studies/bmc-hyundai',
      country: 'Brasil',
      stat: { value: '4x', label: 'respuestas más rápidas · meta del piloto' },
    },
    {
      initials: 'IT',
      company: 'ITECSUR',
      industry: 'Educación superior',
      headline: 'Convirtiendo chats de WhatsApp en matrículas con IA',
      summary:
        'Un instituto acreditado de Ecuador usa la IA de Eazybe para clasificar a cada aspirante de WhatsApp por etapa de matrícula: 5 asesores trabajan desde una sola bandeja, saben a quién llamar primero y mantienen HubSpot al día.',
      href: '/case-studies/itecsur',
      country: 'Ecuador',
      stat: { value: '5 → 1', label: 'asesores, una bandeja compartida' },
    },
    {
      initials: 'BU',
      company: 'BlendUs',
      industry: 'Healthtech',
      headline: 'Guardando cada negociación de WhatsApp en HubSpot',
      summary:
        'Una healthtech brasileña con 140+ aseguradoras de salud clientes y 3 vendedores ahora guarda cada negociación de WhatsApp en HubSpot, un bloque limpio por día, y el historial no se va cuando se van las personas.',
      href: '/case-studies/blendus',
      country: 'Brasil',
      stat: { value: '140+', label: 'aseguradoras clientes, cada chat en HubSpot' },
    },
    {
      initials: 'FB',
      company: 'FB Pneu',
      industry: 'Industria',
      headline: 'Encontrando 4 nuevos representantes en una semana por WhatsApp',
      summary:
        'Un fabricante brasileño de neumáticos antipinchazos envió 120 mensajes de WhatsApp desde su propio número: 48 representantes dijeron “quiero saber más”, se agendaron 14 entrevistas y 4 nuevos representantes están en contratación. Su CRM propio se construyó sobre el MCP de Eazybe.',
      href: '/case-studies/fb-pneu',
      country: 'Brasil',
      stat: { value: '120 → 48', label: 'mensajes → interesados en una semana' },
    },
    {
      initials: 'JH',
      company: 'Jet HR',
      industry: "HR tech",
      headline: "Respondiendo leads de WhatsApp en segundos con sus propios agentes de IA",
      summary:
        "Un software italiano de RR. HH. y nómina usa sus propios agentes de IA en los números de WhatsApp de sus comerciales, con coexistence y webhooks de Eazybe. 45 licencias activas hoy, 100 previstas para mediados de 2027.",
      href: '/case-studies/jet-hr',
      country: "Italia",
      stat: { value: "2–4 min → <30 s", label: "tiempo de primera respuesta · meta del piloto" },
    },
  ],
  finalCta: {
    h2: 'Tu equipo puede ser la próxima historia',
    body:
      'Eazybe sincroniza las conversaciones de WhatsApp con HubSpot, Salesforce, Zoho, Pipedrive y más, para que las ventas cerradas en el chat aparezcan donde la empresa puede verlas.',
    primary: 'Empezar gratis',
    secondary: 'Reservar demo',
  },
}

const tr: CaseStudiesPageContent = {
  meta: {
    title: 'Başarı Hikayeleri - WhatsApp Satış Sonuçları | Eazybe',
    description:
      "Satış ekipleri Eazybe ile WhatsApp'ı CRM'e nasıl senkronluyor, ekip gelen kutularını nasıl paylaşıyor ve en yoğun konuşmalara Yapay Zeka ajanlarını nasıl koyuyor.",
    ogDescription:
      "Satış ekipleri WhatsApp'ı Eazybe ile yönetiyor: CRM senkronu, ekip gelen kutusu ve satışı kapatan konuşmalarda Yapay Zeka ajanları.",
  },
  breadcrumb: { home: 'Ana Sayfa', current: 'Başarı Hikayeleri' },
  hero: {
    tag: 'Müşteri Hikayeleri',
    h1Lead: "WhatsApp'ı En İyi Satış Kanalına",
    h1Highlight: 'Dönüştüren Ekipler',
    subtitle:
      "Buradaki her hikaye aynı şekilde başlıyor: satışlar WhatsApp'ta oluyor, CRM'in ise haberi olmuyor. Değişen şey, her ekibin sonrasında ne yaptığı.",
    cta: 'Hikayeleri okuyun',
    footnote: 'Eazybe, temsilcilerinizin zaten kullandığı WhatsApp üzerinde çalışır; herhangi bir taşıma da yeni bir numara da gerekmez.',
  },
  featured: { tag: 'Öne çıkan hikaye', badge: 'Yeni', cta: 'Hikayeyi okuyun' },
  grid: {
    h2: 'Bir hikaye seçin',
    subtitle: 'Farklı sektörler, aynı sorun: kimsenin göremediği sohbetlerde yaşayan gelir.',
    readStory: 'Hikayeyi okuyun',
  },
  cards: [
    {
      initials: 'LK',
      company: 'Lokmax',
      industry: 'Ekipman kiralama',
      headline: 'Dağınık sohbetlerden öngörülebilir bir gelir motoruna',
      summary:
        "Brezilya'nın kompakt makine kiralama uzmanı WhatsApp ile HubSpot'u birleştirdi: teklif süresi 24–48 saatten 3 saatin altına indi, sözleşme uzatmaları temsilci hafızasına bağlı olmaktan çıktı.",
      href: '/case-studies/lokmaxltda',
      country: 'Brezilya',
      stat: { value: '<3sa', label: 'teklif süresi, önceden 24–48 saat' },
    },
    {
      initials: 'BH',
      company: 'BMC Hyundai',
      industry: 'İş makineleri',
      headline: "Yapay Zeka ajanlarıyla WhatsApp lead'lerine 4 kat daha hızlı yanıt",
      summary:
        "Hyundai'nin Brezilya'daki makine ortağı, Eazybe Yapay Zeka ajanlarını temsilcilerin kendi WhatsApp numaralarına yerleştirdi: lead'ler saniyeler içinde yanıt alıyor, bilgiler HubSpot'a düşüyor ve hiçbir müşteri yeni bir numara öğrenmek zorunda kalmadı.",
      href: '/case-studies/bmc-hyundai',
      country: 'Brezilya',
      stat: { value: '4x', label: 'daha hızlı yanıt · pilot hedefi' },
    },
    {
      initials: 'IT',
      company: 'ITECSUR',
      industry: 'Yükseköğretim',
      headline: 'Yapay Zeka ile WhatsApp sohbetlerini öğrenci kaydına dönüştürmek',
      summary:
        "Ekvador'da akredite bir enstitü, Eazybe Yapay Zeka'sıyla her WhatsApp adayını kayıt aşamasına göre etiketliyor: 5 danışman tek bir gelen kutusundan çalışıyor, önce kimi arayacağını biliyor ve HubSpot hep güncel kalıyor.",
      href: '/case-studies/itecsur',
      country: 'Ekvador',
      stat: { value: '5 → 1', label: 'danışman, tek ortak gelen kutusu' },
    },
    {
      initials: 'BU',
      company: 'BlendUs',
      industry: 'Sağlık teknolojisi',
      headline: "Her WhatsApp satış görüşmesini HubSpot'a kaydetmek",
      summary:
        "140+ sağlık sigortası müşterisi ve 3 satış temsilcisi olan Brezilyalı bir sağlık teknolojisi şirketi, her WhatsApp satış görüşmesini HubSpot'a günde tek temiz blok olarak kaydediyor; insanlar ayrılsa da geçmiş kalıyor.",
      href: '/case-studies/blendus',
      country: 'Brezilya',
      stat: { value: '140+', label: "sağlık sigortası müşterisi, her sohbet HubSpot'ta" },
    },
    {
      initials: 'FB',
      company: 'FB Pneu',
      industry: 'Üretim',
      headline: "WhatsApp'ta bir haftada 4 yeni satış temsilcisi bulmak",
      summary:
        "Brezilyalı bir patlamaz lastik üreticisi kendi numarasından 120 WhatsApp mesajı gönderdi: 48 temsilci “daha fazla bilgi” dedi, 14 mülakat ayarlandı ve 4 yeni temsilci işe alınıyor. Kendi CRM'leri Eazybe MCP üzerine kuruldu.",
      href: '/case-studies/fb-pneu',
      country: 'Brezilya',
      stat: { value: '120 → 48', label: 'mesaj → bir haftada ilgilenen temsilci' },
    },
    {
      initials: 'JH',
      company: 'Jet HR',
      industry: "İK teknolojisi",
      headline: "Kendi yapay zekâ ajanlarıyla WhatsApp lead'lerine saniyeler içinde yanıt",
      summary:
        "İtalyan bir İK ve bordro yazılımı, kendi yapay zekâ ajanlarını Eazybe coexistence ve webhook'larıyla satış temsilcilerinin WhatsApp numaralarında çalıştırıyor. Bugün 45 lisans aktif, 2027 ortasına kadar 100 planlanıyor.",
      href: '/case-studies/jet-hr',
      country: "İtalya",
      stat: { value: "2–4 dk → <30 sn", label: "ilk yanıt süresi · pilot hedefi" },
    },
  ],
  finalCta: {
    h2: 'Bir sonraki hikaye sizin ekibiniz olabilir',
    body:
      "Eazybe, WhatsApp konuşmalarını HubSpot, Salesforce, Zoho, Pipedrive ve diğerlerine senkronlar; temsilcilerinizin sohbette kapattığı satışlar işletmenin görebildiği yerde görünür.",
    primary: 'Ücretsiz başla',
    secondary: 'Demo planla',
  },
}

export const CASE_STUDIES_CONTENT_BY_LOCALE: Record<string, CaseStudiesPageContent> = { en, br, es, tr }

export function getCaseStudiesPageContent(locale: string): CaseStudiesPageContent {
  return CASE_STUDIES_CONTENT_BY_LOCALE[locale] ?? en
}
