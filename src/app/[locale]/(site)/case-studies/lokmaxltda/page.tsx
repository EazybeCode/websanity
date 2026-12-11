import type { Metadata } from 'next'
import { Fragment } from 'react'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { getAlternates } from '@/lib/seo-helpers'
import { getLokmaxContent, lokmaxHeadline, LOKMAX_BENEFIT_CHAT, LOKMAX_FIELD_CHAT, LOKMAX_INBOX_CHAT } from '@/data/case-study-lokmax'
import { pageDates, withPageDates, getSanityDocDates } from '@/lib/page-dates'
import { getCaseStudy } from '@/lib/sanity-queries'
import { VideoEmbedBlock } from '@/components/blog/VideoEmbedBlock'

// The page design and copy live in code (src/data/case-study-lokmax.ts), from the
// 10-page Lokmax deck (Dec 2026). A PUBLISHED caseStudy doc with this slug
// (Sanity 'Case Studies') supplies the SEO fields and the /case-studies hub card;
// its body is no longer rendered. Re-render at most once a minute so Studio
// publishes go live on their own. Same setup as FB Pneu / Jet HR.
export const revalidate = 60

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

const SLUG = '/case-studies/lokmaxltda'
const SANITY_SLUG = 'lokmaxltda'
const SITE_URL = 'https://eazybe.com'
const IMG = '/case-studies/lokmax'
// Customer story video on the Eazybe YouTube channel (same video on all locales).
const VIDEO_ID = 'sweM9um-_xA'
const VIDEO_TITLE = 'How a Brazilian Rental Company Grew Renewals 34% With WhatsApp + HubSpot | Lokmax x Eazybe'
const VIDEO_THUMB = `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`
// Share image: the video thumbnail (1280x720), same as FB Pneu and Jet HR.
const SHARE_IMG = VIDEO_THUMB
const HTML_LANG: Record<string, string> = { en: 'en', br: 'pt-BR', es: 'es', tr: 'tr' }

async function baseMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = getLokmaxContent(locale)
  const doc = await getCaseStudy(SANITY_SLUG, locale).catch(() => null)
  const title: string = doc?.metaTitle || t.meta.title
  const ogTitle = doc?.ogTitle || title.replace(' | Eazybe', '').replace(' - Eazybe', '')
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
      images: [{ url: SHARE_IMG, width: 1280, height: 720, alt: 'Lokmax × Eazybe: every WhatsApp chat synced to HubSpot' }],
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

