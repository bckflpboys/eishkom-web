import './globals.css';
import Link from 'next/link';
import { Space_Grotesk, IBM_Plex_Mono, Figtree } from 'next/font/google';
import Mark from '../components/Mark';
import Icon from '../components/Icons';

const sans = Space_Grotesk({ subsets: ['latin'], variable: '--sans', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--mono', display: 'swap' });
const display = Figtree({ subsets: ['latin'], variable: '--display', display: 'swap' });

export const metadata = {
  title: { default: 'Eishkom — Small models. Big reach.', template: '%s · Eishkom' },
  description:
    'Eishkom builds Gariep, Kendal and Koeberg: small, bilingual AI tutors for CAPS Grades 7–12 that run offline on the phones learners already own.',
  keywords: ['Eishkom', 'South African AI', 'CAPS tutor', 'offline AI', 'Gariep', 'Kendal', 'Koeberg', 'Afrikaans AI'],
  openGraph: {
    title: 'Eishkom — Small models. Big reach.',
    description:
      'A bilingual CAPS tutor that runs offline on a 4 GB phone. Meet Gariep, Kendal and Koeberg.',
    type: 'website',
    locale: 'en_ZA',
    siteName: 'Eishkom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eishkom — Small models. Big reach.',
    description: 'A bilingual CAPS tutor that runs offline on a 4 GB phone.',
  },
};

const nav = [
  ['Products', '/products'],
  ['Docs', '/docs'],
  ['Changelog', '/changelog'],
  ['Services', '/services'],
  ['Contact', '/contact'],
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${display.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>

        <header className="site-header">
          <div className="wrap nav">
            <Link className="brand" href="/" aria-label="Eishkom home">
              <Mark size={36} />
              <span className="brand-text">
                <strong>Eishkom</strong>
                <small>AI Lab · South Africa</small>
              </span>
            </Link>

            <nav className="nav-links" aria-label="Main">
              {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>

            <div className="nav-end">
              <span className="nav-stage"><span className="status-dot" />Stage 1 in development</span>
              <Link className="nav-cta" href="/contact">
                Request access <Icon name="arrowUpRight" size={16} />
              </Link>
              <details className="mobile-menu">
                <summary aria-label="Open menu">
                  <Icon name="menu" size={22} />
                </summary>
                <div className="mobile-panel">
                  {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
                  <Link className="mobile-panel__cta" href="/contact">Request Stage 1 access</Link>
                </div>
              </details>
            </div>
          </div>
        </header>

        <main id="main">{children}</main>

        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div className="footer-brand">
              <Link className="brand" href="/" aria-label="Eishkom home">
                <Mark size={34} />
                <span className="brand-text">
                  <strong>Eishkom</strong>
                  <small>AI Lab · South Africa</small>
                </span>
              </Link>
              <p>Small, bilingual models for the classroom in your pocket.</p>
              <p className="footer-status"><span className="status-dot" />Stage 1 in development</p>
            </div>

            <div className="footer-col">
              <h3>Product</h3>
              <Link href="/products">Models</Link>
              <Link href="/docs">Docs</Link>
              <Link href="/changelog">Changelog</Link>
              <Link href="/contact">Request access</Link>
            </div>

            <div className="footer-col">
              <h3>Company</h3>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact</Link>
              <a href="mailto:hello@eishkom.ai">hello@eishkom.ai</a>
            </div>

            <div className="footer-cta">
              <span className="mono">Build with us</span>
              <h3>Bring Stage 1 to your school or app.</h3>
              <Link className="btn btn-sm" href="/contact">
                Talk to us <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>

          <div className="wrap footer-bottom">
            <p>© {new Date().getFullYear()} Eishkom. Built in South Africa.</p>
            <p className="mono">CAPS · EN + AF · Offline</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
