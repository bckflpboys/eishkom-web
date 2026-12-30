import Link from 'next/link';
import { tiers, tools } from '../../lib/data';
import CodeBlock from '../../components/CodeBlock';
import Icon from '../../components/Icons';

export const metadata = {
  title: 'Docs',
  description: 'Build with Stage 1: the API, on-device GGUF builds, tools, teaching loop and safety rules.',
};

const nav = [
  ['overview', 'Architecture', 'layers'],
  ['quickstart', 'Quickstart', 'terminal'],
  ['models', 'Model Matrix', 'chip'],
  ['teaching', 'Teaching Loop', 'target'],
  ['tools', 'Tool Calling', 'wand'],
  ['on-device', 'On-Device GGUF', 'download'],
  ['safety', 'Safety & POPIA', 'shield'],
  ['support', 'Support', 'chat'],
];

const quickstart = `const res = await fetch('https://api.eishkom.ai/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + process.env.EISHKOM_API_KEY,
  },
  body: JSON.stringify({
    model: 'stage-1-gariep',
    messages: [
      { role: 'system', content: 'You are a bilingual CAPS Grade 9 maths tutor. Hint-first.' },
      { role: 'user', content: 'Explain 3x - 9 = 0' }
    ],
    temperature: 0.3,
  }),
});

const data = await res.json();
console.log(data.choices[0].message.content);`;

const curlCommand = `curl https://api.eishkom.ai/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $EISHKOM_API_KEY" \\
  -d '{
    "model": "stage-1-kendal",
    "messages": [{"role": "user", "content": "Verduidelik stelling van Pythagoras"}]
  }'`;

const deviceCommand = `# Run Kendal 4B offline on a 6 GB phone or local Linux/Mac terminal
llama-server -m stage-1-kendal-Q4_K_M.gguf \\
  --jinja \\
  -c 8192 \\
  --port 8080 \\
  --threads 4`;

const memoryData = [
  { model: 'Gariep 2B', quant: 'Q4_K_M', ram: '1.3 GB', minPhone: '4 GB RAM', speed: '96 t/s', fill: 32, accent: '#FFC400' },
  { model: 'Kendal 4B', quant: 'Q4_K_M', ram: '2.7 GB', minPhone: '6 GB RAM', speed: '78 t/s', fill: 67, accent: '#2E8B57' },
  { model: 'Koeberg 4B', quant: 'Q6_K', ram: '3.6 GB', minPhone: '8 GB / PC', speed: '52 t/s', fill: 90, accent: '#2D6CDF' },
];

