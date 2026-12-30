'use client';

import { useState } from 'react';
import Link from 'next/link';
import { tiers } from '../lib/data';
import Icon from './Icons';

export default function ModelTabs() {
  const [active, setActive] = useState(tiers[0].id);
  const model = tiers.find((item) => item.id === active) ?? tiers[0];

  return (
    <div className="model-tabs">
      <div className="model-tab-list" role="tablist" aria-label="Stage 1 models">
        {tiers.map((item) => (
          <button
            key={item.id}
            id={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === active}
            className={`model-tab ${item.id === active ? 'active' : ''}`}
            onClick={() => setActive(item.id)}
          >
            <span className="tab-icon"><Icon name={item.deviceIcon} size={20} /></span>
            <span className="tab-text">
              <strong>{item.name}</strong>
              <small>{item.params} · {item.quant}</small>
            </span>
            <span className="tab-arrow"><Icon name="arrow" size={16} /></span>
          </button>
        ))}
      </div>

      <div className="model-panel" role="tabpanel" style={{ '--accent': model.accent || '#FFC400' }}>
        <div className="model-panel-head">
          <div>
            <span className="mono">{model.tier} · {model.status}</span>
            <h2>{model.name}</h2>
            <p>{model.blurb}</p>
            <p className="mono panel-origin">Named for {model.origin}</p>
          </div>
          <div className="big-param" aria-label={`${model.params} parameters`}>
            <strong>{model.params}</strong>
            <span>{model.quant}</span>
          </div>
        </div>

        <div className="panel-stats">
          <div><span>Footprint</span><strong>{model.footprint}</strong></div>
          <div><span>Runs on</span><strong>{model.device}</strong></div>
          <div><span>Best for</span><strong>{model.bestFor}</strong></div>
        </div>

        <div className="panel-meters">
          {[
            ['Speed', model.speed, 'tokens per second'],
            ['Reach', model.reach, 'devices served'],
            ['Depth', model.depth, 'hard problems'],
          ].map(([label, value, note]) => (
            <div className="panel-meter" key={label}>
              <div><span>{label}</span><small>{note}</small><strong>{value}</strong></div>
              <span className="meter-track">
                <span className="meter-fill" style={{ '--w': `${value}%` }} />
              </span>
            </div>
          ))}
        </div>

        <div className="capability-chips">
          {model.capabilities.map((capability) => (
            <span className="chip" key={capability}><Icon name="check" size={14} />{capability}</span>
          ))}
        </div>

        <div className="panel-actions">
          <Link className="btn" href="/contact">Request access <Icon name="arrow" size={18} /></Link>
          <Link className="btn alt" href="/docs">Read the docs</Link>
        </div>
      </div>
    </div>
  );
}
