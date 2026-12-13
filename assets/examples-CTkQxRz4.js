import{c as e,i as t,n,o as r,r as i}from"./CartoonEyes-C8B_i4J9.js";var a=e(t(),1),o=e(r(),1),s=i();function c(){let[e,t]=(0,o.useState)(!1);return(0,o.useEffect)(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),n=()=>t(!e.matches);return n(),e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),e}var l={scleraWidth:90,scleraHeight:82,scleraColor:`#ffffff`,eyeOutlineThickness:5,eyeOutlineColor:`#29223a`,irisSize:64,irisColor:`#29223a`,pupilSize:65,catchlightSize:24,lidSize:0,lidColor:`#29223a`},u=e=>Math.max(-100,Math.min(100,e));function d(){let e=c(),[t,r]=(0,o.useState)([0,0]);return(0,s.jsx)(`div`,{onPointerMove:t=>{if(!e)return;let n=t.currentTarget.getBoundingClientRect();r([u((t.clientX-n.left)/n.width*200-100),u((t.clientY-n.top)/n.height*200-100)])},onPointerLeave:()=>r([0,0]),style:{minHeight:210,width:`100%`,display:`grid`,placeItems:`center`,background:`#ffdd91`,color:`#29223a`,padding:18},children:(0,s.jsxs)(`div`,{style:{textAlign:`center`},children:[(0,s.jsxs)(`div`,{"aria-hidden":`true`,style:{background:`#ff7854`,border:`3px solid #29223a`,borderRadius:`50% 50% 44% 44%`,padding:12,boxShadow:`5px 5px #29223a`},children:[(0,s.jsx)(n,{...l,size:60,gap:10,lensPosition:e?t:[0,0],lensSpeed:e?100:0,blinking:e}),(0,s.jsx)(`div`,{style:{margin:`0 auto 8px`,width:18,height:8,borderBottom:`3px solid #29223a`,borderRadius:`50%`}})]}),(0,s.jsx)(`p`,{style:{marginBottom:0,fontWeight:700},children:`Move your pointer here`})]})})}function f(){let e=c(),[t,r]=(0,o.useState)(`Listening`),i=t===`Thinking`;return(0,s.jsx)(`div`,{style:{minHeight:210,width:`100%`,background:`#e5e9ff`,color:`#29223a`,display:`grid`,placeItems:`center`,textAlign:`center`,padding:18},children:(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`div`,{"aria-hidden":`true`,style:{display:`inline-block`,background:`#34334c`,border:`3px solid #29223a`,borderRadius:18,padding:8},children:(0,s.jsx)(n,{...l,size:47,gap:12,irisColor:`#0e9e9e`,lidColor:`#34334c`,blinking:e,lensMovement:e&&i?650:!1,lensPosition:t===`Replying`?[40,0]:[0,0],lensSpeed:e?200:0})}),(0,s.jsx)(`p`,{role:`status`,style:{fontWeight:700,margin:`8px 0`},children:t}),(0,s.jsx)(`div`,{role:`group`,"aria-label":`Assistant state`,style:{display:`flex`,flexWrap:`wrap`,gap:5,justifyContent:`center`},children:[`Listening`,`Thinking`,`Replying`].map(e=>(0,s.jsx)(`button`,{onClick:()=>r(e),"aria-pressed":e===t,style:{border:`2px solid #29223a`,background:e===t?`#29223a`:`white`,color:e===t?`white`:`#29223a`,padding:`6px 9px`,borderRadius:5,cursor:`pointer`},children:e},e))})]})})}function p(){let e=c(),[t,r]=(0,o.useState)(!0);return(0,s.jsx)(`div`,{style:{minHeight:210,width:`100%`,background:`#d8f0df`,color:`#29223a`,display:`grid`,placeItems:`center`,textAlign:`center`,padding:18},children:(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`span`,{"aria-hidden":`true`,children:(0,s.jsx)(n,{...l,size:65,gap:12,irisColor:`#318a65`,upperLidSize:t?14:0,lidColor:`#d8f0df`,blinking:e&&t,lensMovement:e&&t?700:!1,lensSpeed:e?220:0})}),(0,s.jsx)(`p`,{role:`status`,style:{fontWeight:700,margin:`4px 0 12px`},children:t?`Looking for your results…`:`All set!`}),(0,s.jsx)(`button`,{onClick:()=>r(e=>!e),style:{background:`#fff`,border:`2px solid #29223a`,borderRadius:5,padding:`6px 12px`,cursor:`pointer`},children:t?`Finish demo`:`Restart demo`})]})})}function m(){let e=c();return(0,s.jsx)(`div`,{style:{minHeight:210,width:`100%`,display:`grid`,placeItems:`center`,background:`#f5dcf4`,color:`#29223a`,textAlign:`center`,padding:18},children:(0,s.jsxs)(`div`,{children:[(0,s.jsxs)(`div`,{role:`img`,"aria-label":`404`,style:{display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:76,fontWeight:900,lineHeight:1},children:[`4`,(0,s.jsx)(n,{...l,size:37,gap:0,eyeRotation:8,blinking:e,lensMovement:e?1100:!1}),`4`]}),(0,s.jsx)(`strong`,{style:{display:`block`,fontSize:20},children:`Well, this is awkward.`}),(0,s.jsx)(`p`,{style:{margin:`5px 0 0`},children:`The page is nowhere to be seen.`})]})})}var h=`import { useEffect, useState } from 'react';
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
`,g={"../components/src/CartoonEyes":`cartoon-eyes`},_=e=>e.trim().split(/\n{2,}(?=[^\s})\]])/),v=/^import\s+(?:(\w+)\s*,?\s*)?(?:\{([^}]*)\}\s*)?from\s+'([^']+)';?$/,y=/^(?:\/\/.*\n)*(export\s+)?(?:function|const)\s+([\w$]+)/,b=(e,t)=>RegExp(`(?<![\\w$])`+t.replace(/\$/g,`\\$`)+`(?![\\w$])`).test(e);function x(e){let t=[],n=[];for(let r of _(e)){let e=r.split(`
`).map(e=>v.exec(e));if(e.every(Boolean)){e.forEach(([,e,n=``,r])=>t.push({defaultName:e,names:n.split(`,`).map(e=>e.trim()).filter(Boolean),from:r}));continue}let i=y.exec(r);i&&n.push({name:i[2],exported:!!i[1],code:r})}let r={};return n.filter(e=>e.exported).forEach(e=>{let i=new Set([e]),a=!0;for(;a;)a=!1,n.forEach(e=>{!i.has(e)&&[...i].some(t=>b(t.code,e.name))&&(i.add(e),a=!0)});let o=n.filter(t=>i.has(t)&&t!==e).map(e=>e.code);o.push(e.code);let s=o.join(`