export default function Docs() {
  return (
    <>
      <section className="page-hero docs-hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="orb orb-a" />
          <span className="grid-lines" />
        </div>
        <div className="wrap">
          <span className="eyebrow"><span className="status-dot" /> Developer Docs · Stage 1</span>
          <h1>Build with Stage.</h1>
          <p className="lede">
            Integrate bilingual CAPS tutors into educational apps, or deploy offline GGUF weights directly onto student smartphones.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#quickstart">Quickstart <Icon name="arrow" size={18} /></a>
            <Link className="btn alt" href="/products">Compare models</Link>
          </div>
        </div>
      </section>

      <section className="section docs-section">
        <div className="wrap docs">
          <aside className="docs-side">
            <div className="docs-side-card">
              <span className="mono">On this page</span>
              <nav aria-label="Docs">
                {nav.map(([id, label, icon]) => (
                  <a key={id} href={`#${id}`}><Icon name={icon} size={15} />{label}</a>
                ))}
              </nav>
            </div>
            <div className="docs-side-note">
              <span className="status-dot" />
              <div>
                <strong>Stage 1 Pilot Active</strong>
                <p>OpenAI-compatible endpoints and raw GGUF weights available to access partners.</p>
              </div>
            </div>
          </aside>

          <div className="docs-content">
            {/* ── Architecture Overview ── */}
            <section id="overview" className="docs-block">
              <span className="eyebrow">System Architecture</span>
              <h2>App, Reasoner, Tools.</h2>
              <p>
                The model is trained as a patient pedagogical coach, not an answer oracle. Curriculum knowledge is indexed in verified vectors, keeping the weight small while preventing hallucination.
              </p>

              {/* Rich Visual Architecture Flow */}
              <div className="arch-visual-container">
                <div className="arch-flow-diagram" aria-label="Eishkom Architecture Flow">
                  <div className="arch-card arch-client">
                    <span className="arch-card-tag"><Icon name="phone" size={16} /> Client Layer</span>
                    <h4>Learner Interface</h4>
                    <p>Mobile App / Offline PWA</p>
                    <div className="arch-pills">
                      <span>Chat UI</span>
                      <span>Blackboard</span>
                      <span>Voice</span>
                    </div>
                  </div>

                  <div className="arch-connector">
                    <span className="arch-line" />
                    <span className="arch-badge">Prompt & Attempt</span>
                    <Icon name="arrow" size={16} />
                  </div>

                  <div className="arch-card arch-engine">
                    <span className="arch-card-tag highlight"><Icon name="chip" size={16} /> Reasoner Engine</span>
                    <h4>Stage 1 Model</h4>
                    <p>Gariep (2B) · Kendal (4B) · Koeberg (4B)</p>
                    <div className="arch-engine-stats">
                      <span><Icon name="language" size={12} /> EN + AF</span>
                      <span><Icon name="shield" size={12} /> Guardrails</span>
                      <span><Icon name="target" size={12} /> Socratic Hint</span>
                    </div>
                  </div>

                  <div className="arch-connector">
                    <span className="arch-line" />
                    <span className="arch-badge">Tool Calls</span>
                    <Icon name="arrow" size={16} />
                  </div>

                  <div className="arch-card arch-tools">
                    <span className="arch-card-tag"><Icon name="wand" size={16} /> Execution Stack</span>
                    <h4>Sandboxed Tools</h4>
                    <p>Deterministic verification</p>
                    <div className="arch-tool-tags">
                      <span><Icon name="calc" size={13} /> CAS Calculator</span>
                      <span><Icon name="board" size={13} /> Step Board</span>
                      <span><Icon name="search" size={13} /> CAPS Index</span>
                      <span><Icon name="atom" size={13} /> Unit Verify</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ── Quickstart ── */}
            <section id="quickstart" className="docs-block">
              <span className="eyebrow">Quickstart</span>
              <h2>First API Request.</h2>
              <p>Stage 1 models implement the standard OpenAI Chat Completions schema. Drop in your key and connect in minutes.</p>
              
              <div className="docs-tabs-code">
                <CodeBlock code={quickstart} label="Node.js / TypeScript" />
                <div style={{ marginTop: '16px' }}>
                  <CodeBlock code={curlCommand} label="cURL" />
                </div>
              </div>

              <div className="docs-steps">
                <div>
                  <span className="step-num">01</span>
                  <h4>Obtain Key</h4>
                  <p>Request pilot access to receive your project token.</p>
                </div>
                <div>
                  <span className="step-num">02</span>
                  <h4>Select Model</h4>
                  <p><code>stage-1-gariep</code> (fast) or <code>stage-1-kendal</code> (full tools).</p>
                </div>
                <div>
                  <span className="step-num">03</span>
                  <h4>Receive Hint</h4>
                  <p>Output streams diagnosis, hint, and blackboard graphics.</p>
                </div>
              </div>
            </section>

            {/* ── Model Matrix & Benchmarks ── */}
            <section id="models" className="docs-block">
              <span className="eyebrow">Model Matrix</span>
              <h2>Choose the Right Weight.</h2>
              <p>Each model has been quantized with fine-grained group-size matrices to fit strictly within consumer Android RAM budgets without degrading grammar or arithmetic.</p>
              
              {/* Visual Memory Benchmark Bars */}
              <div className="docs-benchmarks">
                {memoryData.map((m) => (
                  <div className="bench-card" key={m.model} style={{ '--accent': m.accent }}>
                    <div className="bench-header">
                      <div>
                        <span className="mono">{m.quant}</span>
                        <h3>{m.model}</h3>
                      </div>
                      <span className="badge" style={{ borderColor: m.accent, color: m.accent }}>{m.speed}</span>
                    </div>
                    
                    <div className="bench-metric">
                      <div className="bench-metric-row">
                        <span>Device RAM Required</span>
                        <strong>{m.minPhone}</strong>
                      </div>
                      <div className="bench-track">
                        <span className="bench-fill" style={{ width: `${m.fill}%`, background: m.accent }} />
                      </div>
                    </div>

                    <div className="bench-footer">
                      <div><span>Weight footprint</span><strong>{m.ram}</strong></div>
                      <div><span>Target device</span><strong>{m.minPhone}</strong></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="compare-scroll" style={{ marginTop: '20px' }}>
                <table className="compare-table compact">
                  <thead>
                    <tr>
                      <th>Model ID</th>
                      <th>Parameters</th>
                      <th>Quantization</th>
                      <th>Footprint</th>
                      <th>Runs on</th>
                      <th>Context</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tiers.map((model) => (
                      <tr key={model.id}>
                        <td><code>{model.apiId}</code></td>
                        <td><strong>{model.params}</strong></td>
                        <td><span className="mono">{model.quant}</span></td>
                        <td>{model.footprint}</td>
                        <td>{model.device}</td>
                        <td>8,192 tokens</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ── Teaching Loop ── */}
            <section id="teaching" className="docs-block">
              <span className="eyebrow">Pedagogy Engine</span>
              <h2>The 4-Step Teaching Loop.</h2>
              <p>Rather than generating full answers that promote passive copying, the model evaluates work through four strict stages:</p>
              
              <div className="loop-grid">
                {[
                  ['target', '01. Diagnose Attempt', 'Parses learner input to pinpoint exact algebraic or conceptual missteps.', 'Identifies error'],
                  ['chat', '02. Hint & Wait', 'Formulates a single targeted question to prompt the student’s own deduction.', 'Socratic question'],
                  ['board', '03. Visual Step', 'Emits step-by-step blackboard instructions with color highlights.', 'Blackboard draw'],
                  ['check', '04. Handback', 'Verifies student’s subsequent attempt and advances the curriculum tracker.', 'Mastery check'],
                ].map(([icon, title, text, pill]) => (
                  <div className="loop-card" key={title}>
                    <div className="loop-top">
                      <span><Icon name={icon} size={22} /></span>
                      <span className="loop-pill">{pill}</span>
                    </div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── Tools ── */}
            <section id="tools" className="docs-block">
              <span className="eyebrow">Tool Calling</span>
              <h2>Deterministic Execution.</h2>
              <p>Stage models invoke sandboxed system functions when arithmetic, graphing, or CAPS standards lookup is required.</p>
              
              <div className="tools-grid">
                {tools.map((tool) => (
                  <div className="tool-card" key={tool.api}>
                    <div className="tool-card-head">
                      <span className="tool-icon"><Icon name={tool.icon} size={20} /></span>
                      <span className="mono status-tag"><span className="status-dot" /> active</span>
                    </div>
                    <div>
                      <h3>{tool.name}</h3>
                      <code>{tool.api}()</code>
                    </div>
                    <p>{tool.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── On-device ── */}
            <section id="on-device" className="docs-block">
              <span className="eyebrow">Offline Edge Deployment</span>
              <h2>Zero-Data GGUF Runtime.</h2>
              <p>For rural schools, load-shedding blackouts, or low-connectivity zones, ship GGUF weights bundled directly inside your Android APK via llama.cpp or ExecuTorch.</p>
              
              <CodeBlock code={deviceCommand} label="llama-server (Local Endpoint)" />
              
              <div className="device-facts">
                <div className="device-fact-box">
                  <span className="device-fact-icon"><Icon name="phone" size={22} /></span>
                  <div>
                    <strong>Gariep 2B</strong>
                    <p>Runs smoothly on 4 GB RAM Android phones (e.g. Galaxy A04, Redmi 9A).</p>
                  </div>
                </div>
                <div className="device-fact-box">
                  <span className="device-fact-icon"><Icon name="phone" size={22} /></span>
                  <div>
                    <strong>Kendal 4B</strong>
                    <p>Full tool dispatching on 6–8 GB RAM phones with 70+ tokens/sec throughput.</p>
                  </div>
                </div>
                <div className="device-fact-box">
                  <span className="device-fact-icon"><Icon name="laptop" size={22} /></span>
                  <div>
                    <strong>Koeberg 4B</strong>
                    <p>Designed for school computer labs, laptops, and local classroom mesh servers.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* ── Safety & POPIA ── */}
            <section id="safety" className="docs-block">
              <span className="eyebrow">Safety & Protection</span>
              <h2>Built for Minors & Schools.</h2>
              <div className="safety-grid">
                <div className="safety-card">
                  <Icon name="shield" size={22} />
                  <h3>Offline Zero-Telemetry</h3>
                  <p>In offline GGUF mode, 0 bytes leave the device. No servers, no tracking, no profiling.</p>
                  <span className="trust-badge">100% Air-Gapped</span>
                </div>
                <div className="safety-card">
                  <Icon name="users" size={22} />
                  <h3>Anti-Cheating Guardrails</h3>
                  <p>Refuses to write essays, complete full homework sheets, or bypass test conditions.</p>
                  <span className="trust-badge">Pedagogical Guard</span>
                </div>
                <div className="safety-card">
                  <Icon name="lock" size={22} />
                  <h3>POPIA & Minor Shield</h3>
                  <p>Complies with South African Protection of Personal Information Act special provisions for children.</p>
                  <span className="trust-badge">POPIA Compliant</span>
                </div>
              </div>
            </section>

            {/* ── Support ── */}
            <section id="support" className="docs-block">
              <span className="eyebrow">Get Started</span>
              <h2>Ready to build?</h2>
              <p>We work directly with South African schools, provincial education programs, and EdTech developers.</p>
              <div className="docs-cta">
                <Link className="btn" href="/contact">Request Access <Icon name="arrow" size={18} /></Link>
                <Link className="btn alt" href="/products">Explore Models</Link>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
