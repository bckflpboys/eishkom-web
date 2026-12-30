import Link from 'next/link';
import Icon from './Icons';

export default function TierCard({ t }) {
  return (
    <Link className="model-card" href={`/products#${t.id}`} style={{ '--accent': t.accent || '#FFC400' }}>
      <div className="model-card-top">
        <span className={`model-icon tier-${t.n}`}>
          <Icon name={t.deviceIcon} size={22} />
        </span>
        <span className="status-tag">
          <span className="status-dot" />
          {t.status}
        </span>
      </div>

      <div className="model-card-title">
        <div>
          <span className="mono">{t.tier}</span>
          <h3>{t.name}</h3>
        </div>
        <span className="model-params">{t.params}</span>
      </div>

      <p className="model-tagline">{t.tagline}</p>
      <p className="model-blurb">{t.blurb}</p>

      <div className="model-specs">
        <div><span>Footprint</span><strong>{t.footprint}</strong></div>
        <div><span>Runs on</span><strong>{t.device}</strong></div>
        <div><span>Quant</span><strong>{t.quant}</strong></div>
      </div>

      <div className="model-meters" aria-hidden="true">
        {[
          ['Speed', t.speed],
          ['Reach', t.reach],
          ['Depth', t.depth],
        ].map(([label, value]) => (
          <div className="meter" key={label}>
            <span className="meter-label">{label}</span>
            <span className="meter-track">
              <span className="meter-fill" style={{ '--w': `${value}%` }} />
            </span>
          </div>
        ))}
      </div>

      <div className="model-card-foot">
        <span className="mono">{t.bestFor}</span>
        <span className="model-link">
          Explore <Icon name="arrowUpRight" size={16} />
        </span>
      </div>
    </Link>
  );
}
