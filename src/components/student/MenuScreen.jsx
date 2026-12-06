"use client";
import React, { useMemo, useEffect, useState } from 'react';
import PagedLessonGrid from './PagedLessonGrid';
import {playBattleCue} from '../../lib/traceAudio';
import {missionCounts,resolveMissionCount,missionCountLabel} from '../../lib/missionCounts.mjs';
import {readProgress,courseProgress,aggregateProgress} from '../../lib/learningProgress.mjs';
import {getCoursePreview,ROLE_LABELS} from '../../lib/coursePreviews.mjs';
import './lesson-menu.css';
import {GRAMMAR_TOPICS,GRAMMAR_STRANDS,matchesGrammar,grammarRank} from '../../lib/grammarTopics.mjs';
import GrammarDetailSearch from './GrammarDetailSearch';
import {
  ArrowLeft, ArrowRight, BookOpen, PencilLine, Search, ChevronRight, Play,
  RotateCcw, Users, NotebookPen, ListFilter, CircleHelp, Settings2, Shuffle, BarChart3, Trophy, Zap, UserRound, Target, Puzzle, Layers, Sparkles, Swords, CheckCircle2, CalendarDays, Sprout, Rocket, Flag, Check, Clock3
} from 'lucide-react';
import { CATALOG_GROUPS, getProblemLevel } from '../../data/mockData';
import { READING_ARTICLES } from '../../data/readingCatalog';
import GrammarMixSetup from './GrammarMixSetup';
import GrammarDiagnostic from './GrammarDiagnostic';
import TeachingBoard from './TeachingBoard';
import {unitLabel,unitTitle} from '../../lib/unitNumbers.mjs';
import NotebookHome from './NotebookHome';
import { MIX_COURSE_ID, makeMixCourse, createMixSession } from '../../lib/grammarMix.mjs';

const KEY_LAST = 'tracegram_last_course';
const KEY_SESSION = 'tracegram_active_session';
const KEY_MISTAKES = 'tracegram_mistakes';

function storage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; }
  catch { return fallback; }
}
const norm = (text) => String(text ?? '').normalize('NFKC').toLowerCase().trim();
const levelNames = { 1:'初級', 2:'中級', 3:'上級' };
const groupsLabel = new Map(CATALOG_GROUPS.map(group=>[group.id,group.title]));
const groupVisual={BASIC:{icon:Sparkles,label:'基礎',color:'rose'},SUBJECT:{icon:UserRound,label:'主語 S',color:'violet'},VERB:{icon:Zap,label:'動詞 V',color:'amber'},OBJECT:{icon:Target,label:'目的語 O',color:'blue'},COMPLEMENT:{icon:Puzzle,label:'補語 C',color:'emerald'},MODIFIER:{icon:Layers,label:'修飾語 M',color:'cyan'},CUSTOM:{icon:NotebookPen,label:'自作教材',color:'teal'}};
const gameModes = [
  { id:'flow', title:'一筆フロー', detail:'指を離すと判定' },
  { id:'normal', title:'通常トレース', detail:'選んでから判定' },
  { id:'bug_slash', title:'バグ・スラッシュ', detail:'余分な単語を見つける' },
];

