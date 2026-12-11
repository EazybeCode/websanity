'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'

// Prefix internal href paths with the active locale.
// Special case: root path "/" becomes "/<locale>" (no trailing slash).
function withLocale(href: string, locale: string): string {
  if (locale === 'en') return href
  if (!href || !href.startsWith('/')) return href
  if (href === '/#' || href === '#') return href
  if (href === '/') return `/${locale}`
  return `/${locale}${href}`
}

// "<Brand> WhatsApp" label (matches the nav Integrations dropdown). Brand names
// don't translate, so this is the same across locales.
const intLabel = (brand: string) => `${brand} WhatsApp`

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.eazybe.workspace'

// Mobile-only suffix word: desktop shows "HubSpot WhatsApp", mobile shows
// "HubSpot WhatsApp Integration" (localized). Shown/hidden via .footer-int-word.
const INT_WORD: Record<string, string> = {
  en: 'Integration', es: 'Integración', br: 'Integração', tr: 'Entegrasyonu',
}

// Column structure with translation keys. Each item references a key in
// landingV3.footer so its display label tracks the active locale. The `href`
// stays static. `literalName` shortcircuits the translation (used for brand
// names that don't change across locales). `brand` renders as the
// "<brand> WhatsApp" label.
const COLS: { titleKey: string; items: { nameKey?: string; navKey?: string; literalName?: string; brand?: string; href: string; badgeKey?: string }[] }[] = [
  {
    titleKey: 'colAgents',
    items: [
      { nameKey: 'itemCrmSync', href: '/whatsapp-ai-agent#crm-sync' },
      { nameKey: 'itemLeadQual', href: '/whatsapp-ai-agent#lead-qualification' },
      { nameKey: 'itemRevenueOps', href: '/whatsapp-ai-agent#revenue' },
      { nameKey: 'itemCustomerSuccess', href: '/whatsapp-ai-agent#customer-success' },
      { nameKey: 'itemMcp', href: '/mcp', badgeKey: 'badgeNew' },
      { nameKey: 'itemAllAgents', href: '/whatsapp-ai-agent' },
    ],
  },
  {
    titleKey: 'colIntegrations',
    items: [
      { brand: 'HubSpot', href: '/hubspot-whatsapp-integration' },
      { brand: 'Salesforce', href: '/salesforce-whatsapp-integration' },
      { brand: 'Zoho CRM', href: '/zoho-whatsapp-integration' },
      { brand: 'Pipedrive', href: '/pipedrive-whatsapp-integration' },
      { brand: 'Google Sheets', href: '/google-sheets-whatsapp-integration' },
      { brand: 'Bitrix24', href: '/bitrix24-whatsapp-integration' },
      { brand: 'Freshdesk', href: '/freshdesk-whatsapp-integration' },
      { brand: 'LeadSquared', href: '/leadsquared-whatsapp-integration' },
      { nameKey: 'itemAllIntegrations', href: '/integrations' },
    ],
  },
  {
    titleKey: 'colFeatures',
    items: [
      { nameKey: 'itemTeamInbox', href: '/features/team-inbox' },
      { nameKey: 'itemCloudBackup', href: '/features/cloud-backup' },
      { nameKey: 'itemQuickReply', href: '/features/quick-reply' },
      { nameKey: 'itemScheduler', href: '/features/scheduler' },
      { nameKey: 'itemRevenueInbox', href: '/features/revenue-inbox' },
      { nameKey: 'itemRepRadar', href: '/features/rep-radar' },
      { nameKey: 'itemWhatsappCopilot', href: '/features/whatsapp-copilot' },
      { nameKey: 'itemWhatsappCrm', href: '/features/whatsapp-crm' },
      { nameKey: 'itemAllFeatures', href: '/features' },
    ],
  },
  {
    titleKey: 'colResources',
    items: [
      { nameKey: 'itemBlog', href: '/blog' },
      { nameKey: 'itemCaseStudies', href: '/case-studies' },
      { nameKey: 'itemHelpCenter', href: 'https://help.eazybe.com/introduction' },
      { nameKey: 'itemComparison', href: '/comparison' },
      { nameKey: 'itemPricing', href: '/pricing' },
      { nameKey: 'itemAbout', href: '/about-us' },
      { nameKey: 'itemContact', href: 'https://wa.me/916364346419' },
    ],
  },
  {
    titleKey: 'colCalling',
    items: [
      { navKey: 'callingAutoName', href: '/calling/auto-dialer' },
      { navKey: 'callingVirtualName', href: '/calling/virtual-phone-number' },
      { navKey: 'callingTrackName', href: '/calling/call-tracking' },
      { navKey: 'callingSimName', href: '/calling/sim-based-calling' },
      { navKey: 'callingRecName', href: '/calling/call-recording' },
      { navKey: 'callingVsName', href: '/calling/sim-vs-cloud-calling' },
      { nameKey: 'itemCallingAll', href: '/calling' },
    ],
  },
  {
    titleKey: 'colTools',
    items: [
      { nameKey: 'itemLiveChatWidget', href: '/whatsapp-chat-widget', badgeKey: 'badgeNew' },
      { nameKey: 'itemChatLink', href: '/whatsapp-chat-link-generator', badgeKey: 'badgeNew' },
      { nameKey: 'itemQrGenerator', href: '/whatsapp-qr-code-generator', badgeKey: 'badgeNew' },
      { nameKey: 'itemAllTools', href: '/tools' },
    ],
  },
  {
    titleKey: 'colWhatsappApi',
    items: [
      { nameKey: 'itemCoexistence', href: '/whatsapp-api/coexistence' },
      { nameKey: 'itemTemplates', href: '/whatsapp-api/templates' },
      { nameKey: 'itemBroadcast', href: '/whatsapp-api/broadcast' },
      { nameKey: 'itemAllWhatsappApi', href: '/whatsapp-api' },
    ],
  },
  {
    titleKey: 'colCompany',
    items: [
      { nameKey: 'itemAbout', href: '/about-us' },
      { nameKey: 'itemCareers', href: '#', badgeKey: 'itemHiring' },
      { nameKey: 'itemPartner', href: '/become-our-partner' },
      { nameKey: 'itemContact', href: 'https://wa.me/916364346419' },
    ],
  },
]

