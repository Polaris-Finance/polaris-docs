import { Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import Script from 'next/script'
import { A11yEnhancements } from '../components/A11yEnhancements'
import { AskTheGuide } from '../components/AskTheGuide'
import { ImageZoomEnhancements } from '../components/ImageZoomEnhancements'
import { PolarisFooter } from '../components/PolarisFooter'
import { NavbarActions } from '../components/navigation/NavbarActions'
import { JsonLd } from './JsonLd'
import { buildGlobalJsonLd, metadataBase } from './seo.mjs'
import {
  absoluteUrl,
  markdownPathForRoute,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  pathWithBase,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_TITLE_TEMPLATE
} from './site-config.mjs'
import 'nextra-theme-docs/style.css'
import './globals.css'
import './ask-the-guide.css'
import './brand-type.css'

const GOOGLE_ANALYTICS_ID = 'G-JPV6PSJCVX'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap'
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  // Headings render at 600 only (article h1/h2/h3 pin the weight), so the
  // 700 face was dead payload.
  weight: ['600'],
  variable: '--font-serif',
  display: 'swap'
})

export const metadata = {
  metadataBase: metadataBase(),
  title: {
    default: SITE_TITLE,
    template: SITE_TITLE_TEMPLATE
  },
  description: SITE_DESCRIPTION,
  icons: {
    icon: [
      { url: pathWithBase('/favicon.ico'), sizes: 'any' },
      { url: pathWithBase('/favicon.svg'), type: 'image/svg+xml' },
      { url: pathWithBase('/favicon.png'), type: 'image/png', sizes: '192x192' }
    ],
    shortcut: pathWithBase('/favicon.ico'),
    apple: [{ url: pathWithBase('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' }]
  },
  alternates: {
    canonical: pathWithBase('/'),
    types: {
      'text/markdown': [
        { url: pathWithBase(markdownPathForRoute('/')), title: 'Markdown: Polaris Documentation' },
        { url: pathWithBase('/llms.txt'), title: 'llms.txt' },
        { url: pathWithBase('/llms-full.txt'), title: 'llms-full.txt' }
      ],
      'application/json': [{ url: pathWithBase('/llms-index.json'), title: 'LLM docs index' }]
    }
  },
  applicationName: SITE_NAME,
  appleWebApp: { title: SITE_NAME },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: pathWithBase('/'),
    images: [
      {
        url: absoluteUrl(OG_IMAGE_PATH),
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: OG_IMAGE_ALT
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: absoluteUrl(OG_IMAGE_PATH),
        alt: OG_IMAGE_ALT
      }
    ]
  }
}

// Own anchor (not Nextra's auto logo link) so the accessible name matches the
// visible Polaris wordmark + "Docs" label. Nextra's hardcoded
// aria-label="Home page" would otherwise trip axe's label-content-name-mismatch.
const logo = (
  <a href={pathWithBase('/')} className="pl-logo-link" aria-label="Polaris Docs">
    <span className="pl-logo-wordmark" aria-hidden="true">
      <img
        src={pathWithBase('/polaris-logo-black.svg')}
        alt=""
        className="pl-logo-image pl-logo-image-light"
        width={91}
        height={23}
      />
      <img
        src={pathWithBase('/polaris-logo-white.svg')}
        alt=""
        className="pl-logo-image pl-logo-image-dark"
        width={91}
        height={23}
      />
    </span>
  </a>
)

// Docs and Academy tabs next to the wordmark. The Academy is a static site in
// public/academy, so it is a plain link.
const sectionTabs = (
  <nav className="pl-section-tabs" aria-label="Sections">
    <a className="pl-section-tab" href={pathWithBase('/')} aria-current="page">
      Docs
    </a>
    <a className="pl-section-tab" href={pathWithBase('/academy/')}>
      Academy
    </a>
  </nav>
)

const navbar = (
  <Navbar
    logo={
      <>
        {logo}
        {sectionTabs}
      </>
    }
    logoLink={false}
  >
    <NavbarActions />
  </Navbar>
)

const footer = <PolarisFooter />

export default async function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${inter.variable} ${cormorant.variable}`}
    >
      <Head
        color={{
          hue: { dark: 0, light: 41 },
          saturation: { dark: 0, light: 42 },
          lightness: { dark: 76, light: 37 }
        }}
        backgroundColor={{ dark: '#16171b', light: '#ffffff' }}
      />
      <body>
        <JsonLd data={buildGlobalJsonLd()} />
        <Layout
          navbar={navbar}
          footer={footer}
          pageMap={await getPageMap()}
          search={null}
          editLink={null}
          feedback={{ content: null }}
          sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: false }}
          nextThemes={{ defaultTheme: 'system' }}
        >
          {children}
        </Layout>
        <A11yEnhancements />
        <ImageZoomEnhancements />
        <AskTheGuide />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            if (window.location.hostname === 'docs.polaris.finance') {
              gtag('config', '${GOOGLE_ANALYTICS_ID}');
            }
          `}
        </Script>
      </body>
    </html>
  )
}
