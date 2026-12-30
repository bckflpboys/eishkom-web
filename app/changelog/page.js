import Link from 'next/link';
import { stages } from '../../lib/data';
import Icon from '../../components/Icons';

export const metadata = {
  title: 'Changelog',
  description: 'The Eishkom release train: Stage 1 Foundation, Stage 2 Vision and Stage 3 Classroom.',
};

const stageIcons = ['bolt', 'camera', 'users'];

const matrix = [
  { feature: 'CAPS Maths & Sci (Gr 7–12)', stage1: 'Ready', stage2: 'Ready', stage3: 'Ready' },
  { feature: 'English & Afrikaans Reasoning', stage1: 'Ready', stage2: 'Enhanced', stage3: 'Enhanced' },
  { feature: 'Offline GGUF on 4 GB Phone', stage1: 'Ready', stage2: 'Ready', stage3: 'Ready' },
  { feature: 'Blackboard Visual Generator', stage1: 'Ready', stage2: 'Ready', stage3: 'Multi-screen' },
  { feature: 'Camera / Worksheet Scanner', stage1: '—', stage2: 'In Training', stage3: 'Integrated' },
  { feature: 'isiZulu & isiXhosa Expansion', stage1: '—', stage2: 'In Training', stage3: 'Full' },
  { feature: 'Offline Classroom Mesh Sync', stage1: '—', stage2: 'Prototype', stage3: 'Ready' },
  { feature: 'Teacher Diagnostic Dashboard', stage1: '—', stage2: '—', stage3: 'Ready' },
];