`),c=t.map(({defaultName:e,names:t,from:n})=>{let r=t.filter(e=>b(s,e)),i=[e&&b(s,e)?e:null,r.length?`{ `+r.join(`, `)+` }`:null].filter(Boolean);return i.length?`import `+i.join(`, `)+` from '`+(g[n]||n)+`';`:null}).filter(Boolean);r[e.name]=`'use client';

`+c.join(`
`)+`

`+s+`
`}),r}var S=x(h),C=[{title:`Cursor-following mascot`,description:`Map pointer coordinates to controlled gaze.`,Demo:d,key:`CursorMascot`},{title:`Assistant avatar`,description:`Give listening, thinking and replying distinct expressions.`,Demo:f,key:`AssistantAvatar`},{title:`Playful loading state`,description:`Keep a visible status message beside animated eyes.`,Demo:p,key:`PlayfulLoader`},{title:`Lost page`,description:`A little character for an otherwise dull 404 screen.`,Demo:m,key:`LostPage`}];function w({title:e,description:t,Demo:n,recipe:r}){let i=S[r],[a,c]=(0,o.useState)(``),[l,u]=(0,o.useState)(!1),d=(0,o.useRef)(null);async function f(){try{await navigator.clipboard.writeText(i),c(`Copied!`),setTimeout(()=>c(``),2500)}catch{u(!0),c(`Copying failed: the code below is selected, so copy it by hand`),requestAnimationFrame(()=>{d.current&&window.getSelection().selectAllChildren(d.current)})}}return(0,s.jsxs)(`article`,{children:[(0,s.jsx)(`div`,{className:`preview`,children:(0,s.jsx)(n,{})}),(0,s.jsxs)(`div`,{className:`details`,children:[(0,s.jsx)(`h2`,{children:e}),(0,s.jsx)(`p`,{children:t}),(0,s.jsx)(`button`,{type:`button`,onClick:f,className:`btn copy`,children:`Copy React code`}),(0,s.jsx)(`span`,{className:`feedback`,role:`status`,children:a}),(0,s.jsxs)(`details`,{open:l,onToggle:e=>u(e.currentTarget.open),children:[(0,s.jsx)(`summary`,{children:`View source`}),(0,s.jsx)(`pre`,{children:(0,s.jsx)(`code`,{ref:d,children:i})})]})]})]})}function T(){return(0,s.jsxs)(`main`,{className:`gallery`,children:[(0,s.jsxs)(`nav`,{children:[(0,s.jsxs)(`a`,{className:`wordmark`,href:`./`,children:[`cartoon-eyes`,(0,s.jsx)(`span`,{children:`.`})]}),(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`a`,{href:`./`,children:`Playground`}),(0,s.jsx)(`a`,{href:`https://github.com/tmrk/cartoon-eyes`,children:`GitHub`})]})]}),(0,s.jsxs)(`header`,{children:[(0,s.jsx)(`p`,{className:`eyebrow`,children:`Open source / React + SVG`}),(0,s.jsxs)(`h1`,{children:[`Give your React app a personality`,(0,s.jsx)(`span`,{children:`.`})]}),(0,s.jsx)(`p`,{children:`Four ways to put animated eyes to work. All demos use the actual cartoon-eyes components. Copy a recipe or create your own in the playground.`}),(0,s.jsxs)(`div`,{className:`actions`,children:[(0,s.jsx)(`code`,{children:`npm install cartoon-eyes`}),(0,s.jsx)(`a`,{className:`btn cta`,href:`./`,children:`Design your own eyes`})]})]}),(0,s.jsx)(`section`,{className:`cards`,"aria-label":`Interactive examples`,children:C.map(({key:e,...t})=>(0,s.jsx)(w,{recipe:e,...t},e))}),(0,s.jsxs)(`footer`,{children:[`MIT licensed · React 18+ · `,(0,s.jsx)(`a`,{href:`https://www.npmjs.com/package/cartoon-eyes`,children:`npm`}),` · `,(0,s.jsx)(`a`,{href:`./llms.txt`,children:`llms.txt`})]})]})}(0,a.createRoot)(document.getElementById(`examples-root`)).render((0,s.jsx)(T,{}));