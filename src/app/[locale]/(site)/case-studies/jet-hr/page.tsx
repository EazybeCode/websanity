import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { getAlternates } from '@/lib/seo-helpers'
import { getJetHrContent, jetHrHeadline, JETHR_CHAT, type JetHrQuote } from '@/data/case-study-jet-hr'
import { pageDates, withPageDates, getSanityDocDates } from '@/lib/page-dates'
import { getCaseStudy } from '@/lib/sanity-queries'
import { VideoEmbedBlock } from '@/components/blog/VideoEmbedBlock'

// The page design and copy live in code (src/data/case-study-jet-hr.ts).
// A PUBLISHED caseStudy doc with this slug (Sanity 'Case Studies') supplies the
// SEO fields and the /case-studies hub card; re-render at most once a minute
// so Studio publishes go live on their own. Same setup as FB Pneu / BlendUs.
export const revalidate = 60

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

const SLUG = '/case-studies/jet-hr'
const SANITY_SLUG = 'jet-hr'
const SITE_URL = 'https://eazybe.com'
const IMG = '/case-studies/jet-hr'
// Customer story video on the Eazybe YouTube channel (same video on all locales).
const VIDEO_ID = 'XQ77pb0BPEE'
const VIDEO_TITLE = '45 Sellers Stopped Replying Manually — Now AI Does It From Their Own Number | Jet HR × Eazybe'
const VIDEO_THUMB = `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`
// Share image: the video thumbnail (1280x720), same as FB Pneu and BMC Hyundai.
const SHARE_IMG = VIDEO_THUMB
const HTML_LANG: Record<string, string> = { en: 'en', br: 'pt-BR', es: 'es', tr: 'tr' }

async function baseMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = getJetHrContent(locale)
  const doc = await getCaseStudy(SANITY_SLUG, locale).catch(() => null)
  const title: string = doc?.metaTitle || t.meta.title
  const ogTitle = doc?.ogTitle || title.replace(' | Eazybe', '')
  const ogDescription = doc?.ogDescription || t.meta.ogDescription
  return {
    title,
    description: doc?.metaDescription || t.meta.description,
    alternates: getAlternates(locale, SLUG),
    robots: { index: true, follow: true },
    openGraph: {
      type: 'article',
      title: ogTitle,
      description: ogDescription,
      siteName: 'Eazybe',
      images: [{ url: SHARE_IMG, width: 1280, height: 720, alt: 'Jet HR × Eazybe: AI agents answer WhatsApp leads from the seller’s own number' }],
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description: ogDescription, images: [SHARE_IMG] },
  }
}

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params
  return withPageDates(
    await baseMetadata(props),
    pageDates({ page: SLUG, doc: await getSanityDocDates('caseStudy', locale, SANITY_SLUG) })
  )
}

