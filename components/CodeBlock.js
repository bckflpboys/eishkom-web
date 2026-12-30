'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icons';

export default function CodeBlock({ code, label = 'Terminal' }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-card">
      <div className="code-head">
        <span className="code-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="mono">{label}</span>
        <button type="button" className="copy-btn" onClick={copy} aria-label="Copy code">
          <Icon name={copied ? 'check' : 'copy'} size={14} />
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  );
}
