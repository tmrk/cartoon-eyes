import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CursorMascot, AssistantAvatar, PlayfulLoader, LostPage } from './recipes';
import { snippets } from './snippets';
import './style.css';

const examples = [
  { title: 'Cursor-following mascot', description: 'Map pointer coordinates to controlled gaze.', Demo: CursorMascot, key: 'CursorMascot' },
  { title: 'Assistant avatar', description: 'Give listening, thinking and replying distinct expressions.', Demo: AssistantAvatar, key: 'AssistantAvatar' },
  { title: 'Playful loading state', description: 'Keep a visible status message beside animated eyes.', Demo: PlayfulLoader, key: 'PlayfulLoader' },
  { title: 'Lost page', description: 'A little character for an otherwise dull 404 screen.', Demo: LostPage, key: 'LostPage' },
];

function Example({ title, description, Demo, recipe }) {
  const code = snippets[recipe];
  const [status, setStatus] = useState('');
  const [open, setOpen] = useState(false);
  const codeRef = useRef(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('Copied!');
      setTimeout(() => setStatus(''), 2500);
    } catch {
      // no clipboard access (an insecure page, a denied permission): show the
      // code with everything selected, so Ctrl+C or Cmd+C finishes the job
      setOpen(true);
      setStatus('Copying failed: the code below is selected, so copy it by hand');
      requestAnimationFrame(() => {
        if (codeRef.current) window.getSelection().selectAllChildren(codeRef.current);
      });
    }
  }

  return <article>
    <div className="preview"><Demo /></div>
    <div className="details">
      <h2>{title}</h2><p>{description}</p>
      <button type="button" onClick={copy} className="btn copy">Copy React code</button>
      <span className="feedback" role="status">{status}</span>
      <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary>View source</summary>
        <pre><code ref={codeRef}>{code}</code></pre>
      </details>
    </div>
  </article>;
}

function Gallery() {
  return <main className="gallery">
    <nav>
      <a className="wordmark" href="./">cartoon-eyes<span>.</span></a>
      <div><a href="./">Playground</a><a href="https://github.com/tmrk/cartoon-eyes">GitHub</a></div>
    </nav>
    <header>
      <p className="eyebrow">Open source / React + SVG</p>
      <h1>Give your React app a personality<span>.</span></h1>
      <p>Four ways to put animated eyes to work. All demos use the actual cartoon-eyes components. Copy a recipe or create your own in the playground.</p>
      <div className="actions"><code>npm install cartoon-eyes</code><a className="btn cta" href="./">Design your own eyes</a></div>
    </header>
    <section className="cards" aria-label="Interactive examples">
      {examples.map(({ key, ...example }) => <Example key={key} recipe={key} {...example} />)}
    </section>
    <footer>MIT licensed · React 18+ · <a href="https://www.npmjs.com/package/cartoon-eyes">npm</a> · <a href="./llms.txt">llms.txt</a></footer>
  </main>;
}

createRoot(document.getElementById('examples-root')).render(<Gallery />);
