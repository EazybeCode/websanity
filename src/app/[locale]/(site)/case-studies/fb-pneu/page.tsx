import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { getAlternates } from '@/lib/seo-helpers'
import { getFbPneuContent, fbPneuHeadline, FBPNEU_CHAT, type FbPneuQuote } from '@/data/case-study-fb-pneu'
import { pageDates, withPageDates, getSanityDocDates } from '@/lib/page-dates'
import { getCaseStudy } from '@/lib/sanity-queries'
import { VideoEmbedBlock } from '@/components/blog/VideoEmbedBlock'

// The page design and copy live in code (src/data/case-study-fb-pneu.ts).
// A PUBLISHED caseStudy doc with this slug (Sanity "Case Studies") supplies the
// SEO fields and the /case-studies hub card; re-render at most once a minute
// so Studio publishes go live on their own. Same setup as BlendUs / ITECSUR.
export const revalidate = 60

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

const SLUG = '/case-studies/fb-pneu'
const SANITY_SLUG = 'fb-pneu'
const SITE_URL = 'https://eazybe.com'
const IMG = '/case-studies/fb-pneu'
const HTML_LANG: Record<string, string> = { en: 'en', br: 'pt-BR', es: 'es', tr: 'tr' }
// Customer story video on the Eazybe YouTube channel (same video on all locales).
const VIDEO_ID = 'uGtrct7X_vw'
const VIDEO_TITLE = 'They Built a Hiring CRM With Claude + WhatsApp — and Hired in a Week | F-B Pneu x Eazybe'
const VIDEO_THUMB = `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`
// Share image: the video thumbnail (1280x720), same as BMC Hyundai.
const SHARE_IMG = VIDEO_THUMB

async function baseMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = getFbPneuContent(locale)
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
      images: [{ url: SHARE_IMG, width: 1280, height: 720, alt: 'FB Pneu × Eazybe: 4 new sales reps in one week on WhatsApp' }],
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

