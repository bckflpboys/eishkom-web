import Link from 'next/link';
import ContactForm from '../../components/ContactForm';
import Icon from '../../components/Icons';

export const metadata = {
  title: 'Contact',
  description: 'Request Stage 1 access, bring Eishkom to a school, or talk to us about the API and on-device builds.',
};

const tracks = [
  {
    icon: 'grad',
    title: 'High School Pilot',
    target: 'Schools & Tutors',
    desc: 'Deploy offline Gariep on student phones or lab PCs with zero data cost.',
    badge: 'Pilot program',
  },
  {
    icon: 'chip',
    title: 'Developer & EdTech',
    target: 'App Teams',
    desc: 'Integrate the OpenAI-compatible Stage 1 API or license raw GGUF weights.',
    badge: 'API keys',
  },
  {
    icon: 'book',
    title: 'Publisher & NGO',
    target: 'Curriculum Teams',
    desc: 'Fine-tune a Stage model on bespoke textbooks or regional language dialects.',
    badge: 'Custom weights',
  },
];

const checklist = [
  { text: 'Target devices: 4 GB+ Android smartphones or Windows/Linux PCs', checked: true },
  { text: 'CAPS syllabus alignment: Grades 7 through 12', checked: true },
  { text: 'Language focus: English and Afrikaans bilingual instruction', checked: true },
  { text: 'Zero data budget: runs 100% offline via local GGUF engine', checked: true },
];

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="orb orb-a" />
          <span className="grid-lines" />
        </div>
        <div className="wrap page-hero-grid">
          <div>
            <span className="eyebrow"><span className="status-dot" /> Stage 1 Access · Pilots & API</span>
            <h1>Talk to us.</h1>
            <p className="lede">
              Whether you are a teacher looking to run offline study sessions or an engineer embedding Stage 1 in your app, let us know what you are building.
            </p>
            <div className="hero-actions">
              <a className="btn" href="mailto:hello@eishkom.ai">Email hello@eishkom.ai <Icon name="mail" size={18} /></a>
              <Link className="btn alt" href="/docs">Developer docs</Link>
            </div>
          </div>

          <div className="contact-hero-card">
            <div className="contact-status"><span className="status-dot" /> Now accepting Stage 1 pilot schools</div>
            <div className="contact-method">
              <span className="contact-method-icon"><Icon name="mail" size={20} /></span>
              <div><span>Direct email</span><strong>hello@eishkom.ai</strong></div>
            </div>
            <div className="contact-method">
              <span className="contact-method-icon"><Icon name="clock" size={20} /></span>
              <div><span>Average response time</span><strong>&lt; 24 hours</strong></div>
            </div>
            <div className="contact-method">
              <span className="contact-method-icon"><Icon name="shield" size={20} /></span>
              <div><span>Data privacy</span><strong>POPIA compliant · No child data tracked</strong></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Audience Tracks ── */}
      <section className="section tight">
        <div className="wrap">
          <div className="contact-tracks-grid">
            {tracks.map((t) => (
              <div className="track-card" key={t.title}>
                <div className="track-card-head">
                  <span className="track-icon"><Icon name={t.icon} size={22} /></span>
                  <span className="badge live">{t.badge}</span>
                </div>
                <span className="mono">{t.target}</span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact-grid">
          <ContactForm />

          <aside className="contact-side">
            {/* ── Pilot Checklist ── */}
            <div className="side-card">
              <span className="mono">Pilot Readiness Checklist</span>
              <div className="pilot-checklist">
                {checklist.map((item, idx) => (
                  <div className="check-item" key={idx}>
                    <span className="check-icon"><Icon name="check" size={14} /></span>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="side-card">
              <span className="mono">What Happens Next</span>
              <div className="next-steps">
                <div><span className="next-n">01</span><p>We review your learner cohort and recommend the ideal tier (Gariep vs Kendal).</p></div>
                <div><span className="next-n">02</span><p>We provide the offline APK / GGUF bundle or API authentication credentials.</p></div>
                <div><span className="next-n">03</span><p>Direct Slack / WhatsApp support channel with the Eishkom core AI lab team.</p></div>
              </div>
            </div>

            <div className="side-card highlight">
              <span className="mono">For South African Schools</span>
              <h3>No Cost for Public Pilots.</h3>
              <p>Stage 1 offline mobile tutor builds are made freely available for vetted state high schools and educational charities.</p>
              <Link className="text-link" href="/services">Read school program <Icon name="arrow" size={16} /></Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
