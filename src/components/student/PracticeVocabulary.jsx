import React,{useEffect,useRef,useState} from 'react';
import {BookOpen,Orbit,ExternalLink,X} from 'lucide-react';
import {vocabularyWord,vocabularyUrl} from '../../lib/teachingBoard.mjs';
import './practice-vocabulary.css';

export default function PracticeVocabulary({tokens,onClose,returnFocus}){
 const words=[...new Set(tokens.map(vocabularyWord).filter(Boolean))];
 const [word,setWord]=useState(words[0]||'');
 const [mode,setMode]=useState('sheet');
 const dialog=useRef(null);
 useEffect(()=>{dialog.current?.showModal();return()=>returnFocus?.current?.focus()},[returnFocus]);
 const url=vocabularyUrl(word,mode);
 return <dialog ref={dialog} className="tg-practice-vocab" onCancel={e=>{e.preventDefault();onClose()}} onPointerDown={e=>e.stopPropagation()} onPointerMove={e=>e.stopPropagation()} onPointerUp={e=>e.stopPropagation()} onPointerCancel={e=>e.stopPropagation()} aria-label="VocaDashで語彙を調べる">
  <header><strong>TRACEGRAM × VocaDash</strong><div className="tg-vocab-modes"><button type="button" aria-pressed={mode==='sheet'} onClick={()=>setMode('sheet')}><BookOpen size={18}/>単語帳</button><button type="button" aria-pressed={mode==='universe'} onClick={()=>setMode('universe')}><Orbit size={18}/>Universe</button>{url&&<a href={url} target="_blank" rel="noopener noreferrer" aria-label="VocaDashを別タブで開く"><ExternalLink size={19}/></a>}<button type="button" onClick={onClose} aria-label="閉じる"><X size={20}/></button></div></header>
  <div className="tg-vocab-words" aria-label="この問題の単語"><small>調べたい単語を選ぶ</small>{words.map(w=><button key={w} type="button" aria-pressed={word===w} onClick={()=>setWord(w)}>{w}</button>)}</div>
  {url&&<iframe key={url} src={url} title={word+' のVocaDash語彙解説'} referrerPolicy="strict-origin-when-cross-origin"/>}
 </dialog>
}
