import Link from 'next/link';
import { services, process, pipeline, shipBar } from '../../lib/data';
import Icon from '../../components/Icons';
import LossCurve from '../../components/LossCurve';

export const metadata = {
  title: 'Services',
  description: 'Model API, on-device deployment and custom fine-tuning for South African schools, publishers and apps.',
};

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="orb orb-a" />
          <span className="grid-lines" />
        </div>
        <div className="wrap page-hero-grid">
          <div>
            <span className="eyebrow">Services</span>
            <h1>However you build,<br />we can help.</h1>
            <p className="lede">
              Use Stage as it is, put it inside your app, or fine-tune one for your curriculum.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/contact">Start a project <Icon name="arrow" size={18} /></Link>
              <Link className="btn alt" href="/products">See the models</Link>
            </div>
          </div>

          <div className="service-visual">
            <div className="service-orbit" aria-hidden="true">
              <span className="orbit-ring ring-a" />
              <span className="orbit-ring ring-b" />
              <span className="orbit-core"><Icon name="chip" size={30} /></span>
              <span className="orbit-tag tag-a">API</span>
              <span className="orbit-tag tag-b">GGUF</span>
              <span className="orbit-tag tag-c">Fine-tune</span>
            </div>
            <p className="mono">One family · three ways to ship</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Ways to work together</span>
              <h2>Three paths. Same tutor.</h2>
            </div>
          </div>

          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.name}>
                <div className="service-card-top">
                  <span className={`service-icon tone-${index}`}><Icon name={service.icon} size={24} /></span>
                  <span className="mono">0{index + 1}</span>
                </div>
                <h3>{service.name}</h3>
                <p>{service.text}</p>
                <ul>
                  {service.points.map((point) => <li key={point}><Icon name="check" size={14} />{point}</li>)}
                </ul>
                <Link className="text-link" href="/contact">Talk to us <Icon name="arrowUpRight" size={15} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="wrap">
          <div className="section-head light">
            <div>
              <span className="eyebrow">How a build works</span>
              <h2>From scope to ship.</h2>
            </div>
            <span className="badge dark"><Icon name="target" size={16} /> Eval first</span>
          </div>

          <div className="process-grid">
            {process.map((step) => (
              <div className="process-card" key={step.n}>
                <span className="process-n">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pipeline visual ── */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Training pipeline</span>
              <h2>Every step has a check.</h2>
            </div>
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

      <section className="section">
        <div className="wrap">
          <div className="split-panel">
            <div className="split-copy">
              <span className="eyebrow">What you get</span>
              <h2>A model card, not a mystery.</h2>
              <div className="check-list">
                {['Held-out exam results', 'Language-by-language scores', 'Known limits + failure slices', 'Data credits + base-model licence', 'A privacy note for schools'].map((item) => (
                  <span key={item}><Icon name="check" size={16} />{item}</span>
                ))}
              </div>
            </div>
            <div className="split-visual" aria-hidden="true">
              <div className="card-mock">
                <div className="card-mock-head"><span className="mono">MODEL CARD</span><span className="badge live">Stage 1</span></div>
                <div className="card-mock-name">Kendal 4B</div>
                <div className="card-mock-rows">
                  <span>Maths<span>88%</span></span>
                  <span>Afrikaans<span>91%</span></span>
                  <span>Policy<span>94%</span></span>
                </div>
                <div className="card-mock-bars">
                  {[88, 91, 94, 86, 90].map((value, index) => <span key={index} style={{ '--h': `${value}%`, '--i': index }} />)}
                </div>
                <div className="card-mock-foot">Known limits · offline · EN + AF</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-inner">
          <div>
            <span className="eyebrow">Let's build</span>
            <h2>Put a tutor where there is no signal.</h2>
            <p>Tell us the subject, the grades and the device.</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-dark" href="/contact">Start a project <Icon name="arrow" size={18} /></Link>
            <Link className="btn ghost" href="/products">Compare models</Link>
          </div>
        </div>
      </section>
    </>
  );
}