// Every rule is scoped under .lkx (landing-v3.css sets `color: inherit` on
// .landing p/span/div, which beats single-class colour rules).
const CSS = `
.lkx { --lkx-blue: #2B59FF; --lkx-blue-soft: #EAF0FF; --lkx-yellow: #F6C52B; --lkx-yellow-soft: #FFF4D1;
  --lkx-green: #1E9E62; --lkx-green-soft: #E6F5EC; --lkx-red: #F0533F; --lkx-red-soft: #FFE3DF;
  --lkx-dark: #111216; --lkx-dark-2: #17181D; --lkx-dark-line: #26272E; }
.lkx .lkx-sec { padding: clamp(64px, 8vw, 104px) 0; background: #fff; }
.lkx .lkx-sec.alt { background: #F6F8FC; }
.lkx .lkx-sec.dark { background: radial-gradient(ellipse 70% 45% at 50% 0%, #1B2A78 0%, rgba(27,42,120,0) 70%), radial-gradient(rgba(255,255,255,.06) 1px, transparent 1px) 0 0 / 22px 22px, #0B0C0F; color: #F2F4FA; }
.landing .v16-brand .lkx-sec.dark ::selection { background: #2b59ff; color: #ffffff; }
.lkx .lkx-tag { font-family: var(--f-mono); font-size: 12.5px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--lkx-blue); }
.lkx .lkx-sec.dark .lkx-tag { color: #8EA4FF; }
.landing .lkx h2.lkx-h2 { font-family: var(--f-display); font-weight: 400; font-size: clamp(30px, 4vw, 50px); line-height: 1.1;
  letter-spacing: -0.025em; margin: 14px 0 0; color: var(--ink); max-width: none; }
.landing .lkx-sec.dark h2.lkx-h2 { color: #fff; }
.lkx .lkx-hl { color: var(--lkx-blue); }
.lkx .lkx-sec.dark .lkx-hl { color: #8EA4FF; }
.lkx .lkx-center { text-align: center; }
.lkx .lkx-sub { margin: 14px auto 0; max-width: 820px; font-size: 17px; line-height: 1.6; color: var(--ink-3); }
.lkx .lkx-sec.dark .lkx-sub { color: #A9AFBF; }
.lkx .lkx-body { margin: 18px 0 0; font-size: 17px; line-height: 1.7; color: var(--ink-3); }
.lkx .lkx-body b { color: var(--ink); }
.lkx .lkx-src { margin-top: 22px; font-family: var(--f-mono); font-size: 11.5px; color: #9AA0AE; }
.lkx .lkx-sec.dark .lkx-src { color: #6E7384; }

/* Cards */
.lkx .lkx-card { border-radius: 18px; padding: clamp(20px, 2.4vw, 28px); background: #fff; border: 1px solid var(--line); }
.lkx .lkx-card.blue { background: var(--lkx-blue-soft); border-color: transparent; }
.lkx .lkx-card.yellow { background: var(--lkx-yellow-soft); border-color: transparent; }
.lkx .lkx-card.green { background: var(--lkx-green-soft); border-color: transparent; }
.lkx .lkx-card.dark { background: var(--lkx-dark); border-color: var(--lkx-dark-line); color: #F2F4FA; }
.lkx .lkx-sec.dark .lkx-card { background: var(--lkx-dark-2); border-color: var(--lkx-dark-line); color: #F2F4FA; }
.lkx .lkx-sec.dark .lkx-card.g-blue { border-color: #3B5BFF; box-shadow: 0 0 30px -10px rgba(59,91,255,.6); }
.lkx .lkx-sec.dark .lkx-card.g-yellow { border-color: #E9B92A; box-shadow: 0 0 30px -10px rgba(246,197,43,.55); }
.lkx .lkx-sec.dark .lkx-card.g-green { border-color: #2FBF77; box-shadow: 0 0 30px -10px rgba(47,191,119,.55); }
.lkx .lkx-k { font-family: var(--f-mono); font-size: 11.5px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--ink-3); }
.lkx .lkx-card.dark .lkx-k, .lkx .lkx-sec.dark .lkx-k { color: #9097A8; }
.lkx .lkx-v { margin-top: 10px; font-family: var(--f-display); font-weight: 700; font-size: clamp(32px, 3.8vw, 48px); line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; color: var(--ink); }
.lkx .lkx-v.blue { color: var(--lkx-blue); } .lkx .lkx-v.green { color: var(--lkx-green); } .lkx .lkx-v.yellow { color: #C99A00; }
.lkx .lkx-card.dark .lkx-v, .lkx .lkx-sec.dark .lkx-v { color: #fff; }
.lkx .lkx-sec.dark .lkx-v.blue { color: #8EA4FF; } .lkx .lkx-sec.dark .lkx-v.green { color: #3DD68C; } .lkx .lkx-sec.dark .lkx-v.yellow { color: var(--lkx-yellow); }
.lkx .lkx-n { margin-top: 8px; font-size: 14.5px; line-height: 1.5; color: var(--ink-3); }
.lkx .lkx-card.dark .lkx-n, .lkx .lkx-sec.dark .lkx-n { color: #A9AFBF; }
.lkx .lkx-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.lkx .lkx-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.lkx .lkx-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.lkx .lkx-pill { display: inline-block; padding: 5px 10px; border-radius: 6px; font-family: var(--f-mono); font-size: 11.5px; font-weight: 600; letter-spacing: .04em; background: var(--lkx-blue-soft); color: var(--lkx-blue); }
.lkx .lkx-pill.yellow { background: var(--lkx-yellow-soft); color: #8A6A00; }
.lkx .lkx-pill.green { background: var(--lkx-green-soft); color: var(--lkx-green); }

/* Photos */
.lkx .lkx-photo { position: relative; border-radius: 20px; overflow: hidden; background: #E9EDF5; box-shadow: 0 30px 60px -36px rgba(20,30,80,.55); }
.lkx .lkx-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }

/* Quotes (render only once FB Pneu approves them) */
.lkx .lkx-quote { margin: 0; padding: 24px 26px; border-radius: 16px; background: #fff; border: 1px solid var(--line); box-shadow: 0 20px 40px -30px rgba(20,30,80,.35); }
.lkx .lkx-quote::before { content: '“'; display: block; height: 34px; font-family: var(--f-display); font-size: 56px; font-weight: 800; line-height: 1; color: var(--lkx-blue); }
.lkx .lkx-quote blockquote { margin: 0; font-size: 19px; line-height: 1.5; color: var(--ink); }
.lkx .lkx-quote .tr { margin: 8px 0 0; font-size: 15px; font-style: italic; color: var(--ink-3); }
.lkx .lkx-quote .by { margin-top: 14px; font-family: var(--f-mono); font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-3); }
.lkx .lkx-sec.dark .lkx-quote { background: var(--lkx-dark-2); border-color: #3B5BFF; box-shadow: 0 0 34px -10px rgba(59,91,255,.55); }
.lkx .lkx-sec.dark .lkx-quote blockquote { color: #fff; }
.lkx .lkx-sec.dark .lkx-quote .tr, .lkx .lkx-sec.dark .lkx-quote .by { color: #A9AFBF; }
.lkx .lkx-sec.dark .lkx-quote::before { color: #8EA4FF; }

/* Hero: brand dark hero, same as the other case studies */
.landing .v16-brand .lkx-hero {
  padding: clamp(140px, 14vw, 180px) 0 clamp(64px, 8vw, 96px); text-align: center;
  background:
    radial-gradient(ellipse 60% 50% at 50% -8%, rgba(43, 89, 255, 0.38), rgba(43, 89, 255, 0) 70%),
    radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px) 0 0 / 22px 22px,
    #0b0b0c;
}
.landing .v16-brand .lkx-hero ::selection { background: #2b59ff; color: #ffffff; }
.landing .v16-brand .lkx-hero .lkx-lockup { display: inline-flex; align-items: center; gap: 18px; }
.landing .v16-brand .lkx-hero .lkx-lockup-logo { display: block; height: 42px; width: auto; }
.landing .v16-brand .lkx-hero .lkx-lockup-partner { display: block; height: 46px; width: auto; border-radius: 8px; }
.landing .v16-brand .lkx .lkx-x { color: #8a8c93; font-size: 16px; }
.landing .v16-brand .lkx-hero .lkx-hero-eyebrow { margin-top: clamp(44px, 6vw, 72px); font-family: 'Geist Mono', ui-monospace, monospace; font-size: clamp(13px, 1.2vw, 16px);
  font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: #7c98ff; }
.landing .v16-brand .lkx-hero h1 { margin: 22px auto 0; color: #ffffff; line-height: 1; letter-spacing: -0.035em !important; }
.landing .v16-brand .lkx-hero h1 > span { display: block; }
.landing .v16-brand .lkx-hero .lt { font-weight: 300; }
.landing .v16-brand .lkx-hero .it { font-weight: 300; font-style: italic; }
.landing .v16-brand .lkx-hero .lkx-h1-a { font-size: clamp(32px, 4.2vw, 56px); font-weight: 700; }
.landing .v16-brand .lkx-hero .lkx-h1-b { margin: 8px 0 6px; font-size: clamp(36px, 5.4vw, 78px); font-weight: 700; line-height: 1.02; letter-spacing: -0.045em;
  color: #5b7cff; text-shadow: 0 0 40px rgba(43, 89, 255, 0.45); }
.landing .v16-brand .lkx-hero .lkx-h1-c { font-size: clamp(24px, 3.2vw, 44px); font-weight: 700; letter-spacing: -0.03em; }
.landing .v16-brand .lkx-hero .lkx-lede { margin: 28px auto 0; max-width: 820px; font-size: clamp(17px, 1.7vw, 21px); line-height: 1.5; color: #b4b4bc; }
.landing .v16-brand .lkx-hero .lkx-hero-stats { margin: 48px auto 0; display: flex; justify-content: center; flex-wrap: wrap; gap: 14px; }
.landing .v16-brand .lkx-hero .lkx-hero-stat { min-width: 220px; max-width: 300px; padding: 22px 28px; border-radius: 16px; text-align: center; background: #111114; border: 1px solid rgba(255, 255, 255, 0.08); }
.landing .v16-brand .lkx-hero .lkx-hero-stat:first-child { border-color: rgba(43, 89, 255, 0.55); box-shadow: 0 0 30px -12px rgba(43, 89, 255, 0.6); }
.landing .v16-brand .lkx-hero .lkx-hero-stat .v { font-family: 'Geist Mono', ui-monospace, monospace; font-size: clamp(30px, 3vw, 40px); font-weight: 500; letter-spacing: -0.02em; line-height: 1.1; color: #ffffff; }
.landing .v16-brand .lkx-hero .lkx-hero-stat:first-child .v { color: #7c98ff; }
.landing .v16-brand .lkx-hero .lkx-hero-stat:last-child .v { color: #2ec27e; }
.landing .v16-brand .lkx-hero .lkx-video { max-width: 880px; margin: clamp(36px, 5vw, 56px) auto 0; }
.landing .v16-brand .lkx-hero .lkx-video figcaption { color: rgba(255,255,255,.6); }
.landing .v16-brand .lkx-hero .lkx-hero-stat .l { margin-top: 10px; font-size: 16px; line-height: 1.45; color: #b4b4bc; }
.landing .v16-brand .lkx-hero .lkx-video { max-width: 880px; margin: clamp(36px, 5vw, 56px) auto 0; }
.landing .v16-brand .lkx-hero .lkx-video figcaption { color: rgba(255,255,255,.6); }

/* About */
.lkx .lkx-about { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 56px); align-items: center; }
.lkx .lkx-about-logo { display: block; height: 44px; width: auto; margin-bottom: 20px; border-radius: 8px; }
.lkx .lkx-slogan { margin-top: 24px; padding: 18px 22px; border-radius: 16px; background: var(--lkx-yellow-soft); border-left: 4px solid var(--lkx-yellow); }
.lkx .lkx-slogan .lkx-k { color: #8A6A00; }
.lkx .lkx-slogan q { display: block; margin-top: 8px; font-size: 17px; font-style: italic; line-height: 1.5; color: var(--ink); quotes: none; }
.lkx .lkx-slogan p { margin: 6px 0 0; font-size: 14.5px; color: var(--ink-3); }
.lkx .lkx-lines { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
.lkx .lkx-about .lkx-photo { aspect-ratio: 690 / 390; background: #F6C52B; }
.lkx .lkx-facts { margin-top: 16px; }
.lkx .lkx-facts .lkx-card { padding: 16px 18px; }
.lkx .lkx-facts .lkx-v { font-size: clamp(26px, 2.6vw, 34px); margin-top: 8px; }
.lkx .lkx-facts .lkx-n { margin-top: 4px; font-size: 13px; }

/* Opportunity */
.lkx .lkx-opp { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 56px); align-items: center; }
.lkx .lkx-opp .lkx-photo { aspect-ratio: 798 / 375; }
.lkx .lkx-rows { display: grid; gap: 12px; margin-top: 26px; }
.lkx .lkx-row { display: grid; grid-template-columns: 120px 1fr; align-items: center; gap: 14px; padding: 16px 20px; border-radius: 14px; background: #fff; border: 1px solid var(--line); font-size: 16px; color: var(--ink); }
.lkx .lkx-row b { font-family: var(--f-display); font-size: 24px; font-weight: 700; letter-spacing: -0.02em; color: var(--lkx-blue); }

/* Rule */
.lkx .lkx-rule { max-width: 980px; margin: 40px auto 0; display: grid; gap: 16px; }
.lkx .lkx-rule .lkx-card h3 { margin: 12px 0 6px; font-size: 22px; font-weight: 700; color: #fff; }
.lkx .lkx-rule .lkx-card p { margin: 0; font-size: 15.5px; line-height: 1.6; color: #A9AFBF; }

/* First week (animated on view) */
.lkx .lkx-week-box { max-width: 1040px; margin: 44px auto 0; padding: clamp(20px, 3vw, 36px); border-radius: 20px; border: 1px solid #DDE3F2;
  background-color: #F7F9FD; background-image: linear-gradient(rgba(43,89,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(43,89,255,.05) 1px, transparent 1px); background-size: 28px 28px; }
.lkx .lkx-week-grid { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(20px, 3vw, 40px); align-items: start; }
.lkx .lkx-phone { border-radius: 24px; background: #fff; overflow: hidden; box-shadow: 0 24px 50px -30px rgba(20,30,80,.5); color: #0B0B0C; }
.lkx .lkx-phone-top { display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-bottom: 1px solid #EEF0F4; font-size: 14.5px; font-weight: 700; }
.lkx .lkx-phone-top i { width: 26px; height: 26px; border-radius: 50%; background: var(--lkx-blue); }
.lkx .lkx-wa { padding: 14px; display: grid; gap: 9px; background: #EFE9E1; min-height: 320px; align-content: start; }
.lkx .lkx-msg { max-width: 86%; padding: 9px 12px; border-radius: 10px; font-size: 13.5px; line-height: 1.4; color: #111; background: #fff; box-shadow: 0 1px 1px rgba(0,0,0,.06); }
.lkx .lkx-msg.out { justify-self: end; background: #D9FDD3; }
.lkx .lkx-msg-btn { display: block; margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(0,0,0,.08); text-align: center; font-weight: 600; color: #0A84D6; }
.lkx .lkx-bars { display: grid; gap: 20px; }
.lkx .lkx-bar-top { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-size: 15.5px; font-weight: 600; color: var(--ink); }
.lkx .lkx-bar-top b { font-family: var(--f-mono); font-size: clamp(22px, 2.4vw, 30px); font-weight: 500; color: var(--ink); }
.lkx .lkx-bar-top b.g { color: var(--lkx-green); }
.lkx .lkx-track { margin-top: 8px; height: 14px; border-radius: 8px; background: #E5E8F0; overflow: hidden; }
.lkx .lkx-fill { height: 100%; border-radius: 8px; background: var(--lkx-blue); transform-origin: left; }
.lkx .lkx-bar:nth-child(2) .lkx-fill { background: #7C98FF; } .lkx .lkx-bar:nth-child(3) .lkx-fill { background: #D4A600; } .lkx .lkx-bar:nth-child(4) .lkx-fill { background: #2FBF77; }
.lkx .lkx-chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 26px; }
.lkx .lkx-chip { padding: 6px 12px; border-radius: 6px; font-family: var(--f-mono); font-size: 12.5px; }
.lkx .lkx-chip.red { background: var(--lkx-red-soft); color: #C0362A; } .lkx .lkx-chip.green { background: var(--lkx-green-soft); color: var(--lkx-green); }
.lkx .lkx-week-foot { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 22px; font-size: 13px; color: #5A5C64; }
.lkx .lkx-week-foot img { height: 22px; width: auto; filter: brightness(0); }
.lkx .lkx-week-note { margin-top: 12px; text-align: center; font-family: var(--f-mono); font-size: 11px; color: #8A8C93; }

/* Four parts */
.lkx .lkx-parts { margin-top: 44px; }
.lkx .lkx-part { display: flex; flex-direction: column; }
.lkx .lkx-part-top { display: flex; justify-content: space-between; align-items: center; font-family: var(--f-mono); font-size: 12px; color: #9097A8; }
.lkx .lkx-live { padding: 3px 8px; border-radius: 5px; background: rgba(47,191,119,.14); color: #3DD68C; font-size: 10.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
.lkx .lkx-part.later .lkx-live { background: rgba(246,197,43,.14); color: var(--lkx-yellow); }
.lkx .lkx-part h3 { margin: 16px 0 8px; font-size: 19px; font-weight: 700; line-height: 1.3; color: #fff; }
.lkx .lkx-part p { margin: 0; font-size: 14.5px; line-height: 1.55; color: #A9AFBF; flex: 1; }
.lkx .lkx-part-foot { margin-top: 16px; font-family: var(--f-mono); font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: #8EA4FF; }
.lkx .lkx-part.later .lkx-part-foot { color: #9097A8; }
.lkx .lkx-part.later { border-style: dashed; }

/* Steps */
.lkx .lkx-steps { margin-top: 44px; counter-reset: s; }
.lkx .lkx-step { position: relative; }
.lkx .lkx-step-ic { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; background: var(--lkx-blue-soft); }
.lkx .lkx-step-ic svg { width: 22px; height: 22px; }
.lkx .lkx-step:nth-child(2) .lkx-step-ic { background: var(--lkx-yellow-soft); } .lkx .lkx-step:nth-child(3) .lkx-step-ic { background: #F2ECFF; } .lkx .lkx-step:nth-child(4) .lkx-step-ic { background: var(--lkx-green-soft); }
.lkx .lkx-step .lkx-k { margin-top: 16px; color: var(--lkx-blue); }
.lkx .lkx-step h3 { margin: 8px 0 6px; font-size: 18px; font-weight: 700; color: var(--ink); }
.lkx .lkx-step p { margin: 0; font-size: 14.5px; line-height: 1.55; color: var(--ink-3); }
.lkx .lkx-step:not(:last-child)::after { content: '→'; position: absolute; right: -14px; top: 50%; transform: translateY(-50%); font-size: 18px; color: #9AA6D6; }

/* MCP */
.lkx .lkx-mcp { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(28px, 4vw, 56px); align-items: center; }
.lkx .lkx-mcp .lkx-quote { margin-top: 24px; }
.lkx .lkx-board { border-radius: 18px; padding: 18px; background: #0F1014; border: 1px solid #3B5BFF; box-shadow: 0 0 50px -14px rgba(59,91,255,.55); color: #F2F4FA; }
.lkx .lkx-board-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; font-size: 14.5px; font-weight: 700; color: #fff; }
.lkx .lkx-board-badge { padding: 3px 8px; border-radius: 5px; background: rgba(47,191,119,.14); color: #3DD68C; font-family: var(--f-mono); font-size: 10.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
.lkx .lkx-cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 16px; }
.lkx .lkx-col { padding: 10px; border-radius: 12px; background: #17181D; border: 1px solid #26272E; }
.lkx .lkx-col-h { display: flex; justify-content: space-between; font-family: var(--f-mono); font-size: 11px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #9097A8; }
.lkx .lkx-col-h b { color: #fff; }
.lkx .lkx-col:nth-child(1) .lkx-col-h b { color: #8EA4FF; } .lkx .lkx-col:nth-child(2) .lkx-col-h b { color: var(--lkx-yellow); } .lkx .lkx-col:nth-child(3) .lkx-col-h b { color: #3DD68C; }
.lkx .lkx-tile { margin-top: 8px; padding: 9px 10px; border-radius: 8px; background: #21232A; font-size: 12.5px; line-height: 1.35; color: #fff; }
.lkx .lkx-tile span { display: block; margin-top: 3px; font-size: 11.5px; color: #A9AFBF; }
.lkx .lkx-board-note { margin-top: 12px; font-family: var(--f-mono); font-size: 11px; color: #9AA0AE; text-align: right; }

/* Numbers */
.lkx .lkx-nums { margin-top: 44px; }
.lkx .lkx-nums .lkx-k { color: var(--lkx-blue); }
.lkx .lkx-nums .green .lkx-k { color: var(--lkx-green); } .lkx .lkx-nums .yellow .lkx-k { color: #8A6A00; }
.lkx .lkx-nums p { margin: 10px 0 0; font-size: 17px; line-height: 1.5; color: var(--ink); }

/* Results */
.lkx .lkx-ba { margin-top: 44px; padding: clamp(20px, 3vw, 32px); }
.lkx .lkx-ba-table { width: 100%; border-collapse: collapse; }
.lkx .lkx-ba-table th { padding: 0 12px 12px 0; text-align: left; font-family: var(--f-mono); font-size: 11.5px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: #9097A8; }
.lkx .lkx-ba-table td { padding: 15px 12px 15px 0; border-top: 1px solid #2A2C34; font-size: 15.5px; color: #F2F4FA; }
.lkx .lkx-ba-table td.b { color: #A9AFBF; } .lkx .lkx-ba-table td.a { color: #3DD68C; }
.lkx .lkx-sofar { margin-top: clamp(56px, 7vw, 88px); }
.lkx .lkx-res-quote { max-width: 760px; margin: 32px auto 0; }
.lkx .lkx-res .lkx-grid-4 { margin-top: 32px; }
.lkx .lkx-res-note { margin-top: 20px; font-size: 14px; color: #A9AFBF; }

/* Next */
.lkx .lkx-next { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 12px; margin-top: 22px; }
.lkx .lkx-next span { display: inline-flex; align-items: center; gap: 10px; padding: 12px 18px; border-radius: 12px; background: var(--lkx-blue-soft); font-size: 16px; font-weight: 600; color: var(--ink); }
.lkx .lkx-next span::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--lkx-blue); }

/* Why + CTA */
.lkx .lkx-why { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 48px); align-items: center; }
.lkx .lkx-why .lkx-grid-2 { margin-top: 18px; }
.lkx .lkx-why .lkx-grid-2 .lkx-card:nth-child(3) .lkx-v { color: var(--lkx-yellow); }
.lkx .lkx-why .lkx-grid-2 .lkx-card:nth-child(4) .lkx-v { color: #3DD68C; font-size: clamp(26px, 3vw, 36px); }
.lkx .lkx-why-p { margin: 18px 0 0; font-size: 14.5px; color: #A9AFBF; }
.lkx .lkx-cta-card { --ink: #0B0B0C; --ink-2: #2A2C33; --ink-3: #5A5C64; --ink-4: #8A8C93; padding: clamp(26px, 3.4vw, 40px); border-radius: 22px; background: #fff; color: var(--ink); }
.landing .lkx-cta-card .lkx-cta-logo { display: block; height: 30px; width: auto; filter: brightness(0); }
.landing .lkx-cta-card .lkx-cta-btns .btn:not(.btn-primary) { color: #0B0B0C; background: #fff; border: 1px solid #D9DAD6; }
.landing .lkx-cta-card .lkx-cta-btns .btn:not(.btn-primary):hover { border-color: #0B0B0C; }
.landing .lkx-cta-card h2 { margin: 20px 0 12px; font-family: var(--f-display); font-weight: 700; font-size: clamp(24px, 2.6vw, 32px); line-height: 1.2; letter-spacing: -0.02em; color: var(--ink); max-width: none; }
.lkx .lkx-cta-card p { margin: 0; font-size: 15.5px; line-height: 1.6; color: var(--ink-3); }
.lkx .lkx-cta-btns { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }
.landing .lkx-cta-card .lkx-cta-foot { margin-top: 16px; font-family: var(--f-mono); font-size: 11.5px; color: #5A5C64; }
.landing .lkx-back { display: inline-block; margin-top: 18px; font-size: 14px; font-weight: 600; color: var(--lkx-blue); }

/* Animations: run once when the block scrolls into view
   (site RevealOnScroll adds .show to .reveal blocks). */
@keyframes lkx-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes lkx-pop { from { opacity: 0; transform: translateY(12px) scale(.94); } to { opacity: 1; transform: none; } }
@keyframes lkx-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.lkx .lkx-week-box.show .lkx-msg { animation: lkx-pop .4s cubic-bezier(.2,.8,.2,1) both; }
.lkx .lkx-week-box.show .lkx-msg:nth-child(1) { animation-delay: .2s; } .lkx .lkx-week-box.show .lkx-msg:nth-child(2) { animation-delay: .7s; }
.lkx .lkx-week-box.show .lkx-msg:nth-child(3) { animation-delay: 1.1s; } .lkx .lkx-week-box.show .lkx-msg:nth-child(4) { animation-delay: 1.5s; }
.lkx .lkx-week-box.show .lkx-fill { animation: lkx-grow 1.1s cubic-bezier(.45,.05,.3,1) both; }
.lkx .lkx-week-box.show .lkx-bar:nth-child(1) .lkx-fill { animation-delay: .3s; } .lkx .lkx-week-box.show .lkx-bar:nth-child(2) .lkx-fill { animation-delay: .8s; }
.lkx .lkx-week-box.show .lkx-bar:nth-child(3) .lkx-fill { animation-delay: 1.3s; } .lkx .lkx-week-box.show .lkx-bar:nth-child(4) .lkx-fill { animation-delay: 1.8s; }
.lkx .lkx-week-box.show .lkx-chip { animation: lkx-in .45s ease-out 2.4s both; }
.lkx .lkx-board.show .lkx-tile { animation: lkx-pop .4s cubic-bezier(.2,.8,.2,1) both; }
.lkx .lkx-board.show .lkx-col:nth-child(1) .lkx-tile { animation-delay: .3s; } .lkx .lkx-board.show .lkx-col:nth-child(2) .lkx-tile { animation-delay: .8s; }
.lkx .lkx-board.show .lkx-col:nth-child(3) .lkx-tile { animation-delay: 1.3s; }
@media (prefers-reduced-motion: reduce) {
  .lkx .lkx-week-box.show *, .lkx .lkx-board.show * { animation: none !important; }
}

@media (max-width: 1024px) {
  .lkx .lkx-grid-4 { grid-template-columns: 1fr 1fr; }
  .lkx .lkx-step:not(:last-child)::after { display: none; }
}
@media (max-width: 860px) {
  .lkx .lkx-about, .lkx .lkx-opp, .lkx .lkx-mcp, .lkx .lkx-why, .lkx .lkx-week-grid { grid-template-columns: 1fr; }
  .lkx .lkx-grid-3 { grid-template-columns: 1fr; }
  .lkx .lkx-facts.lkx-grid-3 { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 560px) {
  .landing .v16-brand .lkx-hero .lkx-lockup { gap: 10px; }
  .landing .v16-brand .lkx-hero .lkx-lockup-logo { height: 30px; }
  .landing .v16-brand .lkx-hero .lkx-lockup-partner { height: 34px; }
  .landing .v16-brand .lkx-hero .lkx-hero-stat { min-width: 0; max-width: none; width: 100%; }
  .lkx .lkx-grid-2, .lkx .lkx-grid-4 { grid-template-columns: 1fr; }
  .lkx .lkx-facts.lkx-grid-3 { grid-template-columns: 1fr 1fr; }
  .lkx .lkx-row { grid-template-columns: 1fr; gap: 2px; }
  .lkx .lkx-cols { grid-template-columns: 1fr; }
  .lkx .lkx-ba-table td, .lkx .lkx-ba-table th { font-size: 13.5px; }
}

/* ---- Lokmax additions ---- */
.landing .v16-brand .lkx-hero .lkx-lockup-partner { height: 46px; padding: 8px 12px; border-radius: 10px; background: #111114; border: 1px solid rgba(255,255,255,.08); box-sizing: content-box; }
.landing .v16-brand .lkx-hero .lkx-lede b { color: #fff; }
.lkx .lkx-chipdark { display: inline-flex; padding: 8px 12px; border-radius: 10px; background: #111114; margin-bottom: 20px; }
.lkx .lkx-chipdark img { display: block; height: 36px; width: auto; }

/* Meet */
.lkx .lkx-meet { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 56px); align-items: start; }
.lkx .lkx-meet .lkx-grid-2 { margin-top: 26px; }
.lkx .lkx-meet .lkx-card { text-align: center; }
.lkx .lkx-meet .lkx-v { font-size: clamp(30px, 3.4vw, 44px); }
.lkx .lkx-machines { margin-top: 20px; font-family: var(--f-mono); font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-3); }
.lkx .lkx-meet .lkx-photo { aspect-ratio: 788 / 605; }
.lkx .lkx-diff { margin-top: 16px; padding: 18px 22px; border-radius: 16px; background: #fff; border: 1px solid var(--line); box-shadow: 0 20px 40px -32px rgba(20,30,80,.45); }
.lkx .lkx-diff ul { list-style: none; margin: 12px 0 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px 18px; }
.lkx .lkx-diff li { font-size: 15px; font-weight: 600; color: var(--ink); }
.lkx .lkx-diff li::before { content: '✓ '; color: var(--lkx-green); }
.lkx .lkx-photo-src { margin-top: 10px; text-align: right; font-family: var(--f-mono); font-size: 11px; color: #9AA0AE; }

/* Challenge */
.lkx .lkx-chal { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; margin-top: 36px; align-items: start; }
.lkx .lkx-chal-quote { margin: 0 0 18px; padding: 4px 0 4px 18px; border-left: 3px solid #3B5BFF; }
.lkx .lkx-chal-quote blockquote { margin: 0; font-size: 20px; line-height: 1.45; color: #fff; }
.lkx .lkx-chal-quote figcaption { margin-top: 8px; font-family: var(--f-mono); font-size: 11.5px; color: #8A8C93; }
.lkx .lkx-chal .lkx-card { margin-bottom: 14px; }
.lkx .lkx-chal .lkx-card .num { font-family: var(--f-mono); font-size: 12px; color: #FF7563; }
.lkx .lkx-chal .lkx-card h3 { margin: 6px 0 4px; font-size: 20px; font-weight: 700; color: #fff; }
.lkx .lkx-chal .lkx-card p { margin: 0; font-size: 15px; color: #A9AFBF; }
.lkx .lkx-ba2 { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding: 22px; border-radius: 20px; background: linear-gradient(#EEF2FA, #E4E9F5); margin-bottom: 8px; }
.lkx .lkx-ba2 > div { padding: 18px; border-radius: 14px; background: #fff; color: #0B0B0C; }
.lkx .lkx-ba2 > div.after { border: 1.5px solid #2B59FF; }
.lkx .lkx-ba2 .badge { display: inline-block; padding: 3px 8px; border-radius: 5px; font-family: var(--f-mono); font-size: 10.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; background: var(--lkx-red-soft); color: #C0362A; }
.lkx .lkx-ba2 .after .badge { background: var(--lkx-green-soft); color: var(--lkx-green); }
.lkx .lkx-ba2 h4 { margin: 10px 0 12px; font-size: 17px; font-weight: 700; color: #0B0B0C; }
.lkx .lkx-ba2 ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.lkx .lkx-ba2 li { display: flex; align-items: center; gap: 10px; font-size: 13.5px; color: #2A2C33; }
.lkx .lkx-ba2 li i { flex-shrink: 0; width: 22px; height: 22px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-style: normal; font-size: 11px; font-weight: 700; background: #D4D8E2; color: #5A5C64; }
.lkx .lkx-ba2 li:first-child i { background: #25D366; color: #fff; }
.lkx .lkx-ba2 .after li:not(:first-child) i { background: #2B59FF; color: #fff; }
.lkx .lkx-ba2 .q { margin: 14px 0 0; font-size: 13px; font-weight: 600; color: #C0362A; }
.lkx .lkx-ba2 .ok { margin: 14px 0 0; font-size: 13px; font-weight: 600; color: var(--lkx-green); }
.lkx .lkx-illo-note { font-family: var(--f-mono); font-size: 11px; color: #6E7384; margin-bottom: 14px; }

/* Benefits around one chat */
.lkx .lkx-ben { display: grid; grid-template-columns: minmax(0, 1fr) 300px minmax(0, 1fr); gap: 22px; margin-top: 44px; align-items: center; }
.lkx .lkx-ben-col { display: grid; gap: 16px; }
.lkx .lkx-ben-item { display: flex; align-items: center; gap: 14px; padding: 18px 20px; border-radius: 16px; background: #fff; border: 1px solid var(--line); box-shadow: 0 18px 36px -30px rgba(20,30,80,.4); }
.lkx .lkx-ben-col.left .lkx-ben-item { flex-direction: row-reverse; text-align: right; }
.lkx .lkx-ben-item .n { font-family: var(--f-mono); font-size: 11px; color: var(--lkx-blue); }
.lkx .lkx-ben-item h3 { margin: 2px 0 3px; font-size: 17px; font-weight: 700; color: var(--ink); }
.lkx .lkx-ben-item p { margin: 0; font-size: 14px; color: var(--ink-3); }
.lkx .lkx-ben-ic { flex-shrink: 0; width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; background: var(--lkx-blue-soft); }
.lkx .lkx-ben-ic svg { width: 22px; height: 22px; }
.lkx .lkx-phone2 { border-radius: 30px; padding: 10px; background: #0E1220; box-shadow: 0 30px 60px -30px rgba(20,30,80,.6); }
.lkx .lkx-phone2-top { padding: 12px 14px; border-radius: 22px 22px 0 0; background: #075E54; color: #fff; font-size: 14.5px; font-weight: 700; }
.lkx .lkx-phone2-top small { display: block; font-size: 12px; font-weight: 400; color: rgba(255,255,255,.75); }
.lkx .lkx-phone2 .lkx-wa { border-radius: 0 0 22px 22px; min-height: 340px; }
.lkx .lkx-synced { justify-self: center; margin-top: 6px; padding: 7px 14px; border-radius: 999px; background: #2B59FF; color: #fff; font-size: 12.5px; font-weight: 600; }

/* How it works */
.lkx .lkx-how { max-width: 1040px; margin: 40px auto 0; padding: clamp(18px, 3vw, 30px); border-radius: 20px; background: #F2F5FB; color: #0B0B0C; }
.lkx .lkx-how-bar { display: flex; align-items: center; gap: 8px; margin: -6px 0 16px; font-family: var(--f-mono); font-size: 12px; color: #5A5C64; }
.lkx .lkx-how-bar i { width: 10px; height: 10px; border-radius: 50%; background: #FF5F57; } .lkx .lkx-how-bar i:nth-child(2) { background: #FEBC2E; } .lkx .lkx-how-bar i:nth-child(3) { background: #28C840; }
.lkx .lkx-how-grid { display: grid; grid-template-columns: 260px 110px minmax(0, 1fr); gap: 14px; align-items: center; }
.lkx .lkx-how .lkx-phone2 .lkx-wa { min-height: 280px; }
.lkx .lkx-sync { position: relative; text-align: center; font-family: var(--f-mono); font-size: 10.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--lkx-blue); }
.lkx .lkx-sync::before { content: ''; display: block; height: 3px; margin-bottom: 8px; border-radius: 3px; background: var(--lkx-blue); transform-origin: left; }
.lkx .lkx-crm { padding: 16px; border-radius: 14px; background: #fff; box-shadow: 0 20px 40px -32px rgba(20,30,80,.45); }
.lkx .lkx-crm-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding-bottom: 10px; border-bottom: 1px solid #EEF0F4; font-size: 15px; font-weight: 700; }
.lkx .lkx-crm-top span { padding: 3px 8px; border-radius: 5px; background: var(--lkx-green-soft); color: var(--lkx-green); font-family: var(--f-mono); font-size: 10.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; }
.lkx .lkx-crm-row { display: flex; align-items: center; gap: 10px; padding: 11px 0; border-bottom: 1px solid #F2F4F8; font-size: 14px; color: #2A2C33; }
.lkx .lkx-crm-row i { flex-shrink: 0; width: 20px; height: 20px; border-radius: 50%; background: #2FBF77; color: #fff; font-style: normal; font-size: 11px; display: inline-flex; align-items: center; justify-content: center; }
.lkx .lkx-crm-row:last-child { border-bottom: 0; } .lkx .lkx-crm-row:last-child i { background: #2B59FF; }
.lkx .lkx-how-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 12px; }
.lkx .lkx-how-stats div { padding: 12px 14px; border-radius: 12px; background: #fff; }
.lkx .lkx-how-stats b { display: block; font-family: var(--f-display); font-size: 26px; font-weight: 700; color: #0B0B0C; }
.lkx .lkx-how-stats div:first-child b { color: var(--lkx-blue); } .lkx .lkx-how-stats div:nth-child(2) b { color: var(--lkx-green); }
.lkx .lkx-how-stats span { font-size: 12.5px; color: #5A5C64; }
.lkx .lkx-how-note { margin-top: 12px; text-align: right; font-family: var(--f-mono); font-size: 11px; color: #8A8C93; }
.lkx .lkx-flow3 { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; gap: 12px; align-items: center; max-width: 1040px; margin: 22px auto 0; }
.lkx .lkx-flow3 > div { display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 14px; background: #17181D; border: 1px solid #26272E; font-size: 15px; font-weight: 600; color: #fff; }
.lkx .lkx-flow3 > div:last-child { border-color: #3B5BFF; box-shadow: 0 0 30px -10px rgba(59,91,255,.6); }
.lkx .lkx-flow3 > div b { flex-shrink: 0; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: #2B59FF; font-size: 13px; }
.lkx .lkx-flow3 > span { color: #7C98FF; font-size: 18px; }

/* Teams */
.lkx .lkx-teams { display: grid; grid-template-columns: minmax(0, .75fr) minmax(0, 1.25fr); gap: clamp(28px, 4vw, 56px); align-items: center; }
.lkx .lkx-big3 { font-family: var(--f-display); font-size: clamp(110px, 14vw, 180px); font-weight: 800; line-height: .9; letter-spacing: -0.05em; color: var(--lkx-blue); }
.lkx .lkx-teams h2.lkx-h2 { margin-top: 10px; font-weight: 700; }
.lkx .lkx-teamcard { padding: clamp(22px, 3vw, 34px); border-radius: 22px; background: radial-gradient(ellipse 80% 70% at 80% 0%, #1B2A78, rgba(27,42,120,0) 70%), #070B1A; color: #fff; box-shadow: 0 30px 60px -30px rgba(20,30,80,.7); }
.lkx .lkx-teamcard .lkx-tag { color: #8EA4FF; }
.lkx .lkx-teamcard h3.t { margin: 8px 0 20px; font-size: clamp(22px, 2.4vw, 30px); font-weight: 700; color: #fff; }
.lkx .lkx-teamcard .lkx-grid-3 { gap: 12px; }
.lkx .lkx-team { padding: 18px; border-radius: 14px; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.1); }
.lkx .lkx-team.mid { border-color: #3B5BFF; box-shadow: 0 0 30px -10px rgba(59,91,255,.6); }
.lkx .lkx-team span { display: inline-block; padding: 3px 8px; border-radius: 6px; background: rgba(124,152,255,.16); color: #A9BBFF; font-family: var(--f-mono); font-size: 10.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; }
.lkx .lkx-team.mid span { background: #2B59FF; color: #fff; } .lkx .lkx-team.last span { background: rgba(47,191,119,.16); color: #3DD68C; }
.lkx .lkx-team h4 { margin: 12px 0 6px; font-size: 18px; font-weight: 700; color: #fff; }
.lkx .lkx-team p { margin: 0; font-size: 13.5px; line-height: 1.5; color: #A9AFBF; }
.lkx .lkx-teamfoot { display: flex; justify-content: space-between; margin-top: 18px; padding: 14px 18px; border-radius: 12px; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.1); font-size: 15px; color: #E6E6E8; }
.lkx .lkx-teamfoot b { color: #3DD68C; }

/* Supervisor */
.lkx .lkx-sup { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 56px); align-items: center; }
.lkx .lkx-inbox { padding: 18px; border-radius: 22px; background: linear-gradient(#EEF2FA, #DFE6F5); }
.lkx .lkx-inbox-in { border-radius: 14px; background: #fff; overflow: hidden; color: #0B0B0C; }
.lkx .lkx-inbox-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 14px 16px; border-bottom: 1px solid #EEF0F4; font-size: 15px; font-weight: 700; }
.lkx .lkx-inbox-top span { padding: 3px 8px; border-radius: 5px; background: var(--lkx-blue-soft); color: var(--lkx-blue); font-family: var(--f-mono); font-size: 10.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; }
.lkx .lkx-inbox-body { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); min-height: 260px; }
.lkx .lkx-inbox-list { border-right: 1px solid #EEF0F4; }
.lkx .lkx-inbox-list div { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-bottom: 1px solid #F2F4F8; font-size: 13.5px; font-weight: 700; }
.lkx .lkx-inbox-list div:first-child { background: #F3F6FF; }
.lkx .lkx-inbox-list small { display: block; font-size: 11.5px; font-weight: 400; color: #7A7F8A; }
.lkx .lkx-inbox-list i { flex-shrink: 0; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-style: normal; font-size: 12px; color: #fff; background: #2B59FF; }
.lkx .lkx-inbox-list div:nth-child(2) i { background: #2FBF77; } .lkx .lkx-inbox-list div:nth-child(3) i { background: #7C98FF; }
.lkx .lkx-inbox-chat { display: flex; flex-direction: column; gap: 9px; padding: 14px; background: #F6F7FA; }
.lkx .lkx-inbox-reply { display: flex; gap: 8px; margin-top: auto; }
.lkx .lkx-inbox-reply span { flex: 1; padding: 9px 12px; border-radius: 8px; border: 1px solid #E3E7F0; background: #fff; font-size: 12.5px; color: #9AA0AE; }
.lkx .lkx-inbox-reply b { padding: 9px 14px; border-radius: 8px; background: #2B59FF; color: #fff; font-size: 12.5px; }
.lkx .lkx-checks { display: grid; gap: 10px; margin-top: 22px; }
.lkx .lkx-checks div { padding: 14px 18px; border-radius: 14px; background: #17181D; border: 1px solid #26272E; font-size: 16px; color: #E6E6E8; }
.lkx .lkx-checks div::before { content: '✓  '; color: #7C98FF; }

/* Compare */
.lkx .lkx-cmp2 { display: grid; gap: 14px; margin-top: 36px; }
.lkx .lkx-cmp2-row { display: grid; grid-template-columns: 220px minmax(0, 1fr) 40px minmax(0, 1fr); gap: 14px; align-items: center; }
.lkx .lkx-cmp2-row .a { font-size: 18px; font-weight: 700; color: var(--ink); }
.lkx .lkx-cmp2-row .b { padding: 18px 20px; border-radius: 14px; background: #FFF4F2; border: 1px solid #FFD9D3; font-size: 16px; font-weight: 600; color: #D0402F; text-decoration: line-through; }
.lkx .lkx-cmp2-row .b::before { content: '✕ '; }
.lkx .lkx-cmp2-row .arr { height: 2px; background: var(--lkx-blue); position: relative; }
.lkx .lkx-cmp2-row .arr::after { content: ''; position: absolute; right: -2px; top: -5px; border-left: 9px solid var(--lkx-blue); border-top: 6px solid transparent; border-bottom: 6px solid transparent; }
.lkx .lkx-cmp2-row .c { padding: 18px 20px; border-radius: 14px; background: #fff; border: 1.5px solid #2FBF77; box-shadow: 0 0 30px -14px rgba(47,191,119,.6); font-size: 16px; font-weight: 700; color: var(--lkx-green); }
.lkx .lkx-cmp2-row .c::before { content: '✓ '; }

/* Result */
.lkx .lkx-result { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(28px, 4vw, 56px); align-items: center; }
.lkx .lkx-zero { display: flex; align-items: flex-end; gap: 16px; margin-top: 10px; }
.lkx .lkx-zero b { font-family: var(--f-display); font-size: clamp(120px, 15vw, 200px); font-weight: 800; line-height: .85; color: #5EE0A0; }
.lkx .lkx-zero span { padding-bottom: 14px; font-size: clamp(24px, 2.6vw, 34px); font-weight: 700; line-height: 1.15; color: #fff; }
.lkx .lkx-result p.lead { margin: 20px 0 0; font-size: 18px; line-height: 1.6; color: #B4B4BC; }
.lkx .lkx-result p.lead b { color: #fff; }
.lkx .lkx-result .lkx-grid-3 { margin-top: 26px; }
.lkx .lkx-result .lkx-grid-3 .lkx-v { font-size: clamp(28px, 2.8vw, 38px); white-space: nowrap; }
.lkx .lkx-result .lkx-photo { aspect-ratio: 4 / 5; max-height: 560px; }
.lkx .lkx-result .lkx-photo img { object-position: 30% 50%; }
.lkx .lkx-result-note { margin-top: 18px; font-family: var(--f-mono); font-size: 11.5px; color: #6E7384; }

/* Animations */
.lkx .lkx-how.show .lkx-msg { animation: lkx-pop .4s cubic-bezier(.2,.8,.2,1) both; }
.lkx .lkx-how.show .lkx-msg:nth-child(1) { animation-delay: .2s; } .lkx .lkx-how.show .lkx-msg:nth-child(2) { animation-delay: .6s; }
.lkx .lkx-how.show .lkx-msg:nth-child(3) { animation-delay: 1s; } .lkx .lkx-how.show .lkx-msg:nth-child(4) { animation-delay: 1.4s; }
.lkx .lkx-how.show .lkx-sync::before { animation: lkx-grow .9s ease-out 1.6s both; }
.lkx .lkx-how.show .lkx-crm-row { animation: lkx-in .4s ease-out both; }
.lkx .lkx-how.show .lkx-crm-row:nth-child(2) { animation-delay: 2.0s; } .lkx .lkx-how.show .lkx-crm-row:nth-child(3) { animation-delay: 2.3s; }
.lkx .lkx-how.show .lkx-crm-row:nth-child(4) { animation-delay: 2.6s; } .lkx .lkx-how.show .lkx-crm-row:nth-child(5) { animation-delay: 2.9s; }
.lkx .lkx-ben.show .lkx-ben-item { animation: lkx-in .45s ease-out both; }
.lkx .lkx-ben.show .lkx-ben-col .lkx-ben-item:nth-child(1) { animation-delay: .2s; } .lkx .lkx-ben.show .lkx-ben-col .lkx-ben-item:nth-child(2) { animation-delay: .45s; }
.lkx .lkx-ben.show .lkx-ben-col .lkx-ben-item:nth-child(3) { animation-delay: .7s; }
@media (prefers-reduced-motion: reduce) {
  .lkx .lkx-how.show *, .lkx .lkx-how.show .lkx-sync::before, .lkx .lkx-ben.show * { animation: none !important; }
}

@media (max-width: 1024px) {
  .lkx .lkx-ben { grid-template-columns: 1fr; }
  .lkx .lkx-ben-col.left .lkx-ben-item { flex-direction: row; text-align: left; }
  .lkx .lkx-phone2 { max-width: 320px; margin: 0 auto; }
  .lkx .lkx-how-grid { grid-template-columns: 1fr; }
  .lkx .lkx-how .lkx-phone2 { max-width: 300px; margin: 0 auto; }
}
@media (max-width: 860px) {
  .lkx .lkx-meet, .lkx .lkx-chal, .lkx .lkx-teams, .lkx .lkx-sup, .lkx .lkx-result { grid-template-columns: 1fr; }
  .lkx .lkx-flow3 { grid-template-columns: 1fr; } .lkx .lkx-flow3 > span { display: none; }
  .lkx .lkx-cmp2-row { grid-template-columns: 1fr 1fr; } .lkx .lkx-cmp2-row .a { grid-column: 1 / -1; } .lkx .lkx-cmp2-row .arr { display: none; }
  .lkx .lkx-result .lkx-photo { aspect-ratio: 16 / 10; }
}
@media (max-width: 560px) {
  .lkx .lkx-ba2, .lkx .lkx-diff ul, .lkx .lkx-inbox-body { grid-template-columns: 1fr; }
  .lkx .lkx-inbox-list { border-right: 0; }
  .lkx .lkx-how-stats { grid-template-columns: 1fr 1fr 1fr; }
}
`

