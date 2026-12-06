"use client";
import React,{useEffect,useRef,useState} from 'react';
import {BookOpen,Check,ChevronRight,Search,X} from 'lucide-react';
import {unitTitle,unitNumber,unitQuery} from '../../lib/unitNumbers.mjs';
import {SAMPLE_BOARD} from '../../lib/teachingBoard.mjs';
const GROUPS=[['BASIC','基礎'],['SUBJECT','主語'],['VERB','動詞・時制'],['OBJECT','目的語'],['COMPLEMENT','補語'],['MODIFIER','修飾語・関係詞'],['CUSTOM','先生の教材']];
const DEMO={categoryId:'demo',title:'関係詞のサンプル',groupId:'MODIFIER',problems:[SAMPLE_BOARD]};
const match=(text,query)=>String(text||'').normalize('NFKC').toLowerCase().includes(query);
export default function TeachingExamplePicker({lessons,category,index,onClose,onSelect}){
 const all=[DEMO,...lessons];
 const [selected,setSelected]=useState(all.some(c=>c.categoryId===category)?category:'demo');
 const [query,setQuery]=useState(''),[sentenceQuery,setSentenceQuery]=useState('');
 const dialog=useRef(null),listRef=useRef(null);
 useEffect(()=>{if(dialog.current&&!dialog.current.open)dialog.current.showModal()},[]);
 useEffect(()=>{listRef.current?.scrollTo(0,0)},[selected,sentenceQuery]);
 const course=all.find(c=>c.categoryId===selected)||DEMO;
 const q=query.normalize('NFKC').trim().toLowerCase(),sq=sentenceQuery.normalize('NFKC').trim().toLowerCase();
 const matchCourse=c=>unitQuery(q)!==null?unitNumber(c)===unitQuery(q):!q||match(unitTitle(c),q)||match(GROUPS.find(g=>g[0]===c.groupId)?.[1],q);
 const rows=course.problems.map((p,i)=>({p,i})).filter(({p})=>!sq||match(p.tokens.join(' '),sq)||match(p.translation,sq));
 return <dialog ref={dialog} className="tb-example-dialog" aria-labelledby="tb-example-heading" onCancel={e=>{e.preventDefault();onClose()}} onClose={onClose}>
  <header><div><small>TRACEGRAM · 授業・解説モード</small><h2 id="tb-example-heading"><BookOpen size={23}/> 基本例文を選ぶ</h2><p>文法事項を選び、授業で使う英文をタップ</p></div><button type="button" aria-label="例文選択を閉じる" onClick={onClose}><X size={23}/></button></header>
  <div className="tb-example-columns">
   <nav aria-label="文法カテゴリー" className="tb-example-categories">
    <label className="tb-example-search"><Search size={16}/><input type="search" placeholder="単元番号・文法事項を検索" aria-label="単元番号・文法事項を検索" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    {GROUPS.map(([id,title])=>{const items=all.filter(c=>(c.groupId||'CUSTOM')===id&&matchCourse(c));return items.length>0&&<section key={id}><h3>{title}</h3><div>{items.map(c=><button type="button" key={c.categoryId} aria-pressed={selected===c.categoryId} onClick={()=>{setSelected(c.categoryId);setSentenceQuery('')}}><span>{unitTitle(c)}</span><small>{c.problems.length}</small></button>)}</div></section>})}
    {!all.some(matchCourse)&&<p>該当する文法事項がありません。</p>}
   </nav>
   <section className="tb-example-results">
    <div className="tb-example-results-header"><h3>{unitTitle(course)} <small>{rows.length} / {course.problems.length}文</small></h3><label className="tb-example-search"><Search size={16}/><input type="search" aria-label="例文を検索" placeholder="英文・日本語訳を検索" value={sentenceQuery} onChange={e=>setSentenceQuery(e.target.value)}/></label></div>
    <div ref={listRef} className="tb-example-list">{rows.map(({p,i})=><button type="button" key={p.id+':'+i} className="tb-example-row" aria-current={category===selected&&index===i?'true':undefined} onClick={()=>onSelect(selected,i)}><span className="tb-example-number">{i+1}</span><span className="tb-example-copy"><strong lang="en">{p.tokens.join(' ')}</strong>{p.translation&&<span>{p.translation}</span>}</span>{category===selected&&index===i?<Check size={19}/>:<ChevronRight size={19}/>}</button>)}{!rows.length&&<p>該当する例文がありません。</p>}</div>
   </section>
  </div>
 </dialog>
}
