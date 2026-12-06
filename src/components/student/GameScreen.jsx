import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import {playBattleCue,isTraceMuted,setTraceMuted,unlockTraceAudio} from '../../lib/traceAudio';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, AlertTriangle, Volume2, VolumeX, Swords, Sparkles, Settings2 } from 'lucide-react'; 
import PronunciationMission from './PronunciationMission';
import SuccessFlash from './SuccessFlash';
import PracticeVocabulary from './PracticeVocabulary';
import {unitTitle} from '../../lib/unitNumbers.mjs';
import GrammarHelp from './GrammarHelp';
import BattleRank from './BattleRank';
import {traceFontSize, traceRows, TRACE_SCALES} from '../../lib/traceLayout.mjs'; 

const playSlashSound = () => {
  if(isTraceMuted())return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1200, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.6, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
    osc.onended = () => { osc.disconnect(); gain.disconnect(); ctx.close().catch(() => {}); };
  } catch (e) {
    console.error("Audio playback failed", e);
  }
};

export default function GameScreen({
  gameMode,
  addBonusScore,
  isMultiplayer,
  playersData,
  myPeerId,
  activeCategory,
  selectedLevel,
  currentProblemIdx,
  filteredProblems,
  activeProblem,
  score,
  combo,
  selectedIndices,
  feedbackState,
  lastBonus,
  mainContainerRef,
  handlePointerDown,
  handlePointerMove,
  handlePointerUp,
  submitAnswer,
  clearTraceSelection,
  onExit,
  onRetryTrace, onReadingComplete, pointEvent
}) {
  
  const [displayTokens, setDisplayTokens] = useState([]);
  const [bugIndex, setBugIndex] = useState(null);
  const [isBugSlashed, setIsBugSlashed] = useState(true); 
  const [slashingIndex, setSlashingIndex] = useState(null); 
  const [shake, setShake] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);

  const [answerPlacement,setAnswerPlacement]=useState('floating');
  const [translationSize,setTranslationSize]=useState(24);
  const [settingsOpen,setSettingsOpen]=useState(false);
  useEffect(()=>{try{const raw=JSON.parse(localStorage.getItem('tracegram_practice_display')||'{}');if(raw.answerPlacement==='fixed'||raw.answerPlacement==='floating')setAnswerPlacement(raw.answerPlacement);if(Number.isFinite(raw.translationSize))setTranslationSize(Math.min(40,Math.max(16,raw.translationSize)));}catch{}},[]);
  const saveDisplay=(placement,size)=>{setAnswerPlacement(placement);setTranslationSize(size);try{localStorage.setItem('tracegram_practice_display',JSON.stringify({answerPlacement:placement,translationSize:size}))}catch{}};
  const sentenceRef=useRef(null);
  const [sizeStep,setSizeStep]=useState(2);
  const [fontPx,setFontPx]=useState(40);
  const [rows,setRows]=useState([]);
  const rowCount=rows.length ? rows[rows.length-1]+1 : 1;
  useEffect(()=>{try {const saved=localStorage.getItem('tracegram_trace_size');const n=Number(saved);if(saved!==null&&Number.isInteger(n)&&n>=0&&n<TRACE_SCALES.length)setSizeStep(n)}catch{}},[]);
  const changeSize=n=>{const next=Math.max(0,Math.min(TRACE_SCALES.length-1,n));setSizeStep(next);try{localStorage.setItem('tracegram_trace_size',String(next))}catch{}};
  useLayoutEffect(()=>{
    const el=sentenceRef.current;
    if(!el||!displayTokens.length)return;
    let live=true;
    const measure=()=>{
      if(!live||!el.clientWidth)return;
      const first=el.querySelector('[data-token-idx]');
      if(!first)return;
      const ctx=document.createElement('canvas').getContext('2d');
      if(!ctx)return;
      const style=getComputedStyle(first);
      ctx.font=style.fontWeight+' 100px '+style.fontFamily;
      const ems=displayTokens.map(word=>ctx.measureText(word).width/100+.29);
      setFontPx(traceFontSize(el.clientWidth,ems,TRACE_SCALES[sizeStep]));
      const nextRows=traceRows(Array.from(el.querySelectorAll('[data-token-idx]'),token=>token.offsetTop));
      setRows(old=>old.join(',')===nextRows.join(',')?old:nextRows);
    };
    measure();
    const observer=new ResizeObserver(measure);observer.observe(el);
    document.fonts?.ready.then(measure);
    return()=>{live=false;observer.disconnect()};
  },[displayTokens,sizeStep,fontPx,currentProblemIdx,isBugSlashed]);

  const [soundOff,setSoundOff]=useState(false);
  const [vocabOpen,setVocabOpen]=useState(false);
  const vocabTrigger=useRef(null);
  const lastEvent=useRef(null);
  useEffect(()=>{setSoundOff(isTraceMuted());if(isMultiplayer)playBattleCue('start')},[isMultiplayer]);
  useEffect(()=>{if(!isMultiplayer||!pointEvent||lastEvent.current===pointEvent)return;lastEvent.current=pointEvent;playBattleCue(pointEvent.kind==='correct'&&combo>=3?'combo':pointEvent.kind)},[pointEvent,isMultiplayer,combo]);
  const toggleSound=()=>{const next=!soundOff;setTraceMuted(next);setSoundOff(next);if(!next){unlockTraceAudio();playBattleCue('start')}};
  const SLASH_ANIMATION_DURATION = 300;

  useEffect(() => {
    if (!activeProblem) return;
    setShowTranslation(false);
    setVocabOpen(false);

    if (gameMode === 'bug_slash') {
      const bugDictionary = ["to", "at", "in", "on", "is", "are", "a", "the", "that", "with", "about", "for"];
      const randomBug = bugDictionary[Math.floor(Math.random() * bugDictionary.length)];
      
      const insertIdx = Math.floor(Math.random() * Math.max(1, activeProblem.tokens.length - 1)) + 1;
      const newTokens = [...activeProblem.tokens];
      newTokens.splice(insertIdx, 0, randomBug);

      setDisplayTokens(newTokens);
      setBugIndex(insertIdx);
      setIsBugSlashed(false); 
      setSlashingIndex(null);
    } else {
      setDisplayTokens(activeProblem.tokens);
      setBugIndex(null);
      setIsBugSlashed(true);
      setSlashingIndex(null);
    }
  }, [activeProblem, gameMode]);

  const handleTokenClick = (e, idx) => {
    if (gameMode === 'bug_slash' && !isBugSlashed && slashingIndex === null) {
      if (idx === bugIndex) {
        playSlashSound();
        if (navigator.vibrate) navigator.vibrate(50);
        if (addBonusScore) addBonusScore(500); 
        
        setSlashingIndex(idx);
        
        setTimeout(() => {
          setIsBugSlashed(true);
          setDisplayTokens(activeProblem.tokens);
          setSlashingIndex(null);
        }, SLASH_ANIMATION_DURATION);

      } else {
        setShake(true);
        setTimeout(() => setShake(false), 400);
      }
      return; 
    }

    if (isBugSlashed) {
      handlePointerDown(e, idx);
    }
  };

  if (!activeProblem) return null;

  const cleanHint = (activeProblem.hint || '指定された文法のまとまりをなぞってください').replace(/【.*?】/, '').trim();
  const roleInitial = /^[SVOCM]/.test(activeProblem.targetRole||'')&&activeProblem.targetRole!=='TRACE'?(activeProblem.targetRole||'').charAt(0).toUpperCase():'✎';
  const sortedPlayers = Object.values(playersData || {}).sort((a, b) => b.score - a.score);
  const targets = [...(activeProblem.targetIndices || (activeProblem.targetIndex !== undefined ? [activeProblem.targetIndex] : []))].sort((a,b)=>a-b);

  const canAnswer=feedbackState==='idle'&&isBugSlashed;
  const answerActions=(floating=false)=>(
    <div className={`tg-trace-actions ${floating?'tg-floating-actions':''}`} data-visible={!floating||Boolean(canAnswer&&selectedIndices.length)}>
      <button type="button" className="tg-outline tg-trace-clear" disabled={!canAnswer||!selectedIndices.length} onClick={clearTraceSelection}>選び直す</button>
      <button type="button" onClick={submitAnswer} disabled={!canAnswer||!selectedIndices.length}
        className={`flex items-center gap-2 font-semibold text-base md:text-lg px-8 py-3.5 rounded-xl transition-all ${!canAnswer||!selectedIndices.length?"tg-outline text-stone-400 cursor-not-allowed":"tg-primary"}`}>
        <CheckCircle2 size={20}/> 回答する
      </button>
    </div>
  );

  return (
    <div className={`tg-workspace tg-fluid-screen tg-game-workspace flex flex-col relative z-10 ${isMultiplayer?"tb-arena":"overflow-y-auto"}`} ref={mainContainerRef} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={handlePointerUp}>
      
      {isMultiplayer&&<div className="tb-atmosphere" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div>}
      <div className="tb-header flex justify-between items-center px-4 md:px-8 py-3 border-b border-[#d8d8ca] bg-[#f9f6ee]/95 backdrop-blur-sm w-full z-20 gap-4">
        <div className="flex items-center gap-4">
          <button type="button" onClick={onExit} aria-label="教材選択へ戻る" className="tg-outline rounded-full p-2.5 shrink-0"><ArrowLeft size={20}/></button>
          <div className="min-w-0">
            {isMultiplayer&&<span className="tb-brand"><Swords size={15}/> TRACEGRAM BATTLE <span className="tb-live-dot"/></span>}
            <div className="text-xs md:text-sm font-semibold text-[#5e7565] truncate max-w-[45vw] md:max-w-[60vw]">{unitTitle(activeCategory)} · {activeCategory.categoryId === 'grammar_mix' ? 'MIX' : selectedLevel === 'all' ? (activeCategory.categoryId==='review'?'復習':'全レベル') : `Lv.${selectedLevel}`}</div>
            <div className="text-sm font-bold text-[#293b30]">Q {currentProblemIdx + 1} <span className="font-normal text-stone-500">/ {filteredProblems.length}</span></div>
          </div>
        </div>
        {!isMultiplayer&&isBugSlashed&&<button type="button" ref={vocabTrigger} className="tg-vocab-trigger" onClick={()=>setVocabOpen(true)} aria-haspopup="dialog">VocaDash</button>}
        <button type="button" className="tb-sound" onClick={toggleSound} aria-pressed={!soundOff} aria-label={soundOff?'効果音をオン':'効果音をオフ'}>{soundOff?<VolumeX size={20}/>:<Volume2 size={20}/>}</button>
        <div className="text-right flex-shrink-0 tb-score">
          <div className="text-lg md:text-2xl font-bold text-[#376251] tabular-nums">{score.toLocaleString()}</div>
          <div className="text-[11px] font-semibold text-stone-500">{combo > 1 ? `${combo} combo` : 'SCORE'}</div>
        </div>
      </div>

      <div className="tb-round-track w-full h-1 bg-[#e5e4d9]"><div className="h-full bg-[#739a80] transition-all duration-500" style={{width: `${(currentProblemIdx / Math.max(1, filteredProblems.length)) * 100}%`}} /></div>
      <div className="tg-game-content flex-1 flex flex-col items-center justify-start py-5 px-3 md:px-7 w-full max-w-[1100px] mx-auto relative">
        
        <div className="tg-game-hint w-full mb-4 flex items-start gap-3 px-2">
          <span className="w-9 h-9 shrink-0 rounded-full border border-[#a5b9a7] bg-[#e9f0e7] text-[#365e48] flex items-center justify-center font-bold text-lg">{roleInitial}</span>
          <div className="min-w-0">
            <p className="text-[#2b3d32] text-base md:text-xl font-bold leading-snug">
              {gameMode === 'bug_slash' && !isBugSlashed
                ? <span className="inline-flex items-center gap-2"><AlertTriangle size={18}/> 余分な単語を見つけよう</span>
                : cleanHint}
            </p>
            <p className="text-xs md:text-sm text-[#788679] mt-1">
              {gameMode === 'bug_slash' && !isBugSlashed ? '不要な単語をタップ' : rowCount > 1 ? '複数行を続けてなぞり、最後に「回答する」を押そう' : '必要な語句をなぞり、最後に「回答する」を押そう'}
            </p>
            {isBugSlashed&&activeProblem.modifiedIndices?.length>0&&<p className="tg-game-focus-legend text-xs text-[#8a682c] mt-1">光っている語は目印です。答えの範囲をなぞろう。</p>}
          </div>
          <div className="tg-trace-tools">
            {!isMultiplayer&&isBugSlashed&&<GrammarHelp key={activeProblem.id} topic={activeProblem.sourceCategoryId||activeCategory.categoryId} problem={activeProblem} onlyTerms/>}
            <div className="tg-trace-size" role="group" aria-label="英文の文字サイズ">
              <button type="button" aria-label="文字を小さく" disabled={sizeStep===0} onClick={()=>changeSize(sizeStep-1)}>A−</button>
              <button type="button" aria-label="文字サイズを自動に戻す" onClick={()=>changeSize(2)}>{sizeStep===2?'自動':Math.round(TRACE_SCALES[sizeStep]*100)+'%'}</button>
              <button type="button" aria-label="文字を大きく" disabled={sizeStep===TRACE_SCALES.length-1} onClick={()=>changeSize(sizeStep+1)}>A＋</button>
            </div>
            <button type="button" className="tg-trace-settings-trigger tg-outline" aria-label="詳細設定" aria-expanded={settingsOpen} onClick={()=>setSettingsOpen(v=>!v)}><Settings2 size={20}/></button>
          </div>
          {settingsOpen&&<section className="tg-trace-settings" aria-label="詳細設定">
            <div className="tg-trace-setting-row"><strong>回答ボタン</strong><div role="group" aria-label="回答ボタンの位置">
              <button type="button" aria-pressed={answerPlacement==='floating'} onClick={()=>saveDisplay('floating',translationSize)}>なぞると浮上</button>
              <button type="button" aria-pressed={answerPlacement==='fixed'} onClick={()=>saveDisplay('fixed',translationSize)}>画面下に固定</button>
            </div></div>
            <div className="tg-trace-setting-row"><strong>日本語訳の大きさ</strong><div role="group" aria-label="日本語訳の文字サイズ">
              <button type="button" aria-label="日本語訳を小さく" disabled={translationSize<=16} onClick={()=>saveDisplay(answerPlacement,Math.max(16,translationSize-2))}>A−</button>
              <button type="button" aria-label="日本語訳の標準サイズ" onClick={()=>saveDisplay(answerPlacement,24)}>{translationSize}px</button>
              <button type="button" aria-label="日本語訳を大きく" disabled={translationSize>=40} onClick={()=>saveDisplay(answerPlacement,Math.min(40,translationSize+2))}>A＋</button>
            </div></div>
            <button type="button" className="tg-outline" onClick={()=>setSettingsOpen(false)}>閉じる</button>
          </section>}
        </div>
        <motion.div 
          animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className={`tg-game-note tg-paper tg-note tg-margin tg-holes w-full relative rounded-[22px] py-8 px-4 pl-12 md:p-10 md:pl-16 mb-3 flex flex-col justify-center min-h-[190px] transition-colors ${gameMode === 'bug_slash' && !isBugSlashed ? 'ring-2 ring-[#c4a387]' : ''}`}
        >
            <motion.div key={`sentence-${currentProblemIdx}-${isBugSlashed}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} className="tg-trace-sheet w-full">
              <div ref={sentenceRef} data-lines={rowCount} className="tg-game-sentence w-full relative" style={{fontSize:fontPx}}>
                
                <AnimatePresence>
                  {displayTokens.map((token, idx) => {
                    const isBugWord = gameMode === 'bug_slash' && !isBugSlashed && idx === bugIndex;
                    const isSlashing = idx === slashingIndex;
                    
                    const isSelected = isBugSlashed && selectedIndices.includes(idx);
                    const isGlowing = isBugSlashed &&
                      !targets.includes(idx) && (activeProblem.modifiedIndices
                        ? activeProblem.modifiedIndices.includes(idx)
                        : activeProblem.modifiedIndex === idx);
                    const previousSelected = isSelected && selectedIndices.includes(idx - 1) && rows[idx]===rows[idx-1];
                    const nextSelected = isSelected && selectedIndices.includes(idx + 1) && rows[idx]===rows[idx+1];
                    const markerShape = previousSelected && nextSelected ? 'tg-mark-middle'
                      : nextSelected ? 'tg-mark-start' : previousSelected ? 'tg-mark-end' : '';
                    const markerClass = isSlashing ? 'tg-mark-slash'
                      : isSelected ? `tg-mark-selected ${markerShape} ${feedbackState === 'wrong' ? 'tg-mark-wrong' : ''}`
                      : isGlowing ? 'tg-mark-focus' : '';

                    return (
                      <motion.span 
                        key={`token-${idx}`} 
                        data-token-idx={idx} // 🌟 ここが抜けていました！これがないとなぞり判定が動きません。
                        onPointerDown={(e) => handleTokenClick(e, idx)}
                         role="button"
                         tabIndex={gameMode === 'bug_slash' && !isBugSlashed ? -1 : 0}
                         aria-label={`${token} を選択`}
                         aria-pressed={isSelected}
                         onKeyDown={(e) => {
                           if (e.key === 'Enter' || e.key === ' ') {
                             e.preventDefault();
                             handleTokenClick(e, idx);
                             handlePointerUp();
                           }
                         }} 
                        exit={isBugWord ? { 
                          scale: [1, 2.5],  
                          opacity: 0, 
                          rotate: [0, -15, 15], 
                          filter: ["blur(0px)", "blur(5px)"],
                          y: -40 
                        } : {}}
                        transition={{ duration: SLASH_ANIMATION_DURATION / 1000, ease: "easeOut" }}
                        className={`tg-ink-token font-semibold select-none transition-colors duration-150 ${markerClass}`}
                      >
                        {token}
                      </motion.span>
                    );
                  })}
                </AnimatePresence>

              </div>
              {activeProblem.translation && isBugSlashed && (
                <div className="tg-trace-translation">
                  <button type="button" onClick={() => setShowTranslation(prev=>!prev)}
                    className="tg-trace-translation-toggle">
                    {showTranslation ? '日本語訳を閉じる' : '日本語訳を見る'}
                  </button>
                  {showTranslation && <p className="tg-trace-translation-text" style={{fontSize:translationSize}}>{activeProblem.translation}</p>}
                </div>
              )}
              {answerPlacement==='floating'&&<div className="tg-floating-slot">{answerActions(true)}</div>}
            </motion.div>
        </motion.div>

        {(answerPlacement==='fixed'||feedbackState==='correct')&&<div className="tg-game-feedback w-full flex flex-col items-center z-20">
          <AnimatePresence mode="wait">
            {canAnswer&&answerPlacement==='fixed' ? answerActions() : feedbackState==='correct' ? <SuccessFlash key={`correct-${currentProblemIdx}`}/> : null}
          </AnimatePresence>
        </div>}

      </div>
      {isMultiplayer&&<BattleRank players={sortedPlayers} myId={myPeerId} score={score} combo={combo} completed={currentProblemIdx+(feedbackState==='correct'?1:0)} total={filteredProblems.length} event={pointEvent}/>}
      <AnimatePresence>
        {feedbackState === 'wrong' && (
          <motion.div
            key="wrong-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="tg-recovery-overlay fixed inset-0 z-[100] flex items-center justify-center px-3 py-3 sm:px-5 sm:py-4 bg-[#24332c]/65 backdrop-blur-[3px]"
          >
            <motion.div
              key="wrong-modal-content"
              role="dialog" aria-modal="true" aria-labelledby="tg-recovery-title"
              initial={{ scale: 0.96, y: 13, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.97, y: 10, opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="tg-recovery-modal tg-recovery-compact tg-paper tg-note rounded-[22px] shadow-[0_18px_70px_rgba(17,37,25,.30)] w-full max-w-[980px] min-w-0 overflow-hidden flex flex-col border border-[#d4e2d5]"
            >
              <PronunciationMission
                key={activeProblem.id || currentProblemIdx}
                targetSentence={activeProblem.tokens.join(' ')}
                answerTokens={activeProblem.tokens}
                targetIndices={targets}
                translation={activeProblem.translation}
                battle={isMultiplayer}
                grammarProblem={activeProblem}
                grammarTopic={activeProblem.sourceCategoryId||activeCategory.categoryId}
                onComplete={onReadingComplete||onRetryTrace}
                onFallback={onRetryTrace}
                onSkip={onRetryTrace}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {vocabOpen&&!isMultiplayer&&<PracticeVocabulary tokens={activeProblem.tokens} onClose={()=>setVocabOpen(false)} returnFocus={vocabTrigger}/>}
    </div>
  );
}