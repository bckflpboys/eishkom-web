import Link from 'next/link';
import {
  heroStats,
  tiers,
  ticker,
  subjects,
  teachingSteps,
  principles,
  devices,
  stages,
  realityStats,
  nameStory,
  pipeline,
  shipBar,
} from '../lib/data';
import TierCard from '../components/TierCard';
import TutorDemo from '../components/TutorDemo';
import Icon from '../components/Icons';
import CountUp from '../components/CountUp';
import RadarChart from '../components/RadarChart';
import LossCurve from '../components/LossCurve';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="orb orb-a" />
          <span className="orb orb-b" />
          <span className="grid-lines" />
        </div>

        <div className="wrap hero-grid">
          <div className="hero-copy reveal">
            <span className="eyebrow"><span className="status-dot" /> South African AI lab · Stage 1</span>
            <h1>Small models.<br /><em>Big reach.</em></h1>
            <p className="lede">
              Gariep, Kendal and Koeberg are bilingual CAPS tutors that run offline on the phones learners already own.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/products">Meet the models <Icon name="arrow" size={18} /></Link>
              <Link className="btn alt" href="/docs">Read the docs</Link>
            </div>
            <div className="hero-stats">
              {heroStats.map((stat) => (
                <div className="hero-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual reveal">
            <div className="visual-card">
              <div className="visual-head">
                <span className="mono">Stage 1 · the family</span>
                <span className="status-pill"><span className="status-dot" />in training</span>
              </div>

              <div className="stack">
                {tiers.slice().reverse().map((model, index) => (
                  <div className={`stack-card stack-${model.id}`} key={model.id} style={{ '--i': index }}>
                    <span className="stack-icon"><Icon name={model.deviceIcon} size={20} /></span>
                    <div className="stack-name">
                      <span className="mono">{model.tier}</span>
                      <strong>{model.name}</strong>
                    </div>
                    <span className="stack-params">{model.params}<small>{model.quant}</small></span>
                  </div>
                ))}
              </div>

              <div className="visual-foot">
                <div><span className="mono">Offline</span><strong>4 GB+</strong></div>
                <div><span className="mono">Languages</span><strong>EN + AF</strong></div>
                <div><span className="mono">Subjects</span><strong>7 CAPS</strong></div>
              </div>

              <span className="float-chip chip-a"><Icon name="offline" size={14} />No signal needed</span>
              <span className="float-chip chip-b"><Icon name="language" size={14} />English + Afrikaans</span>
              <span className="float-chip chip-c"><Icon name="shield" size={14} />Private by default</span>
            </div>
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...ticker, ...ticker].map((item, index) => (
              <span className="marquee-item" key={`${item}-${index}`}>
                {item}<Icon name="spark" size={14} />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Reality: animated stats ── */}
      <section className="section reality-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">The reality</span>
              <h2>Why this matters.</h2>
            </div>
            <span className="badge"><Icon name="bolt" size={16} /> South Africa, 2024</span>
          </div>
          <div className="reality-grid">
            {realityStats.map((stat) => (
              <div className="reality-card" key={stat.label}>
                <span className="reality-icon"><Icon name={stat.icon} size={24} /></span>
                <div className="reality-value">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>
                <p>{stat.label}</p>
                <span className="mono">{stat.source}</span>
                <div className="reality-bar"><span style={{ '--w': `${stat.fill}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Models with radar chart ── */}
      <section className="section models-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">The models</span>
              <h2>Three models. One family.</h2>
            </div>
            <Link className="text-link" href="/products">Compare specs <Icon name="arrowUpRight" size={16} /></Link>
          </div>
          <div className="model-grid">
            {tiers.map((model) => <TierCard key={model.id} t={model} />)}
          </div>
          <div className="radar-section reveal">
            <RadarChart />
            <div className="radar-caption">
              <Icon name="gauge" size={20} />
              <p>Each model trades speed for depth. Pick the smallest that solves the problem.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Name origins ── */}
      <section className="section names-section">
        <div className="wrap">
          <div className="section-head light">
            <div>
              <span className="eyebrow">Why these names</span>
              <h2>Power stations. Not codenames.</h2>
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

      {/* ── Demo ── */}
      <section className="section demo-section">
        <div className="wrap demo-grid">
          <div className="demo-copy reveal">
            <span className="eyebrow">How it teaches</span>
            <h2>It asks before it tells.</h2>
            <div className="step-list">
              {teachingSteps.map((step) => (
                <div className="step-row" key={step.n}>
                  <span className="step-n">{step.n}</span>
                  <span className="step-icon"><Icon name={step.icon} size={20} /></span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="demo-visual reveal">
            <TutorDemo />
          </div>
        </div>
      </section>

      {/* ── Subjects ── */}
      <section className="section subjects-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Coverage</span>
              <h2>Built around CAPS.</h2>
            </div>
            <span className="badge"><Icon name="grad" size={16} /> CAPS aligned</span>
          </div>
          <div className="subject-grid">
            {subjects.map((subject) => (
              <div className="subject-card" key={subject.name} style={{ '--subject': subject.color }}>
                <span className="subject-icon"><Icon name={subject.icon} size={22} /></span>
                <div>
                  <h3>{subject.name}</h3>
                  <span className="mono">{subject.grades}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pipeline ── */}
      <section className="section pipeline-section">
        <div className="wrap">
          <div className="section-head light">
            <div>
              <span className="eyebrow">Training pipeline</span>
              <h2>Spec → ship.</h2>
            </div>
            <span className="badge dark"><Icon name="target" size={16} /> Eval first</span>
          </div>
          <div className="pipeline-grid">
            {pipeline.map((step) => (
              <div className="pipeline-step" key={step.n}>
                <span className="pipeline-icon"><Icon name={step.icon} size={22} /></span>
                <span className="pipeline-n">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
          <div className="pipeline-visual reveal">
            <div className="pipeline-curve">
              <LossCurve />
              <div className="pipeline-curve-label">
                <span className="mono">Training loss · r1</span>
                <span className="status-pill"><span className="status-dot" />converging</span>
              </div>
            </div>
            <div className="ship-bars">
              <span className="mono">Ship readiness</span>
              {shipBar.map((bar) => (
                <div className="ship-bar" key={bar.label}>
                  <div className="ship-bar-head">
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

      {/* ── Devices ── */}
      <section className="section devices-section">
        <div className="wrap">
          <div className="section-head light">
            <div>
              <span className="eyebrow">Where it runs</span>
              <h2>From cloud to pocket.</h2>
            </div>
            <span className="badge dark"><Icon name="offline" size={16} /> Offline first</span>
          </div>

          <div className="device-grid">
            {devices.map((device) => (
              <div className="device-card" key={device.model}>
                <span className="device-icon"><Icon name={device.icon} size={26} /></span>
                <div>
                  <span className="mono">{device.label}</span>
                  <h3>{device.model}</h3>
                  <p>{device.note}</p>
                </div>
                <div className="device-gauge"><span style={{ '--w': `${device.fill}%` }} /></div>
              </div>
            ))}
          </div>

          <div className="device-note">
            <Icon name="shield" size={18} />
            <p><strong>No learner data required.</strong> Offline mode sends nothing. Online mode keeps conversations out of training without consent.</p>
          </div>
        </div>
      </section>

      {/* ── Principles ── */}
      <section className="section principles-section">
        <div className="wrap">
          <div className="quote-card reveal">
            <span className="quote-mark" aria-hidden="true">"</span>
            <blockquote>Success is the learner doing the next problem alone — not the learner receiving a correct answer.</blockquote>
            <span className="mono">Eishkom tutor spec</span>
          </div>

          <div className="principles-grid">
            {principles.map((principle) => (
              <div className="principle" key={principle.title}>
                <span className="principle-icon"><Icon name={principle.icon} size={22} /></span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stages ── */}
      <section className="section stage-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Release train</span>
              <h2>Stages, not versions.</h2>
            </div>
            <Link className="text-link" href="/changelog">Full changelog <Icon name="arrowUpRight" size={16} /></Link>
          </div>

          <div className="stage-grid">
            {stages.map((stage) => (
              <div className={`stage-card ${stage.tone}`} key={stage.stage}>
                <div className="stage-top">
                  <span className="stage-number">{stage.stage}</span>
                  <span className={`badge ${stage.tone}`}>{stage.status}</span>
                </div>
                <h3>{stage.name}</h3>
                <p>{stage.summary}</p>
                <ul>
                  {stage.items.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="stage-progress"><span style={{ '--w': `${stage.progress}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-inner">
          <div>
            <span className="eyebrow">Stage 1 access</span>
            <h2>Put a patient tutor in every bag.</h2>
            <p>Test a build, bring it to a school, or build on the API.</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-dark" href="/contact">Request access <Icon name="arrow" size={18} /></Link>
            <Link className="btn ghost" href="/services">Work with us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
