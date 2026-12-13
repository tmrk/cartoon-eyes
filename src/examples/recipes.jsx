import { useEffect, useState } from 'react';
import { EyePair } from '../components/src/CartoonEyes';

// Each recipe is copied from this file as it stands, so keep the top-level
// declarations separated by blank lines and the imports on one line each: see
// buildSnippets in snippets.js, which works out the helpers a recipe needs.

// the eyes keep still until we know the visitor has not asked for reduced motion
function useMotionAllowed() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setAllowed(!query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  return allowed;
}

const eyeStyle = {
  scleraWidth: 90, scleraHeight: 82, scleraColor: '#ffffff',
  eyeOutlineThickness: 5, eyeOutlineColor: '#29223a',
  irisSize: 64, irisColor: '#29223a', pupilSize: 65,
  catchlightSize: 24, lidSize: 0, lidColor: '#29223a',
};

const clamp = (n) => Math.max(-100, Math.min(100, n));

export function CursorMascot() {
  const motion = useMotionAllowed();
  const [gaze, setGaze] = useState([0, 0]);
  return (
    <div
      onPointerMove={(e) => {
        if (!motion) return;
        const r = e.currentTarget.getBoundingClientRect();
        setGaze([clamp((e.clientX - r.left) / r.width * 200 - 100),
          clamp((e.clientY - r.top) / r.height * 200 - 100)]);
      }}
      onPointerLeave={() => setGaze([0, 0])}
      style={{ minHeight: 210, width: '100%', display: 'grid', placeItems: 'center',
        background: '#ffdd91', color: '#29223a', padding: 18 }}
    >
      <div style={{ textAlign: 'center' }}>
        <div aria-hidden="true" style={{ background: '#ff7854', border: '3px solid #29223a',
          borderRadius: '50% 50% 44% 44%', padding: 12, boxShadow: '5px 5px #29223a' }}>
          <EyePair {...eyeStyle} size={60} gap={10} lensPosition={motion ? gaze : [0, 0]}
            lensSpeed={motion ? 100 : 0} blinking={motion} />
          <div style={{ margin: '0 auto 8px', width: 18, height: 8,
            borderBottom: '3px solid #29223a', borderRadius: '50%' }} />
        </div>
        <p style={{ marginBottom: 0, fontWeight: 700 }}>Move your pointer here</p>
      </div>
    </div>
  );
}

export function AssistantAvatar() {
  const motion = useMotionAllowed();
  const [state, setState] = useState('Listening');
  const thinking = state === 'Thinking';
  return (
    <div style={{ minHeight: 210, width: '100%', background: '#e5e9ff', color: '#29223a',
      display: 'grid', placeItems: 'center', textAlign: 'center', padding: 18 }}>
      <div>
        <div aria-hidden="true" style={{ display: 'inline-block', background: '#34334c',
          border: '3px solid #29223a', borderRadius: 18, padding: 8 }}>
          <EyePair {...eyeStyle} size={47} gap={12} irisColor="#0e9e9e" lidColor="#34334c"
            blinking={motion} lensMovement={motion && thinking ? 650 : false}
            lensPosition={state === 'Replying' ? [40, 0] : [0, 0]} lensSpeed={motion ? 200 : 0} />
        </div>
        <p role="status" style={{ fontWeight: 700, margin: '8px 0' }}>{state}</p>
        <div role="group" aria-label="Assistant state" style={{ display: 'flex', flexWrap: 'wrap',
          gap: 5, justifyContent: 'center' }}>
          {['Listening', 'Thinking', 'Replying'].map((s) => (
            <button key={s} onClick={() => setState(s)} aria-pressed={s === state}
              style={{ border: '2px solid #29223a', background: s === state ? '#29223a' : 'white',
                color: s === state ? 'white' : '#29223a', padding: '6px 9px', borderRadius: 5,
                cursor: 'pointer' }}>{s}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PlayfulLoader() {
  const motion = useMotionAllowed();
  const [busy, setBusy] = useState(true);
  return (
    <div style={{ minHeight: 210, width: '100%', background: '#d8f0df', color: '#29223a',
      display: 'grid', placeItems: 'center', textAlign: 'center', padding: 18 }}>
      <div>
        <span aria-hidden="true">
          <EyePair {...eyeStyle} size={65} gap={12} irisColor="#318a65"
            upperLidSize={busy ? 14 : 0} lidColor="#d8f0df"
            blinking={motion && busy} lensMovement={motion && busy ? 700 : false}
            lensSpeed={motion ? 220 : 0} />
        </span>
        <p role="status" style={{ fontWeight: 700, margin: '4px 0 12px' }}>
          {busy ? 'Looking for your results…' : 'All set!'}
        </p>
        <button onClick={() => setBusy((v) => !v)} style={{ background: '#fff',
          border: '2px solid #29223a', borderRadius: 5, padding: '6px 12px', cursor: 'pointer' }}>
          {busy ? 'Finish demo' : 'Restart demo'}
        </button>
      </div>
    </div>
  );
}

export function LostPage() {
  const motion = useMotionAllowed();
  return (
    <div style={{ minHeight: 210, width: '100%', display: 'grid', placeItems: 'center',
      background: '#f5dcf4', color: '#29223a', textAlign: 'center', padding: 18 }}>
      <div>
        <div role="img" aria-label="404" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 76, fontWeight: 900, lineHeight: 1 }}>
          4<EyePair {...eyeStyle} size={37} gap={0} eyeRotation={8}
            blinking={motion} lensMovement={motion ? 1100 : false} />4
        </div>
        <strong style={{ display: 'block', fontSize: 20 }}>Well, this is awkward.</strong>
        <p style={{ margin: '5px 0 0' }}>The page is nowhere to be seen.</p>
      </div>
    </div>
  );
}
