import React,{useState,useRef,useEffect} from 'react';
import {createPortal} from 'react-dom';
import {createRoot} from 'react-dom/client';
import {topics} from './topics.js';
import './style.css';
import {RichAnswer,initialDoc,plainText,loadEdits} from './RichAnswer.jsx';
function App(){
 const [category,setCategory]=useState('Alle'),[query,setQuery]=useState(''),[selected,setSelected]=useState(null),[dark,setDark]=useState(()=>localStorage.getItem('theme')==='dark'),[large,setLarge]=useState(false);
 const dialog=useRef(null);
 const [edits,setEdits]=useState(loadEdits),[editing,setEditing]=useState(false);
 function saveAnswer(key,doc){const next={...edits,[key]:doc};localStorage.setItem('pres.answers.v1',JSON.stringify(next));setEdits(next)}
 const [step,setStep]=useState(0);
 const answerBody=useRef(null);
 function choose(topic){if(editing)return;setStep(0);setSelected(topic)}
 const [floating,setFloating]=useState(null),[error,setError]=useState('');
 const pipRef=useRef(null);
 useEffect(()=>{if(answerBody.current)answerBody.current.scrollTop=0},[step,selected,floating]);
 useEffect(()=>()=>pipRef.current?.close(),[]);
 async function detach(){
  if(editing)return;
  setError('');
  if(!window.documentPictureInPicture){setError('Picture-in-Picture benötigt Chrome oder Edge mit Document-Picture-in-Picture-Unterstützung.');return;}
  try{const win=await window.documentPictureInPicture.requestWindow({width:540,height:420});
   pipRef.current=win;
   win.document.title='Interview Trainer';
   for(const sheet of document.styleSheets){try{const style=win.document.createElement('style');style.textContent=Array.from(sheet.cssRules,r=>r.cssText).join('\n');win.document.head.append(style)}catch{if(sheet.href){const link=win.document.createElement('link');link.rel='stylesheet';link.href=sheet.href;win.document.head.append(link)}}}
   win.document.documentElement.dataset.theme=dark?'dark':'light';
   win.document.body.style.margin='0';
   win.addEventListener('pagehide',()=>{pipRef.current=null;setFloating(null);setEditing(false)},{once:true});
   setFloating(win);
  }catch(e){setError('Fenster konnte nicht geöffnet werden: '+e.message)}
 }
 useEffect(()=>{if(floating)floating.document.documentElement.dataset.theme=dark?'dark':'light'},[floating,dark]);
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('theme',dark?'dark':'light')},[dark]);
 useEffect(()=>{if(selected&&!floating&&!dialog.current.open)dialog.current.showModal();else if((!selected||floating)&&dialog.current.open)dialog.current.close()},[selected,floating]);
 const categories=['Alle',...new Set(topics.map(t=>t.category))];
 const visible=topics.filter(t=>(category==='Alle'||t.category===category)&&[t.title,t.steps?t.steps.map((s,i)=>edits[t.id+':'+i]?plainText(edits[t.id+':'+i]):s.text).join(' '):edits[t.id+':answer']?plainText(edits[t.id+':answer']):t.description].join(' ').toLowerCase().includes(query.toLowerCase()));
 function move(delta){const i=visible.findIndex(t=>t.id===selected.id);if(visible.length)choose(visible[(i+delta+visible.length)%visible.length])}
 const steps=selected?.steps;
 const answerKey=selected?selected.id+':'+(steps?step:'answer'):'';
 const doc=selected?(edits[answerKey]??initialDoc(steps?steps[step].text:selected.description)):null;
 const content=selected&&<RichAnswer key={answerKey} doc={doc} large={large} editing={editing} onEditing={setEditing} onSave={value=>saveAnswer(answerKey,value)}/>;
 const answer=selected&&<article className={steps?'wizard':''}><div className="modal-top"><span className="tag">{selected.category}</span><div>{!floating&&<button disabled={editing} onClick={detach}>↗ Auslagern</button>} <button aria-label="Schließen" disabled={editing} onClick={()=>{if(floating)floating.close();else setSelected(null)}}>✕</button></div></div><h2 id="modal-title">{selected.title}</h2>{steps?<><div className="wizard-progress"><span className="tag">Schritt {step+1} von {steps.length}</span><progress max={steps.length} value={step+1}/></div><div className="step-tabs" aria-label="Einführungsschritte">{steps.map((s,i)=><button key={s.title} aria-current={i===step?'step':undefined} className={i===step?'active':''} disabled={editing} onClick={()=>setStep(i)}><span>{i+1}</span> {s.title}</button>)}</div><div className="wizard-body" ref={answerBody} key={step}><h3>{steps[step].title}</h3>{content}</div></>:content}{error&&<p role="alert">{error}</p>}<footer><button onClick={()=>steps?setStep(s=>Math.max(0,s-1)):move(-1)} disabled={editing||!!steps&&step===0}>← Zurück</button><button onClick={()=>setLarge(!large)} aria-pressed={large}>Aa</button><button disabled={editing} onClick={()=>steps&&step<steps.length-1?setStep(s=>s+1):move(1)}>{steps&&step===steps.length-1?'Nächstes Thema →':'Weiter →'}</button></footer></article>;
 return <main><header><div><span className="eyebrow">INTERVIEW TRAINER · DEVK</span><h1>Senior API Entwickler</h1><p>Gesprächsvorbereitung · Themen und Antworten</p></div><button className="secondary" onClick={()=>setDark(!dark)}>{dark?'☀ Hell':'☾ Dunkel'}</button></header>
 <input aria-label="Themen suchen" placeholder="Themen suchen…" value={query} onChange={e=>setQuery(e.target.value)}/>
 <nav aria-label="Kategorien">{categories.map(c=><button key={c} aria-pressed={category===c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</nav>
 <p className="count">{visible.length} Themen</p><section className="grid">{visible.map(t=><button className="topic" key={t.id} onClick={()=>choose(t)}><span className="tag">{t.category}</span><strong>{t.title}</strong><span className="arrow" aria-hidden="true">↗</span></button>)}</section>{!visible.length&&<p>Keine passenden Themen gefunden.</p>}
 <dialog ref={dialog} onCancel={e=>{if(editing)e.preventDefault();else setSelected(null)}} onClick={e=>{if(!editing&&e.target===dialog.current)setSelected(null)}} aria-labelledby="modal-title">{!floating&&answer}</dialog>
 {floating&&createPortal(answer,floating.document.body)}
 </main>
}
createRoot(document.getElementById('root')).render(<App/>);
