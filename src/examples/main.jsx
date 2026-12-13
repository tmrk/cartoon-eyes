import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CursorMascot, AssistantAvatar, PlayfulLoader, LostPage } from './recipes';
import source from './recipes.jsx?raw';
import './style.css';

const examples = [
  { title: 'Cursor-following mascot', description: 'Map pointer coordinates to controlled gaze.', Demo: CursorMascot, key: 'CursorMascot' },
  { title: 'Assistant avatar', description: 'Give listening, thinking and replying distinct expressions.', Demo: AssistantAvatar, key: 'AssistantAvatar' },
  { title: 'Playful loading state', description: 'Keep a visible status message beside animated eyes.', Demo: PlayfulLoader, key: 'PlayfulLoader' },
  { title: 'Lost page', description: 'A little character for an otherwise dull 404 screen.', Demo: LostPage, key: 'LostPage' },
];
const packageSource = source.replace("'../components/src/CartoonEyes'", "'cartoon-eyes'");
const sharedSource = packageSource.split('export function CursorMascot')[0];
function codeFor(key) {
  const start = packageSource.indexOf('export function ' + key + '(');
  const end = packageSource.indexOf('\nexport function ', start + 1);
  return sharedSource + packageSource.slice(start, end === -1 ? undefined : end).trim() + '\n';
}
function Example({ title, description, Demo, recipe }) {
  const [status, setStatus] = useState('');
  const code = codeFor(recipe);
  async function copy() {
    try { await navigator.clipboard.writeText(code); setStatus('Copied'); }
    catch { setStatus('Select and copy the code below'); }
  }
  return <article>
    <div className="preview"><Demo /></div>
    <div className="details">
      <h2>{title}</h2><p>{description}</p>
      <button onClick={copy} className="copy">Copy React code</button>
      <span className="feedback" role="status">{status}</span>
      <details><summary>View source</summary><pre><code>{code}</code></pre></details>
    </div>
  </article>;
}
function Gallery() {
  return <main className="gallery">
    <nav><a href="./">cartoon-eyes<span>.</span></a><div><a href="./">Playground</a><a href="https://github.com/tmrk/cartoon-eyes">GitHub</a></div></nav>
    <header>
      <p className="eyebrow">OPEN SOURCE / REACT + SVG</p>
      <h1>Give your React app a personality<span>.</span></h1>
      <p>Four ways to put animated eyes to work. All demos use the actual cartoon-eyes components. Copy a recipe or create your own in the playground.</p>
      <div className="actions"><code>npm install cartoon-eyes</code><a className="cta" href="./">Design your own eyes</a></div>
    </header>
    <section className="cards" aria-label="Interactive examples">
      {examples.map(({ key, ...example }) => <Example key={key} recipe={key} {...example} />)}
    </section>
    <footer>MIT licensed · React 18+ · <a href="https://www.npmjs.com/package/cartoon-eyes">npm</a> · <a href="./llms.txt">AI integration docs</a></footer>
  </main>;
}
createRoot(document.getElementById('examples-root')).render(<Gallery />);
