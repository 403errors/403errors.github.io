import type { Metadata } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { LenisProvider } from '@/components/ui/LenisProvider';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { EasterEggs, SectionGlitchObserver } from '@/components/ui/EasterEggs';
import { BootSequence } from '@/components/loader/BootSequence';
import './globals.css';

/* ── Fonts ─────────────────────────────────────────── */
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

/* ── Metadata ──────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL('https://403errors.github.io'),
  title: {
    default: 'Sameer Verma | AI Researcher & Systems Architect',
    template: '%s | Sameer Verma',
  },
  description:
    'AI Researcher at Wipro. Specializing in multi-agent reasoning, GraphRAG, and enterprise-grade production AI architectures.',
  keywords: [
    'Sameer Verma', 'AI Researcher', 'AI Engineer', 'Systems Architect', 'Multi-Agent Systems',
    'GraphRAG', 'LangGraph', 'ReAct Agents', 'Machine Learning', 'RepoMind', 'EchoTasks',
    'Next.js', 'Python', 'Azure', 'GCP',
  ],
  authors: [{ name: 'Sameer Verma', url: 'https://github.com/403errors' }],
  creator: 'Sameer Verma',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://403errors.github.io',
    siteName: 'devsameer',
    title: 'Sameer Verma | AI Researcher & Systems Architect',
    description: 'AI Researcher at Wipro. Building multi-agent systems, GraphRAG pipelines, and enterprise AI architectures.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Sameer Verma — AI Researcher & Systems Architect' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sameer Verma | AI Researcher',
    description: 'AI Researcher at Wipro. Building multi-agent systems, GraphRAG pipelines, and enterprise AI architectures.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: { canonical: 'https://403errors.github.io' },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  verification: {
    google: 'UkRCYeGXDptF64Z3y2sS0d2AUkCSuirzjRZQJUz1iEQ',
  },
};

/* ── JSON-LD ───────────────────────────────────────── */
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sameer Verma',
  jobTitle: 'AI Researcher & Systems Architect',
  url: 'https://403errors.github.io',
  email: 'pieisnot22by7@gmail.com',
  sameAs: ['https://github.com/403errors', 'https://linkedin.com/in/127001-sameer'],
  knowsAbout: ['Artificial Intelligence', 'Machine Learning', 'Multi-Agent Systems', 'LangGraph', 'GraphRAG', 'Python', 'Next.js', 'Azure', 'GCP'],
};

/* ── Root Layout ───────────────────────────────────── */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          id="person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
          suppressHydrationWarning
        />
        {/* A11y: skip to content */}
        <a href="#main" className="skip-to-content">
          Skip to main content
        </a>

        {/* Global layout providers & chrome */}
        <LenisProvider>
          <ScrollProgress />
          <CustomCursor />
          <EasterEggs />
          <SectionGlitchObserver />
          <BootSequence>
            <Navbar />
            <main id="main" className="overflow-x-hidden w-full max-w-[100vw]">{children}</main>
            <Footer />
          </BootSequence>
        </LenisProvider>
      </body>
    </html>
  );
}