// Every rule is scoped under .fbp (landing-v3.css sets `color: inherit` on
// .landing p/span/div, which beats single-class colour rules).
const CSS = `
.fbp { --fbp-blue: #2B59FF; --fbp-blue-soft: #EAF0FF; --fbp-yellow: #F6C52B; --fbp-yellow-soft: #FFF4D1;
  --fbp-green: #1E9E62; --fbp-green-soft: #E6F5EC; --fbp-red: #F0533F; --fbp-red-soft: #FFE3DF;
  --fbp-dark: #111216; --fbp-dark-2: #17181D; --fbp-dark-line: #26272E; }
.fbp .fbp-sec { padding: clamp(64px, 8vw, 104px) 0; background: #fff; }
.fbp .fbp-sec.alt { background: #F6F8FC; }
.fbp .fbp-sec.dark { background: radial-gradient(ellipse 70% 45% at 50% 0%, #1B2A78 0%, rgba(27,42,120,0) 70%), radial-gradient(rgba(255,255,255,.06) 1px, transparent 1px) 0 0 / 22px 22px, #0B0C0F; color: #F2F4FA; }
.landing .v16-brand .fbp-sec.dark ::selection { background: #2b59ff; color: #ffffff; }
.fbp .fbp-tag { font-family: var(--f-mono); font-size: 12.5px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--fbp-blue); }
.fbp .fbp-sec.dark .fbp-tag { color: #8EA4FF; }
.landing .fbp h2.fbp-h2 { font-family: var(--f-display); font-weight: 400; font-size: clamp(30px, 4vw, 50px); line-height: 1.1;
  letter-spacing: -0.025em; margin: 14px 0 0; color: var(--ink); max-width: none; }
.landing .fbp-sec.dark h2.fbp-h2 { color: #fff; }
.fbp .fbp-hl { color: var(--fbp-blue); }
.fbp .fbp-sec.dark .fbp-hl { color: #8EA4FF; }
.fbp .fbp-center { text-align: center; }
.fbp .fbp-sub { margin: 14px auto 0; max-width: 820px; font-size: 17px; line-height: 1.6; color: var(--ink-3); }
.fbp .fbp-sec.dark .fbp-sub { color: #A9AFBF; }
.fbp .fbp-body { margin: 18px 0 0; font-size: 17px; line-height: 1.7; color: var(--ink-3); }
.fbp .fbp-body b { color: var(--ink); }
.fbp .fbp-src { margin-top: 22px; font-family: var(--f-mono); font-size: 11.5px; color: #9AA0AE; }
.fbp .fbp-sec.dark .fbp-src { color: #6E7384; }

/* Cards */
.fbp .fbp-card { border-radius: 18px; padding: clamp(20px, 2.4vw, 28px); background: #fff; border: 1px solid var(--line); }
.fbp .fbp-card.blue { background: var(--fbp-blue-soft); border-color: transparent; }
.fbp .fbp-card.yellow { background: var(--fbp-yellow-soft); border-color: transparent; }
.fbp .fbp-card.green { background: var(--fbp-green-soft); border-color: transparent; }
.fbp .fbp-card.dark { background: var(--fbp-dark); border-color: var(--fbp-dark-line); color: #F2F4FA; }
.fbp .fbp-sec.dark .fbp-card { background: var(--fbp-dark-2); border-color: var(--fbp-dark-line); color: #F2F4FA; }
.fbp .fbp-sec.dark .fbp-card.g-blue { border-color: #3B5BFF; box-shadow: 0 0 30px -10px rgba(59,91,255,.6); }
.fbp .fbp-sec.dark .fbp-card.g-yellow { border-color: #E9B92A; box-shadow: 0 0 30px -10px rgba(246,197,43,.55); }
.fbp .fbp-sec.dark .fbp-card.g-green { border-color: #2FBF77; box-shadow: 0 0 30px -10px rgba(47,191,119,.55); }
.fbp .fbp-k { font-family: var(--f-mono); font-size: 11.5px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--ink-3); }
.fbp .fbp-card.dark .fbp-k, .fbp .fbp-sec.dark .fbp-k { color: #9097A8; }
.fbp .fbp-v { margin-top: 10px; font-family: var(--f-display); font-weight: 700; font-size: clamp(32px, 3.8vw, 48px); line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; color: var(--ink); }
.fbp .fbp-v.blue { color: var(--fbp-blue); } .fbp .fbp-v.green { color: var(--fbp-green); } .fbp .fbp-v.yellow { color: #C99A00; }
.fbp .fbp-card.dark .fbp-v, .fbp .fbp-sec.dark .fbp-v { color: #fff; }
.fbp .fbp-sec.dark .fbp-v.blue { color: #8EA4FF; } .fbp .fbp-sec.dark .fbp-v.green { color: #3DD68C; } .fbp .fbp-sec.dark .fbp-v.yellow { color: var(--fbp-yellow); }
.fbp .fbp-n { margin-top: 8px; font-size: 14.5px; line-height: 1.5; color: var(--ink-3); }
.fbp .fbp-card.dark .fbp-n, .fbp .fbp-sec.dark .fbp-n { color: #A9AFBF; }
.fbp .fbp-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.fbp .fbp-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.fbp .fbp-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.fbp .fbp-pill { display: inline-block; padding: 5px 10px; border-radius: 6px; font-family: var(--f-mono); font-size: 11.5px; font-weight: 600; letter-spacing: .04em; background: var(--fbp-blue-soft); color: var(--fbp-blue); }
.fbp .fbp-pill.yellow { background: var(--fbp-yellow-soft); color: #8A6A00; }
.fbp .fbp-pill.green { background: var(--fbp-green-soft); color: var(--fbp-green); }

/* Photos */
.fbp .fbp-photo { position: relative; border-radius: 20px; overflow: hidden; background: #E9EDF5; box-shadow: 0 30px 60px -36px rgba(20,30,80,.55); }
.fbp .fbp-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }

/* Quotes (render only once FB Pneu approves them) */
.fbp .fbp-quote { margin: 0; padding: 24px 26px; border-radius: 16px; background: #fff; border: 1px solid var(--line); box-shadow: 0 20px 40px -30px rgba(20,30,80,.35); }
.fbp .fbp-quote::before { content: '“'; display: block; height: 34px; font-family: var(--f-display); font-size: 56px; font-weight: 800; line-height: 1; color: var(--fbp-blue); }
.fbp .fbp-quote blockquote { margin: 0; font-size: 19px; line-height: 1.5; color: var(--ink); }
.fbp .fbp-quote .tr { margin: 8px 0 0; font-size: 15px; font-style: italic; color: var(--ink-3); }
.fbp .fbp-quote .by { margin-top: 14px; font-family: var(--f-mono); font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-3); }
.fbp .fbp-sec.dark .fbp-quote { background: var(--fbp-dark-2); border-color: #3B5BFF; box-shadow: 0 0 34px -10px rgba(59,91,255,.55); }
.fbp .fbp-sec.dark .fbp-quote blockquote { color: #fff; }
.fbp .fbp-sec.dark .fbp-quote .tr, .fbp .fbp-sec.dark .fbp-quote .by { color: #A9AFBF; }
.fbp .fbp-sec.dark .fbp-quote::before { color: #8EA4FF; }

/* Hero: brand dark hero, same as the other case studies */
.landing .v16-brand .fbp-hero {
  padding: clamp(140px, 14vw, 180px) 0 clamp(64px, 8vw, 96px); text-align: center;
  background:
    radial-gradient(ellipse 60% 50% at 50% -8%, rgba(43, 89, 255, 0.38), rgba(43, 89, 255, 0) 70%),
    radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px) 0 0 / 22px 22px,
    #0b0b0c;
}
.landing .v16-brand .fbp-hero ::selection { background: #2b59ff; color: #ffffff; }
.landing .v16-brand .fbp-hero .fbp-lockup { display: inline-flex; align-items: center; gap: 18px; }
.landing .v16-brand .fbp-hero .fbp-lockup-logo { display: block; height: 42px; width: auto; }
.landing .v16-brand .fbp-hero .fbp-lockup-partner { display: block; height: 46px; width: auto; border-radius: 8px; }
.landing .v16-brand .fbp .fbp-x { color: #8a8c93; font-size: 16px; }
.landing .v16-brand .fbp-hero .fbp-hero-eyebrow { margin-top: clamp(44px, 6vw, 72px); font-family: 'Geist Mono', ui-monospace, monospace; font-size: clamp(13px, 1.2vw, 16px);
  font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: #7c98ff; }
.landing .v16-brand .fbp-hero h1 { margin: 22px auto 0; color: #ffffff; line-height: 1; letter-spacing: -0.035em !important; }
.landing .v16-brand .fbp-hero h1 > span { display: block; }
.landing .v16-brand .fbp-hero .lt { font-weight: 300; }
.landing .v16-brand .fbp-hero .it { font-weight: 300; font-style: italic; }
.landing .v16-brand .fbp-hero .fbp-h1-a { font-size: clamp(32px, 4.2vw, 56px); font-weight: 700; }
.landing .v16-brand .fbp-hero .fbp-h1-b { margin: 8px 0 6px; font-size: clamp(36px, 5.4vw, 78px); font-weight: 700; line-height: 1.02; letter-spacing: -0.045em;
  color: #5b7cff; text-shadow: 0 0 40px rgba(43, 89, 255, 0.45); }
.landing .v16-brand .fbp-hero .fbp-h1-c { font-size: clamp(24px, 3.2vw, 44px); font-weight: 700; letter-spacing: -0.03em; }
.landing .v16-brand .fbp-hero .fbp-lede { margin: 28px auto 0; max-width: 820px; font-size: clamp(17px, 1.7vw, 21px); line-height: 1.5; color: #b4b4bc; }
.landing .v16-brand .fbp-hero .fbp-hero-stats { margin: 48px auto 0; display: flex; justify-content: center; flex-wrap: wrap; gap: 14px; }
.landing .v16-brand .fbp-hero .fbp-hero-stat { min-width: 220px; max-width: 300px; padding: 22px 28px; border-radius: 16px; text-align: center; background: #111114; border: 1px solid rgba(255, 255, 255, 0.08); }
.landing .v16-brand .fbp-hero .fbp-hero-stat:first-child { border-color: rgba(43, 89, 255, 0.55); box-shadow: 0 0 30px -12px rgba(43, 89, 255, 0.6); }
.landing .v16-brand .fbp-hero .fbp-hero-stat .v { font-family: 'Geist Mono', ui-monospace, monospace; font-size: clamp(30px, 3vw, 40px); font-weight: 500; letter-spacing: -0.02em; line-height: 1.1; color: #ffffff; }
.landing .v16-brand .fbp-hero .fbp-hero-stat:first-child .v { color: #7c98ff; }
.landing .v16-brand .fbp-hero .fbp-hero-stat:last-child .v { color: #2ec27e; }
.landing .v16-brand .fbp-hero .fbp-hero-stat .l { margin-top: 10px; font-size: 16px; line-height: 1.45; color: #b4b4bc; }
.landing .v16-brand .fbp-hero .fbp-video { max-width: 880px; margin: clamp(36px, 5vw, 56px) auto 0; }
.landing .v16-brand .fbp-hero .fbp-video figcaption { color: rgba(255,255,255,.6); }

/* About */
.fbp .fbp-about { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 56px); align-items: center; }
.fbp .fbp-about-logo { display: block; height: 44px; width: auto; margin-bottom: 20px; border-radius: 8px; }
.fbp .fbp-slogan { margin-top: 24px; padding: 18px 22px; border-radius: 16px; background: var(--fbp-yellow-soft); border-left: 4px solid var(--fbp-yellow); }
.fbp .fbp-slogan .fbp-k { color: #8A6A00; }
.fbp .fbp-slogan q { display: block; margin-top: 8px; font-size: 17px; font-style: italic; line-height: 1.5; color: var(--ink); quotes: none; }
.fbp .fbp-slogan p { margin: 6px 0 0; font-size: 14.5px; color: var(--ink-3); }
.fbp .fbp-lines { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
.fbp .fbp-about .fbp-photo { aspect-ratio: 690 / 390; background: #F6C52B; }
.fbp .fbp-facts { margin-top: 16px; }
.fbp .fbp-facts .fbp-card { padding: 16px 18px; }
.fbp .fbp-facts .fbp-v { font-size: clamp(26px, 2.6vw, 34px); margin-top: 8px; }
.fbp .fbp-facts .fbp-n { margin-top: 4px; font-size: 13px; }

/* Opportunity */
.fbp .fbp-opp { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 56px); align-items: center; }
.fbp .fbp-opp .fbp-photo { aspect-ratio: 798 / 375; }
.fbp .fbp-rows { display: grid; gap: 12px; margin-top: 26px; }
.fbp .fbp-row { display: grid; grid-template-columns: 120px 1fr; align-items: center; gap: 14px; padding: 16px 20px; border-radius: 14px; background: #fff; border: 1px solid var(--line); font-size: 16px; color: var(--ink); }
.fbp .fbp-row b { font-family: var(--f-display); font-size: 24px; font-weight: 700; letter-spacing: -0.02em; color: var(--fbp-blue); }

/* Rule */
.fbp .fbp-rule { max-width: 980px; margin: 40px auto 0; display: grid; gap: 16px; }
.fbp .fbp-rule .fbp-card h3 { margin: 12px 0 6px; font-size: 22px; font-weight: 700; color: #fff; }
.fbp .fbp-rule .fbp-card p { margin: 0; font-size: 15.5px; line-height: 1.6; color: #A9AFBF; }

/* First week (animated on view) */
.fbp .fbp-week-box { max-width: 1040px; margin: 44px auto 0; padding: clamp(20px, 3vw, 36px); border-radius: 20px; border: 1px solid #DDE3F2;
  background-color: #F7F9FD; background-image: linear-gradient(rgba(43,89,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(43,89,255,.05) 1px, transparent 1px); background-size: 28px 28px; }
.fbp .fbp-week-grid { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(20px, 3vw, 40px); align-items: start; }
.fbp .fbp-phone { border-radius: 24px; background: #fff; overflow: hidden; box-shadow: 0 24px 50px -30px rgba(20,30,80,.5); color: #0B0B0C; }
.fbp .fbp-phone-top { display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-bottom: 1px solid #EEF0F4; font-size: 14.5px; font-weight: 700; }
.fbp .fbp-phone-top i { width: 26px; height: 26px; border-radius: 50%; background: var(--fbp-blue); }
.fbp .fbp-wa { padding: 14px; display: grid; gap: 9px; background: #EFE9E1; min-height: 320px; align-content: start; }
.fbp .fbp-msg { max-width: 86%; padding: 9px 12px; border-radius: 10px; font-size: 13.5px; line-height: 1.4; color: #111; background: #fff; box-shadow: 0 1px 1px rgba(0,0,0,.06); }
.fbp .fbp-msg.out { justify-self: end; background: #D9FDD3; }
.fbp .fbp-msg-btn { display: block; margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(0,0,0,.08); text-align: center; font-weight: 600; color: #0A84D6; }
.fbp .fbp-bars { display: grid; gap: 20px; }
.fbp .fbp-bar-top { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-size: 15.5px; font-weight: 600; color: var(--ink); }
.fbp .fbp-bar-top b { font-family: var(--f-mono); font-size: clamp(22px, 2.4vw, 30px); font-weight: 500; color: var(--ink); }
.fbp .fbp-bar-top b.g { color: var(--fbp-green); }
.fbp .fbp-track { margin-top: 8px; height: 14px; border-radius: 8px; background: #E5E8F0; overflow: hidden; }
.fbp .fbp-fill { height: 100%; border-radius: 8px; background: var(--fbp-blue); transform-origin: left; }
.fbp .fbp-bar:nth-child(2) .fbp-fill { background: #7C98FF; } .fbp .fbp-bar:nth-child(3) .fbp-fill { background: #D4A600; } .fbp .fbp-bar:nth-child(4) .fbp-fill { background: #2FBF77; }
.fbp .fbp-chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 26px; }
.fbp .fbp-chip { padding: 6px 12px; border-radius: 6px; font-family: var(--f-mono); font-size: 12.5px; }
.fbp .fbp-chip.red { background: var(--fbp-red-soft); color: #C0362A; } .fbp .fbp-chip.green { background: var(--fbp-green-soft); color: var(--fbp-green); }
.fbp .fbp-week-foot { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 22px; font-size: 13px; color: #5A5C64; }
.fbp .fbp-week-foot img { height: 22px; width: auto; filter: brightness(0); }
.fbp .fbp-week-note { margin-top: 12px; text-align: center; font-family: var(--f-mono); font-size: 11px; color: #8A8C93; }

/* Four parts */
.fbp .fbp-parts { margin-top: 44px; }
.fbp .fbp-part { display: flex; flex-direction: column; }
.fbp .fbp-part-top { display: flex; justify-content: space-between; align-items: center; font-family: var(--f-mono); font-size: 12px; color: #9097A8; }
.fbp .fbp-live { padding: 3px 8px; border-radius: 5px; background: rgba(47,191,119,.14); color: #3DD68C; font-size: 10.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
.fbp .fbp-part.later .fbp-live { background: rgba(246,197,43,.14); color: var(--fbp-yellow); }
.fbp .fbp-part h3 { margin: 16px 0 8px; font-size: 19px; font-weight: 700; line-height: 1.3; color: #fff; }
.fbp .fbp-part p { margin: 0; font-size: 14.5px; line-height: 1.55; color: #A9AFBF; flex: 1; }
.fbp .fbp-part-foot { margin-top: 16px; font-family: var(--f-mono); font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: #8EA4FF; }
.fbp .fbp-part.later .fbp-part-foot { color: #9097A8; }
.fbp .fbp-part.later { border-style: dashed; }

/* Steps */
.fbp .fbp-steps { margin-top: 44px; counter-reset: s; }
.fbp .fbp-step { position: relative; }
.fbp .fbp-step-ic { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; background: var(--fbp-blue-soft); }
.fbp .fbp-step-ic svg { width: 22px; height: 22px; }
.fbp .fbp-step:nth-child(2) .fbp-step-ic { background: var(--fbp-yellow-soft); } .fbp .fbp-step:nth-child(3) .fbp-step-ic { background: #F2ECFF; } .fbp .fbp-step:nth-child(4) .fbp-step-ic { background: var(--fbp-green-soft); }
.fbp .fbp-step .fbp-k { margin-top: 16px; color: var(--fbp-blue); }
.fbp .fbp-step h3 { margin: 8px 0 6px; font-size: 18px; font-weight: 700; color: var(--ink); }
.fbp .fbp-step p { margin: 0; font-size: 14.5px; line-height: 1.55; color: var(--ink-3); }
.fbp .fbp-step:not(:last-child)::after { content: '→'; position: absolute; right: -14px; top: 50%; transform: translateY(-50%); font-size: 18px; color: #9AA6D6; }

/* MCP */
.fbp .fbp-mcp { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(28px, 4vw, 56px); align-items: center; }
.fbp .fbp-mcp .fbp-quote { margin-top: 24px; }
.fbp .fbp-board { border-radius: 18px; padding: 18px; background: #0F1014; border: 1px solid #3B5BFF; box-shadow: 0 0 50px -14px rgba(59,91,255,.55); color: #F2F4FA; }
.fbp .fbp-board-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; font-size: 14.5px; font-weight: 700; color: #fff; }
.fbp .fbp-board-badge { padding: 3px 8px; border-radius: 5px; background: rgba(47,191,119,.14); color: #3DD68C; font-family: var(--f-mono); font-size: 10.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
.fbp .fbp-cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 16px; }
.fbp .fbp-col { padding: 10px; border-radius: 12px; background: #17181D; border: 1px solid #26272E; }
.fbp .fbp-col-h { display: flex; justify-content: space-between; font-family: var(--f-mono); font-size: 11px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #9097A8; }
.fbp .fbp-col-h b { color: #fff; }
.fbp .fbp-col:nth-child(1) .fbp-col-h b { color: #8EA4FF; } .fbp .fbp-col:nth-child(2) .fbp-col-h b { color: var(--fbp-yellow); } .fbp .fbp-col:nth-child(3) .fbp-col-h b { color: #3DD68C; }
.fbp .fbp-tile { margin-top: 8px; padding: 9px 10px; border-radius: 8px; background: #21232A; font-size: 12.5px; line-height: 1.35; color: #fff; }
.fbp .fbp-tile span { display: block; margin-top: 3px; font-size: 11.5px; color: #A9AFBF; }
.fbp .fbp-board-note { margin-top: 12px; font-family: var(--f-mono); font-size: 11px; color: #9AA0AE; text-align: right; }

/* Numbers */
.fbp .fbp-nums { margin-top: 44px; }
.fbp .fbp-nums .fbp-k { color: var(--fbp-blue); }
.fbp .fbp-nums .green .fbp-k { color: var(--fbp-green); } .fbp .fbp-nums .yellow .fbp-k { color: #8A6A00; }
.fbp .fbp-nums p { margin: 10px 0 0; font-size: 17px; line-height: 1.5; color: var(--ink); }

/* Results */
.fbp .fbp-ba { margin-top: 44px; padding: clamp(20px, 3vw, 32px); }
.fbp .fbp-ba-table { width: 100%; border-collapse: collapse; }
.fbp .fbp-ba-table th { padding: 0 12px 12px 0; text-align: left; font-family: var(--f-mono); font-size: 11.5px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: #9097A8; }
.fbp .fbp-ba-table td { padding: 15px 12px 15px 0; border-top: 1px solid #2A2C34; font-size: 15.5px; color: #F2F4FA; }
.fbp .fbp-ba-table td.b { color: #A9AFBF; } .fbp .fbp-ba-table td.a { color: #3DD68C; }
.fbp .fbp-sofar { margin-top: clamp(56px, 7vw, 88px); }
.fbp .fbp-res-quote { max-width: 760px; margin: 32px auto 0; }
.fbp .fbp-res .fbp-grid-4 { margin-top: 32px; }
.fbp .fbp-res-note { margin-top: 20px; font-size: 14px; color: #A9AFBF; }

/* Next */
.fbp .fbp-next { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 12px; margin-top: 22px; }
.fbp .fbp-next span { display: inline-flex; align-items: center; gap: 10px; padding: 12px 18px; border-radius: 12px; background: var(--fbp-blue-soft); font-size: 16px; font-weight: 600; color: var(--ink); }
.fbp .fbp-next span::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--fbp-blue); }

/* Why + CTA */
.fbp .fbp-why { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 48px); align-items: center; }
.fbp .fbp-why .fbp-grid-2 { margin-top: 18px; }
.fbp .fbp-why .fbp-grid-2 .fbp-card:nth-child(3) .fbp-v { color: var(--fbp-yellow); }
.fbp .fbp-why .fbp-grid-2 .fbp-card:nth-child(4) .fbp-v { color: #3DD68C; font-size: clamp(26px, 3vw, 36px); }
.fbp .fbp-why-p { margin: 18px 0 0; font-size: 14.5px; color: #A9AFBF; }
.fbp .fbp-cta-card { --ink: #0B0B0C; --ink-2: #2A2C33; --ink-3: #5A5C64; --ink-4: #8A8C93; padding: clamp(26px, 3.4vw, 40px); border-radius: 22px; background: #fff; color: var(--ink); }
.landing .fbp-cta-card .fbp-cta-logo { display: block; height: 30px; width: auto; filter: brightness(0); }
.landing .fbp-cta-card .fbp-cta-btns .btn:not(.btn-primary) { color: #0B0B0C; background: #fff; border: 1px solid #D9DAD6; }
.landing .fbp-cta-card .fbp-cta-btns .btn:not(.btn-primary):hover { border-color: #0B0B0C; }
.landing .fbp-cta-card h2 { margin: 20px 0 12px; font-family: var(--f-display); font-weight: 700; font-size: clamp(24px, 2.6vw, 32px); line-height: 1.2; letter-spacing: -0.02em; color: var(--ink); max-width: none; }
.fbp .fbp-cta-card p { margin: 0; font-size: 15.5px; line-height: 1.6; color: var(--ink-3); }
.fbp .fbp-cta-btns { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }
.landing .fbp-cta-card .fbp-cta-foot { margin-top: 16px; font-family: var(--f-mono); font-size: 11.5px; color: #5A5C64; }
.landing .fbp-back { display: inline-block; margin-top: 18px; font-size: 14px; font-weight: 600; color: var(--fbp-blue); }

/* Animations: run once when the block scrolls into view
   (site RevealOnScroll adds .show to .reveal blocks). */
@keyframes fbp-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes fbp-pop { from { opacity: 0; transform: translateY(12px) scale(.94); } to { opacity: 1; transform: none; } }
@keyframes fbp-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.fbp .fbp-week-box.show .fbp-msg { animation: fbp-pop .4s cubic-bezier(.2,.8,.2,1) both; }
.fbp .fbp-week-box.show .fbp-msg:nth-child(1) { animation-delay: .2s; } .fbp .fbp-week-box.show .fbp-msg:nth-child(2) { animation-delay: .7s; }
.fbp .fbp-week-box.show .fbp-msg:nth-child(3) { animation-delay: 1.1s; } .fbp .fbp-week-box.show .fbp-msg:nth-child(4) { animation-delay: 1.5s; }
.fbp .fbp-week-box.show .fbp-fill { animation: fbp-grow 1.1s cubic-bezier(.45,.05,.3,1) both; }
.fbp .fbp-week-box.show .fbp-bar:nth-child(1) .fbp-fill { animation-delay: .3s; } .fbp .fbp-week-box.show .fbp-bar:nth-child(2) .fbp-fill { animation-delay: .8s; }
.fbp .fbp-week-box.show .fbp-bar:nth-child(3) .fbp-fill { animation-delay: 1.3s; } .fbp .fbp-week-box.show .fbp-bar:nth-child(4) .fbp-fill { animation-delay: 1.8s; }
.fbp .fbp-week-box.show .fbp-chip { animation: fbp-in .45s ease-out 2.4s both; }
.fbp .fbp-board.show .fbp-tile { animation: fbp-pop .4s cubic-bezier(.2,.8,.2,1) both; }
.fbp .fbp-board.show .fbp-col:nth-child(1) .fbp-tile { animation-delay: .3s; } .fbp .fbp-board.show .fbp-col:nth-child(2) .fbp-tile { animation-delay: .8s; }
.fbp .fbp-board.show .fbp-col:nth-child(3) .fbp-tile { animation-delay: 1.3s; }
@media (prefers-reduced-motion: reduce) {
  .fbp .fbp-week-box.show *, .fbp .fbp-board.show * { animation: none !important; }
}

@media (max-width: 1024px) {
  .fbp .fbp-grid-4 { grid-template-columns: 1fr 1fr; }
  .fbp .fbp-step:not(:last-child)::after { display: none; }
}
@media (max-width: 860px) {
  .fbp .fbp-about, .fbp .fbp-opp, .fbp .fbp-mcp, .fbp .fbp-why, .fbp .fbp-week-grid { grid-template-columns: 1fr; }
  .fbp .fbp-grid-3 { grid-template-columns: 1fr; }
  .fbp .fbp-facts.fbp-grid-3 { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 560px) {
  .landing .v16-brand .fbp-hero .fbp-lockup { gap: 10px; }
  .landing .v16-brand .fbp-hero .fbp-lockup-logo { height: 30px; }
  .landing .v16-brand .fbp-hero .fbp-lockup-partner { height: 34px; }
  .landing .v16-brand .fbp-hero .fbp-hero-stat { min-width: 0; max-width: none; width: 100%; }
  .fbp .fbp-grid-2, .fbp .fbp-grid-4 { grid-template-columns: 1fr; }
  .fbp .fbp-facts.fbp-grid-3 { grid-template-columns: 1fr 1fr; }
  .fbp .fbp-row { grid-template-columns: 1fr; gap: 2px; }
  .fbp .fbp-cols { grid-template-columns: 1fr; }
  .fbp .fbp-ba-table td, .fbp .fbp-ba-table th { font-size: 13.5px; }
}
`