export function Footer() {
  const t = useTranslations('landingV3.footer')
  const tRoot = useTranslations()
  const tNav = useTranslations('landingV3.nav')
  const locale = useLocale()
  const lh = (href: string) => withLocale(href, locale)
  const cols = COLS
  const playBadge = (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={tRoot('blog.sidebar.appBadgeAria')}
      className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 transition-opacity hover:opacity-85"
      style={{ background: '#000', color: '#fff', border: '1px solid #A6A6A6' }}
    >
      <svg width="20" height="22" viewBox="0 0 24 26" aria-hidden="true">
        <path fill="#00D7FE" d="M1.1.6C.8.9.6 1.4.6 2v22c0 .6.2 1.1.5 1.4l.1.1L13.5 13.1v-.3L1.2.5z" />
        <path fill="#FFCE00" d="M17.6 17.3l-4.1-4.2v-.3l4.1-4.1.1.1 4.9 2.8c1.4.8 1.4 2.1 0 2.9l-4.9 2.8z" />
        <path fill="#FF3A44" d="M17.7 17.2L13.5 13 1.1 25.4c.5.5 1.2.5 2.1.1l14.5-8.3" />
        <path fill="#00F076" d="M17.7 8.8L3.2.5C2.3 0 1.6.1 1.1.6L13.5 13z" />
      </svg>
      <span className="flex flex-col items-start text-left leading-none">
        <span style={{ fontSize: 9, letterSpacing: '0.04em' }}>{tRoot('blog.sidebar.appGetItOn')}</span>
        <span style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>Google Play</span>
      </span>
    </a>
  )
  const [openCols, setOpenCols] = useState<Set<number>>(new Set())
  const toggleCol = (i: number) => {
    setOpenCols((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }
  const renderCol = (c: (typeof COLS)[number], idx: number) => {
    const isOpen = openCols.has(idx)
    return (
      <div key={c.titleKey} className={`footer-col${isOpen ? ' open' : ''}`}>
        <button
          type="button"
          className="footer-col-toggle"
          onClick={() => toggleCol(idx)}
          aria-expanded={isOpen}
          aria-controls={`footer-col-${idx}`}
        >
          <h3>{t(c.titleKey)}</h3>
          <span className="footer-col-chev" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </span>
        </button>
        <ul id={`footer-col-${idx}`}>
          {c.items.map((i, j) => {
            const label = i.brand ? intLabel(i.brand) : i.navKey ? tNav(i.navKey) : (i.literalName ?? (i.nameKey ? t(i.nameKey) : ''))
            return (
              <li key={`${idx}-${j}-${label}`}>
                <a
                  href={lh(i.href)}
                  {...(i.href.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  {label}
                  {i.brand && (
                    <span className="footer-int-word">{INT_WORD[locale] || INT_WORD.en}</span>
                  )}
                  {i.badgeKey && <span className="footer-col-badge">{t(i.badgeKey)}</span>}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href={lh('/')} aria-label={t('logoAria')} style={{ display: 'inline-block', marginBottom: 14 }}>
              <img
                src="/logo-small.png"
                alt="Eazybe Logo"
                width={137}
                height={32}
                loading="lazy"
                decoding="async"
                style={{ height: 32, width: 'auto', objectFit: 'contain' }}
              />
            </a>
            <p>{t('tagline')}</p>
            <div className="footer-socials">
              <span className="footer-socials-label">{t('connectLabel')}</span>
              <div className="footer-socials-icons">
                <a href="https://x.com/EazybeHQ" aria-label="Twitter / X" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href="https://www.linkedin.com/company/eazybe" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/></svg>
                </a>
                <a href="https://www.facebook.com/EazyBe.WhatsApp.Marketing/" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="https://www.youtube.com/@eazybe" aria-label="YouTube" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
                <a href="https://www.instagram.com/eazybe.supercharge/" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                <a href="https://www.threads.com/@eazybe.supercharge" aria-label="Threads" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.745-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.235-9.704c-.376 0-.74.013-1.089.04-1.143.084-1.86.625-1.86 1.387 0 .79.99 1.21 1.857 1.21.992 0 1.751-.434 2.105-1.224.214-.475.214-.967.214-1.336-.39-.044-.81-.067-1.227-.067Z"/></svg>
                </a>
                <a href="https://www.tiktok.com/@eazybe_" aria-label="TikTok" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
                </a>
                <a href="https://play.google.com/store/apps/details?id=com.eazybe.workspace" aria-label="Get Eazybe on Google Play" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/></svg>
                </a>
              </div>

              {/* Phones can't scan their own screen, so they get the Play badge only, right under the social icons. */}
              <div className="mt-4 min-[821px]:hidden">{playBadge}</div>

              {/* Clutch award badges */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/trust-badges/clutch-ai-consulting-us-2026.webp" width={440} height={424} alt="Clutch — Top AI Consulting Company, United States 2026" loading="lazy" className="h-16 w-auto md:h-[72px]" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/trust-badges/clutch-software-developers-mo-2026.webp" width={440} height={424} alt="Clutch — Top Software Developers, Missouri 2026" loading="lazy" className="h-16 w-auto md:h-[72px]" />
              </div>
            </div>

            {/* Partner badges — shown in the brand column below the socials */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/trust-badges/hubspot-partner.webp" width={1103} height={462} alt="HubSpot App Partner" loading="lazy" className="h-12 w-auto rounded-md md:h-14" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/trust-badges/meta-businedd-partner.webp" width={885} height={417} alt="Meta Business Partner" loading="lazy" className="h-12 w-auto rounded-md md:h-14" />
            </div>

          </div>

          {/* Awards & recognition (mobile only) — on the ≤820px single-column stack
              the badge sits right after the brand, before the Agents section. Hidden
              on wider grids where the desktop copy below handles placement. */}
          <div className="min-w-0 flex items-start max-[820px]:mt-2 max-[820px]:mb-4 min-[821px]:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/trust-badges/awards.webp" width={1897} height={829}
              alt="Eazybe awards and certifications — Meta Business certifications and G2 Spring 2026 badges"
              loading="lazy"
              className="block h-auto w-full max-w-[520px]"
            />
          </div>

          {/* Row 1 columns: Agents, Integrations, Features, Resources */}
          {cols.slice(0, 4).map((c, idx) => renderCol(c, idx))}

          {/* Awards & recognition (desktop/tablet) — placed at the start of row 2 (the
              former Tools + WhatsApp API position, under the brand), spanning two columns
              on the wide 5-column grid (>=1140px). Hidden on the ≤820px stack where the
              mobile copy above renders it before the Agents section instead. */}
          {/* Row 2 has four columns (Calling included), so the badge takes one. */}
          <div className="min-w-0 flex flex-col items-start gap-6 max-[820px]:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/trust-badges/awards.webp" width={1897} height={829}
              alt="Eazybe awards and certifications — Meta Business certifications and G2 Spring 2026 badges"
              loading="lazy"
              className="block h-auto w-full max-w-[520px]"
            />
            {/* Mobile app: same QR, badge and copy as the blog's AppDownloadCard, side by side so it stays short. */}
            <div className="flex items-center gap-4">
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="block shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/blog/eazybe-app-qr.svg" width={96} height={96} alt={tRoot('blog.sidebar.appQrAlt')} loading="lazy" className="block h-24 w-24 rounded-lg" />
              </a>
              <div>
                <p className="mb-3 text-sm font-semibold" style={{ color: '#fff' }}>{tRoot('blog.sidebar.appTitle')}</p>
                {playBadge}
              </div>
            </div>
          </div>

          {/* Row 2 columns: Tools, WhatsApp API, Company (shifted right of the awards badge) */}
          {cols.slice(4).map((c, i) => renderCol(c, i + 4))}
        </div>

        <div className="footer-watermark" aria-hidden="true" />{/* "EAZYBE" rendered via CSS ::before to keep it out of the a11y tree and contrast audits */}

        <div className="footer-baseline">
          <p className="footer-baseline-line">
            {t('copyright')} <span className="footer-baseline-sep">|</span> {t('copyrightSuffix')}
          </p>

          {/* Security & compliance trust badges */}
          <div className="mt-5 mb-1 text-center">
            <p className="mb-3 md:mb-4 text-xs md:text-sm font-semibold text-white/90">{t('securityTitle')}</p>
            <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/trust-badges/soc2-type2.webp" width={480} height={480} alt="SOC 2 Type II Certified" loading="lazy" className="h-9 w-auto md:h-12" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/trust-badges/gdpr.webp" width={1024} height={645} alt="GDPR Compliant" loading="lazy" className="h-9 w-auto md:h-12" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/trust-badges/ccpa.webp" width={1254} height={673} alt="CCPA Ready" loading="lazy" className="h-9 w-auto md:h-12" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/trust-badges/privacy-shield.webp" width={1254} height={636} alt="Privacy Shield Framework" loading="lazy" className="h-9 w-auto md:h-12" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/trust-badges/pci-dss.webp" width={1254} height={734} alt="PCI DSS Compliant" loading="lazy" className="h-9 w-auto md:h-12" />
            </div>
          </div>

          <nav className="footer-baseline-links" aria-label={t('policyAria')}>
            <a href={lh('/terms')}>{t('terms')}</a>
            <span className="footer-baseline-sep">|</span>
            <a href={lh('/privacy')}>{t('privacy')}</a>
            <span className="footer-baseline-sep">|</span>
            <a href={lh('/msa')}>{t('msa')}</a>
            <span className="footer-baseline-sep">|</span>
            <a href={lh('/dpa')}>{t('dpa')}</a>
            <span className="footer-baseline-sep">|</span>
            <a href={lh('/sitemap')}>{t('sitemap')}</a>
            <span className="footer-baseline-sep">|</span>
            <a href={lh('/feeds')}>{t('rss')}</a>
            <span className="footer-baseline-sep">|</span>
            <a href={lh('/security')}>{t('security')}</a>
          </nav>

          <div className="footer-payments" role="group" aria-label="Accepted payment methods">
            <span className="footer-payments-label">{t('weAccept')}</span>
            <span className="footer-payment apple-pay" role="img" aria-label="Apple Pay">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 12.04c-.03-3.16 2.58-4.68 2.69-4.76-1.47-2.14-3.75-2.44-4.55-2.47-1.94-.2-3.79 1.14-4.77 1.14-.99 0-2.51-1.11-4.13-1.08-2.12.03-4.08 1.23-5.17 3.13-2.21 3.83-.56 9.49 1.59 12.6 1.05 1.52 2.3 3.23 3.93 3.17 1.58-.06 2.18-1.02 4.09-1.02s2.45 1.02 4.12.99c1.7-.03 2.78-1.55 3.82-3.08 1.2-1.77 1.69-3.49 1.71-3.58-.04-.02-3.28-1.26-3.32-4.99zM14.06 3.66c.87-1.06 1.46-2.52 1.3-3.99-1.25.05-2.78.83-3.68 1.88-.8.93-1.51 2.43-1.32 3.87 1.4.1 2.82-.71 3.7-1.76z"/></svg>
              <span>Pay</span>
            </span>
            <span className="footer-payment amex">AMEX</span>
            <span className="footer-payment gpay" role="img" aria-label="Google Pay">
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Pay</span>
            </span>
            <span className="footer-payment mc" role="img" aria-label="Mastercard">
              <svg width="22" height="14" viewBox="0 0 36 22" aria-hidden="true">
                <circle cx="13" cy="11" r="10" fill="#EB001B"/>
                <circle cx="23" cy="11" r="10" fill="#F79E1B" opacity="0.92"/>
                <path d="M18 4a10 10 0 010 14 10 10 0 010-14z" fill="#FF5F00"/>
              </svg>
            </span>
            <span className="footer-payment visa">VISA</span>
            <span className="footer-payment paypal" role="img" aria-label="PayPal">
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#003087" d="M8.3 3h6.4c2.4 0 4.1 1 4.7 2.7.5 1.6.1 3.3-1 4.6-1.2 1.4-3 2.1-5.3 2.1h-2c-.4 0-.7.3-.8.7l-.6 3.7c0 .2-.2.4-.4.4H7.4c-.4 0-.7-.4-.6-.8l1-7c.1-.5.6-.9 1.1-.9h2.3c1.4 0 2.5-.4 3-1.3.3-.6.3-1.1.1-1.5-.3-.5-1-.7-2-.7H8.7c-.5 0-.9.4-1 .9L7 11c0 .2-.2.4-.4.4H4.7c-.4 0-.7-.4-.6-.8L5.9 1.8c.1-.5.5-.8 1-.8h1.4z"/>
                <path fill="#0070BA" d="M19.7 6.5c-.3 2-1.7 3.4-3.9 3.4h-1.6c-.5 0-.9.4-1 .9l-.8 5.1c0 .3-.3.5-.6.5h-1.9c-.3 0-.5-.3-.5-.6l.2-1.2c0-.3.3-.5.6-.5h1c2.6 0 4.7-1 5.6-3.6.4-1.1.4-2 .1-2.8.3.2.5.5.6.8z"/>
              </svg>
              <span>PayPal</span>
            </span>
            <span className="footer-payments-more">{t('moreCount')}</span>
          </div>
          <p className="footer-disclaimer">
            {t('disclaimer')}
          </p>
        </div>
      </div>
    </footer>
  )
}
