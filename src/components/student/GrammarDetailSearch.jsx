"use client";
import React,{useEffect,useMemo,useRef,useState} from 'react';
import {X,Search,ListFilter} from 'lucide-react';
import {GRAMMAR_TOPICS,GRAMMAR_STRANDS,matchesGrammar} from '../../lib/grammarTopics.mjs';
import PagedLessonGrid from './PagedLessonGrid';
export default function GrammarDetailSearch({open,onClose,value,onApply,categories}){
 const ref=useRef(null),[draft,setDraft]=useState(value),[query,setQuery]=useState('');
 useEffect(()=>{if(open){setDraft(value);setQuery('');if(!ref.current.open)ref.current.showModal()}else if(ref.current.open)ref.current.close()},[open,value]);
 const results=useMemo(()=>categories.filter(c=>GRAMMAR_TOPICS[c.categoryId]&&matchesGrammar(c,{query,strand:draft.strand,stage:draft.stage})),[categories,query,draft.strand,draft.stage]);
 const set=(key,val)=>setDraft(d=>({...d,[key]:val,topic:''}));
 return <dialog ref={ref} className="tl-detail-dialog" onCancel={e=>{e.preventDefault();onClose()}} aria-labelledby="detail-title">
  {open&&<div className="tl-detail-inner">
   <header><div><span className="tg-tag">GRAMMAR INDEX</span><h2 id="detail-title">文法事項から探す</h2></div><button type="button" className="tl-detail-close" onClick={onClose} aria-label="閉じる"><X size={24}/></button></header>
   <div className="tl-detail-controls"><label>学習段階<select value={draft.stage} onChange={e=>set('stage',e.target.value)}><option value="">中学・高校すべて</option><option>中学</option><option>高校</option></select></label><label>文法分野<select value={draft.strand} onChange={e=>set('strand',e.target.value)}><option value="">全分野</option>{GRAMMAR_STRANDS.map(s=><option key={s}>{s}</option>)}</select></label><label>文法事項・検索語<input value={query} onChange={e=>{setQuery(e.target.value);setDraft(d=>({...d,topic:''}))}} placeholder="例：関係副詞、現在分詞、SVOC"/></label></div>
   <p className="tl-detail-note">{results.length}件の教材 · 項目を押すと、その単元を表示します。</p>
   <PagedLessonGrid items={results} resetKey={draft.strand+'|'+draft.stage+'|'+query} label="文法事項" minCardHeight={76} renderItem={c=><button key={c.categoryId} type="button" className="tl-card tl-index-card" onClick={()=>onApply({...draft,topic:c.categoryId})}><strong>{GRAMMAR_TOPICS[c.categoryId].title}</strong><span>{GRAMMAR_TOPICS[c.categoryId].strand} · {c.problems.length}問</span></button>}/>
   <footer><button className="tg-pill" type="button" onClick={()=>{setDraft({strand:'',stage:'',topic:''});setQuery('')}}>絞り込みをリセット</button><button className="tg-primary rounded-xl px-5 py-3" type="button" onClick={()=>onApply({...draft,topic:'',query})} disabled={!results.length}>この条件で表示（{results.length}件）</button></footer>
  </div>}
 </dialog>
}
