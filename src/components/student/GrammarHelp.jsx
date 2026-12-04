"use client";
import React,{useEffect,useRef,useState,useId} from 'react';
import {BookOpen,HelpCircle,X,ArrowLeft,ChevronLeft,ChevronRight} from 'lucide-react';
import {GRAMMAR_GLOSSARY,problemGlossary,splitGrammarTerms,explanationFor} from '../../lib/grammarGlossary.mjs';
import './grammar-help.css';

function TermText({text,onTerm}){
 return <>{splitGrammarTerms(text).map((part,i)=>part.id?<React.Fragment key={i}><span className="gh-term-word">{part.text}<button className="gh-inline-help" type="button" aria-label={part.text+'の意味を見る'} onClick={()=>onTerm(part.id)}>?</button></span></React.Fragment>:<React.Fragment key={i}>{part.text}</React.Fragment>)}</>;
}
function AnswerLine({problem,answer}){
 const tokens=problem.tokens||[];
 const targets=problem.targetIndices||(Array.isArray(problem.answer)?problem.answer:[]);
 const focus=problem.modifiedIndices||[];
 if(tokens.length)return <p className="gh-sentence" lang="en">{tokens.map((word,i)=><React.Fragment key={i}>{i>0?' ':''}<span className={targets.includes(i)?'gh-answer-token':focus.includes(i)?'gh-focus-token':''}>{word}</span></React.Fragment>)}</p>;
 return <p className="gh-sentence" lang="en">{String(problem.prompt||'').replace('___',typeof answer==='string'?answer:'___')}</p>;
}
export default function GrammarHelp({topic,problem,problems,label,onlyTerms=false,selectedAnswer,showSelection=false}){
 const dialog=useRef(null),trigger=useRef(null),heading=useRef(null),uid=useId();
 const [open,setOpen]=useState(false),[term,setTerm]=useState(null),[idx,setIdx]=useState(0);
 const items=problems?.length?problems:problem?[problem]:[];
 const p=items[Math.min(idx,Math.max(0,items.length-1))];
 const category=p?.topic||p?.sourceCategoryId||p?.grammarTopic||topic;
 const ids=problemGlossary(category,p);
 const entry=term?GRAMMAR_GLOSSARY[term]:null;
 const answer=p?(p.targetIndices?p.targetIndices.map(i=>p.tokens?.[i]).join(' '):Array.isArray(p.answer)?p.answer.map(i=>p.tokens?.[i]).join(' '):p.answer):null;
 const chosen=Array.isArray(selectedAnswer)?selectedAnswer.map(i=>p?.tokens?.[i]).join(' '):selectedAnswer;
 useEffect(()=>{if(open&&dialog.current&&!dialog.current.open){dialog.current.showModal();heading.current?.focus()}},[open]);
 useEffect(()=>{if(open)heading.current?.focus()},[term,idx,open]);
 function launch(){setIdx(0);setTerm(null);setOpen(true)}
 function close(){dialog.current?.close();setOpen(false);setTerm(null);trigger.current?.focus({preventScroll:true})}
 if(!p&&!ids.length)return null;
 if(onlyTerms&&!ids.length)return null;
 return <>
  <button ref={trigger} type="button" className={'gh-trigger '+(onlyTerms?'gh-help-trigger':'')} onPointerDown={e=>e.stopPropagation()} onClick={e=>{e.stopPropagation();launch()}}><span className="gh-trigger-icon">{onlyTerms?<HelpCircle size={18}/>:<BookOpen size={18}/>}</span>{label||(onlyTerms?'文法用語？':'解説を見る')}</button>
  {open&&<dialog ref={dialog} className="gh-dialog" aria-labelledby={uid} onPointerDown={e=>e.stopPropagation()} onPointerMove={e=>e.stopPropagation()} onPointerUp={e=>e.stopPropagation()} onClick={e=>e.stopPropagation()} onCancel={e=>{e.preventDefault();close()}} onClose={()=>{setOpen(false);trigger.current?.focus({preventScroll:true})}}>
    <div className="gh-dialog-inner">
      <header className="gh-header"><div><span>TRACEGRAM · GRAMMAR NOTE</span><h2 ref={heading} tabIndex={-1} id={uid}>{entry?entry.term:onlyTerms?'文法用語の意味':'問題の解説'}</h2></div><button type="button" className="gh-close" aria-label="閉じる" onClick={close}><X size={23}/></button></header>
      <div className="gh-body">
      {entry?<><button type="button" className="gh-back" onClick={()=>setTerm(null)}><ArrowLeft size={16}/> {onlyTerms?'用語一覧':'問題の解説'}に戻る</button><section className="gh-definition"><h3>どんな意味？</h3><p>{entry.definition}</p></section><section className="gh-example"><h3>例文で理解しよう</h3><p className="gh-sentence" lang="en">{entry.example}</p><p>{entry.translation}</p><p className="gh-point">{entry.point}</p></section></>:<>
       {!onlyTerms&&p&&<><section className="gh-example"><h3>正解の英文</h3>{(p.instruction||p.hint)&&<p className="gh-muted">{p.instruction||p.hint}</p>}<AnswerLine problem={p} answer={answer}/>{p.translation&&<p>{p.translation}</p>}{answer&&<p className="gh-answer-line">正解：<strong lang="en">{answer}</strong></p>}{showSelection&&<p>あなたの回答：{chosen??'わからない'}</p>}</section><section className="gh-definition"><h3>なぜこの答えになるの？</h3><p><TermText text={explanationFor(category,p)} onTerm={setTerm}/></p></section></>}
       {ids.length>0&&<section className="gh-terms"><h3>関連する文法用語</h3><p className="gh-muted">「？」を押すと、意味と別の例文が見られます。</p><div className="gh-term-list">{ids.map(id=><button type="button" key={id} onClick={()=>setTerm(id)}>{GRAMMAR_GLOSSARY[id].term}<span>?</span></button>)}</div></section>}
      </>}
      </div>
      <footer className="gh-footer">{!entry&&items.length>1?<><button type="button" disabled={idx===0} onClick={()=>setIdx(i=>i-1)}><ChevronLeft size={18}/> 前の問題</button><span>{idx+1} / {items.length}</span><button type="button" disabled={idx>=items.length-1} onClick={()=>setIdx(i=>i+1)}>次の問題 <ChevronRight size={18}/></button></>:<button type="button" className="gh-done" onClick={entry?()=>setTerm(null):close}>{entry?'戻る':'閉じる'}</button>}</footer>
    </div>
  </dialog>}
 </>
}
