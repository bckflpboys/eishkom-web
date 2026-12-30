'use client';

import { useEffect, useState } from 'react';
import Icon from './Icons';
import Mark from './Mark';

const scripts = {
  en: [
    { role: 'learner', text: 'Solve 3x − 9 = 0' },
    { role: 'tutor', text: 'Let’s get x on its own. What is being done to x?' },
    { role: 'learner', text: 'It’s multiplied by 3… and 9 is subtracted?' },
    { role: 'tutor', text: 'Exactly. Undo the −9 first. What do you add to both sides?' },
    { role: 'learner', text: 'Add 9.' },
    { role: 'tutor', text: 'Yes. 3x = 9. Now the last move?' },
    { role: 'learner', text: 'Divide by 3. x = 3.' },
    { role: 'tutor', text: 'Check it: 3(3) − 9 = 0. You did it. Want a similar one?' },
  ],
  af: [
    { role: 'learner', text: 'Los op: 3x − 9 = 0' },
    { role: 'tutor', text: 'Kom ons kry x alleen. Wat word aan x gedoen?' },
    { role: 'learner', text: 'Dit word met 3 vermenigvuldig… en 9 word afgetrek?' },
    { role: 'tutor', text: 'Presies. Skakel eers die −9 uit. Wat tel jy by beide kante?' },
    { role: 'learner', text: 'Tel 9 by.' },
    { role: 'tutor', text: 'Ja. 3x = 9. Nou die laaste stap?' },
    { role: 'learner', text: 'Deel deur 3. x = 3.' },
    { role: 'tutor', text: 'Kontroleer: 3(3) − 9 = 0. Jy het dit. Nog een?' },
  ],
};

const boardLabels = {
  en: { add: '+9 both sides', divide: '÷3 both sides' },
  af: { add: '+9 beide kante', divide: '÷3 beide kante' },
};

export default function TutorDemo() {
  const [lang, setLang] = useState('en');
  const [step, setStep] = useState(1);
  const [playing, setPlaying] = useState(true);
  const script = scripts[lang];
  const done = step >= script.length;

  useEffect(() => {
    if (!playing) return;
    if (step >= script.length) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStep((current) => current + 1), 1500);
    return () => clearTimeout(timer);
  }, [playing, step, script.length]);

  function chooseLang(next) {
    setLang(next);
    setStep(1);
    setPlaying(true);
  }

  function replay() {
    setStep(1);
    setPlaying(true);
  }

  return (
    <div className="phone-wrap">
      <div className="phone">
        <div className="phone-notch" aria-hidden="true" />
        <div className="phone-screen">
          <div className="phone-status">
            <span>09:41</span>
            <span className="phone-status-icons">
              <Icon name="offline" size={13} />
              <Icon name="battery" size={16} />
            </span>
          </div>

          <div className="chat-head">
            <Mark size={34} />
            <div>
              <strong>Eishkom tutor</strong>
              <span>Gariep 2B · offline</span>
            </div>
            <span className="chat-live" aria-hidden="true" />
          </div>

          <div className="chat-meta">
            <span>Mathematics · Grade 9</span>
            <div className="lang-switch" role="group" aria-label="Demo language">
              <button type="button" className={lang === 'en' ? 'active' : ''} aria-pressed={lang === 'en'} onClick={() => chooseLang('en')}>EN</button>
              <button type="button" className={lang === 'af' ? 'active' : ''} aria-pressed={lang === 'af'} onClick={() => chooseLang('af')}>AF</button>
            </div>
          </div>

          <div className="chat-body" aria-live="polite">
            {script.slice(0, step).map((message, index) => (
              <div className={`msg ${message.role}`} key={`${lang}-${index}`}>
                {message.text}
              </div>
            ))}
            {!done && (
              <div className="typing" aria-label="Tutor is typing">
                <span /><span /><span />
              </div>
            )}
          </div>

          <div className="tutor-board" aria-label="Blackboard working">
            <div className="board-head">
              <span className="mono">Blackboard</span>
              <span className="board-live"><span className="status-dot" />live</span>
            </div>
            <div className="board-row">
              <code>3x − 9 = 0</code>
            </div>
            <div className={`board-row ${step >= 6 ? 'shown' : ''}`}>
              <code>3x = 9</code>
              <span>{boardLabels[lang].add}</span>
            </div>
            <div className={`board-row ${step >= 8 ? 'shown' : ''}`}>
              <code>x = 3</code>
              <span>{boardLabels[lang].divide}</span>
            </div>
          </div>

          <div className="chat-foot">
            <button className="demo-replay" type="button" onClick={replay} disabled={!done}>
              <Icon name="refresh" size={14} />
              {done ? 'Replay' : 'Teaching…'}
            </button>
            <span className="mono">1 of 4 steps</span>
          </div>
        </div>
      </div>
      <span className="phone-caption mono">Same conversation. No signal. No account.</span>
    </div>
  );
}
