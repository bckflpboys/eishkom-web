import { tiers } from '../lib/data';

const CX = 110;
const CY = 110;
const R = 84;
const AXES = [
  ['Speed', 0],
  ['Reach', 120],
  ['Depth', 240],
];

function point(axisDeg, value) {
  const rad = (axisDeg * Math.PI) / 180;
  const r = (value / 100) * R;
  return `${(CX + r * Math.sin(rad)).toFixed(1)},${(CY - r * Math.cos(rad)).toFixed(1)}`;
}

function polygon(values) {
  return values.map((value, i) => point(AXES[i][1], value)).join(' ');
}

export default function RadarChart() {
  const series = tiers.map((model) => ({
    id: model.id,
    name: model.name,
    color: model.accent,
    points: polygon([model.speed, model.reach, model.depth]),
  }));

  return (
    <div className="radar-wrap">
      <svg className="radar-svg" viewBox="0 0 220 220" role="img" aria-label="Model balance: speed, reach and depth">
        {[33, 66, 100].map((ring) => (
          <polygon
            key={ring}
            className="radar-ring"
            points={polygon([ring, ring, ring])}
          />
        ))}
        {AXES.map(([label, deg]) => (
          <line
            key={label}
            className="radar-axis"
            x1={CX}
            y1={CY}
            x2={parseFloat(point(deg, 100).split(',')[0])}
            y2={parseFloat(point(deg, 100).split(',')[1])}
          />
        ))}
        {series.map((item, i) => (
          <polygon
            key={item.id}
            className="radar-shape"
            points={item.points}
            style={{ '--accent': item.color, '--i': i }}
          />
        ))}
        {AXES.map(([label, deg]) => {
          const [x, y] = point(deg, 128).split(',');
          return (
            <text key={label} className="radar-label" x={x} y={y} textAnchor="middle">
              {label}
            </text>
          );
        })}
      </svg>
      <div className="radar-legend">
        {series.map((item) => (
          <span key={item.id} style={{ '--accent': item.color }}>
            <i />
            {item.name}
          </span>
        ))}
      </div>
    </div>
  );
}