function CourseExample({course}) {
  const preview=getCoursePreview(course);
  if(!preview)return <span className="tl-card-description">{course.description}</span>;
  const roles=new Set(preview.parts.map(p=>p[1]).filter(r=>r&&r!=='it'));
  const showRoles=roles.size>1;
  return <span className="tl-example" title={preview.focus}>
    <span className="tl-example-sentence" lang="en" aria-label={preview.parts.map(([p])=>p).join(' ')}>{preview.parts.map(([phrase,role],i)=><React.Fragment key={i}>{i>0?' ':''}<span className={role?'tl-example-mark tl-role-'+role:undefined}>{phrase}{role&&role!=='it'&&showRoles&&<span className="tl-role-label" aria-hidden="true">{ROLE_LABELS[role]||'✓'}</span>}</span></React.Fragment>)}</span>
  </span>;
}
function Back({onClick,children='戻る'}) {
  return <button type="button" onClick={onClick}
    className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 hover:text-[#376252] py-2">
    <ArrowLeft size={17}/>{children}
  </button>;
}
function NotebookHeading({label,title,description}) {
  return <div className="space-y-1.5">
    <span className="tg-tag">{label}</span>
    <h2 className="tg-serif text-2xl md:text-3xl font-bold tracking-tight text-[#28372f]">{title}</h2>
    {description && <p className="text-sm text-stone-600 leading-relaxed">{description}</p>}
  </div>;
}
function SearchBox({value,onChange,placeholder}) {
  return <label className="relative block">
    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#718477]" size={18}/>
    <span className="sr-only">教材を検索</span>
    <input type="search" value={value} onChange={e=>onChange(e.target.value)}
      placeholder={placeholder}
      className="tg-paper w-full rounded-2xl pl-11 pr-4 py-3 text-sm md:text-base outline-none focus:ring-2 focus:ring-[#557965]"/>
  </label>;
}
function HomeTile({icon:Icon,title,detail,onClick,number}) {
  return <button type="button" onClick={onClick}
    className="tg-paper tg-course w-full min-h-[112px] rounded-[18px] p-4 md:p-5 text-left flex gap-4 items-center">
    <span className="flex-shrink-0 w-12 h-12 rounded-full bg-[#e6ede5] text-[#426b5c] flex items-center justify-center">
      <Icon size={24} strokeWidth={1.8}/>
    </span>
    <span className="min-w-0 flex-1">
      <span className="block tg-serif text-lg md:text-xl text-[#27382d] font-bold">{title}</span>
      <span className="block text-[12px] md:text-sm text-stone-500 mt-1 leading-snug">{detail}</span>
    </span>
    <span className="flex flex-col items-end gap-2 text-stone-400 shrink-0">
      <span className="text-[10px] tracking-[.12em]">{number}</span>
      <ChevronRight size={18}/>
    </span>
  </button>;
}

export default function MenuScreen({
  gameMode, setGameMode, onTeacherOpen, setActiveSummary,
  gameState, roomId, availableCategories, activeCategory, isMultiplayer, isHost,
  setAppScreen, selectSubCategory, startGame, resumeGame, backToMain, setBattleSetup,
  menuViewMode, setMenuViewMode, selectedArticle, setSelectedArticle
}) {
  const page = ['grammar','reading','logic','review','mix','records','diagnostic','teaching'].includes(menuViewMode) ? menuViewMode : 'home';
  const [query,setQuery] = useState('');
  const [group,setGroup] = useState('ALL');
  const [detail,setDetail]=useState({strand:'',stage:'',topic:''});
  const [detailOpen,setDetailOpen]=useState(false);
  const [level,setLevel] = useState(1);
  const [count,setCount] = useState(10);
  const [last,setLast] = useState(null);
  const [session,setSession] = useState(null);
  const [mistakes,setMistakes] = useState({});
  const [progress,setProgress]=useState({});
  const [logs,setLogs]=useState([]);
  const [recordTab,setRecordTab]=useState('courses');

  useEffect(()=>{
    setProgress(readProgress());
    const history=storage('tracegram_learning_logs',[]);setLogs(Array.isArray(history)?history.slice().reverse():[]);
    setLast(storage(KEY_LAST,null));
    setSession(storage(KEY_SESSION,null));
    const saved=storage(KEY_MISTAKES,{});
    setMistakes(saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {});
  },[gameState]);

  const categories = useMemo(()=>availableCategories.filter(c=>Array.isArray(c.problems)&&c.problems.length>0),[availableCategories]);
  const overall=useMemo(()=>aggregateProgress(categories,progress),[categories,progress]);
  const byId = useMemo(()=>new Map(categories.map(c=>[c.categoryId,c])),[categories]);
  const problemMap = useMemo(()=>{
    const m=new Map();
    categories.forEach(c=>c.problems.forEach(p=>{ if (p.id) m.set(p.id,p); }));
    return m;
  },[categories]);
  const missed=Object.keys(mistakes).map(id=>problemMap.get(id)).filter(Boolean);
  const recent=last && (last.categoryId===MIX_COURSE_ID && last.mixConfig
    ? makeMixCourse(categories,last.mixConfig)
    : byId.get(last.categoryId));
  const resumeAvailable=!!(recent && session && session.categoryId===recent.categoryId && Array.isArray(session.problemIds) && session.problemIds.length);
  const topics=CATALOG_GROUPS.filter(g=>categories.some(c=>(c.groupId||'CUSTOM')===g.id));

  const filtered=categories.filter(c=>{
    if(isMultiplayer&&(c.groupId==='CUSTOM'||c.categoryId==='review'))return false;
    if (group!=='ALL' && (c.groupId||'CUSTOM')!==group) return false;
    return matchesGrammar(c,{query,...detail});
  }).sort((a,b)=>grammarRank(b,query)-grammarRank(a,query));
  const readings=READING_ARTICLES.filter(a=>norm([a.title,a.englishTitle,a.description,...a.topics].join(' ')).includes(norm(query)));

  function navigate(next) {
    setQuery(''); setGroup('ALL'); setDetail({strand:'',stage:'',topic:''});setDetailOpen(false);
    setSelectedArticle(null);
    setMenuViewMode(next);
    if(gameState!=='main_select')backToMain();
  }
  function choose(course) {
    setLevel([1,2,3].find(l=>course.problems.some(p=>getProblemLevel(p)===l)) || 1);
    setCount(10);
    setMenuViewMode('grammar');
    selectSubCategory(course);
  }
  function launch(lvl,qty,course=activeCategory) {
    if (!course) return;
    if (isMultiplayer && isHost) {
      if(course.groupId==='CUSTOM'||course.categoryId==='review')return;
      setBattleSetup({mainId:course.groupId||'CUSTOM',subCategory:course,level:lvl,questionCount:qty});
      setAppScreen('lobby');
      return;
    }
    try {
      if(course.categoryId!=='review')localStorage.setItem(KEY_LAST,JSON.stringify({
        categoryId:course.categoryId, level:lvl, count:qty, mode:gameMode, at:Date.now()
      }));
    } catch {}
    startGame(lvl,qty,course);
  }
  function launchMix(course) {
    if (isMultiplayer || !course?.problems?.length) return;
    setGameMode('flow');
    try {
      localStorage.setItem(KEY_LAST, JSON.stringify({
        categoryId: MIX_COURSE_ID, level: 'all', count: course.problems.length,
        mode: 'flow', mixConfig: course.mixConfig, at: Date.now()
      }));
    } catch {}
    startGame('all', course.problems.length, course);
  }
  function launchReview() {
    if(!missed.length)return;
    launch('all',Math.min(20,missed.length),{
      categoryId:'review',groupId:'BASIC',title:'まちがいノート',
      description:'以前に間違えた英文をもう一度なぞります。',problems:missed
    });
  }
  const wrap='tg-workspace tg-fluid-screen tl-menu';

  // One compact start action: difficulty first, optional play mode in disclosure.
  if(gameState==='level_select' && activeCategory) {
    const isReview=activeCategory.categoryId==='review';
    const availableLevels=isReview?['all']:isMultiplayer?[1,2,3]:[1,2,3,'all'];
    const options=availableLevels.map(l=>({
      value:l,
      amount:l==='all'?activeCategory.problems.length:
        activeCategory.problems.filter(p=>getProblemLevel(p)===l).length
    }));
    const chosen=options.find(o=>o.value===level && o.amount>0)||options.find(o=>o.amount>0);
    const available=Math.min(chosen?.amount||0,isMultiplayer?300:Infinity);
    const quantities=missionCounts(available);
    const selectedCount=resolveMissionCount(count,available);
    const actual=selectedCount==='all'?available:selectedCount;
    const selectedLevelLabel=chosen?.value==='all'?(isReview?'復習':'全レベル'):levelNames[chosen?.value]||'—';
    const LevelIcons={1:Sprout,2:BookOpen,3:Rocket,all:RotateCcw};
    return <main className={wrap}>
      <div className="tl-level-wrap tm-setup-wrap">
        <Back onClick={()=>{backToMain();setMenuViewMode(isReview?'review':'grammar');}}>教材一覧</Back>
        <section className="tg-paper tl-level-panel tm-setup">
          <header className="tm-heading"><div><span className="tg-tag">LESSON · {groupsLabel.get(activeCategory.groupId)||'MY NOTE'}</span>
          <h1 className="tg-serif">{unitTitle(activeCategory)}</h1><p>{activeCategory.description}</p></div><span className="tm-heading-icon"><PencilLine size={32}/></span></header>
          <section className="tm-stage"><h2><span>01</span> 難易度を選ぶ</h2>
          <div className="tm-levels" style={{'--tm-level-count':options.length}} role="group" aria-label="難易度">
            {options.map(o=>{const Icon=LevelIcons[o.value]||BookOpen;const on=chosen?.value===o.value;return <button type="button" key={o.value} disabled={!o.amount} aria-pressed={on} className={'tm-choice tm-level tm-tone-'+o.value} onClick={()=>{playBattleCue('select');setLevel(o.value);setCount(10)}}><span className="tm-icon"><Icon size={26}/></span><span className="tm-copy"><strong>{o.value==='all'?(isReview?'復習':'全レベル'):levelNames[o.value]+'編'}</strong><small>{o.value===1?'基礎を固める':o.value===2?'理解を深める':o.value===3?'応用に挑戦':isReview?'もう一度確認':'全難易度から出題'}</small><span className="tm-available">{o.amount}問収録</span></span>{on&&<Check className="tm-check" size={17}/>}</button>})}
          </div></section>
          <section className="tm-stage"><h2><span>02</span> 問題数を選ぶ <small>{available}問から出題</small></h2>
          <div id="question-count" className="tm-count-grid" role="group" aria-label="出題数" style={{'--tm-count':Math.max(1,quantities.length)}}>
            {quantities.map(q=>{const n=q==='all'?available:q,meta=missionCountLabel(q,n),Icon=q==='all'?Flag:n<=5?Zap:n<=10?Target:n<=20?BookOpen:Rocket;return <button key={q} type="button" aria-pressed={selectedCount===q} onClick={()=>{playBattleCue('select');setCount(q)}} className={'tm-choice tm-count-card tm-qty-'+(q==='all'?'all':n)}><span className="tm-count-top"><Icon size={21}/>{n===10&&<span className="tm-recommend">おすすめ</span>}{selectedCount===q&&<Check className="tm-check" size={17}/>}</span><strong className="tm-quantity">{n}<small>問</small></strong><span className="tm-count-name">{meta.title}</span><small className="tm-count-desc">{meta.detail}</small></button>})}
          </div></section>
          <div className="tm-mode"><label htmlFor="tm-mode"><Settings2 size={17}/> プレイ方法</label><select id="tm-mode" value={isMultiplayer?'flow':gameMode} disabled={isMultiplayer} onChange={e=>{playBattleCue('select');setGameMode(e.target.value)}}>{gameModes.map(m=><option key={m.id} value={m.id}>{m.title} · {m.detail}</option>)}</select></div>
          <footer className="tm-footer"><div className="tm-summary" aria-live="polite"><small>YOUR MISSION</small><strong>{selectedLevelLabel} · {actual||0}問</strong><span>{unitTitle(activeCategory)}</span></div><button type="button" disabled={!chosen?.amount||!actual} onClick={()=>{playBattleCue('missionStart');launch(chosen.value,actual)}} className="tm-start"><Play size={21} fill="currentColor"/><span>{isMultiplayer&&isHost?'この教材で対戦する':'ミッション開始'}</span><ArrowRight size={20}/></button></footer>
        </section>
      </div>
    </main>;
  }

  if (page==='teaching'&&!isMultiplayer) return <TeachingBoard categories={categories} onBack={()=>navigate('home')} onPractice={choose}/>;
  if (page==='diagnostic'&&!isMultiplayer) return <GrammarDiagnostic onBack={()=>navigate('grammar')} onReview={topic=>{navigate('grammar');setDetail({strand:'',stage:'',topic});}} availableCategories={categories}/>;
  if (page==='home') return <NotebookHome onNavigate={navigate}
    isMultiplayer={isMultiplayer} isHost={isHost} roomId={roomId} />;

  return <main className={wrap}>
    <div className="tl-menu-shell">
      <header className="tl-menu-header">
        <button type="button" onClick={()=>navigate('home')}
          title="ホームへ戻る" aria-label="Tracegram ホームへ戻る"
          className="inline-flex gap-2.5 items-center rounded-xl hover:opacity-75 transition-opacity shrink-0">
          <img src="/tracegramlogo.png" alt="" className="h-11 w-11 object-contain"/>
          <span className="tg-brand-name tg-serif font-bold text-xl md:text-2xl tracking-tight">Tracegram</span>
        </button>
        <div className="hidden md:flex items-center gap-4 text-sm">
          <button type="button" onClick={()=>navigate('home')} className={page==='home'?'font-bold text-[#315747]':'text-stone-500 hover:text-[#315747]'}>ホーム</button>
          <button type="button" onClick={()=>navigate('grammar')} className={page==='grammar'?'font-bold text-[#315747]':'text-stone-500 hover:text-[#315747]'}>文法</button>
          <button type="button" onClick={()=>navigate('reading')} className={page==='reading'?'font-bold text-[#315747]':'text-stone-500 hover:text-[#315747]'}>長文</button>
          <button type="button" onClick={()=>navigate('logic')} className={page==='logic'?'font-bold text-[#315747]':'text-stone-500 hover:text-[#315747]'}>ロジック</button>
          {!isMultiplayer && <button type="button" onClick={()=>window.location.assign('/logic-trace.html')} className="text-stone-500 hover:text-[#315747]">論理の誤り</button>}
        </div>
        <button type="button" data-share-qr className="site-qr-trigger" aria-label="QRコードでこのページを共有" title="QRコードで共有">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M6 6h1M17 6h1M6 17h1M14 14h3v3h-3v-3M21 14v3M17 21h4M14 21v-2M21 19v-1"/></svg>
        </button>
      </header>

      {page==='grammar' && <section className="tg-paper tl-panel">
        <div className="flex justify-between items-start gap-3">
          <NotebookHeading label="GRAMMAR NOTE" title={isMultiplayer?'対戦する文法を選ぶ':'文法をなぞる'} description="学びたい項目を選んでください。"/>
          {!isMultiplayer&&<button type="button" className="tl-battle-hero" onClick={()=>setAppScreen('title')}><span className="tl-battle-hero-icon"><Swords size={26}/></span><span><small>TRACEGRAM BATTLE · 2–4人</small><strong>みんなで対戦</strong></span><ChevronRight size={23}/><span className="tl-battle-sheen" aria-hidden="true"/></button>}
          {!isMultiplayer&&<button type="button" className="tl-overall" onClick={()=>navigate('records')}><Trophy size={23}/><span><small>全体の進捗</small><strong>{overall.solved} / {overall.total}問</strong></span><span className="tl-overall-pct">{overall.coverage}%</span></button>}
          <Back onClick={()=>navigate('home')}>ホーム</Back>
        </div>
        <div className="tl-tools" aria-label="文法の出題形式">
          <button type="button" className="tg-pill is-active inline-flex items-center gap-2"><BookOpen size={16}/>単元別</button>
          {!isMultiplayer && <button type="button" role="tab" aria-selected="false" onClick={()=>navigate('mix')} className="tg-pill inline-flex gap-1.5 items-center"><Shuffle size={16}/> Grammar Mix</button>}
          {!isMultiplayer&&<button type="button" className="tg-pill gd-entry" onClick={()=>navigate('teaching')}><PencilLine size={18}/> 授業・解説モード</button>}
          {!isMultiplayer&&<button type="button" className="tg-pill gd-entry" onClick={()=>navigate('diagnostic')}><Target size={18}/> 文法診断テスト</button>}
          {!isMultiplayer&&<button type="button" className="tg-pill tl-record-button inline-flex items-center gap-2" onClick={()=>navigate('records')}><BarChart3 size={18}/> 学習記録</button>}
        {recent && !isMultiplayer && <button type="button"
          onClick={()=>{
            setGameMode(['flow','normal','bug_slash'].includes(last.mode)?last.mode:'flow');
            if (resumeAvailable && resumeGame(recent,session)) return;
            if (last.categoryId===MIX_COURSE_ID && last.mixConfig) {
              const next=createMixSession(categories,last.mixConfig);
              if (next) launchMix(next);
            } else launch(last.level,last.count||10,recent);
          }}
          className="tl-resume tg-course">
          <span className="flex min-w-0 items-center gap-3">
            <span className="rounded-full bg-[#e5eee6] p-2.5 text-[#3f6856] shrink-0"><Play size={17} fill="currentColor"/></span>
            <span className="min-w-0">
              <span className="text-[11px] tracking-wide text-stone-500 block">{resumeAvailable? `続きから · ${Math.min((session.index||0)+1,session.problemIds.length)}/${session.problemIds.length} 問`:'前回の教材'}</span>
              <span className="block truncate text-[#2e4333] font-bold text-sm md:text-base">{unitTitle(recent)}</span>
            </span>
          </span><ChevronRight className="text-[#648371] shrink-0" size={19}/>
        </button>}
        </div>
        <div className="tl-filters">
        <SearchBox value={query} onChange={v=>{setQuery(v);setDetail(d=>({...d,topic:''}));}} placeholder="単元番号・文法用語で検索（例：61・関係詞）"/>
        <button type="button" className="tg-pill tl-detail-trigger inline-flex items-center gap-2" onClick={()=>setDetailOpen(true)}><ListFilter size={17}/> 詳細検索{(detail.strand||detail.stage||detail.topic)?'・絞込中':''}</button>
        <GrammarDetailSearch open={detailOpen} onClose={()=>setDetailOpen(false)} value={detail} onApply={v=>{const {query:q='',...filters}=v;setDetail(filters);setGroup('ALL');setQuery(q);setDetailOpen(false);}} categories={categories}/>
        <div className="tl-filters-groups" aria-label="文法分類">
          <button className="tg-pill whitespace-nowrap" type="button" aria-pressed={group==='ALL'} onClick={()=>{setGroup('ALL');setDetail({strand:'',stage:'',topic:''});}}>すべて</button>
          {topics.filter(g=>!isMultiplayer||g.id!=='CUSTOM').map(g=>{const v=groupVisual[g.id];const Icon=v.icon;return <button key={g.id} type="button" aria-pressed={group===g.id} onClick={()=>{setGroup(g.id);setDetail({strand:'',stage:'',topic:''});}} className={'tg-pill tl-group-pill tl-tone-'+v.color}><Icon size={15}/>{g.title}</button>})}
        </div>
        </div>
        <PagedLessonGrid items={filtered} resetKey={group+'|'+query+'|'+detail.strand+'|'+detail.stage+'|'+detail.topic} label="文法教材" compact minCardHeight={180} renderItem={(course,i)=>{
          const v=groupVisual[course.groupId]||groupVisual.CUSTOM,Icon=v.icon,p=courseProgress(course,progress);
          return <button type="button" key={course.categoryId} className={'tl-card tl-rich-card tl-example-card tl-tone-'+v.color} onClick={()=>choose(course)} title={course.description}>
            <span className="tl-rich-top"><span className="tl-topic-icon"><Icon size={19}/></span><span className="tl-topic-label">{v.label}</span><span className="tl-quiet-index">{unitLabel(course)||'自作'}</span></span>
            <strong>{course.title.replace(/^Sub-\d+:\s*/, '')}</strong>
            <CourseExample course={course}/>
            <span className="tl-progress-row"><span>{p.solved} / {p.total}問</span><span>{p.coverage===100?<CheckCircle2 size={15}/>:p.coverage+'%'}</span></span>
            <span className="tl-progress-track" role="progressbar" aria-label="単元の達成率" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p.coverage}><span style={{width:p.coverage+'%'}}/></span>
          </button>
        }}/>      </section>}

      {page==='mix' && <GrammarMixSetup categories={categories} onLaunch={launchMix}
        onBack={()=>navigate('grammar')} isMultiplayer={isMultiplayer} />}
      {(page==='reading'||page==='logic') && <section className="tg-paper tl-panel">
        <div className="flex items-start justify-between gap-3">
          <NotebookHeading label={page==='logic'?'LOGIC NOTE':'READING NOTE'} title={page==='logic'?'ロジックをなぞる':'長文をなぞる'}
            description={selectedArticle?'レベルを選んで始めよう。':page==='logic'?'段落の要点と論理のつながりをなぞり、要約へつなげよう。':'読んでみたい英文を選んでください。'}/>
          <Back onClick={()=>selectedArticle?setSelectedArticle(null):navigate('home')}>{selectedArticle?'記事一覧':'ホーム'}</Back>
        </div>
        {!selectedArticle ? <>
          <SearchBox value={query} onChange={setQuery} placeholder="記事名やテーマで検索"/>
          <PagedLessonGrid items={readings} resetKey={page+'|'+query} label="長文教材" renderItem={(a,i)=>(
            <button type="button" key={a.id} className="tl-card" onClick={()=>setSelectedArticle(a)}>
              <span className="tl-card-top"><span className="tl-number">{unitLabel(course)||'自作'}</span><span className="tl-count">{a.levels.length}レベル</span></span>
              <strong>{a.title}</strong><span className="tl-card-description">{a.englishTitle}</span>
              <span className="tl-card-description">{a.topics.join(' · ')}</span><ChevronRight className="tl-card-arrow" size={17}/>
            </button>
          )}/>
        </> : <div className="tg-note tl-reading-levels">
          <div>
            <h3 className="tg-serif font-bold text-2xl text-[#293d30]">{selectedArticle.title}</h3>
            <p className="text-sm mt-1 text-stone-500">{selectedArticle.englishTitle}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {selectedArticle.levels.map(l=>(
              <button key={l.num} type="button" onClick={()=>{setActiveSummary(l.data);setAppScreen('summary');}}
                className="tl-card tl-level-card">
                <span className="block tg-tag">LEVEL {l.num}</span>
                <span className="block font-bold mt-2 text-[#2e4435]">{l.name}</span>
                <span className="text-[11px] text-stone-500 mt-1 block">{l.data.paragraphs?.length||0} 段落</span>
              </button>
            ))}
          </div>
        </div>}
      </section>}

      {page==='records'&&<section className="tg-paper tl-panel tl-records">
        <div className="flex justify-between items-start gap-3"><NotebookHeading label="MY LEARNING NOTE" title="学習の記録" description="この端末の文法学習の記録です。"/><Back onClick={()=>navigate('grammar')}>文法へ</Back></div>
        <div className="tl-stat-grid">
          <div><Trophy/><span>クリアした英文</span><strong>{overall.solved}<small> / {overall.total}問</small></strong></div>
          <div><Target/><span>全体の達成率</span><strong>{overall.coverage}%</strong></div>
          <div><Zap/><span>初回正答率（記録開始後）</span><strong>{overall.accuracy===null?'—':overall.accuracy+'%'}</strong></div>
          <div><CalendarDays/><span>完了した学習回数（保存分）</span><strong>{logs.length}<small> 回</small></strong></div>
        </div>
        <div className="tl-tools"><button type="button" className="tg-pill" aria-pressed={recordTab==='courses'} onClick={()=>setRecordTab('courses')}>単元別の進捗</button><button type="button" className="tg-pill" aria-pressed={recordTab==='history'} onClick={()=>setRecordTab('history')}>学習履歴</button></div>
        {recordTab==='courses'?<PagedLessonGrid items={categories} resetKey="record-courses" label="単元別進捗" minCardHeight={136} renderItem={course=>{const p=courseProgress(course,progress),v=groupVisual[course.groupId]||groupVisual.CUSTOM,Icon=v.icon;return <button type="button" key={course.categoryId} className={'tl-card tl-rich-card tl-tone-'+v.color} onClick={()=>choose(course)}><span className="tl-rich-top"><span className="tl-topic-icon"><Icon size={20}/></span><span className="tl-topic-label">{v.label}</span></span><strong>{unitTitle(course).replace(/Sub-\d+:\s*/,'')}</strong><span className="tl-progress-row"><span>{p.solved}/{p.total}問・初回 {p.accuracy===null?'—':p.accuracy+'%'}</span><span>{p.coverage}%</span></span><span className="tl-progress-track"><span style={{width:p.coverage+'%'}}/></span></button>}}/>:<PagedLessonGrid items={logs} resetKey="record-history" label="学習履歴" minCardHeight={130} renderItem={(l,i)=><article className="tl-card tl-history-card" key={String(l.id)+'-'+i}><span className="tl-topic-label">{new Date(l.date).toLocaleDateString('ja-JP')}</span><strong>{l.categoryTitle}</strong><span className="tl-card-description">{l.correctCount||0}/{l.totalCount||0}問正解 · {l.totalCount?Math.round(100*(l.firstTryCount||0)/l.totalCount):0}% 初回正答</span><span className="tl-topic-label">{Number(l.score||0).toLocaleString()} pt</span></article>}/>}
        <p className="tl-record-note">単元の達成率は今回の更新以降に正解した異なる英文数で計算します。以前の履歴は学習履歴に残ります。</p>
      </section>}
      {page==='review' && <section className="tg-paper tl-panel tl-review">
        <div className="flex justify-between items-start gap-3">
          <NotebookHeading label="REVIEW NOTE" title="まちがいノート"/>
          <Back onClick={()=>navigate('home')}>ホーム</Back>
        </div>
        <p className="text-stone-600 leading-relaxed text-sm">
          {missed.length? `なぞり直せる英文が ${missed.length} 問あります。`:'まだ記録がありません。間違えた英文は自動でここに集まります。'}
        </p>
        {!!missed.length && <button type="button" onClick={launchReview}
          className="tg-primary rounded-xl px-6 py-3.5 font-bold inline-flex items-center gap-2">
          <PencilLine size={19}/> 復習する <ArrowRight size={18}/>
        </button>}
      </section>}
    </div>
  </main>;
}
