import Link from 'next/link';
import { tiers, stages, faqs, nameStory, shipBar } from '../../lib/data';
import ModelTabs from '../../components/ModelTabs';
import RadarChart from '../../components/RadarChart';
import Icon from '../../components/Icons';

export const metadata = {
  title: 'Products',
  description: 'Meet Gariep, Kendal and Koeberg: three sizes of the same bilingual CAPS tutor, from a 4 GB phone to the cloud.',
};

const compareRows = [
  ['Parameters', 'params'],
  ['Quantization', 'quant'],
  ['Footprint', 'footprint'],
  ['Runs on', 'device'],
  ['Best for', 'bestFor'],
  ['Status', 'status'],
];

export default function Products() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="orb orb-a" />
          <span className="grid-lines" />
        </div>
        <div className="wrap page-hero-grid">
          <div>
            <span className="eyebrow"><span className="status-dot" /> Product family · Stage 1</span>
            <h1>One family.<br />Three reaches.</h1>
            <p className="lede">
              The same bilingual tutor, exported for the device in front of the learner.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/contact">Request access <Icon name="arrow" size={18} /></Link>
              <Link className="btn alt" href="/docs">Read the docs</Link>
            </div>
          </div>

          <div className="hero-stat-card">
            <div className="stat-row"><span>Parameters</span><strong>2B → 4B</strong></div>
            <div className="stat-row"><span>Footprint</span><strong>1.3 → 3.6 GB</strong></div>
            <div className="stat-row"><span>Languages</span><strong>EN + AF</strong></div>
            <div className="stat-row"><span>Minimum device</span><strong>4 GB phone</strong></div>
            <div className="stat-spark" aria-hidden="true">
              {[38, 54, 72, 62, 88, 100, 76, 92].map((height, index) => (
                <span key={index} style={{ '--h': `${height}%`, '--i': index }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Explore</span>
              <h2>Pick a model.</h2>
            </div>
            <span className="badge"><Icon name="layers" size={16} /> One base family</span>
          </div>
          <ModelTabs />
        </div>
      </section>

      {/* ── Visual radar comparison ── */}
      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Balance</span>
              <h2>Speed vs depth vs reach.</h2>
            </div>
          </div>
          <div className="radar-full-section reveal">
            <RadarChart />
            <div className="radar-insights">
              {tiers.map((model) => (
                <div className="radar-insight-card" key={model.id} style={{ '--accent': model.accent }}>
                  <span className="radar-insight-dot" />
                  <div>
                    <strong>{model.name}</strong>
                    <span className="mono">{model.params} · {model.quant}</span>
                  </div>
                  <div className="radar-insight-meters">
                    {[['Speed', model.speed], ['Reach', model.reach], ['Depth', model.depth]].map(([label, val]) => (
                      <div className="mini-meter" key={label}>
                        <span>{label}</span>
                        <span className="meter-track"><span className="meter-fill" style={{ '--w': `${val}%` }} /></span>
                        <strong>{val}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section tight" id="compare">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Compare</span>
              <h2>Every spec, side by side.</h2>
            </div>
          </div>
          <div className="compare-scroll">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Spec</th>
                  {tiers.map((model) => (
                    <th key={model.id}>
                      <span>{model.name}</span>
                      <small>{model.tier}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map(([label, key]) => (
                  <tr key={label}>
                    <th>{label}</th>
                    {tiers.map((model) => <td key={model.id}>{model[key]}</td>)}
                  </tr>
                ))}
                <tr>
                  <th>Offline</th>
                  {tiers.map((model) => <td key={model.id}><Icon name="check" size={16} /> Yes</td>)}
                </tr>
                <tr>
                  <th>Vision</th>
                  {tiers.map((model) => (
                    <td key={model.id}>{model.id === 'koeberg' ? <span className="badge next">Stage 2</span> : '—'}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Name origins visual ── */}
      <section className="section names-section">
        <div className="wrap">
          <div className="section-head light">
            <div>
              <span className="eyebrow">Origins</span>
              <h2>Named after power stations.</h2>
            </div>
          </div>
          <div className="names-grid">
            {nameStory.map((item) => (
              <div className="name-card" key={item.id} style={{ '--accent': item.accent }}>
                <span className="name-icon"><Icon name={item.icon} size={28} /></span>
                <span className="mono">{item.origin}</span>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <span className="name-tag">{item.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section choose-section">
        <div className="wrap">
          <div className="section-head light">
            <div>
              <span className="eyebrow">Choose by device</span>
              <h2>Start where the learner is.</h2>
            </div>
          </div>

          <div className="choose-grid">
            <div className="choose-card">
              <span className="choose-icon"><Icon name="phone" size={26} /></span>
              <span className="mono">4 GB phone</span>
              <h3>Gariep</h3>
              <p>Text, offline, fast. The entry point.</p>
              <span className="choose-tag">1.3 GB</span>
            </div>
            <div className="choose-card featured">
              <span className="choose-icon"><Icon name="phone" size={26} /></span>
              <span className="mono">6–8 GB phone</span>
              <h3>Kendal</h3>
              <p>Full tools and a bigger context.</p>
              <span className="choose-tag">2.7 GB</span>
            </div>
            <div className="choose-card">
              <span className="choose-icon"><Icon name="laptop" size={26} /></span>
              <span className="mono">PC or cloud</span>
              <h3>Koeberg</h3>
              <p>Full precision, longer reasoning.</p>
              <span className="choose-tag">3.6 GB</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Ship readiness visual ── */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Quality gates</span>
              <h2>What "ready" looks like.</h2>
            </div>
          </div>
          <div className="ship-visual reveal">
            <div className="ship-bars-wide">
              {shipBar.map((bar) => (
                <div className="ship-bar-wide" key={bar.label}>
                  <div className="ship-bar-wide-head">
                    <Icon name="check" size={16} />
                    <span>{bar.label}</span>
                    <strong>{bar.value}%</strong>
                  </div>
                  <div className="ship-bar-track"><span style={{ '--w': `${bar.value}%` }} /></div>
                  <span className="mono">{bar.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Release train</span>
              <h2>What comes next.</h2>
            </div>
            <Link className="text-link" href="/changelog">Full changelog <Icon name="arrowUpRight" size={16} /></Link>
          </div>

          <div className="timeline">
            {stages.map((stage) => (
              <div className={`timeline-item ${stage.tone}`} key={stage.stage}>
                <div className="timeline-dot"><span>{stage.stage}</span></div>
                <div className="timeline-body">
                  <div className="timeline-head">
                    <h3>{stage.name}</h3>
                    <span className={`badge ${stage.tone}`}>{stage.status}</span>
                  </div>
                  <p>{stage.summary}</p>
                  <div className="capability-chips">
                    {stage.items.map((item) => <span className="chip" key={item}>{item}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="wrap faq-wrap">
          <div>
            <span className="eyebrow">Questions</span>
            <h2>Good to know.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details className="faq" key={faq.q}>
                <summary>{faq.q}<Icon name="plus" size={18} /></summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-inner">
          <div>
            <span className="eyebrow">Stage 1 access</span>
            <h2>Find the right size for your learners.</h2>
            <p>Tell us the device and the subject. We will point you to the tier.</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-dark" href="/contact">Request access <Icon name="arrow" size={18} /></Link>
            <Link className="btn ghost" href="/docs">Read the docs</Link>
          </div>
        </div>
      </section>
    </>
  );
}
