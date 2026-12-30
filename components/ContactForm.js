'use client';

import { useState } from 'react';
import Icon from './Icons';

export default function ContactForm() {
  const [status, setStatus] = useState('idle');

  async function submit(event) {
    event.preventDefault();
    setStatus('sending');
    const body = Object.fromEntries(new FormData(event.target));
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      setStatus(response.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="card form-success">
        <span className="success-icon"><Icon name="check" size={30} /></span>
        <span className="mono">Message received</span>
        <h3>Thanks, we got it.</h3>
        <p>We will get back to you within two working days.</p>
        <button type="button" className="text-link" onClick={() => setStatus('idle')}>
          Send another <Icon name="arrow" size={16} />
        </button>
      </div>
    );
  }

  return (
    <form className="card contact-form" onSubmit={submit} aria-busy={status === 'sending'}>
      <div className="form-head">
        <span className="mono">Request access</span>
        <h3>Tell us about you.</h3>
      </div>

      <div className="form-row">
        <label>Name<input name="name" required placeholder="Your name" autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required placeholder="you@school.co.za" autoComplete="email" /></label>
      </div>

      <div className="form-row">
        <label>I am a
          <select name="role">
            <option>Teacher</option>
            <option>School or district</option>
            <option>Developer</option>
            <option>Publisher</option>
            <option>Learner or parent</option>
            <option>Other</option>
          </select>
        </label>
        <label>Topic
          <select name="topic">
            <option>Stage 1 access</option>
            <option>Model API</option>
            <option>On-device deployment</option>
            <option>Custom fine-tuning</option>
            <option>Press</option>
            <option>Other</option>
          </select>
        </label>
      </div>

      <label>Message
        <textarea name="message" rows="5" required placeholder="What are you building, and for which grades or devices?" />
      </label>

      <button className="btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : <>Send message <Icon name="arrow" size={18} /></>}
      </button>

      {status === 'error' && <p role="alert" className="form-error">Something went wrong. Please try again.</p>}

      <p className="form-note"><Icon name="lock" size={14} /> We only use this to reply.</p>
    </form>
  );
}