/* Small line icons for the four steps (brand: simple strokes, no emoji). */
const IconSend = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#2B59FF" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M3 11l18-8-8 18-2-8-8-2z" /></svg>
)
const IconTap = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#A97F00" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5z" /></svg>
)
const IconCal = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#7B4FD6" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
)
const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#1E9E62" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
)

function Quote({ q }: { q: FbPneuQuote }) {
  return (
    <figure className="fbp-quote">
      <blockquote lang="pt-BR">{q.quote}</blockquote>
      {q.translation && <p className="tr">{q.translation}</p>}
      <figcaption className="by">{q.by}</figcaption>
    </figure>
  )
}

export default async function FbPneuCaseStudyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = getFbPneuContent(locale)

  const prefix = locale === 'en' ? '' : `/${locale}`
  const homeUrl = `${SITE_URL}${locale === 'en' ? '/' : `/${locale}`}`
  const hubUrl = `${SITE_URL}${prefix}/case-studies`
  const pageUrl = `${SITE_URL}${prefix}${SLUG}`
  const headline = fbPneuHeadline(t)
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
      name: 'FB Pneu',
      url: 'https://fbpneu.com',
      foundingDate: '2016',
      address: { '@type': 'PostalAddress', addressLocality: 'Canelinha', addressRegion: 'SC', addressCountry: 'BR' },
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
    uploadDate: '2026-12-02T01:48:32-08:00',
    duration: 'PT1M53S',
    // A YouTube watch page is not a media file, so no contentUrl; embedUrl is the player.
    embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
    publisher: eazybeOrg,
  }

  const factTones = ['dark', '', 'yellow', 'green', '', 'blue']
  const factValTones = ['', '', '', 'green', '', 'blue']
  const lineTones = ['yellow', '', '', 'green']
  const partTones = ['g-blue', 'g-blue', 'g-green', 'later']
  const numTones = ['blue', 'green', 'yellow']
  const resTones = ['g-blue', 'g-yellow', 'g-green', '']
  const resValTones = ['blue', 'yellow', 'green', '']
  const stepIcons = [<IconSend key="s" />, <IconTap key="t" />, <IconCal key="c" />, <IconCheck key="k" />]
  const maxBar = Math.max(...t.week.bars.map((b) => b.value))

  return (
    <div className="fbp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* 1. Hero: deck cover on the brand dark hero. */}
      <section className="fbp-hero">
        <div className="container">
          <div className="fbp-lockup" aria-label="Eazybe and FB Pneu">
            <img className="fbp-lockup-logo" src="/logo-small.png" alt="Eazybe" width={274} height={64} fetchPriority="high" />
            <span className="fbp-x" aria-hidden="true">×</span>
            <img className="fbp-lockup-partner" src={`${IMG}/fbpneu-logo.webp`} alt="FB Pneu" width={256} height={68} />
          </div>
          <div className="fbp-hero-eyebrow">{t.hero.eyebrow}</div>
          <h1>
            <span className="fbp-h1-a">{t.hero.h1Pre && <><span className="lt">{t.hero.h1Pre}</span>{' '}</>}{t.hero.h1Company}</span>
            <span className="fbp-h1-b">{t.hero.h1Highlight}</span>
            <span className="fbp-h1-c"><span className="it">{t.hero.h1Tail}</span>{t.hero.h1Bold && <>{' '}{t.hero.h1Bold}</>}</span>
          </h1>
          <p className="fbp-lede">{t.hero.subtitle}</p>
          <div className="fbp-hero-stats">
            {t.hero.stats.map((s) => (
              <div key={s.label} className="fbp-hero-stat">
                <div className="v">{s.value}</div>
                <div className="l">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="fbp-video">
            <VideoEmbedBlock data={{ platform: 'youtube', videoId: VIDEO_ID, title: VIDEO_TITLE }} />
          </div>
        </div>
      </section>

      {/* 2. About the customer */}
      <section className="fbp-sec">
        <div className="container">
          <div className="fbp-about">
            <div>
              <img className="fbp-about-logo" src={`${IMG}/fbpneu-logo.webp`} alt="" width={256} height={68} loading="lazy" />
              <div className="fbp-tag">{t.about.tag}</div>
              <h2 className="fbp-h2">{t.about.h2Lead} <span className="fbp-hl">{t.about.h2Highlight}</span></h2>
              <p className="fbp-body">
                {t.about.bodyPre}<b>{t.about.bodyBold}</b>{t.about.bodyMid}<b>{t.about.bodyBold2}</b>{t.about.bodyMid2}<b>{t.about.bodyBold3}</b>{t.about.bodyEnd}
              </p>
              <div className="fbp-slogan">
                <div className="fbp-k">{t.about.sloganLabel}</div>
                <q lang="pt-BR">{t.about.slogan}</q>
                {t.about.sloganTranslation && <p>{t.about.sloganTranslation}</p>}
              </div>
              <div className="fbp-lines">
                {t.about.lines.map((l, i) => <span key={l} className={`fbp-pill ${lineTones[i]}`}>{l}</span>)}
              </div>
            </div>
            <div>
              <div className="fbp-photo">
                <img src={`${IMG}/fbpneu-tyres.webp`} alt={t.about.photoAlt} width={690} height={390} loading="lazy" />
              </div>
              <div className="fbp-grid-3 fbp-facts">
                {t.about.facts.map((f, i) => (
                  <div key={f.label} className={`fbp-card ${factTones[i]}`}>
                    <div className="fbp-k">{f.label}</div>
                    <div className={`fbp-v ${factValTones[i]}`}>{f.value}</div>
                    {f.note && <div className="fbp-n">{f.note}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="fbp-src">{t.about.source}</div>
        </div>
      </section>

      {/* 3. The opportunity */}
      <section className="fbp-sec alt">
        <div className="container">
          <div className="fbp-opp">
            <div className="fbp-photo">
              <img src={`${IMG}/fbpneu-tyre-fit.webp`} alt={t.opportunity.photoAlt} width={798} height={375} loading="lazy" />
            </div>
            <div>
              <div className="fbp-tag">{t.opportunity.tag}</div>
              <h2 className="fbp-h2">{t.opportunity.h2Lead}<br /><span className="fbp-hl">{t.opportunity.h2Highlight}</span></h2>
              <p className="fbp-body">{t.opportunity.body}</p>
              <div className="fbp-rows">
                {t.opportunity.rows.map((r) => (
                  <div key={r.value} className="fbp-row"><b>{r.value}</b><span>{r.text}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. The one rule */}
      <section className="fbp-sec dark">
        <div className="container">
          <div className="fbp-center">
            <div className="fbp-tag">{t.rule.tag}</div>
            <h2 className="fbp-h2">{t.rule.h2Lead} <span className="fbp-hl">{t.rule.h2Highlight}</span></h2>
          </div>
          <div className="fbp-rule">
            {/* Customer quotes wait for FB Pneu's approval (see quotesApproved). */}
            {t.quotesApproved && <Quote q={t.rule.quote} />}
            <div className="fbp-grid-2">
              {t.rule.cards.map((c, i) => (
                <div key={c.label} className={`fbp-card ${i === 0 ? 'g-yellow' : 'g-blue'}`}>
                  <div className="fbp-k">{c.label}</div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. The first week (animated) */}
      <section className="fbp-sec">
        <div className="container">
          <div className="fbp-center">
            <div className="fbp-tag">{t.week.tag}</div>
            <h2 className="fbp-h2">{t.week.h2Lead} <span className="fbp-hl">{t.week.h2Highlight}</span></h2>
            <p className="fbp-sub">{t.week.subtitle}</p>
          </div>
          <div className="fbp-week-box reveal">
            <div className="fbp-week-grid">
              <div className="fbp-phone">
                <div className="fbp-phone-top"><i aria-hidden="true" />{t.week.chatTitle}</div>
                <div className="fbp-wa" lang="pt-BR">
                  {FBPNEU_CHAT.map((m, i) => (
                    <div key={i} className={`fbp-msg ${m.dir}`}>
                      {m.text}
                      {'button' in m && <span className="fbp-msg-btn">{m.button}</span>}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="fbp-tag">{t.week.panelTag}</div>
                <div className="fbp-bars" style={{ marginTop: 18 }}>
                  {t.week.bars.map((b, i) => (
                    <div key={b.label} className="fbp-bar">
                      <div className="fbp-bar-top">{b.label}<b className={i === t.week.bars.length - 1 ? 'g' : undefined}>{b.value}</b></div>
                      <div className="fbp-track"><div className="fbp-fill" style={{ width: `${Math.max(3, (b.value / maxBar) * 100)}%` }} /></div>
                    </div>
                  ))}
                </div>
                <div className="fbp-chips">
                  <span className="fbp-chip red">{t.week.optOut}</span>
                  <span className="fbp-chip green">{t.week.oneWeek} ✓</span>
                </div>
              </div>
            </div>
            <div className="fbp-week-foot">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <img src="/logo-small.png" alt="Eazybe" width={274} height={64} loading="lazy" /> × FB Pneu
              </span>
            </div>
          </div>
          <div className="fbp-week-note">{t.week.note}</div>
        </div>
      </section>

      {/* 6. Four parts, one connected flow */}
      <section className="fbp-sec dark">
        <div className="container">
          <div className="fbp-center">
            <div className="fbp-tag">{t.parts.tag}</div>
            <h2 className="fbp-h2">{t.parts.h2Lead} <span className="fbp-hl">{t.parts.h2Highlight}</span></h2>
          </div>
          <div className="fbp-grid-4 fbp-parts">
            {t.parts.items.map((p, i) => (
              <div key={p.num} className={`fbp-card fbp-part ${partTones[i]}`}>
                <div className="fbp-part-top"><span>{p.num}</span><span className="fbp-live">{p.status}</span></div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <div className="fbp-part-foot">{p.foot}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. One message, three people, one hire */}
      <section className="fbp-sec alt">
        <div className="container">
          <div className="fbp-center">
            <div className="fbp-tag">{t.steps.tag}</div>
            <h2 className="fbp-h2">{t.steps.h2Lead} <span className="fbp-hl">{t.steps.h2Highlight}</span></h2>
          </div>
          <ol className="fbp-grid-4 fbp-steps" style={{ listStyle: 'none', padding: 0 }}>
            {t.steps.items.map((s, i) => (
              <li key={s.who} className="fbp-card fbp-step">
                <div className="fbp-step-ic">{stepIcons[i]}</div>
                <div className="fbp-k">{s.who}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. Eazybe MCP: their own CRM */}
      <section className="fbp-sec">
        <div className="container">
          <div className="fbp-mcp">
            <div>
              <div className="fbp-tag">{t.mcp.tag}</div>
              <h2 className="fbp-h2">{t.mcp.h2Lead}<br /><span className="fbp-hl">{t.mcp.h2Highlight}</span></h2>
              <p className="fbp-body">{t.mcp.body1Pre}<b>{t.mcp.body1Bold}</b>{t.mcp.body1Mid}<b>{t.mcp.body1Bold2}</b>{t.mcp.body1End}</p>
              <p className="fbp-body">{t.mcp.body2}</p>
              {t.quotesApproved && <Quote q={t.mcp.quote} />}
            </div>
            <div>
              <div className="fbp-board reveal">
                <div className="fbp-board-top">{t.mcp.boardTitle}<span className="fbp-board-badge">{t.mcp.boardBadge}</span></div>
                <div className="fbp-cols">
                  {t.mcp.columns.map((c) => (
                    <div key={c.name} className="fbp-col">
                      <div className="fbp-col-h">{c.name}<b>{c.total}</b></div>
                      {c.cards.map((card) => (
                        <div key={card.title} className="fbp-tile">{card.title}<span>{card.meta}</span></div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div className="fbp-board-note">{t.mcp.boardNote}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. What the numbers say */}
      <section className="fbp-sec alt">
        <div className="container">
          <div className="fbp-center">
            <div className="fbp-tag">{t.numbers.tag}</div>
            <h2 className="fbp-h2">{t.numbers.h2Lead} <span className="fbp-hl">{t.numbers.h2Highlight}</span></h2>
          </div>
          <div className="fbp-grid-3 fbp-nums">
            {t.numbers.cards.map((c, i) => (
              <div key={c.label} className={`fbp-card ${numTones[i]}`}>
                <div className="fbp-k">{c.label}</div>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Before / after + results so far */}
      <section className="fbp-sec dark fbp-res">
        <div className="container">
          <div className="fbp-center">
            <div className="fbp-tag">{t.results.tag}</div>
            <h2 className="fbp-h2">{t.results.h2Lead} <span className="fbp-hl">{t.results.h2Highlight}</span></h2>
          </div>
          <div className="fbp-card fbp-ba">
            <table className="fbp-ba-table">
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
          <div className="fbp-center fbp-sofar">
            <h2 className="fbp-h2">{t.results.soFarLead} <span className="fbp-hl">{t.results.soFarHighlight}</span></h2>
          </div>
          {t.quotesApproved && <div className="fbp-res-quote"><Quote q={t.results.quote} /></div>}
          <div className="fbp-grid-4">
            {t.results.stats.map((s, i) => (
              <div key={s.label} className={`fbp-card ${resTones[i]}`}>
                <div className="fbp-k">{s.label}</div>
                <div className={`fbp-v ${resValTones[i]}`}>{s.value}</div>
                <div className="fbp-n">{s.note}</div>
              </div>
            ))}
          </div>
          <p className="fbp-res-note fbp-center">{t.results.note}</p>
        </div>
      </section>

      {/* 11. Next for FB Pneu */}
      <section className="fbp-sec">
        <div className="container fbp-center">
          <div className="fbp-tag">{t.why.nextLabel}</div>
          <div className="fbp-next">
            {t.why.next.map((n) => <span key={n}>{n}</span>)}
          </div>
        </div>
      </section>

      {/* 12. Why Eazybe + CTA */}
      <section className="fbp-sec dark">
        <div className="container">
          <div className="fbp-why">
            <div>
              <div className="fbp-tag">{t.why.tag}</div>
              <div className="fbp-grid-2">
                {t.why.stats.map((s, i) => (
                  <div key={s.label} className={`fbp-card ${['g-blue', '', 'g-yellow', 'g-green'][i]}`}>
                    <div className="fbp-v" style={{ marginTop: 0 }}>{s.value}</div>
                    <div className="fbp-n">{s.label}</div>
                  </div>
                ))}
              </div>
              <p className="fbp-why-p">{t.why.partners}</p>
            </div>
            <div className="fbp-cta-card">
              <img className="fbp-cta-logo" src="/logo-small.png" alt="Eazybe" width={274} height={64} loading="lazy" />
              <h2>{t.finalCta.h2}</h2>
              <p>{t.finalCta.body}</p>
              <div className="fbp-cta-btns">
                <a href={pricingHref} className="btn btn-primary btn-lg">{t.finalCta.primary}</a>
                <a href={demoHref} className="btn btn-lg">{t.finalCta.secondary}</a>
              </div>
              <div className="fbp-cta-foot">{t.finalCta.footnote}</div>
              <a className="fbp-back" href={`${prefix}/case-studies`}>← {t.finalCta.backToHub}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
