import Link from 'next/link';
import Icon from '../components/Icons';

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="wrap notfound-inner">
        <div className="notfound-visual" aria-hidden="true">
          <span className="notfound-code">404</span>
          <span className="notfound-ring ring-a" />
          <span className="notfound-ring ring-b" />
          <span className="notfound-badge"><Icon name="compass" size={28} /></span>
        </div>
        <div className="notfound-copy">
          <span className="eyebrow">Off the grid</span>
          <h1>This page has no signal.</h1>
          <p>The link may be old, or the page moved. The models are still offline and ready.</p>
          <div className="hero-actions">
            <Link className="btn" href="/">Back home <Icon name="arrow" size={18} /></Link>
            <Link className="btn alt" href="/docs">Read the docs</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