// Every rule is scoped under .jhr (landing-v3.css sets `color: inherit` on
// .landing p/span/div, which beats single-class colour rules).
const CSS = `
.jhr { --jhr-blue: #2B59FF; --jhr-blue-soft: #EAF0FF; --jhr-yellow: #F6C52B; --jhr-yellow-soft: #FFF4D1;
  --jhr-green: #1E9E62; --jhr-green-soft: #E6F5EC; --jhr-red: #F0533F; --jhr-red-soft: #FFE3DF;
  --jhr-dark: #111216; --jhr-dark-2: #17181D; --jhr-dark-line: #26272E; }
.jhr .jhr-sec { padding: clamp(64px, 8vw, 104px) 0; background: #fff; }
.jhr .jhr-sec.alt { background: #F6F8FC; }
.jhr .jhr-sec.dark { background: radial-gradient(ellipse 70% 45% at 50% 0%, #1B2A78 0%, rgba(27,42,120,0) 70%), radial-gradient(rgba(255,255,255,.06) 1px, transparent 1px) 0 0 / 22px 22px, #0B0C0F; color: #F2F4FA; }
.landing .v16-brand .jhr-sec.dark ::selection { background: #2b59ff; color: #ffffff; }
.jhr .jhr-tag { font-family: var(--f-mono); font-size: 12.5px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--jhr-blue); }
.jhr .jhr-sec.dark .jhr-tag { color: #8EA4FF; }
.landing .jhr h2.jhr-h2 { font-family: var(--f-display); font-weight: 400; font-size: clamp(30px, 4vw, 50px); line-height: 1.1;
  letter-spacing: -0.025em; margin: 14px 0 0; color: var(--ink); max-width: none; }
.landing .jhr-sec.dark h2.jhr-h2 { color: #fff; }
.jhr .jhr-hl { color: var(--jhr-blue); }
.jhr .jhr-sec.dark .jhr-hl { color: #8EA4FF; }
.jhr .jhr-center { text-align: center; }
.jhr .jhr-sub { margin: 14px auto 0; max-width: 820px; font-size: 17px; line-height: 1.6; color: var(--ink-3); }
.jhr .jhr-sec.dark .jhr-sub { color: #A9AFBF; }
.jhr .jhr-body { margin: 18px 0 0; font-size: 17px; line-height: 1.7; color: var(--ink-3); }
.jhr .jhr-body b { color: var(--ink); }
.jhr .jhr-src { margin-top: 22px; font-family: var(--f-mono); font-size: 11.5px; color: #9AA0AE; }
.jhr .jhr-sec.dark .jhr-src { color: #6E7384; }

/* Cards */
.jhr .jhr-card { border-radius: 18px; padding: clamp(20px, 2.4vw, 28px); background: #fff; border: 1px solid var(--line); }
.jhr .jhr-card.blue { background: var(--jhr-blue-soft); border-color: transparent; }
.jhr .jhr-card.yellow { background: var(--jhr-yellow-soft); border-color: transparent; }
.jhr .jhr-card.green { background: var(--jhr-green-soft); border-color: transparent; }
.jhr .jhr-card.dark { background: var(--jhr-dark); border-color: var(--jhr-dark-line); color: #F2F4FA; }
.jhr .jhr-sec.dark .jhr-card { background: var(--jhr-dark-2); border-color: var(--jhr-dark-line); color: #F2F4FA; }
.jhr .jhr-sec.dark .jhr-card.g-blue { border-color: #3B5BFF; box-shadow: 0 0 30px -10px rgba(59,91,255,.6); }
.jhr .jhr-sec.dark .jhr-card.g-yellow { border-color: #E9B92A; box-shadow: 0 0 30px -10px rgba(246,197,43,.55); }
.jhr .jhr-sec.dark .jhr-card.g-green { border-color: #2FBF77; box-shadow: 0 0 30px -10px rgba(47,191,119,.55); }
.jhr .jhr-k { font-family: var(--f-mono); font-size: 11.5px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--ink-3); }
.jhr .jhr-card.dark .jhr-k, .jhr .jhr-sec.dark .jhr-k { color: #9097A8; }
.jhr .jhr-v { margin-top: 10px; font-family: var(--f-display); font-weight: 700; font-size: clamp(32px, 3.8vw, 48px); line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; color: var(--ink); }
.jhr .jhr-v.blue { color: var(--jhr-blue); } .jhr .jhr-v.green { color: var(--jhr-green); } .jhr .jhr-v.yellow { color: #C99A00; }
.jhr .jhr-card.dark .jhr-v, .jhr .jhr-sec.dark .jhr-v { color: #fff; }
.jhr .jhr-sec.dark .jhr-v.blue { color: #8EA4FF; } .jhr .jhr-sec.dark .jhr-v.green { color: #3DD68C; } .jhr .jhr-sec.dark .jhr-v.yellow { color: var(--jhr-yellow); }
.jhr .jhr-n { margin-top: 8px; font-size: 14.5px; line-height: 1.5; color: var(--ink-3); }
.jhr .jhr-card.dark .jhr-n, .jhr .jhr-sec.dark .jhr-n { color: #A9AFBF; }
.jhr .jhr-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.jhr .jhr-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.jhr .jhr-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.jhr .jhr-pill { display: inline-block; padding: 5px 10px; border-radius: 6px; font-family: var(--f-mono); font-size: 11.5px; font-weight: 600; letter-spacing: .04em; background: var(--jhr-blue-soft); color: var(--jhr-blue); }
.jhr .jhr-pill.yellow { background: var(--jhr-yellow-soft); color: #8A6A00; }
.jhr .jhr-pill.green { background: var(--jhr-green-soft); color: var(--jhr-green); }

/* Photos */
.jhr .jhr-photo { position: relative; border-radius: 20px; overflow: hidden; background: #E9EDF5; box-shadow: 0 30px 60px -36px rgba(20,30,80,.55); }
.jhr .jhr-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }

/* Quotes (render only once FB Pneu approves them) */
.jhr .jhr-quote { margin: 0; padding: 24px 26px; border-radius: 16px; background: #fff; border: 1px solid var(--line); box-shadow: 0 20px 40px -30px rgba(20,30,80,.35); }
.jhr .jhr-quote::before { content: '“'; display: block; height: 34px; font-family: var(--f-display); font-size: 56px; font-weight: 800; line-height: 1; color: var(--jhr-blue); }
.jhr .jhr-quote blockquote { margin: 0; font-size: 19px; line-height: 1.5; color: var(--ink); }
.jhr .jhr-quote .tr { margin: 8px 0 0; font-size: 15px; font-style: italic; color: var(--ink-3); }
.jhr .jhr-quote .by { margin-top: 14px; font-family: var(--f-mono); font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-3); }
.jhr .jhr-sec.dark .jhr-quote { background: var(--jhr-dark-2); border-color: #3B5BFF; box-shadow: 0 0 34px -10px rgba(59,91,255,.55); }
.jhr .jhr-sec.dark .jhr-quote blockquote { color: #fff; }
.jhr .jhr-sec.dark .jhr-quote .tr, .jhr .jhr-sec.dark .jhr-quote .by { color: #A9AFBF; }
.jhr .jhr-sec.dark .jhr-quote::before { color: #8EA4FF; }

/* Hero: brand dark hero, same as the other case studies */
.landing .v16-brand .jhr-hero {
  padding: clamp(140px, 14vw, 180px) 0 clamp(64px, 8vw, 96px); text-align: center;
  background:
    radial-gradient(ellipse 60% 50% at 50% -8%, rgba(43, 89, 255, 0.38), rgba(43, 89, 255, 0) 70%),
    radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px) 0 0 / 22px 22px,
    #0b0b0c;
}
.landing .v16-brand .jhr-hero ::selection { background: #2b59ff; color: #ffffff; }
.landing .v16-brand .jhr-hero .jhr-lockup { display: inline-flex; align-items: center; gap: 18px; }
.landing .v16-brand .jhr-hero .jhr-lockup-logo { display: block; height: 42px; width: auto; }
.landing .v16-brand .jhr-hero .jhr-lockup-partner { display: block; height: 46px; width: auto; border-radius: 8px; }
.landing .v16-brand .jhr .jhr-x { color: #8a8c93; font-size: 16px; }
.landing .v16-brand .jhr-hero .jhr-hero-eyebrow { margin-top: clamp(44px, 6vw, 72px); font-family: 'Geist Mono', ui-monospace, monospace; font-size: clamp(13px, 1.2vw, 16px);
  font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: #7c98ff; }
.landing .v16-brand .jhr-hero h1 { margin: 22px auto 0; color: #ffffff; line-height: 1; letter-spacing: -0.035em !important; }
.landing .v16-brand .jhr-hero h1 > span { display: block; }
.landing .v16-brand .jhr-hero .lt { font-weight: 300; }
.landing .v16-brand .jhr-hero .it { font-weight: 300; font-style: italic; }
.landing .v16-brand .jhr-hero .jhr-h1-a { font-size: clamp(32px, 4.2vw, 56px); font-weight: 700; }
.landing .v16-brand .jhr-hero .jhr-h1-b { margin: 8px 0 6px; font-size: clamp(36px, 5.4vw, 78px); font-weight: 700; line-height: 1.02; letter-spacing: -0.045em;
  color: #5b7cff; text-shadow: 0 0 40px rgba(43, 89, 255, 0.45); }
.landing .v16-brand .jhr-hero .jhr-h1-c { font-size: clamp(24px, 3.2vw, 44px); font-weight: 700; letter-spacing: -0.03em; }
.landing .v16-brand .jhr-hero .jhr-lede { margin: 28px auto 0; max-width: 820px; font-size: clamp(17px, 1.7vw, 21px); line-height: 1.5; color: #b4b4bc; }
.landing .v16-brand .jhr-hero .jhr-hero-stats { margin: 48px auto 0; display: flex; justify-content: center; flex-wrap: wrap; gap: 14px; }
.landing .v16-brand .jhr-hero .jhr-hero-stat { min-width: 220px; max-width: 300px; padding: 22px 28px; border-radius: 16px; text-align: center; background: #111114; border: 1px solid rgba(255, 255, 255, 0.08); }
.landing .v16-brand .jhr-hero .jhr-hero-stat:first-child { border-color: rgba(43, 89, 255, 0.55); box-shadow: 0 0 30px -12px rgba(43, 89, 255, 0.6); }
.landing .v16-brand .jhr-hero .jhr-hero-stat .v { font-family: 'Geist Mono', ui-monospace, monospace; font-size: clamp(30px, 3vw, 40px); font-weight: 500; letter-spacing: -0.02em; line-height: 1.1; color: #ffffff; }
.landing .v16-brand .jhr-hero .jhr-hero-stat:first-child .v { color: #7c98ff; }
.landing .v16-brand .jhr-hero .jhr-hero-stat:last-child .v { color: #2ec27e; }
.landing .v16-brand .jhr-hero .jhr-video { max-width: 880px; margin: clamp(36px, 5vw, 56px) auto 0; }
.landing .v16-brand .jhr-hero .jhr-video figcaption { color: rgba(255,255,255,.6); }
.landing .v16-brand .jhr-hero .jhr-hero-stat .l { margin-top: 10px; font-size: 16px; line-height: 1.45; color: #b4b4bc; }
.landing .v16-brand .jhr-hero .jhr-video { max-width: 880px; margin: clamp(36px, 5vw, 56px) auto 0; }
.landing .v16-brand .jhr-hero .jhr-video figcaption { color: rgba(255,255,255,.6); }

/* About */
.jhr .jhr-about { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 56px); align-items: center; }
.jhr .jhr-about-logo { display: block; height: 44px; width: auto; margin-bottom: 20px; border-radius: 8px; }
.jhr .jhr-slogan { margin-top: 24px; padding: 18px 22px; border-radius: 16px; background: var(--jhr-yellow-soft); border-left: 4px solid var(--jhr-yellow); }
.jhr .jhr-slogan .jhr-k { color: #8A6A00; }
.jhr .jhr-slogan q { display: block; margin-top: 8px; font-size: 17px; font-style: italic; line-height: 1.5; color: var(--ink); quotes: none; }
.jhr .jhr-slogan p { margin: 6px 0 0; font-size: 14.5px; color: var(--ink-3); }
.jhr .jhr-lines { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
.jhr .jhr-about .jhr-photo { aspect-ratio: 690 / 390; background: #F6C52B; }
.jhr .jhr-facts { margin-top: 16px; }
.jhr .jhr-facts .jhr-card { padding: 16px 18px; }
.jhr .jhr-facts .jhr-v { font-size: clamp(26px, 2.6vw, 34px); margin-top: 8px; }
.jhr .jhr-facts .jhr-n { margin-top: 4px; font-size: 13px; }

/* Opportunity */
.jhr .jhr-opp { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 56px); align-items: center; }
.jhr .jhr-opp .jhr-photo { aspect-ratio: 798 / 375; }
.jhr .jhr-rows { display: grid; gap: 12px; margin-top: 26px; }
.jhr .jhr-row { display: grid; grid-template-columns: 120px 1fr; align-items: center; gap: 14px; padding: 16px 20px; border-radius: 14px; background: #fff; border: 1px solid var(--line); font-size: 16px; color: var(--ink); }
.jhr .jhr-row b { font-family: var(--f-display); font-size: 24px; font-weight: 700; letter-spacing: -0.02em; color: var(--jhr-blue); }

/* Rule */
.jhr .jhr-rule { max-width: 980px; margin: 40px auto 0; display: grid; gap: 16px; }
.jhr .jhr-rule .jhr-card h3 { margin: 12px 0 6px; font-size: 22px; font-weight: 700; color: #fff; }
.jhr .jhr-rule .jhr-card p { margin: 0; font-size: 15.5px; line-height: 1.6; color: #A9AFBF; }

/* First week (animated on view) */
.jhr .jhr-week-box { max-width: 1040px; margin: 44px auto 0; padding: clamp(20px, 3vw, 36px); border-radius: 20px; border: 1px solid #DDE3F2;
  background-color: #F7F9FD; background-image: linear-gradient(rgba(43,89,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(43,89,255,.05) 1px, transparent 1px); background-size: 28px 28px; }
.jhr .jhr-week-grid { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(20px, 3vw, 40px); align-items: start; }
.jhr .jhr-phone { border-radius: 24px; background: #fff; overflow: hidden; box-shadow: 0 24px 50px -30px rgba(20,30,80,.5); color: #0B0B0C; }
.jhr .jhr-phone-top { display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-bottom: 1px solid #EEF0F4; font-size: 14.5px; font-weight: 700; }
.jhr .jhr-phone-top i { width: 26px; height: 26px; border-radius: 50%; background: var(--jhr-blue); }
.jhr .jhr-wa { padding: 14px; display: grid; gap: 9px; background: #EFE9E1; min-height: 320px; align-content: start; }
.jhr .jhr-msg { max-width: 86%; padding: 9px 12px; border-radius: 10px; font-size: 13.5px; line-height: 1.4; color: #111; background: #fff; box-shadow: 0 1px 1px rgba(0,0,0,.06); }
.jhr .jhr-msg.out { justify-self: end; background: #D9FDD3; }
.jhr .jhr-msg-btn { display: block; margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(0,0,0,.08); text-align: center; font-weight: 600; color: #0A84D6; }
.jhr .jhr-bars { display: grid; gap: 20px; }
.jhr .jhr-bar-top { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-size: 15.5px; font-weight: 600; color: var(--ink); }
.jhr .jhr-bar-top b { font-family: var(--f-mono); font-size: clamp(22px, 2.4vw, 30px); font-weight: 500; color: var(--ink); }
.jhr .jhr-bar-top b.g { color: var(--jhr-green); }
.jhr .jhr-track { margin-top: 8px; height: 14px; border-radius: 8px; background: #E5E8F0; overflow: hidden; }
.jhr .jhr-fill { height: 100%; border-radius: 8px; background: var(--jhr-blue); transform-origin: left; }
.jhr .jhr-bar:nth-child(2) .jhr-fill { background: #7C98FF; } .jhr .jhr-bar:nth-child(3) .jhr-fill { background: #D4A600; } .jhr .jhr-bar:nth-child(4) .jhr-fill { background: #2FBF77; }
.jhr .jhr-chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 26px; }
.jhr .jhr-chip { padding: 6px 12px; border-radius: 6px; font-family: var(--f-mono); font-size: 12.5px; }
.jhr .jhr-chip.red { background: var(--jhr-red-soft); color: #C0362A; } .jhr .jhr-chip.green { background: var(--jhr-green-soft); color: var(--jhr-green); }
.jhr .jhr-week-foot { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 22px; font-size: 13px; color: #5A5C64; }
.jhr .jhr-week-foot img { height: 22px; width: auto; filter: brightness(0); }
.jhr .jhr-week-note { margin-top: 12px; text-align: center; font-family: var(--f-mono); font-size: 11px; color: #8A8C93; }

/* Four parts */
.jhr .jhr-parts { margin-top: 44px; }
.jhr .jhr-part { display: flex; flex-direction: column; }
.jhr .jhr-part-top { display: flex; justify-content: space-between; align-items: center; font-family: var(--f-mono); font-size: 12px; color: #9097A8; }
.jhr .jhr-live { padding: 3px 8px; border-radius: 5px; background: rgba(47,191,119,.14); color: #3DD68C; font-size: 10.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
.jhr .jhr-part.later .jhr-live { background: rgba(246,197,43,.14); color: var(--jhr-yellow); }
.jhr .jhr-part h3 { margin: 16px 0 8px; font-size: 19px; font-weight: 700; line-height: 1.3; color: #fff; }
.jhr .jhr-part p { margin: 0; font-size: 14.5px; line-height: 1.55; color: #A9AFBF; flex: 1; }
.jhr .jhr-part-foot { margin-top: 16px; font-family: var(--f-mono); font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: #8EA4FF; }
.jhr .jhr-part.later .jhr-part-foot { color: #9097A8; }
.jhr .jhr-part.later { border-style: dashed; }

/* Steps */
.jhr .jhr-steps { margin-top: 44px; counter-reset: s; }
.jhr .jhr-step { position: relative; }
.jhr .jhr-step-ic { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; background: var(--jhr-blue-soft); }
.jhr .jhr-step-ic svg { width: 22px; height: 22px; }
.jhr .jhr-step:nth-child(2) .jhr-step-ic { background: var(--jhr-yellow-soft); } .jhr .jhr-step:nth-child(3) .jhr-step-ic { background: #F2ECFF; } .jhr .jhr-step:nth-child(4) .jhr-step-ic { background: var(--jhr-green-soft); }
.jhr .jhr-step .jhr-k { margin-top: 16px; color: var(--jhr-blue); }
.jhr .jhr-step h3 { margin: 8px 0 6px; font-size: 18px; font-weight: 700; color: var(--ink); }
.jhr .jhr-step p { margin: 0; font-size: 14.5px; line-height: 1.55; color: var(--ink-3); }
.jhr .jhr-step:not(:last-child)::after { content: '→'; position: absolute; right: -14px; top: 50%; transform: translateY(-50%); font-size: 18px; color: #9AA6D6; }

/* MCP */
.jhr .jhr-mcp { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(28px, 4vw, 56px); align-items: center; }
.jhr .jhr-mcp .jhr-quote { margin-top: 24px; }
.jhr .jhr-board { border-radius: 18px; padding: 18px; background: #0F1014; border: 1px solid #3B5BFF; box-shadow: 0 0 50px -14px rgba(59,91,255,.55); color: #F2F4FA; }
.jhr .jhr-board-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; font-size: 14.5px; font-weight: 700; color: #fff; }
.jhr .jhr-board-badge { padding: 3px 8px; border-radius: 5px; background: rgba(47,191,119,.14); color: #3DD68C; font-family: var(--f-mono); font-size: 10.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
.jhr .jhr-cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 16px; }
.jhr .jhr-col { padding: 10px; border-radius: 12px; background: #17181D; border: 1px solid #26272E; }
.jhr .jhr-col-h { display: flex; justify-content: space-between; font-family: var(--f-mono); font-size: 11px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #9097A8; }
.jhr .jhr-col-h b { color: #fff; }
.jhr .jhr-col:nth-child(1) .jhr-col-h b { color: #8EA4FF; } .jhr .jhr-col:nth-child(2) .jhr-col-h b { color: var(--jhr-yellow); } .jhr .jhr-col:nth-child(3) .jhr-col-h b { color: #3DD68C; }
.jhr .jhr-tile { margin-top: 8px; padding: 9px 10px; border-radius: 8px; background: #21232A; font-size: 12.5px; line-height: 1.35; color: #fff; }
.jhr .jhr-tile span { display: block; margin-top: 3px; font-size: 11.5px; color: #A9AFBF; }
.jhr .jhr-board-note { margin-top: 12px; font-family: var(--f-mono); font-size: 11px; color: #9AA0AE; text-align: right; }

/* Numbers */
.jhr .jhr-nums { margin-top: 44px; }
.jhr .jhr-nums .jhr-k { color: var(--jhr-blue); }
.jhr .jhr-nums .green .jhr-k { color: var(--jhr-green); } .jhr .jhr-nums .yellow .jhr-k { color: #8A6A00; }
.jhr .jhr-nums p { margin: 10px 0 0; font-size: 17px; line-height: 1.5; color: var(--ink); }

/* Results */
.jhr .jhr-ba { margin-top: 44px; padding: clamp(20px, 3vw, 32px); }
.jhr .jhr-ba-table { width: 100%; border-collapse: collapse; }
.jhr .jhr-ba-table th { padding: 0 12px 12px 0; text-align: left; font-family: var(--f-mono); font-size: 11.5px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: #9097A8; }
.jhr .jhr-ba-table td { padding: 15px 12px 15px 0; border-top: 1px solid #2A2C34; font-size: 15.5px; color: #F2F4FA; }
.jhr .jhr-ba-table td.b { color: #A9AFBF; } .jhr .jhr-ba-table td.a { color: #3DD68C; }
.jhr .jhr-sofar { margin-top: clamp(56px, 7vw, 88px); }
.jhr .jhr-res-quote { max-width: 760px; margin: 32px auto 0; }
.jhr .jhr-res .jhr-grid-4 { margin-top: 32px; }
.jhr .jhr-res-note { margin-top: 20px; font-size: 14px; color: #A9AFBF; }

/* Next */
.jhr .jhr-next { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 12px; margin-top: 22px; }
.jhr .jhr-next span { display: inline-flex; align-items: center; gap: 10px; padding: 12px 18px; border-radius: 12px; background: var(--jhr-blue-soft); font-size: 16px; font-weight: 600; color: var(--ink); }
.jhr .jhr-next span::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--jhr-blue); }

/* Why + CTA */
.jhr .jhr-why { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 48px); align-items: center; }
.jhr .jhr-why .jhr-grid-2 { margin-top: 18px; }
.jhr .jhr-why .jhr-grid-2 .jhr-card:nth-child(3) .jhr-v { color: var(--jhr-yellow); }
.jhr .jhr-why .jhr-grid-2 .jhr-card:nth-child(4) .jhr-v { color: #3DD68C; font-size: clamp(26px, 3vw, 36px); }
.jhr .jhr-why-p { margin: 18px 0 0; font-size: 14.5px; color: #A9AFBF; }
.jhr .jhr-cta-card { --ink: #0B0B0C; --ink-2: #2A2C33; --ink-3: #5A5C64; --ink-4: #8A8C93; padding: clamp(26px, 3.4vw, 40px); border-radius: 22px; background: #fff; color: var(--ink); }
.landing .jhr-cta-card .jhr-cta-logo { display: block; height: 30px; width: auto; filter: brightness(0); }
.landing .jhr-cta-card .jhr-cta-btns .btn:not(.btn-primary) { color: #0B0B0C; background: #fff; border: 1px solid #D9DAD6; }
.landing .jhr-cta-card .jhr-cta-btns .btn:not(.btn-primary):hover { border-color: #0B0B0C; }
.landing .jhr-cta-card h2 { margin: 20px 0 12px; font-family: var(--f-display); font-weight: 700; font-size: clamp(24px, 2.6vw, 32px); line-height: 1.2; letter-spacing: -0.02em; color: var(--ink); max-width: none; }
.jhr .jhr-cta-card p { margin: 0; font-size: 15.5px; line-height: 1.6; color: var(--ink-3); }
.jhr .jhr-cta-btns { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }
.landing .jhr-cta-card .jhr-cta-foot { margin-top: 16px; font-family: var(--f-mono); font-size: 11.5px; color: #5A5C64; }
.landing .jhr-back { display: inline-block; margin-top: 18px; font-size: 14px; font-weight: 600; color: var(--jhr-blue); }

/* Animations: run once when the block scrolls into view
   (site RevealOnScroll adds .show to .reveal blocks). */
@keyframes jhr-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes jhr-pop { from { opacity: 0; transform: translateY(12px) scale(.94); } to { opacity: 1; transform: none; } }
@keyframes jhr-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.jhr .jhr-week-box.show .jhr-msg { animation: jhr-pop .4s cubic-bezier(.2,.8,.2,1) both; }
.jhr .jhr-week-box.show .jhr-msg:nth-child(1) { animation-delay: .2s; } .jhr .jhr-week-box.show .jhr-msg:nth-child(2) { animation-delay: .7s; }
.jhr .jhr-week-box.show .jhr-msg:nth-child(3) { animation-delay: 1.1s; } .jhr .jhr-week-box.show .jhr-msg:nth-child(4) { animation-delay: 1.5s; }
.jhr .jhr-week-box.show .jhr-fill { animation: jhr-grow 1.1s cubic-bezier(.45,.05,.3,1) both; }
.jhr .jhr-week-box.show .jhr-bar:nth-child(1) .jhr-fill { animation-delay: .3s; } .jhr .jhr-week-box.show .jhr-bar:nth-child(2) .jhr-fill { animation-delay: .8s; }
.jhr .jhr-week-box.show .jhr-bar:nth-child(3) .jhr-fill { animation-delay: 1.3s; } .jhr .jhr-week-box.show .jhr-bar:nth-child(4) .jhr-fill { animation-delay: 1.8s; }
.jhr .jhr-week-box.show .jhr-chip { animation: jhr-in .45s ease-out 2.4s both; }
.jhr .jhr-board.show .jhr-tile { animation: jhr-pop .4s cubic-bezier(.2,.8,.2,1) both; }
.jhr .jhr-board.show .jhr-col:nth-child(1) .jhr-tile { animation-delay: .3s; } .jhr .jhr-board.show .jhr-col:nth-child(2) .jhr-tile { animation-delay: .8s; }
.jhr .jhr-board.show .jhr-col:nth-child(3) .jhr-tile { animation-delay: 1.3s; }
@media (prefers-reduced-motion: reduce) {
  .jhr .jhr-week-box.show *, .jhr .jhr-board.show * { animation: none !important; }
}

@media (max-width: 1024px) {
  .jhr .jhr-grid-4 { grid-template-columns: 1fr 1fr; }
  .jhr .jhr-step:not(:last-child)::after { display: none; }
}
@media (max-width: 860px) {
  .jhr .jhr-about, .jhr .jhr-opp, .jhr .jhr-mcp, .jhr .jhr-why, .jhr .jhr-week-grid { grid-template-columns: 1fr; }
  .jhr .jhr-grid-3 { grid-template-columns: 1fr; }
  .jhr .jhr-facts.jhr-grid-3 { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 560px) {
  .landing .v16-brand .jhr-hero .jhr-lockup { gap: 10px; }
  .landing .v16-brand .jhr-hero .jhr-lockup-logo { height: 30px; }
  .landing .v16-brand .jhr-hero .jhr-lockup-partner { height: 34px; }
  .landing .v16-brand .jhr-hero .jhr-hero-stat { min-width: 0; max-width: none; width: 100%; }
  .jhr .jhr-grid-2, .jhr .jhr-grid-4 { grid-template-columns: 1fr; }
  .jhr .jhr-facts.jhr-grid-3 { grid-template-columns: 1fr 1fr; }
  .jhr .jhr-row { grid-template-columns: 1fr; gap: 2px; }
  .jhr .jhr-cols { grid-template-columns: 1fr; }
  .jhr .jhr-ba-table td, .jhr .jhr-ba-table th { font-size: 13.5px; }
}

/* ---- Jet HR additions ---- */
.landing .v16-brand .jhr-hero .jhr-lockup-partner { height: 40px; border-radius: 0; }
.jhr .jhr-about-logo { border-radius: 0; height: 40px; }
.jhr .jhr-mission { margin-top: 24px; padding: 18px 22px; border-radius: 16px; background: var(--jhr-blue-soft); border-left: 4px solid var(--jhr-blue); }
.jhr .jhr-mission .jhr-k { color: var(--jhr-blue); }
.jhr .jhr-mission q { display: block; margin-top: 8px; font-size: 17px; font-style: italic; line-height: 1.5; color: var(--ink); quotes: none; }
.jhr .jhr-mission p { margin: 6px 0 0; font-size: 14.5px; color: var(--ink-3); }
.jhr .jhr-about.solo { grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); }
.jhr .jhr-facts.nine .jhr-card { padding: 16px 18px; }
.jhr .jhr-facts.nine .jhr-v { font-size: clamp(22px, 2.2vw, 30px); }
.jhr .jhr-facts.nine .jhr-n { font-size: 12.5px; }
.jhr .jhr-fit { display: flex; align-items: center; gap: 16px; margin-top: 28px; padding: 18px 22px; border-radius: 16px; border: 1px solid #3B5BFF; background: #111114; box-shadow: 0 0 34px -10px rgba(59,91,255,.6); font-size: 16px; line-height: 1.5; color: #E6E6E8; }
.jhr .jhr-fit img { flex-shrink: 0; width: 36px; height: 36px; border-radius: 9px; }
.jhr .jhr-fit b { color: #fff; }
.jhr .jhr-opp .jhr-photo { aspect-ratio: 16 / 9; }
.jhr .jhr-rule2 { max-width: 1100px; margin: 40px auto 0; display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 20px; align-items: stretch; }
.jhr .jhr-rule2 .jhr-photo { aspect-ratio: auto; min-height: 320px; }
.jhr .jhr-rule2 .jhr-stack { display: grid; gap: 16px; }
.jhr .jhr-rule2 .jhr-card h3 { margin: 12px 0 6px; font-size: 21px; font-weight: 700; color: #fff; }
.jhr .jhr-rule2 .jhr-card p { margin: 0; font-size: 15.5px; line-height: 1.6; color: #A9AFBF; }
.jhr .jhr-rule-quote { max-width: 860px; margin: 32px auto 0; }

/* Flow: chat + reply time panel */
.jhr .jhr-sys { justify-self: center; padding: 4px 10px; border-radius: 6px; background: #DCE9F7; font-family: var(--f-mono); font-size: 11.5px; color: #334; }
.jhr .jhr-msg .ai { display: block; margin-bottom: 3px; font-family: var(--f-mono); font-size: 10.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--jhr-blue); }
.jhr .jhr-msg .tm { display: block; margin-top: 4px; text-align: right; font-size: 10.5px; color: #7A7F8A; }
.jhr .jhr-phone-top small { display: block; font-size: 12px; font-weight: 500; color: #7A7F8A; }
.jhr .jhr-cmp { padding: 20px 22px; border-radius: 16px; background: #fff; border: 1px solid #E3E7F0; box-shadow: 0 20px 40px -32px rgba(20,30,80,.45); }
.jhr .jhr-cmp-row + .jhr-cmp-row { margin-top: 18px; }
.jhr .jhr-cmp-top { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-size: 15px; font-weight: 600; color: var(--ink); }
.jhr .jhr-cmp-top b { font-family: var(--f-mono); font-size: 15px; font-weight: 500; }
.jhr .jhr-cmp-row.before b { color: #D0402F; } .jhr .jhr-cmp-row.goal b { color: var(--jhr-green); }
.jhr .jhr-cmp-row.before .jhr-fill { background: #F58E7E; } .jhr .jhr-cmp-row.goal .jhr-fill { background: #2FBF77; }
.jhr .jhr-status { display: grid; gap: 10px; margin-top: 14px; }
.jhr .jhr-status div { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 12px; background: #fff; border: 1px solid #E3E7F0; font-size: 15px; font-weight: 600; color: var(--ink); }
.jhr .jhr-status span { padding: 3px 8px; border-radius: 5px; font-family: var(--f-mono); font-size: 10.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
.jhr .jhr-status div:nth-child(1) span { background: var(--jhr-blue-soft); color: var(--jhr-blue); }
.jhr .jhr-status div:nth-child(2) span { background: var(--jhr-yellow-soft); color: #8A6A00; }
.jhr .jhr-status div:nth-child(3) span { background: var(--jhr-green-soft); color: var(--jhr-green); }

/* Parts: testing badge */
.jhr .jhr-part.testing .jhr-live { background: rgba(246,197,43,.14); color: var(--jhr-yellow); }
.jhr .jhr-part.testing { border-style: dashed; }

/* Steps with photo */
.jhr .jhr-steps-wrap { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 20px; margin-top: 44px; align-items: stretch; }
.jhr .jhr-steps-wrap .jhr-photo { aspect-ratio: auto; min-height: 360px; }
.jhr .jhr-steps-wrap .jhr-steps { margin-top: 0; grid-template-columns: 1fr 1fr; }
.jhr .jhr-steps-wrap .jhr-step::after { display: none; }
.jhr .jhr-steps-note { margin-top: 18px; text-align: center; font-size: 14.5px; color: var(--ink-3); }

/* MCP setup */
.jhr .jhr-mcp .jhr-photo { aspect-ratio: 4 / 3; }
.jhr .jhr-setup { margin-top: 22px; padding: 20px 22px; border-radius: 16px; background: #0F1014; border: 1px solid #3B5BFF; box-shadow: 0 0 40px -14px rgba(59,91,255,.55); color: #F2F4FA; }
.jhr .jhr-setup .jhr-k { color: #8EA4FF; }
.jhr .jhr-setup ol { list-style: none; margin: 14px 0 0; padding: 0; display: grid; gap: 10px; counter-reset: s; }
.jhr .jhr-setup li { display: flex; align-items: center; gap: 12px; font-size: 15px; color: #E6E6E8; counter-increment: s; }
.jhr .jhr-setup li::before { content: counter(s); flex-shrink: 0; width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: #2B59FF; font-family: var(--f-mono); font-size: 12px; color: #fff; }
.jhr .jhr-setup li:last-child::before { content: '✓'; background: #1E9E62; }
.jhr .jhr-setup p { margin: 14px 0 0; font-size: 13.5px; color: #9097A8; }
.jhr .jhr-quote.eaz { margin-top: 24px; }

/* Plan 2027 */
.jhr .jhr-plan-photo { margin-top: 40px; aspect-ratio: 1600 / 695; }
.jhr .jhr-plan { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 20px; margin-top: 20px; align-items: stretch; }
.jhr .jhr-plan-side { display: grid; gap: 16px; align-content: stretch; }
.jhr .jhr-plan-side .jhr-card { display: flex; flex-direction: column; justify-content: center; }
.jhr .jhr-plan-side .jhr-v { font-size: clamp(34px, 4vw, 52px); }
.jhr .jhr-plan-side .jhr-card.dark .jhr-v { color: #fff; }
.jhr .jhr-plan-side .jhr-card.dark { border-color: #3B5BFF; box-shadow: 0 0 34px -10px rgba(59,91,255,.6); }
.jhr .jhr-plan-table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 16px; overflow: hidden; border: 1px solid #E3E7F0; }
.jhr .jhr-plan-table th { padding: 14px 16px; text-align: left; background: #F2F4FA; font-family: var(--f-mono); font-size: 11.5px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-3); }
.jhr .jhr-plan-table td { padding: 14px 16px; border-top: 1px solid #EEF0F4; font-size: 15px; color: var(--ink); }
.jhr .jhr-plan-table td.p { font-weight: 700; color: var(--jhr-blue); }
.jhr .jhr-plan-table tr:last-child td { background: var(--jhr-blue-soft); font-weight: 700; }

@media (max-width: 860px) {
  .jhr .jhr-about.solo, .jhr .jhr-rule2, .jhr .jhr-steps-wrap, .jhr .jhr-plan { grid-template-columns: 1fr; }
  .jhr .jhr-facts.nine.jhr-grid-3 { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 560px) {
  .jhr .jhr-steps-wrap .jhr-steps { grid-template-columns: 1fr; }
  .jhr .jhr-plan-table td, .jhr .jhr-plan-table th { padding: 12px 10px; font-size: 13.5px; }
}
.jhr .jhr-week-box.show .jhr-msg:nth-child(5) { animation-delay: 1.9s; } .jhr .jhr-week-box.show .jhr-msg:nth-child(6) { animation-delay: 2.3s; }
.jhr .jhr-week-box.show .jhr-status div { animation: jhr-in .45s ease-out both; }
.jhr .jhr-week-box.show .jhr-status div:nth-child(1) { animation-delay: 1.2s; } .jhr .jhr-week-box.show .jhr-status div:nth-child(2) { animation-delay: 2.0s; }
.jhr .jhr-week-box.show .jhr-status div:nth-child(3) { animation-delay: 2.6s; }
@media (prefers-reduced-motion: reduce) { .jhr .jhr-week-box.show .jhr-status div { animation: none !important; } }
`

