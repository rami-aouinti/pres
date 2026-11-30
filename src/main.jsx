import React,{useState,useRef,useEffect} from 'react';
import {createPortal} from 'react-dom';
import {createRoot} from 'react-dom/client';
import {topics as allTopics} from './topics.js';
const topics=allTopics.filter(topic=>[1,2,4].includes(topic.id));
import './style.css';
import {RichAnswer,initialDoc,plainText,loadEdits} from './RichAnswer.jsx';
function App(){
 const [category,setCategory]=useState('Alle'),[query,setQuery]=useState(''),[selected,setSelected]=useState(null),[dark,setDark]=useState(()=>localStorage.getItem('theme')==='dark'),[large,setLarge]=useState(false);
 const dialog=useRef(null);
 const [edits,setEdits]=useState(loadEdits),[editing,setEditing]=useState(false);
 function saveAnswer(key,doc){const next={...edits,[key]:doc};localStorage.setItem('pres.answers.v1',JSON.stringify(next));setEdits(next)}
 const [step,setStep]=useState(0);
 const [reasonOpen,setReasonOpen]=useState(false),[reasonEditing,setReasonEditing]=useState(false);
 const reasonDialog=useRef(null);
 useEffect(()=>{const el=reasonDialog.current;if(reasonOpen&&el&&!el.open)el.showModal()},[reasonOpen]);
 function closeReason(){if(!reasonEditing)setReasonOpen(false)}
 const answerBody=useRef(null);
 function choose(topic){if(editing||reasonEditing)return;setReasonOpen(false);setStep(0);setSelected(topic)}
 const [floating,setFloating]=useState(null),[error,setError]=useState('');
 const pipRef=useRef(null),opening=useRef(false),articleRef=useRef(null);
 const [pending,setPending]=useState(false);
 function openCard(topic){if(editing||reasonEditing||opening.current)return;choose(topic);if(pipRef.current){pipRef.current.focus();return;}void detach(topic,0)}
 useEffect(()=>{if(answerBody.current)answerBody.current.scrollTop=0},[step,selected,floating]);
 useEffect(()=>()=>pipRef.current?.close(),[]);
 async function detach(topic=selected,index=step){
  if(editing||opening.current||!topic)return;
  setError('');
  if(!window.documentPictureInPicture){setError('Picture-in-Picture benötigt Chrome oder Edge mit Document-Picture-in-Picture-Unterstützung.');return;}
  opening.current=true;setPending(true);
  try{const width=540;const key=topic.steps?.[index]?.sharedKey??(topic.id+':'+(topic.steps?index:'answer'));const text=edits[key]?plainText(edits[key]):topic.steps?topic.steps[index].text:topic.description;
   const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');ctx.font=(large?23:17)+'px system-ui';const lineWidth=width-48;let lines=0;for(const paragraph of text.split('\n')){let line='';lines++;for(const word of paragraph.split(/\s+/)){const next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>lineWidth){lines++;line=word}else line=next}}
   const height=Math.min(Math.max(260,screen.availHeight-120),Math.max(260,Math.ceil(lines*(large?36:27)+(topic.steps?255:185))));
   const win=await window.documentPictureInPicture.requestWindow({width,height});
   pipRef.current=win;
   win.document.title='Interview Trainer';
   for(const sheet of document.styleSheets){try{const style=win.document.createElement('style');style.textContent=Array.from(sheet.cssRules,r=>r.cssText).join('\n');win.document.head.append(style)}catch{if(sheet.href){const link=win.document.createElement('link');link.rel='stylesheet';link.href=sheet.href;win.document.head.append(link)}}}
   win.document.documentElement.dataset.theme=dark?'dark':'light';
   win.document.body.style.margin='0';
   win.document.body.classList.add('pip-body');
   const style=win.document.createElement('style');style.textContent='.pip-body{height:100vh;overflow:auto}.floating-answer{padding:16px;max-height:none;min-height:0}.floating-answer.wizard{max-height:100vh}.floating-answer .rich-answer{font-size:17px;line-height:1.55}.floating-answer .rich-answer.large{font-size:23px}.floating-answer h2{font-size:22px;margin:12px 0}.floating-answer footer{margin-top:12px;padding-top:10px}.floating-answer .editor-actions{margin:8px 0}';win.document.head.append(style);
   win.addEventListener('pagehide',()=>{pipRef.current=null;setFloating(null);setEditing(false);setReasonOpen(false);setReasonEditing(false);setSelected(null)},{once:true});
   setFloating(win);
  }catch(e){setError('Fenster konnte nicht geöffnet werden: '+e.message)}finally{opening.current=false;setPending(false)}
 }
 useEffect(()=>{if(floating)floating.document.documentElement.dataset.theme=dark?'dark':'light'},[floating,dark]);
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('theme',dark?'dark':'light')},[dark]);
 useEffect(()=>{if(selected&&!floating&&!pending&&!dialog.current.open)dialog.current.showModal();else if((!selected||floating||pending)&&dialog.current.open)dialog.current.close()},[selected,floating,pending]);
 const categories=['Alle',...new Set(topics.map(t=>t.category))];
 const visible=topics.filter(t=>(category==='Alle'||t.category===category)&&[t.title,t.steps?t.steps.map((s,i)=>edits[s.sharedKey??(t.id+':'+i)]?plainText(edits[s.sharedKey??(t.id+':'+i)]):s.text).join(' '):edits[t.id+':answer']?plainText(edits[t.id+':answer']):t.description].join(' ').toLowerCase().includes(query.toLowerCase()));
 function move(delta){const i=visible.findIndex(t=>t.id===selected.id);if(visible.length)choose(visible[(i+delta+visible.length)%visible.length])}
 const steps=selected?.steps;
 const answerKey=selected?(steps?.[step]?.sharedKey??(selected.id+':'+(steps?step:'answer'))):'';
 const doc=selected?(edits[answerKey]??initialDoc(steps?steps[step].text:selected.description)):null;
 const content=selected&&<RichAnswer key={answerKey} doc={doc} large={large} editing={editing} onEditing={setEditing} onSave={value=>saveAnswer(answerKey,value)}/>;
 const reason=steps?.[step]?.leavingReason;
 const reasonKey=selected?.id+':'+step+':leaving';
 const reasonModal=reasonOpen&&reason&&<dialog ref={reasonDialog} className="reason-dialog" aria-labelledby="reason-title" onCancel={e=>{e.preventDefault();e.stopPropagation();closeReason()}} onClick={e=>{e.stopPropagation();if(e.target===reasonDialog.current)closeReason()}}><article><div className="modal-top"><span className="tag">{steps[step].title}</span><button aria-label="Schließen" disabled={reasonEditing} onClick={closeReason}>✕</button></div><h2 id="reason-title">Warum haben Sie das Unternehmen verlassen?</h2><RichAnswer key={reasonKey} doc={edits[reasonKey]??initialDoc(reason)} large={large} editing={reasonEditing} onEditing={setReasonEditing} onSave={value=>saveAnswer(reasonKey,value)}/><footer><button disabled={reasonEditing} onClick={closeReason}>← Zurück zur Einführung</button></footer></article></dialog>;
 const answer=selected&&<article ref={articleRef} className={(steps?'wizard ':'')+(floating?'floating-answer':'')}><div className="modal-top"><span className="tag">{selected.category}</span><div>{!floating&&<button disabled={editing} onClick={()=>detach()}>↗ Auslagern</button>} <button aria-label="Schließen" disabled={editing} onClick={()=>{if(floating)floating.close();else setSelected(null)}}>✕</button></div></div><h2 id="modal-title">{selected.title}</h2>{steps?<><div className="wizard-progress"><span className="tag">Schritt {step+1} von {steps.length}</span><progress max={steps.length} value={step+1}/></div><div className="step-tabs" aria-label="Einführungsschritte">{steps.map((s,i)=><button key={s.title} title={s.question??s.title} aria-current={i===step?'step':undefined} className={i===step?'active':''} disabled={editing} onClick={()=>setStep(i)}><span>{i+1}</span> {s.title}</button>)}</div><div className="wizard-body" ref={answerBody} key={step}><h3>{steps[step].question??steps[step].title}</h3>{content}{reason&&<button className="reason-trigger" disabled={editing} onClick={()=>setReasonOpen(true)}>Warum der Wechsel? →</button>}</div></>:content}{error&&<p role="alert">{error}</p>}<footer><button onClick={()=>steps?setStep(s=>Math.max(0,s-1)):move(-1)} disabled={editing||!!steps&&step===0}>← Zurück</button><button onClick={()=>setLarge(!large)} aria-pressed={large}>Aa</button><button disabled={editing} onClick={()=>steps&&step<steps.length-1?setStep(s=>s+1):move(1)}>{steps&&step===steps.length-1?'Nächstes Thema →':'Weiter →'}</button></footer>{reasonModal}</article>;
 return <main><header><div><span className="eyebrow">INTERVIEW TRAINER · DEVK</span><h1>Senior API Entwickler</h1><p>Gesprächsvorbereitung · Themen und Antworten</p></div><button className="secondary" onClick={()=>setDark(!dark)}>{dark?'☀ Hell':'☾ Dunkel'}</button></header>
 <input aria-label="Themen suchen" placeholder="Themen suchen…" value={query} onChange={e=>setQuery(e.target.value)}/>
 <nav aria-label="Kategorien">{categories.map(c=><button key={c} aria-pressed={category===c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</nav>
 <p className="count">{visible.length} Themen</p><section className="grid">{visible.map(t=><button className="topic" key={t.id} onClick={()=>openCard(t)}><span className="tag">{t.category}</span><strong>{t.title}</strong><span className="arrow" aria-hidden="true">↗</span></button>)}</section>{!visible.length&&<p>Keine passenden Themen gefunden.</p>}
 <dialog ref={dialog} onCancel={e=>{if(editing)e.preventDefault();else setSelected(null)}} onClick={e=>{if(!editing&&e.target===dialog.current)setSelected(null)}} aria-labelledby="modal-title">{!floating&&answer}</dialog>
 {floating&&createPortal(answer,floating.document.body)}
 </main>
}
createRoot(document.getElementById('root')).render(<App/>);