export default function Changelog() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="orb orb-b" />
          <span className="grid-lines" />
        </div>
        <div className="wrap page-hero-grid">
          <div>
            <span className="eyebrow"><span className="status-dot" /> The Release Train</span>
            <h1>Built in stages.</h1>
            <p className="lede">
              Not a version bump. Each stage retrains from scratch across all cumulative CAPS syllabus datasets, guaranteeing that gaining new capabilities never quietly degrades existing skills.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/contact">Get Stage 1 access <Icon name="arrow" size={18} /></Link>
              <Link className="btn alt" href="/docs">Read the docs</Link>
            </div>
          </div>

          <div className="release-summary">
            <div className="release-summary-head">
              <span className="mono">Current Active Stage</span>
              <span className="badge live"><span className="status-dot" />Stage 1</span>
            </div>
            <strong>65<span>%</span></strong>
            <p>Stage 1 models undergoing convergence verification and held-out CAPS evaluation.</p>
            <div className="stage-progress"><span style={{ '--w': '65%' }} /></div>
            <div className="release-summary-foot">
              <span><Icon name="check" size={14} /> Bilingual Text</span>
              <span><Icon name="check" size={14} /> Tools Loop</span>
              <span><Icon name="check" size={14} /> Offline GGUF</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Visual Release Train Timeline ── */}
      <section className="section tight">
        <div className="wrap">
          <div className="release-train-map" aria-label="Stages Timeline Visual">
            <div className="train-node active">
              <span className="train-pulse" />
              <div className="train-icon"><Icon name="bolt" size={24} /></div>
              <div className="train-info">
                <span className="mono">Stage 1</span>
                <strong>Foundation</strong>
                <span className="train-status live">In Training (65%)</span>
              </div>
            </div>

            <div className="train-track"><span className="train-wire" /></div>

            <div className="train-node next-node">
              <div className="train-icon"><Icon name="camera" size={24} /></div>
              <div className="train-info">
                <span className="mono">Stage 2</span>
                <strong>Vision</strong>
                <span className="train-status next">Next · Q1</span>
              </div>
            </div>

            <div className="train-track"><span className="train-wire dashed" /></div>

            <div className="train-node later-node">
              <div className="train-icon"><Icon name="users" size={24} /></div>
              <div className="train-info">
                <span className="mono">Stage 3</span>
                <strong>Classroom</strong>
                <span className="train-status later">Planned · Q3</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap changelog-layout">
          <div className="changelog-main">
            {stages.map((stage, index) => (
              <article className={`release-card ${stage.tone}`} key={stage.stage}>
                <div className="release-head">
                  <div className="release-title">
                    <span className="release-icon"><Icon name={stageIcons[index]} size={22} /></span>
                    <div>
                      <span className="mono">Release Stage {stage.stage}</span>
                      <h2>{stage.name}</h2>
                    </div>
                  </div>
                  <span className={`badge ${stage.tone}`}>{stage.status}</span>
                </div>

                <p className="release-summary-text">{stage.summary}</p>

                <div className="release-body">
                  <div className="release-capabilities-title">
                    <span className="mono">Target Deliverables</span>
                  </div>
                  <ul className="release-list">
                    {stage.items.map((item) => (
                      <li key={item}>
                        <Icon name="check" size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="release-meter">
                    <div className="release-meter-head">
                      <span className="mono">Stage Readiness Completion</span>
                      <strong>{stage.progress}%</strong>
                    </div>
                    <div className="stage-progress"><span style={{ '--w': `${stage.progress}%` }} /></div>
                  </div>
                </div>
              </article>
            ))}

            {/* ── Feature Evolution Matrix ── */}
            <div className="stage-matrix-card">
              <div className="section-head" style={{ marginBottom: '16px' }}>
                <div>
                  <span className="eyebrow">Progression Matrix</span>
                  <h3>Capabilities Across Stages</h3>
                </div>
              </div>
              <div className="compare-scroll">
                <table className="compare-table compact">
                  <thead>
                    <tr>
                      <th>Capability / Benchmark</th>
                      <th>Stage 1 (Now)</th>
                      <th>Stage 2 (Vision)</th>
                      <th>Stage 3 (Classroom)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {matrix.map((row) => (
                      <tr key={row.feature}>
                        <th>{row.feature}</th>
                        <td>
                          {row.stage1 === 'Ready' ? (
                            <span className="badge live"><Icon name="check" size={12} /> Ready</span>
                          ) : (
                            <span className="mono">{row.stage1}</span>
                          )}
                        </td>
                        <td>
                          {row.stage2 === 'In Training' ? (
                            <span className="badge next"><span className="status-dot" /> Training</span>
                          ) : row.stage2 === 'Ready' || row.stage2 === 'Enhanced' ? (
                            <span className="badge live"><Icon name="check" size={12} /> {row.stage2}</span>
                          ) : (
                            <span className="mono">{row.stage2}</span>
                          )}
                        </td>
                        <td>
                          {row.stage3 === 'Ready' || row.stage3 === 'Integrated' || row.stage3 === 'Full' ? (
                            <span className="badge later">{row.stage3}</span>
                          ) : (
                            <span className="mono">{row.stage3}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="release-philosophy">
              <Icon name="quote" size={24} />
              <blockquote>
                “Each stage starts again from the base model on all data so far, so a new skill never quietly erases an old one.”
              </blockquote>
              <span className="mono">Eishkom Training Principle · Anti-Catastrophic Forgetting</span>
            </div>
          </div>

          <aside className="changelog-side">
            <div className="side-card">
              <span className="mono">Stage Lifecycle</span>
              <div className="status-key">
                <div><span className="status-dot live" /><span><strong>Stage 1 (Live)</strong>Active training runs & held-out eval.</span></div>
                <div><span className="status-dot next" /><span><strong>Stage 2 (Next)</strong>Multimodal photo input & read-back loop.</span></div>
                <div><span className="status-dot later" /><span><strong>Stage 3 (Planned)</strong>Local mesh networking & teacher sync.</span></div>
              </div>
            </div>

            <div className="side-card highlight">
              <span className="mono">Stage 2 Preview</span>
              <h3>Vision: Point & Learn.</h3>
              <p>A learner snaps a printed exam paper. The tutor transcribes the formula, confirms with the learner, then initiates the Socratic coaching session.</p>
              <Link className="text-link" href="/contact">Join early testing <Icon name="arrow" size={16} /></Link>
            </div>

            <div className="side-card">
              <span className="mono">Pilot Program</span>
              <h3>Bring Stage 1 to Class.</h3>
              <p>South African high schools and tutors are testing offline builds on Grade 8–10 maths.</p>
              <Link className="btn btn-sm" href="/contact">Apply for Pilot <Icon name="arrow" size={16} /></Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-inner">
          <div>
            <span className="eyebrow">Open Development</span>
            <h2>Test the next stage early.</h2>
            <p>Schools, teachers and developers get test builds before public release.</p>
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
