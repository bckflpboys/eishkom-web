import Link from 'next/link';
import {
  tiers,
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
import Mark from '../components/Mark';

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="wrap home-hero__inner">
          <div className="home-hero__top">
            <h1>A CAPS tutor.<br /><span>No signal needed.</span></h1>
            <div className="home-hero__intro">
              <p>
                Eishkom’s small AI tutors help Grades 7–12 with maths and science in English and Afrikaans, on the phones learners already own.
              </p>
              <div className="home-hero__actions">
                <Link className="home-hero__primary" href="/contact">
                  Request Stage 1 access <Icon name="arrow" size={19} />
                </Link>
                <Link className="home-hero__secondary" href="/products">
                  Explore the models <Icon name="arrowUpRight" size={17} />
                </Link>
              </div>
            </div>
          </div>

          <div className="learning-route" aria-label="A sample Grade 9 mathematics exchange">
            <svg className="learning-route__line" viewBox="0 0 1200 400" fill="none" aria-hidden="true" preserveAspectRatio="none">
              <path d="M54 292C210 350 300 78 484 134C654 187 682 334 858 250C985 190 1032 78 1150 82" />
              <circle cx="54" cy="292" r="7" />
              <circle cx="600" cy="204" r="7" />
              <circle cx="1150" cy="82" r="7" />
            </svg>

            <div className="route-question">
              <span className="route-label">The learner’s question</span>
              <div className="question-paper">
                <span>Grade 9 Mathematics</span>
                <p>Solve for <i>x</i>:</p>
                <strong>3x − 9 = 0</strong>
                <span className="question-note">“Where do I start?”</span>
              </div>
            </div>

            <div className="route-tutor">
              <span className="route-label">A hint, not the answer</span>
              <div className="tutor-device">
                <div className="tutor-device__head">
                  <Mark size={34} />
                  <div><strong>Gariep</strong><span>Offline CAPS tutor</span></div>
                  <Icon name="offline" size={19} />
                </div>
                <div className="tutor-device__sample">
                  <span>Sample exchange</span>
                  <p>Let’s get <i>x</i> on its own. What is being done to <i>x</i>?</p>
                  <p>It’s multiplied by 3… and 9 is subtracted?</p>
                </div>
                <div className="tutor-device__foot">
                  <span>English + Afrikaans</span>
                  <span>No account needed</span>
                </div>
              </div>
            </div>

            <div className="route-answer">
              <span className="route-label">The learner takes the next step</span>
              <div className="answer-board">
                <span>+9 on both sides</span>
                <strong>3x = 9</strong>
                <span>÷3 on both sides</span>
                <strong>x = 3</strong>
                <p>You did it.</p>
              </div>
            </div>

            <p className="learning-route__caption"><Icon name="offline" size={17} /> One patient question at a time, with or without signal.</p>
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
            <span className="badge"><Icon name="bolt" size={16} /> South African classrooms</span>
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