/* Small line icons for the four steps (brand: simple strokes, no emoji). */
const IconDownload = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#2B59FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
)
const IconChat = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#A97F00" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5z" /></svg>
)
const IconCal = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#7B4FD6" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
)
const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#1E9E62" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
)

function Quote({ q, lang, className = '' }: { q: JetHrQuote; lang?: string; className?: string }) {
  return (
    <figure className={`jhr-quote ${className}`}>
      <blockquote lang={lang}>{q.quote}</blockquote>
      <figcaption className="by">{q.by}</figcaption>
    </figure>
  )
}

export default async function JetHrCaseStudyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = getJetHrContent(locale)

  const prefix = locale === 'en' ? '' : `/${locale}`
  const homeUrl = `${SITE_URL}${locale === 'en' ? '/' : `/${locale}`}`
  const hubUrl = `${SITE_URL}${prefix}/case-studies`
  const pageUrl = `${SITE_URL}${prefix}${SLUG}`
  const headline = jetHrHeadline(t)
  const pricingHref = `${prefix}/pricing`
  const demoHref = 'https://eazybe.info/demono'

  const dates = pageDates({ page: SLUG, doc: await getSanityDocDates('caseStudy', locale, SANITY_SLUG) })
  const eazybeOrg = { '@id': `${SITE_URL}/#organization` }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.breadcrumb.home, item: homeUrl },
      { '@type': 'ListItem', position: 2, name: t.breadcrumb.hub, item: hubUrl },
      { '@type': 'ListItem', position: 3, name: t.breadcrumb.current, item: pageUrl },
    ],
  }
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${pageUrl}#article`,
    headline,
    description: t.meta.description,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    inLanguage: HTML_LANG[locale] ?? locale,
    image: [SHARE_IMG],
    ...(dates && { datePublished: dates.published, dateModified: dates.modified }),
    author: eazybeOrg,
    publisher: eazybeOrg,
    about: {
      '@type': 'Organization',
      name: 'Jet HR',
      url: 'https://www.jethr.com',
      foundingDate: '2022',
      founder: [
        { '@type': 'Person', name: 'Marco Ogliengo' },
        { '@type': 'Person', name: 'Francesco Scalambrino' },
      ],
      address: { '@type': 'PostalAddress', addressLocality: 'Milan', addressCountry: 'IT' },
    },
    video: { '@id': `${pageUrl}#video` },
  }
  const videoSchema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${pageUrl}#video`,
    name: VIDEO_TITLE,
    description: t.meta.description,
    thumbnailUrl: [VIDEO_THUMB, `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`],
    uploadDate: '2026-12-09T01:38:33-08:00',
    duration: 'PT2M2S',
    // A YouTube watch page is not a media file, so no contentUrl; embedUrl is the player.
    embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
    publisher: eazybeOrg,
  }

  const factTones = ['dark', '', 'blue', '', 'yellow', 'green', 'dark', '', 'blue']
  const factValTones = ['', '', 'blue', '', '', 'green', '', '', 'blue']
  const lineTones = ['', 'green', 'yellow', '']
  const partTones = ['g-green', '', '', 'g-blue']
  const resTones = ['g-blue', 'g-green', 'g-yellow', '']
  const resValTones = ['blue', 'green', 'yellow', '']
  const stepIcons = [<IconDownload key="d" />, <IconChat key="c" />, <IconCal key="k" />, <IconCheck key="v" />]

  return (
    <div className="jhr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* 1. Hero: deck cover on the brand dark hero. */}
      <section className="jhr-hero">
        <div className="container">
          <div className="jhr-lockup" aria-label="Eazybe and Jet HR">
            <img className="jhr-lockup-logo" src="/logo-small.png" alt="Eazybe" width={274} height={64} fetchPriority="high" />
            <span className="jhr-x" aria-hidden="true">×</span>
            <img className="jhr-lockup-partner" src={`${IMG}/jethr-logo-white.svg`} alt="Jet HR" width={174} height={48} />
          </div>
          <div className="jhr-hero-eyebrow">{t.hero.eyebrow}</div>
          <h1>
            <span className="jhr-h1-a">{t.hero.h1Pre && <><span className="lt">{t.hero.h1Pre}</span>{' '}</>}{t.hero.h1Company}</span>
            <span className="jhr-h1-b">{t.hero.h1Highlight}</span>
            <span className="jhr-h1-c"><span className="it">{t.hero.h1Tail}</span>{t.hero.h1Bold && <>{' '}{t.hero.h1Bold}</>}</span>
          </h1>
          <p className="jhr-lede">{t.hero.subtitle}</p>
          <div className="jhr-hero-stats">
            {t.hero.stats.map((s) => (
              <div key={s.label} className="jhr-hero-stat">
                <div className="v">{s.value}</div>
                <div className="l">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="jhr-video">
            <VideoEmbedBlock data={{ platform: 'youtube', videoId: VIDEO_ID, title: VIDEO_TITLE }} />
          </div>
        </div>
      </section>

      {/* 2. About the customer */}
      <section className="jhr-sec">
        <div className="container">
          <div className="jhr-about solo">
            <div>
              <img className="jhr-about-logo" src={`${IMG}/jethr-logo.svg`} alt="" width={145} height={40} loading="lazy" />
              <div className="jhr-tag">{t.about.tag}</div>
              <h2 className="jhr-h2">{t.about.h2Lead} <span className="jhr-hl">{t.about.h2Highlight}</span></h2>
              <p className="jhr-body">
                {t.about.bodyPre}<b>{t.about.bodyBold}</b>{t.about.bodyMid}<b>{t.about.bodyBold2}</b>{t.about.bodyEnd}
              </p>
              <div className="jhr-mission">
                <div className="jhr-k">{t.about.missionLabel}</div>
                <q lang="it">{t.about.mission}</q>
                <p>{t.about.missionTranslation}</p>
              </div>
              <div className="jhr-lines">
                {t.about.lines.map((l, i) => <span key={l} className={`jhr-pill ${lineTones[i]}`}>{l}</span>)}
              </div>
            </div>
            <div className="jhr-grid-3 jhr-facts nine">
              {t.about.facts.map((f, i) => (
                <div key={f.label} className={`jhr-card ${factTones[i]}`}>
                  <div className="jhr-k">{f.label}</div>
                  <div className={`jhr-v ${factValTones[i]}`}>{f.value}</div>
                  {f.note && <div className="jhr-n">{f.note}</div>}
                </div>
              ))}
            </div>
          </div>
          <div className="jhr-fit">
            <img src={`${IMG}/eazybe-icon.webp`} alt="" width={36} height={36} loading="lazy" />
            <div><b>{t.about.fitBold}</b> {t.about.fitBody}</div>
          </div>
          <div className="jhr-src">{t.about.source}</div>
        </div>
      </section>

      {/* 3. The opportunity */}
      <section className="jhr-sec alt">
        <div className="container">
          <div className="jhr-opp">
            <div className="jhr-photo">
              <img src={`${IMG}/scene-download.webp`} alt={t.opportunity.photoAlt} width={1600} height={900} loading="lazy" />
            </div>
            <div>
              <div className="jhr-tag">{t.opportunity.tag}</div>
              <h2 className="jhr-h2">{t.opportunity.h2Lead}<br /><span className="jhr-hl">{t.opportunity.h2Highlight}</span></h2>
              <p className="jhr-body">{t.opportunity.body}</p>
              <div className="jhr-rows">
                {t.opportunity.rows.map((r) => (
                  <div key={r.value} className="jhr-row"><b>{r.value}</b><span>{r.text}</span></div>
                ))}
              </div>
            </div>
          </div>
          <div className="jhr-src">{t.opportunity.source}</div>
        </div>
      </section>

      {/* 4. The one rule */}
      <section className="jhr-sec dark">
        <div className="container">
          <div className="jhr-center">
            <div className="jhr-tag">{t.rule.tag}</div>
            <h2 className="jhr-h2">{t.rule.h2Lead} <span className="jhr-hl">{t.rule.h2Highlight}</span></h2>
          </div>
          {/* Jet HR quotes wait for approval (see quotesApproved). */}
          {t.quotesApproved && <div className="jhr-rule-quote"><Quote q={t.rule.quote} lang="en" /></div>}
          <div className="jhr-rule2">
            <div className="jhr-photo">
              <img src={`${IMG}/scene-ai-reply.webp`} alt={t.rule.photoAlt} width={1600} height={900} loading="lazy" />
            </div>
            <div className="jhr-stack">
              {t.rule.cards.map((c, i) => (
                <div key={c.label} className={`jhr-card ${i === 0 ? 'g-yellow' : 'g-blue'}`}>
                  <div className="jhr-k">{c.label}</div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. From download to demo booked (animated) */}
      <section className="jhr-sec">
        <div className="container">
          <div className="jhr-center">
            <div className="jhr-tag">{t.flow.tag}</div>
            <h2 className="jhr-h2">{t.flow.h2Lead} <span className="jhr-hl">{t.flow.h2Highlight}</span></h2>
            <p className="jhr-sub">{t.flow.subtitle}</p>
          </div>
          <div className="jhr-week-box reveal">
            <div className="jhr-week-grid">
              <div className="jhr-phone">
                <div className="jhr-phone-top"><i aria-hidden="true" /><span>{t.flow.chatTitle}<small>{t.flow.chatSub}</small></span></div>
                <div className="jhr-wa" lang="it">
                  {JETHR_CHAT.map((m, i) =>
                    m.kind === 'sys' ? (
                      <div key={i} className="jhr-msg jhr-sys" lang="en">{m.text}</div>
                    ) : (
                      <div key={i} className={`jhr-msg ${m.kind === 'ai' ? 'out' : ''}`}>
                        {m.kind === 'ai' && <span className="ai" lang={locale}>{t.flow.aiLabel}</span>}
                        {m.text}
                        <span className="tm">{m.time}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
              <div>
                <div className="jhr-tag">{t.flow.panelTag}</div>
                <div className="jhr-cmp" style={{ marginTop: 14 }}>
                  <div className="jhr-cmp-row before">
                    <div className="jhr-cmp-top">{t.flow.beforeLabel}<b>{t.flow.beforeValue}</b></div>
                    <div className="jhr-track"><div className="jhr-fill" style={{ width: '100%' }} /></div>
                  </div>
                  <div className="jhr-cmp-row goal">
                    <div className="jhr-cmp-top">{t.flow.goalLabel}<b>{t.flow.goalValue}</b></div>
                    <div className="jhr-track"><div className="jhr-fill" style={{ width: '14%' }} /></div>
                  </div>
                </div>
                <div className="jhr-status">
                  {t.flow.steps.map((s) => <div key={s.text}>{s.text}<span>{s.badge}</span></div>)}
                </div>
              </div>
            </div>
            <div className="jhr-week-foot">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <img src="/logo-small.png" alt="Eazybe" width={274} height={64} loading="lazy" /> × Jet HR
              </span>
            </div>
          </div>
          <div className="jhr-week-note">{t.flow.note}</div>
        </div>
      </section>

      {/* 6. Four parts, one connected flow */}
      <section className="jhr-sec dark">
        <div className="container">
          <div className="jhr-center">
            <div className="jhr-tag">{t.parts.tag}</div>
            <h2 className="jhr-h2">{t.parts.h2Lead} <span className="jhr-hl">{t.parts.h2Highlight}</span></h2>
          </div>
          <div className="jhr-grid-4 jhr-parts">
            {t.parts.items.map((p, i) => (
              <div key={p.num} className={`jhr-card jhr-part ${p.testing ? 'testing' : partTones[i]}`}>
                <div className="jhr-part-top"><span>{p.num}</span><span className="jhr-live">{p.status}</span></div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <div className="jhr-part-foot">{p.foot}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. The AI starts, the seller closes */}
      <section className="jhr-sec alt">
        <div className="container">
          <div className="jhr-center">
            <div className="jhr-tag">{t.steps.tag}</div>
            <h2 className="jhr-h2">{t.steps.h2Lead} <span className="jhr-hl">{t.steps.h2Highlight}</span></h2>
          </div>
          <div className="jhr-steps-wrap">
            <div className="jhr-photo">
              <img src={`${IMG}/scene-seller.webp`} alt={t.steps.photoAlt} width={975} height={941} loading="lazy" />
            </div>
            <ol className="jhr-grid-4 jhr-steps" style={{ listStyle: 'none', padding: 0 }}>
              {t.steps.items.map((s, i) => (
                <li key={s.who} className="jhr-card jhr-step">
                  <div className="jhr-step-ic">{stepIcons[i]}</div>
                  <div className="jhr-k">{s.who}</div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="jhr-steps-note">{t.steps.note}</p>
        </div>
      </section>

      {/* 8. Eazybe MCP */}
      <section className="jhr-sec">
        <div className="container">
          <div className="jhr-mcp">
            <div>
              <div className="jhr-tag">{t.mcp.tag}</div>
              <h2 className="jhr-h2">{t.mcp.h2Lead}<br /><span className="jhr-hl">{t.mcp.h2Highlight}</span></h2>
              <p className="jhr-body">{t.mcp.bodyPre}<b>{t.mcp.bodyBold}</b>{t.mcp.bodyEnd}</p>
              <Quote q={t.mcp.quote} lang="en" className="eaz" />
            </div>
            <div>
              <div className="jhr-photo">
                <img src={`${IMG}/scene-mcp.webp`} alt={t.mcp.photoAlt} width={1448} height={1086} loading="lazy" />
              </div>
              <div className="jhr-setup">
                <div className="jhr-k">{t.mcp.setupLabel}</div>
                <ol>{t.mcp.setup.map((s) => <li key={s}>{s}</li>)}</ol>
                <p>{t.mcp.setupNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. The plan for 2027 */}
      <section className="jhr-sec alt">
        <div className="container">
          <div className="jhr-center">
            <div className="jhr-tag">{t.plan.tag}</div>
            <h2 className="jhr-h2">{t.plan.h2Lead}<br /><span className="jhr-hl">{t.plan.h2Highlight}</span></h2>
          </div>
          <div className="jhr-photo jhr-plan-photo">
            <img src={`${IMG}/scene-team.webp`} alt={t.plan.photoAlt} width={1600} height={695} loading="lazy" />
          </div>
          <div className="jhr-plan">
            <table className="jhr-plan-table">
              <thead>
                <tr><th scope="col">{t.plan.teamLabel}</th><th scope="col">{t.plan.todayLabel}</th><th scope="col">{t.plan.planLabel}</th></tr>
              </thead>
              <tbody>
                {t.plan.rows.map((r) => <tr key={r.team}><td>{r.team}</td><td>{r.today}</td><td className="p">{r.plan}</td></tr>)}
              </tbody>
            </table>
            <div className="jhr-plan-side">
              {t.plan.summary.map((s, i) => (
                <div key={s.value} className={`jhr-card ${i === 0 ? 'blue' : 'dark'}`}>
                  <div className={`jhr-v ${i === 0 ? 'blue' : ''}`} style={{ marginTop: 0 }}>{s.value}</div>
                  <div className="jhr-n">{s.label}</div>
                </div>
              ))}
              {t.quotesApproved && <Quote q={t.plan.quote} lang="en" />}
            </div>
          </div>
          <div className="jhr-src">{t.plan.source}</div>
        </div>
      </section>

      {/* 10. Before / after + results so far */}
      <section className="jhr-sec dark jhr-res">
        <div className="container">
          <div className="jhr-center">
            <div className="jhr-tag">{t.results.tag}</div>
            <h2 className="jhr-h2">{t.results.h2Lead} <span className="jhr-hl">{t.results.h2Highlight}</span></h2>
          </div>
          <div className="jhr-card jhr-ba">
            <table className="jhr-ba-table">
              <thead>
                <tr>
                  <th scope="col">{t.results.aspectLabel}</th>
                  <th scope="col">{t.results.beforeLabel}</th>
                  <th scope="col">{t.results.afterLabel}</th>
                </tr>
              </thead>
              <tbody>
                {t.results.rows.map((r) => (
                  <tr key={r.aspect}><td>{r.aspect}</td><td className="b">{r.before}</td><td className="a">{r.after}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="jhr-center jhr-sofar">
            <h2 className="jhr-h2">{t.results.soFarLead} <span className="jhr-hl">{t.results.soFarHighlight}</span></h2>
          </div>
          {t.quotesApproved && <div className="jhr-res-quote"><Quote q={t.results.quote} lang="en" /></div>}
          <div className="jhr-grid-4">
            {t.results.stats.map((s, i) => (
              <div key={s.label} className={`jhr-card ${resTones[i]}`}>
                <div className="jhr-k">{s.label}</div>
                <div className={`jhr-v ${resValTones[i]}`}>{s.value}</div>
                <div className="jhr-n">{s.note}</div>
              </div>
            ))}
          </div>
          <p className="jhr-res-note jhr-center">{t.results.note}</p>
        </div>
      </section>

      {/* 11. Next for Jet HR */}
      <section className="jhr-sec">
        <div className="container jhr-center">
          <div className="jhr-tag">{t.why.nextLabel}</div>
          <div className="jhr-next">
            {t.why.next.map((n) => <span key={n}>{n}</span>)}
          </div>
        </div>
      </section>

      {/* 12. Why Eazybe + CTA */}
      <section className="jhr-sec dark">
        <div className="container">
          <div className="jhr-why">
            <div>
              <div className="jhr-tag">{t.why.tag}</div>
              <div className="jhr-grid-2">
                {t.why.stats.map((s, i) => (
                  <div key={s.label} className={`jhr-card ${['g-blue', '', 'g-yellow', 'g-green'][i]}`}>
                    <div className="jhr-v" style={{ marginTop: 0 }}>{s.value}</div>
                    <div className="jhr-n">{s.label}</div>
                  </div>
                ))}
              </div>
              <p className="jhr-why-p">{t.why.partners}</p>
            </div>
            <div className="jhr-cta-card">
              <img className="jhr-cta-logo" src="/logo-small.png" alt="Eazybe" width={274} height={64} loading="lazy" />
              <h2>{t.finalCta.h2}</h2>
              <p>{t.finalCta.body}</p>
              <div className="jhr-cta-btns">
                <a href={pricingHref} className="btn btn-primary btn-lg">{t.finalCta.primary}</a>
                <a href={demoHref} className="btn btn-lg">{t.finalCta.secondary}</a>
              </div>
              <div className="jhr-cta-foot">{t.finalCta.footnote}</div>
              <a className="jhr-back" href={`${prefix}/case-studies`}>← {t.finalCta.backToHub}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
