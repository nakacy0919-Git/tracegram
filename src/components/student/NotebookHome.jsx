"use client";
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, PencilLine, Search, Network, X, ChevronRight, Target } from 'lucide-react';
import './notebook-home.css';

const tiles = [
  { id:'grammar', title:'文法をなぞる', en:'GRAMMAR', Icon:PencilLine, description:'文型・主語・動詞・関係詞。英文の骨組みを指でつかむ。', preview:'/?home-preview=grammar' },
  { id:'reading', title:'長文をなぞる', en:'READING', Icon:BookOpen, description:'英文のかたまりを追いながら、構造・読解・語彙を学ぶ。', preview:'/?home-preview=reading' },
  { id:'logic', title:'ロジックをなぞる', en:'LOGIC TRACE', Icon:Network, description:'段落の要点をつなぎ、文章の論理を理解して要約する。', preview:'/?home-preview=logic' },
  { id:'quest', title:'ロジックを見抜く', en:'LOGIC QUEST', Icon:Search, description:'論理の飛躍や矛盾を見つけ、理由を考えて確定する。', preview:'/logic-trace.html' },
];
const ABOUT_GUIDE={
  grammar:{lead:'英文の骨組みを見つける',steps:'主語・動詞などを指でなぞる → 判定 → 間違いは音読して再挑戦'},
  reading:{lead:'英文を意味のかたまりで読む',steps:'長文を読む → 文の構造や要点をなぞる → 理解を深める'},
  logic:{lead:'段落のつながりと要点を整理する',steps:'主張・理由・具体例を読み取る → 根拠をなぞる → 要約する'},
  quest:{lead:'論理の飛躍や矛盾を発見する',steps:'難易度・ジャンルを選ぶ → 怪しい文をなぞる → 理由を選ぶ'},
};
const PREVIEW_WIDTH=1120,PREVIEW_HEIGHT=680;
function ScreenPreview({tile}){
  const frame=useRef(null);
  const [scale,setScale]=useState(0);
  const [loaded,setLoaded]=useState(false);
  useEffect(()=>{
    const el=frame.current;if(!el)return;
    const resize=()=>{const {width,height}=el.getBoundingClientRect();setScale(Math.max(0,Math.min(width/PREVIEW_WIDTH,height/PREVIEW_HEIGHT,1)))};
    resize();
    if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(resize);observer.observe(el);return()=>observer.disconnect()}
    window.addEventListener('resize',resize);return()=>window.removeEventListener('resize',resize);
  },[]);
  return <div ref={frame} className="tn-preview" aria-label={tile.title+'の画面例'}>
    {(!loaded||!scale)&&<div className="tn-preview-loading" role="status">学習画面を読み込み中…</div>}
    <div className="tn-preview-stage" style={{width:PREVIEW_WIDTH*scale,height:PREVIEW_HEIGHT*scale,visibility:loaded&&scale?'visible':'hidden'}}>
      <iframe title={tile.title+'の画面例'} src={tile.preview} tabIndex={-1} sandbox="allow-scripts allow-same-origin" loading="eager" onLoad={()=>setLoaded(true)} width={PREVIEW_WIDTH} height={PREVIEW_HEIGHT} style={{width:PREVIEW_WIDTH,height:PREVIEW_HEIGHT,transform:'scale('+scale+')'}}/>
    </div>
  </div>
}
export default function NotebookHome({ onNavigate, isMultiplayer, isHost, roomId }) {
  const [about,setAbout]=useState(false);
  const [tab,setTab]=useState('grammar');
  const dialog=useRef(null);
  const aboutButton=useRef(null);
  const current=tiles.find(t=>t.id===tab)||tiles[0];
  useEffect(()=>{
    if(about && !dialog.current?.open) dialog.current?.showModal();
    if(!about && dialog.current?.open) dialog.current?.close();
  },[about]);
  function close(){dialog.current?.close();setAbout(false);aboutButton.current?.focus();}
  function open(id){
    if (id==='quest') window.location.assign('/logic-trace.html');
    else onNavigate(id);
  }
  return <div className="tn-home tg-fluid-screen">
    <header className="tn-nav">
      <button className="tn-brand" onClick={()=>onNavigate('home')} type="button" aria-label="Tracegram ホーム"><img src="/tracegramlogo.png" alt=""/><span>Tracegram</span></button>
      <nav aria-label="学習メニュー"><span className="tn-active">ホーム</span>{tiles.filter(t=>!isMultiplayer||t.id==='grammar').map(t=><button key={t.id} type="button" onClick={()=>open(t.id)}>{t.title}</button>)}</nav>
      <button type="button" data-share-qr className="site-qr-trigger tn-qr" aria-label="QRコードで共有"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M6 6h1M17 6h1M6 17h1M14 14h3v3h-3v-3M21 14v3M17 21h4M14 21v-2"/></svg></button>
    </header>
    <main className="tn-notebook">
      <img className="tn-original-background" src="/tracegram-home-background.png" alt="" aria-hidden="true" fetchPriority="high" draggable="false"/>
      <section className="tn-hero">
        <div className="tn-copy">
          <div className="tn-eyebrow">YOUR ENGLISH NOTEBOOK <i/></div>
          <h1>英文のしくみを、<br/><span>なぞってつかむ。</span></h1>
          <p>英文のかたまりをなぞり、<br/>文の構造と論理のつながりを見つけよう。</p>
          <div className="tn-actions"><button ref={aboutButton} type="button" className="tn-secondary tn-about-trigger" onClick={()=>setAbout(true)}><BookOpen size={22}/><span>Tracegramとは？</span><ChevronRight size={17}/></button>{!isMultiplayer&&<button type="button" className="tn-secondary tn-diagnostic-trigger" onClick={()=>open('diagnostic')}><Target size={20}/><span>文法診断テスト</span><ChevronRight size={17}/></button>}{!isMultiplayer&&<button type="button" className="tn-secondary tn-teaching-trigger" onClick={()=>open('teaching')}><PencilLine size={20}/><span>授業・解説モード</span><ChevronRight size={17}/></button>}</div>
        </div>
        <div className="tn-visual" role="img" aria-label="英文構造の例：The little boy が主語、is reading が動詞、a book が目的語。S + V + O の文型。"/>
      </section>
      {isMultiplayer && isHost && <p className="tn-room">対戦ルーム {roomId} — 文法の教材を選択してください。</p>}
      <section className="tn-cards" aria-label="4つの学習モード">
        {tiles.filter(t=>!isMultiplayer||t.id==='grammar').map(({id,title,en,Icon,description})=><button key={id} type="button" className={'tn-tile tn-'+id} onClick={()=>open(id)}><span className="tn-tile-top"><span className="tn-icon"><Icon size={29} strokeWidth={1.8}/></span><span><strong>{title}</strong></span></span><span className="tn-description">{description}</span><span className="tn-arrow"><ArrowRight size={21}/></span></button>)}
      </section>
    </main>
    <dialog ref={dialog} className="tn-about" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current)close();}} aria-labelledby="tn-about-title">
      {about&&<div className="tn-about-inner">
        <header className="tn-about-head"><div><span className="tn-eyebrow">LEARN BY TRACING</span><h2 id="tn-about-title">Tracegramとは？</h2><p>英文をなぞり、文法・構造・論理を自分で発見する学習アプリ。</p></div><button type="button" className="tn-close" onClick={close} aria-label="閉じる"><X size={23}/></button></header>
        <div className="tn-about-tabs" role="group" aria-label="学習モードの説明">{tiles.map(({id,title,Icon})=><button type="button" key={id} aria-pressed={tab===id} onClick={()=>setTab(id)}><Icon size={19}/><span>{title}</span></button>)}</div>
        <div className="tn-about-caption"><div><strong>{ABOUT_GUIDE[tab].lead}</strong><p>{ABOUT_GUIDE[tab].steps}</p></div><span>実際の画面例</span></div>
        <ScreenPreview key={tab} tile={current}/>
        <footer><span>画面例は閲覧専用です。各モードから実際の学習を始められます。</span><button type="button" className="tn-primary" onClick={()=>{close();open(tab);}}>{current.title}<ArrowRight size={18}/></button></footer>
      </div>}
    </dialog>
  </div>;
}
