import React,{useState} from 'react';
import {useEditor,EditorContent} from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
export function initialDoc(text){
 return {type:'doc',content:text.split('\n\n').map(p=>({type:'paragraph',content:p.split('**').flatMap((part,i)=>part?[{type:'text',text:part,...(i%2?{marks:[{type:'bold'}]}:{})}]:[])}))};
}
export function plainText(node){return node?.text??(node?.content??[]).map(plainText).join(node?.type==='doc'?' ':'');}
export function loadEdits(){try{const data=JSON.parse(localStorage.getItem('pres.answers.v1')||'{}');return data&&typeof data==='object'&&!Array.isArray(data)?data:{}}catch{return {}}}
export function RichAnswer({doc,large,onSave,onEditing,editing}){
 const [error,setError]=useState('');
 const editor=useEditor({extensions:[StarterKit],content:doc,editable:editing,editorProps:{attributes:{'aria-label':'Antwort bearbeiten'}}});
 React.useEffect(()=>{if(editor)editor.setEditable(editing)},[editor,editing]);
 if(!editor)return null;
 const controls=[['B','Fett','bold',()=>editor.chain().focus().toggleBold().run()],['I','Kursiv','italic',()=>editor.chain().focus().toggleItalic().run()],['S','Durchgestrichen','strike',()=>editor.chain().focus().toggleStrike().run()],['H2','Überschrift','heading',()=>editor.chain().focus().toggleHeading({level:2}).run()],['• Liste','Aufzählung','bulletList',()=>editor.chain().focus().toggleBulletList().run()],['1. Liste','Nummerierung','orderedList',()=>editor.chain().focus().toggleOrderedList().run()]];
 return <div className={'rich-answer '+(large?'large ':'')+(editing?'editing':'')}>
 {editing&&<div className="editor-toolbar" role="group" aria-label="Formatierung">{controls.map(([label,title,mark,action])=><button type="button" key={mark} title={title} aria-label={title} aria-pressed={editor.isActive(mark)} onMouseDown={e=>e.preventDefault()} onClick={action}>{label}</button>)}<button title="Rückgängig" onClick={()=>editor.chain().focus().undo().run()}>↶</button><button title="Wiederholen" onClick={()=>editor.chain().focus().redo().run()}>↷</button></div>}
 <EditorContent editor={editor}/>
 {error&&<p role="alert">{error}</p>}
 <div className="editor-actions">{editing?<><button onClick={()=>{editor.commands.setContent(doc);setError('');onEditing(false)}}>Abbrechen</button><button className="active" onClick={()=>{try{onSave(editor.getJSON());setError('');onEditing(false)}catch{setError('Speichern fehlgeschlagen. Bitte erneut versuchen.')}}}>✓ Speichern</button></>:<button onClick={()=>onEditing(true)}>✎ Bearbeiten</button>}</div>
 </div>;
}
