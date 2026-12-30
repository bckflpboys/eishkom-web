export default function LossCurve() {
  return (
    <svg className="loss-svg" viewBox="0 0 120 44" role="img" aria-label="Training loss falling over run r1">
      <path className="loss-grid" d="M4 10h112M4 24h112M4 38h112" />
      <path
        className="loss-line"
        pathLength="100"
        d="M4 8c8 2 12 10 20 13s14 8 22 9 14 4 22 5 16 2 24 2 16 1 24 1"
      />
      <circle className="loss-dot" cx="116" cy="38" r="2.6" />
    </svg>
  );
}