/* Simple stroke icons for the six benefits (brand: no emoji). */
const ic = (d: string, color = '#2B59FF') => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const BENEFIT_ICONS = [
  ic('M8 4h8v4H8zM6 8h12v12H6zM9 12h6M9 16h6'),
  ic('M12 7v5l3 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z'),
  ic('M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2', '#1E9E62'),
  ic('M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 11a2.5 2.5 0 1 0 0-5M21 20a5 5 0 0 0-4-4.9'),
  ic('M4 5h16v14H4zM8 12l3 3 5-6'),
  ic('M4 5h16v11H9l-5 4V5zM9 10h6M9 13h4'),
]

export default async function LokmaxCaseStudyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = getLokmaxContent(locale)

  const prefix = locale === 'en' ? '' : `/${locale}`
  const homeUrl = `${SITE_URL}${locale === 'en' ? '/' : `/${locale}`}`
  const hubUrl = `${SITE_URL}${prefix}/case-studies`
  const pageUrl = `${SITE_URL}${prefix}${SLUG}`
  const headline = lokmaxHeadline(t)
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
      name: 'Lokmax',
      url: 'https://lokmax.com.br',
      address: { '@type': 'PostalAddress', addressLocality: 'Nova Lima', addressRegion: 'MG', addressCountry: 'BR' },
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
    uploadDate: '2026-11-30T04:08:30-08:00',
    duration: 'PT1M24S',
    // A YouTube watch page is not a media file, so no contentUrl; embedUrl is the player.
    embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
    publisher: eazybeOrg,
  }

  const left = t.benefits.items.slice(0, 3)
  const right = t.benefits.items.slice(3)

  return (
    <div className="lkx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* 1. Hero (slide 01) */}
      <section className="lkx-hero">
        <div className="container">
          <div className="lkx-lockup" aria-label="Eazybe and Lokmax">
            <img className="lkx-lockup-logo" src="/logo-small.png" alt="Eazybe" width={274} height={64} fetchPriority="high" />
            <span className="lkx-x" aria-hidden="true">×</span>
            <img className="lkx-lockup-partner" src={`${IMG}/lokmax-logo.webp`} alt="Lokmax" width={136} height={46} />
          </div>
          <div className="lkx-hero-eyebrow">{t.hero.eyebrow}</div>
          <h1>
            <span className="lkx-h1-a">{t.hero.h1Pre && <><span className="lt">{t.hero.h1Pre}</span>{' '}</>}{t.hero.h1Company}</span>
            <span className="lkx-h1-b">{t.hero.h1Highlight}</span>
            <span className="lkx-h1-c"><span className="it">{t.hero.h1Tail}</span>{' '}{t.hero.h1Bold}</span>
          </h1>
          <p className="lkx-lede">{t.hero.subPre}<b>{t.hero.subBold}</b>{t.hero.subEnd}</p>
          <div className="lkx-hero-stats">
            {t.hero.stats.map((s) => (
              <div key={s.label} className="lkx-hero-stat">
                <div className="v">{s.value}</div>
                <div className="l">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="lkx-video">
            <VideoEmbedBlock data={{ platform: 'youtube', videoId: VIDEO_ID, title: VIDEO_TITLE }} />
          </div>
        </div>
      </section>

      {/* 2. Meet Lokmax (slide 02) */}
      <section className="lkx-sec">
        <div className="container">
          <div className="lkx-meet">
            <div>
              <div className="lkx-chipdark"><img src={`${IMG}/lokmax-logo.webp`} alt="" width={106} height={36} loading="lazy" /></div>
              <div className="lkx-tag">{t.meet.tag}</div>
              <h2 className="lkx-h2">{t.meet.h2Lead}<br /><span className="lkx-hl">{t.meet.h2Highlight}</span></h2>
              <p className="lkx-body">{t.meet.bodyPre}<b>{t.meet.bodyBold}</b>{t.meet.bodyMid}<b>{t.meet.bodyBold2}</b>{t.meet.bodyEnd}</p>
              <div className="lkx-grid-2">
                {t.meet.facts.map((f, i) => (
                  <div key={f.label} className={`lkx-card ${['blue', 'green', '', ''][i]}`}>
                    <div className={`lkx-v ${['blue', 'green', '', ''][i]}`} style={{ marginTop: 0 }}>{f.value}</div>
                    <div className="lkx-n">{f.label}</div>
                  </div>
                ))}
              </div>
              <div className="lkx-machines">{t.meet.machines}</div>
              <div className="lkx-src" style={{ marginTop: 6 }}>{t.meet.source}</div>
            </div>
            <div>
              <div className="lkx-photo">
                <img src={`${IMG}/lokmax-fleet.webp`} alt={t.meet.photoAlt} width={788} height={605} loading="lazy" />
              </div>
              <div className="lkx-diff">
                <div className="lkx-k">{t.meet.diffLabel}</div>
                <ul>{t.meet.diffs.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
              <div className="lkx-photo-src">{t.meet.photoSource}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The challenge (slide 03) */}
      <section className="lkx-sec dark">
        <div className="container">
          <div className="lkx-tag">{t.challenge.tag}</div>
          <h2 className="lkx-h2">{t.challenge.h2Lead}<br /><span className="lkx-hl">{t.challenge.h2Highlight}</span></h2>
          <div className="lkx-chal">
            <div>
              {/* Vanessa's quote waits for Lokmax's approval (see quoteApproved). */}
              {t.quoteApproved && (
                <figure className="lkx-chal-quote">
                  <blockquote lang="pt-BR">{t.challenge.quote}</blockquote>
                  <figcaption>{t.challenge.quoteBy}</figcaption>
                </figure>
              )}
              {t.challenge.cards.slice(0, 2).map((c, i) => (
                <div key={c.title} className="lkx-card">
                  <div className="num">0{i + 1}</div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              ))}
            </div>
            <div>
              <div className="lkx-ba2">
                <div>
                  <span className="badge">{t.challenge.beforeBadge}</span>
                  <h4>{t.challenge.beforeTitle}</h4>
                  <ol>{t.challenge.beforeSteps.map((s, i) => <li key={s}><i>{i + 1}</i>{s}</li>)}</ol>
                  <p className="q" lang="pt-BR">{t.challenge.beforeQuote}</p>
                </div>
                <div className="after">
                  <span className="badge">{t.challenge.afterBadge}</span>
                  <h4>{t.challenge.afterTitle}</h4>
                  <ol>{t.challenge.afterSteps.map((s, i) => <li key={s}><i>{i === 0 ? 1 : '✓'}</i>{s}</li>)}</ol>
                  <p className="ok">{t.challenge.afterNote}</p>
                </div>
              </div>
              <div className="lkx-illo-note">{t.challenge.illoNote}</div>
              <div className="lkx-card">
                <div className="num">03</div>
                <h3>{t.challenge.cards[2].title}</h3>
                <p>{t.challenge.cards[2].body}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Six benefits around one chat (slide 04, animated) */}
      <section className="lkx-sec alt">
        <div className="container">
          <div className="lkx-center">
            <div className="lkx-tag">{t.benefits.tag}</div>
            <h2 className="lkx-h2">{t.benefits.h2Lead} <span className="lkx-hl">{t.benefits.h2Highlight}</span></h2>
          </div>
          <div className="lkx-ben reveal">
            <div className="lkx-ben-col left">
              {left.map((b, i) => (
                <div key={b.title} className="lkx-ben-item">
                  <div className="lkx-ben-ic">{BENEFIT_ICONS[i]}</div>
                  <div><div className="n">0{i + 1}</div><h3>{b.title}</h3><p>{b.body}</p></div>
                </div>
              ))}
            </div>
            <div className="lkx-phone2">
              <div className="lkx-phone2-top">{t.benefits.chatTitle}<small>{t.benefits.chatSub}</small></div>
              <div className="lkx-wa" lang="pt-BR">
                {LOKMAX_BENEFIT_CHAT.map((m, i) => <div key={i} className={`lkx-msg ${m.dir}`}>{m.text}</div>)}
                <div className="lkx-synced" lang={locale}>✓ {t.benefits.synced}</div>
              </div>
            </div>
            <div className="lkx-ben-col">
              {right.map((b, i) => (
                <div key={b.title} className="lkx-ben-item">
                  <div className="lkx-ben-ic">{BENEFIT_ICONS[i + 3]}</div>
                  <div><div className="n">0{i + 4}</div><h3>{b.title}</h3><p>{b.body}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. How Eazybe works (slide 05, animated) */}
      <section className="lkx-sec dark">
        <div className="container">
          <div className="lkx-center">
            <div className="lkx-tag">{t.how.tag}</div>
            <h2 className="lkx-h2">{t.how.h2Lead} <span className="lkx-hl">{t.how.h2Highlight}</span></h2>
          </div>
          <div className="lkx-how reveal">
            <div className="lkx-how-bar"><i /><i /><i /> app.eazybe.com · Lokmax workspace</div>
            <div className="lkx-how-grid">
              <div className="lkx-phone2">
                <div className="lkx-phone2-top">Cliente · Obra BH<small>{t.how.chatSub}</small></div>
                <div className="lkx-wa" lang="pt-BR">
                  {LOKMAX_FIELD_CHAT.map((m, i) => <div key={i} className={`lkx-msg ${m.dir}`}>{m.text}</div>)}
                </div>
              </div>
              <div className="lkx-sync">{t.how.syncLabel}</div>
              <div>
                <div className="lkx-crm">
                  <div className="lkx-crm-top">{t.how.crmTitle}<span>{t.how.crmBadge}</span></div>
                  {t.how.rows.map((r, i) => <div key={r} className="lkx-crm-row"><i>{i === t.how.rows.length - 1 ? '✎' : '✓'}</i>{r}</div>)}
                </div>
                <div className="lkx-how-stats">
                  {t.how.stats.map((s) => <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}
                </div>
              </div>
            </div>
            <div className="lkx-how-note">{t.how.note}</div>
          </div>
          <div className="lkx-flow3">
            {t.how.steps.map((s, i) => (
              <Fragment key={s}>
                {i > 0 && <span aria-hidden="true">→</span>}
                <div><b>{i + 1}</b>{s}</div>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 6. One setup, 3 teams (slide 06) */}
      <section className="lkx-sec">
        <div className="container">
          <div className="lkx-teams">
            <div>
              <div className="lkx-tag">{t.teams.tag}</div>
              <div className="lkx-big3" aria-hidden="true">3</div>
              <h2 className="lkx-h2">3 {t.teams.bigLabel}</h2>
              <p className="lkx-body">
                {t.teams.bodyParts.map((p) => <span key={p.bold}><b>{p.bold}</b>{p.rest}</span>)}
                {t.teams.bodyEnd}
              </p>
            </div>
            <div className="lkx-teamcard">
              <div className="lkx-tag">{t.teams.cardTag}</div>
              <h3 className="t">{t.teams.cardTitle}</h3>
              <div className="lkx-grid-3">
                {t.teams.items.map((it, i) => (
                  <div key={it.title} className={`lkx-team ${['', 'mid', 'last'][i]}`}>
                    <span lang="pt-BR">{it.badge}</span>
                    <h4>{it.title}</h4>
                    <p>{it.body}</p>
                  </div>
                ))}
              </div>
              <div className="lkx-teamfoot">✓ {t.teams.footLabel}<b>{t.teams.footValue}</b></div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. For the supervisor (slide 07) */}
      <section className="lkx-sec dark">
        <div className="container">
          <div className="lkx-sup">
            <div className="lkx-inbox">
              <div className="lkx-inbox-in">
                <div className="lkx-inbox-top">{t.supervisor.inboxTitle}<span>{t.supervisor.inboxBadge}</span></div>
                <div className="lkx-inbox-body">
                  <div className="lkx-inbox-list">
                    {t.supervisor.chats.map((c, i) => (
                      <div key={c.who}><i>{'ABC'[i]}</i><span>{c.who}<small lang="pt-BR">{c.sub}</small></span></div>
                    ))}
                  </div>
                  <div className="lkx-inbox-chat" lang="pt-BR">
                    {LOKMAX_INBOX_CHAT.map((m, i) => <div key={i} className={`lkx-msg ${m.dir}`}>{m.text}</div>)}
                    <div className="lkx-inbox-reply" lang={locale}><span>{t.supervisor.replyPlaceholder}</span><b>{t.supervisor.takeOver}</b></div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="lkx-tag">{t.supervisor.tag}</div>
              <h2 className="lkx-h2">{t.supervisor.h2Lead}<br /><span className="lkx-hl">{t.supervisor.h2Highlight}</span></h2>
              <p className="lkx-sub" style={{ margin: '14px 0 0' }}>{t.supervisor.bodyPre}<b>{t.supervisor.bodyBold}</b>{t.supervisor.bodyEnd}</p>
              <div className="lkx-checks">{t.supervisor.checks.map((c) => <div key={c}>{c}</div>)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Before → with Eazybe (slide 08) */}
      <section className="lkx-sec alt">
        <div className="container">
          <div className="lkx-tag">{t.compare.tag}</div>
          <h2 className="lkx-h2">{t.compare.h2Lead} → <span className="lkx-hl">{t.compare.h2Highlight}</span></h2>
          <div className="lkx-cmp2">
            {t.compare.rows.map((r) => (
              <div key={r.aspect} className="lkx-cmp2-row">
                <div className="a">{r.aspect}</div>
                <div className="b">{r.before}</div>
                <div className="arr" aria-hidden="true" />
                <div className="c">{r.after}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. The result (slide 09) */}
      <section className="lkx-sec dark">
        <div className="container">
          <div className="lkx-result">
            <div>
              <div className="lkx-tag">{t.result.tag}</div>
              <h2 className="lkx-zero"><b>{t.result.big}</b><span>{t.result.bigLabel}</span></h2>
              <p className="lead">{t.result.bodyPre}<b>{t.result.bodyBold}</b>{t.result.bodyMid}<b>{t.result.bodyBold2}</b>{t.result.bodyEnd}</p>
              <div className="lkx-grid-3">
                {t.result.stats.map((s, i) => (
                  <div key={s.label} className={`lkx-card ${i === 0 ? 'g-blue' : ''}`}>
                    <div className={`lkx-v ${i === 0 ? 'blue' : ''}`} style={{ marginTop: 0 }}>{s.value}</div>
                    <div className="lkx-n">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="lkx-result-note">{t.result.note}</div>
            </div>
            <div className="lkx-photo">
              <img src={`${IMG}/lokmax-fleet.webp`} alt={t.result.photoAlt} width={788} height={605} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* 10. Why Eazybe + CTA (slide 10) */}
      <section className="lkx-sec dark">
        <div className="container">
          <div className="lkx-why">
            <div>
              <div className="lkx-tag">{t.why.tag}</div>
              <div className="lkx-grid-2">
                {t.why.stats.map((s, i) => (
                  <div key={s.label} className={`lkx-card ${['g-blue', '', 'g-yellow', 'g-green'][i]}`}>
                    <div className="lkx-v" style={{ marginTop: 0 }}>{s.value}</div>
                    <div className="lkx-n">{s.label}</div>
                  </div>
                ))}
              </div>
              <p className="lkx-why-p">{t.why.partners}</p>
            </div>
            <div className="lkx-cta-card">
              <img className="lkx-cta-logo" src="/logo-small.png" alt="Eazybe" width={274} height={64} loading="lazy" />
              <h2>{t.finalCta.h2Lead} <span style={{ color: '#2B59FF' }}>{t.finalCta.h2Highlight}</span></h2>
              <p>{t.finalCta.body}</p>
              <div className="lkx-cta-btns">
                <a href={pricingHref} className="btn btn-primary btn-lg">{t.finalCta.primary}</a>
                <a href={demoHref} className="btn btn-lg">{t.finalCta.secondary}</a>
              </div>
              <div className="lkx-cta-foot">{t.finalCta.footnote}</div>
              <a className="lkx-back" href={`${prefix}/case-studies`}>← {t.finalCta.backToHub}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
