export default function Gauge({ value, label, note, accent = '#FFC400' }) {
  return (
    <div className="gauge-card" style={{ '--accent': accent, '--p': value }}>
      <svg className="gauge-svg" viewBox="0 0 120 120" role="img" aria-label={`${label}: ${value}%`}>
        <circle className="gauge-track" cx="60" cy="60" r="52" pathLength="100" />
        <circle className="gauge-arc" cx="60" cy="60" r="52" pathLength="100" />
        <text className="gauge-num" x="60" y="58" textAnchor="middle">
          {value}
          <tspan>%</tspan>
        </text>
        <text className="gauge-cap" x="60" y="76" textAnchor="middle">
          pass mark
        </text>
      </svg>
      <h3>{label}</h3>
      <p>{note}</p>
    </div>
  );
}
