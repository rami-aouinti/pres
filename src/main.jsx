import React,{useState,useRef,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {topics} from './topics.js';
import './style.css';
function App(){
 const [category,setCategory]=useState('Alle'),[query,setQuery]=useState(''),[selected,setSelected]=useState(null),[dark,setDark]=useState(()=>localStorage.getItem('theme')==='dark'),[large,setLarge]=useState(false);
 const dialog=useRef(null);
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('theme',dark?'dark':'light')},[dark]);
 useEffect(()=>{if(selected&&!dialog.current.open)dialog.current.showModal();else if(!selected&&dialog.current.open)dialog.current.close()},[selected]);
 const categories=['Alle',...new Set(topics.map(t=>t.category))];
 const visible=topics.filter(t=>(category==='Alle'||t.category===category)&&[t.title,t.description].join(' ').toLowerCase().includes(query.toLowerCase()));
 function move(delta){const i=visible.findIndex(t=>t.id===selected.id);setSelected(visible[(i+delta+visible.length)%visible.length])}
 return <main><header><div><span className="eyebrow">INTERVIEW TRAINER · DEVK</span><h1>Senior API Entwickler</h1><p>Gesprächsvorbereitung · Themen und Antworten</p></div><button className="secondary" onClick={()=>setDark(!dark)}>{dark?'☀ Hell':'☾ Dunkel'}</button></header>
 <input aria-label="Themen suchen" placeholder="Themen suchen…" value={query} onChange={e=>setQuery(e.target.value)}/>
 <nav aria-label="Kategorien">{categories.map(c=><button key={c} aria-pressed={category===c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</nav>
 <p className="count">{visible.length} Themen</p><section className="grid">{visible.map(t=><button className="topic" key={t.id} onClick={()=>setSelected(t)}><span className="tag">{t.category}</span><strong>{t.title}</strong><span className="arrow" aria-hidden="true">↗</span></button>)}</section>{!visible.length&&<p>Keine passenden Themen gefunden.</p>}
 <dialog ref={dialog} onClose={()=>setSelected(null)} onClick={e=>{if(e.target===dialog.current)setSelected(null)}} aria-labelledby="modal-title">{selected&&<article><div className="modal-top"><span className="tag">{selected.category}</span><button aria-label="Schließen" onClick={()=>setSelected(null)}>✕</button></div><h2 id="modal-title">{selected.title}</h2><p className={large?'answer large':'answer'}>{selected.description}</p><footer><button onClick={()=>move(-1)}>← Zurück</button><button onClick={()=>setLarge(!large)} aria-pressed={large}>Aa</button><button onClick={()=>move(1)}>Weiter →</button></footer></article>}</dialog>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>);
