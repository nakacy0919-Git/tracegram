"use client";
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, PencilLine, Search, Network, Play, X } from 'lucide-react';
import './notebook-home.css';

const tiles = [
  { id:'grammar', title:'文法をなぞる', en:'GRAMMAR', Icon:PencilLine, description:'文型・主語・動詞・関係詞。英文の骨組みを指でつかむ。', preview:'/?home-preview=grammar' },
  { id:'reading', title:'長文をなぞる', en:'READING', Icon:BookOpen, description:'英文のかたまりを追いながら、構造・読解・語彙を学ぶ。', preview:'/?home-preview=reading' },
  { id:'logic', title:'ロジックをなぞる', en:'LOGIC TRACE', Icon:Network, description:'段落の要点をつなぎ、文章の論理を理解して要約する。', preview:'/?home-preview=logic' },
  { id:'quest', title:'ロジックを見抜く', en:'LOGIC QUEST', Icon:Search, description:'論理の飛躍や矛盾を見つけ、理由を考えて確定する。', preview:'/logic-trace.html' },
];
export default function NotebookHome({ onNavigate, onReplayOpening, isMultiplayer, isHost, roomId }) {
  const [about,setAbout]=useState(false);
  const [tab,setTab]=useState('grammar');
  const dialog=useRef(null);
  const aboutButton=useRef(null);
  const cards=useRef(null);
  const current=tiles.find(t=>t.id===tab)||tiles[0];
  useEffect(()=>{
    if(about && !dialog.current?.open) dialog.current?.showModal();
    if(!about && dialog.current?.open) dialog.current?.close();
  },[about]);
  function close(){setAbout(false);aboutButton.current?.focus();}
  function open(id){
    if (id==='quest') window.location.assign('/logic-trace.html');
    else onNavigate(id);
  }
  function begin(){cards.current?.scrollIntoView({block:'nearest',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});cards.current?.querySelector('button')?.focus({preventScroll:true});}
  return <div className="tn-home tg-fluid-screen">
    <div aria-hidden="true" className="tn-desk"><div className="tn-books"/><div className="tn-cup"/><div className="tn-leaves"/><div className="tn-pen"/></div>
    <header className="tn-nav">
      <button className="tn-brand" onClick={onReplayOpening} type="button" aria-label="Tracegram オープニングを再生"><img src="/tracegramlogo.png" alt=""/><span>Tracegram</span></button>
      <nav aria-label="学習メニュー"><span className="tn-active">ホーム</span>{tiles.filter(t=>!isMultiplayer||t.id==='grammar').map(t=><button key={t.id} type="button" onClick={()=>open(t.id)}>{t.title}</button>)}</nav>
      <button type="button" data-share-qr className="site-qr-trigger tn-qr" aria-label="QRコードで共有"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M6 6h1M17 6h1M6 17h1M14 14h3v3h-3v-3M21 14v3M17 21h4M14 21v-2"/></svg></button>
    </header>
    <main className="tn-notebook">
      <div className="tn-rings" aria-hidden="true">{Array.from({length:12},(_,i)=><span key={i}/>)}</div>
      <div className="tn-tabs" aria-hidden="true"><i/><i/><i/></div>
      <section className="tn-hero">
        <div className="tn-copy">
          <div className="tn-eyebrow">YOUR ENGLISH NOTEBOOK <i/></div>
          <h1>英文のしくみを、<br/><span>なぞってつかむ。</span></h1>
          <p>英文のかたまりをなぞり、<br/>文の構造と論理のつながりを見つけよう。</p>
          <div className="tn-actions"><button type="button" className="tn-primary" onClick={begin}><Play size={20} fill="currentColor"/>学習をはじめる<ArrowRight size={20}/></button><button ref={aboutButton} type="button" className="tn-secondary" onClick={()=>setAbout(true)}><BookOpen size={22}/>Tracegram とは？</button></div>
        </div>
        <div className="tn-visual" aria-label="英文の主語、動詞、目的語の例">
          <div className="tn-handnote">Sentence Structure</div>
          <div className="tn-example">
            <span className="tn-example-label"><PencilLine size={18}/> 文のしくみをなぞる</span>
            <div className="tn-example-words">{[['だれが','The little boy','S（主語）'],['どうする','is reading','V（動詞）'],['なにを','a book.','O（目的語）']].map(([q,w,k],i)=><div key={k} className={'tn-word tn-word-'+i}><small>{q}<b>↴</b></small><strong>{w}</strong><em>{k}</em></div>)}</div>
            <div className="tn-example-foot"><span>文の骨組み： <b>S</b> ＋ <b>V</b> ＋ <b>O</b></span><span>「少年が本を読んでいる。」</span></div>
          </div>
          <div className="tn-sketch" aria-hidden="true"><div><b>S</b> → <b>V</b> → <b>O</b><small>主語　　 動詞　　 目的語</small></div><div>✓ 文法 (Grammar)<br/>✓ 構造 (Structure)<br/>✓ 論理 (Logic)</div></div>
        </div>
      </section>
      {isMultiplayer && isHost && <p className="tn-room">対戦ルーム {roomId} — 文法の教材を選択してください。</p>}
      <section className="tn-cards" ref={cards} aria-label="4つの学習モード">
        {tiles.filter(t=>!isMultiplayer||t.id==='grammar').map(({id,title,en,Icon,description})=><button key={id} type="button" className={'tn-tile tn-'+id} onClick={()=>open(id)}><span className="tn-tile-top"><span className="tn-icon"><Icon size={29} strokeWidth={1.8}/></span><span><small>{en}</small><strong>{title}</strong></span></span><span className="tn-description">{description}</span><span className="tn-arrow"><ArrowRight size={21}/></span></button>)}
      </section>
    </main>
    <dialog ref={dialog} className="tn-about" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current)close();}} aria-labelledby="tn-about-title">
      {about&&<div className="tn-about-inner"><header><div><span className="tn-eyebrow">LEARN BY TRACING</span><h2 id="tn-about-title">Tracegram とは？</h2></div><button type="button" className="tn-close" onClick={close} aria-label="閉じる"><X size={23}/></button></header>
      <p>英文を指でなぞり、文法・構造・論理のつながりを見つける学習アプリです。以下は実際の学習画面です。</p>
      <div className="tn-about-tabs" aria-label="実際の学習画面">{tiles.map(t=><button type="button" key={t.id} aria-pressed={tab===t.id} onClick={()=>setTab(t.id)}>{t.title}</button>)}</div>
      <div className="tn-preview"><iframe key={tab} title={current.title+'の実際の学習画面'} src={current.preview} tabIndex={-1} sandbox="allow-scripts allow-same-origin" loading="eager" /></div>
      <footer><span>{current.description}</span><button type="button" className="tn-primary" onClick={()=>{close();open(tab);}}>この学習をはじめる <ArrowRight size={18}/></button></footer></div>}
    </dialog>
  </div>;
}
