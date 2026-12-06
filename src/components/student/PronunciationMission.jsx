"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Mic, Square, ArrowRight, RefreshCw, Volume2, AlertCircle, CheckCircle2 } from 'lucide-react';
import {playCorrectChime,unlockTraceAudio} from '../../lib/traceAudio';
import GrammarHelp from './GrammarHelp';

// 単語の重複・順序・抜けをすべて反映する単語単位の編集距離。
// ブラウザの文字起こしから算出する一致度であり、発音の音響評価ではない。
export const calculateReadingMatch = (expected, spoken) => {
  const words = (value) => String(value || '')
    .toLowerCase().normalize('NFKC')
    .replace(/[^a-z0-9\s']/g, ' ')
    .trim().split(/\s+/).filter(Boolean);
  const a = words(expected), b = words(spoken);
  if (!a.length || !b.length) return 0;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(next[j - 1] + 1, prev[j] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = next;
  }
  return Math.max(0, Math.round(100 * (1 - prev[b.length] / Math.max(a.length, b.length))));
};


// Half-circle meter: visualizes Web Speech word-match accuracy, not acoustic
// pronunciation quality. A unique SVG gradient avoids shared-DOM ID clashes.
function AccuracyGauge({ accuracy, id, celebrated, target }) {
  const value = accuracy == null ? null : Math.min(100, Math.max(0, accuracy));
  const passed = value != null && value >= 80;
  const fill = target >= 80 ? '#27d68c' : '#c49b72';

  return (
    <div className={`rm-gauge ${celebrated?'rm-gauge-celebrated':''} relative mx-auto w-full max-w-[305px]`} role="img"
      aria-label={value == null ? '単語一致度：判定前' : `単語一致度：${value}パーセント`}>
      <svg viewBox="0 0 320 200" className="w-full h-auto overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="40%">
            <stop offset="0%" stopColor={target >= 80 ? '#b7ffd2' : '#ddbd9a'}/>
            <stop offset="56%" stopColor={fill}/>
            <stop offset="100%" stopColor={target >= 80 ? '#06a66d' : '#ae825c'}/>
          </linearGradient>
          <filter id={`${id}-glow`} x="-25%" y="-35%" width="150%" height="170%">
            <feGaussianBlur stdDeviation="5"/>
          </filter>
        </defs>
        <path d="M 34 165 A 126 126 0 0 1 286 165" fill="none"
          stroke="#e5eae2" strokeWidth="28" strokeLinecap="round"/>
        {value != null && value > 0 && (
          <>
            <path d="M 34 165 A 126 126 0 0 1 286 165" fill="none"
              stroke={fill} strokeWidth="27" strokeLinecap="round" opacity=".55"
              filter={`url(#${id}-glow)`} pathLength="100"
              strokeDasharray={`${value} 100`}/>
            <path d="M 34 165 A 126 126 0 0 1 286 165" fill="none"
              stroke={`url(#${id})`} strokeWidth="25" strokeLinecap="round"
              pathLength="100" strokeDasharray={`${value} 100`}
              className="rm-gauge-fill"/>
          </>
        )}
        <line x1="34" y1="180" x2="34" y2="187" stroke="#bbc7bd" strokeWidth="2"/>
        <line x1="286" y1="180" x2="286" y2="187" stroke="#bbc7bd" strokeWidth="2"/>
        <text x="160" y="145" textAnchor="middle" fontSize="62" fontWeight="800" fill={value == null ? '#9eaba1' : passed ? '#447862' : '#a27652'}>{value == null ? '—' : value+'%'}</text>
        <text x="160" y="169" textAnchor="middle" fontSize="15" fontWeight="650" letterSpacing="1.5" fill="#819486">ACCURACY</text>
      </svg>
      {celebrated&&<div className="rm-celebration" aria-hidden="true">{Array.from({length:16},(_,i)=><i key={i} style={{'--angle':i*22.5+'deg','--delay':(i%4)*45+'ms'}}>✦</i>)}</div>}
      <div className="rm-pass-label" role="status">{celebrated&&<span>✦ CLEAR! 合格 ✦</span>}</div>
    </div>
  );
}

export default function PronunciationMission({ targetSentence, answerTokens, targetIndices=[], translation, battle=false, grammarProblem, grammarTopic, onComplete, onFallback, onSkip }) {
  const [isRecording, setIsRecording] = useState(false);
  const [supported, setSupported] = useState(true);
  const [transcript, setTranscript] = useState('');
  const [accuracy, setAccuracy] = useState(null);
  const [animatedAccuracy,setAnimatedAccuracy]=useState(null);
  const [celebrated,setCelebrated]=useState(false);
  const [finished,setFinished]=useState(false);
  useEffect(()=>{
    setCelebrated(false);setFinished(false);setAnimatedAccuracy(accuracy===null?null:0);
    if(accuracy===null)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame=0,start=null,played=false;
    const tick=now=>{
      if(start===null)start=now;
      const progress=reduced?1:Math.min(1,(now-start)/1450);
      const value=Math.floor(accuracy*(1-Math.pow(1-progress,3)));
      setAnimatedAccuracy(value);
      if(value>=80&&!played){played=true;setCelebrated(true);playCorrectChime();}
      if(progress<1)frame=requestAnimationFrame(tick);
      else setFinished(true);
    };
    frame=requestAnimationFrame(tick);
    return()=>cancelAnimationFrame(frame);
  },[accuracy]);
  const [error, setError] = useState('');
  const recognitionRef = useRef(null);
  const transcriptRef = useRef('');
  const recordingRef = useRef(false);
  const idRef = useRef('tracegram-accuracy');

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      const full = Array.from(event.results).map(result => result[0]?.transcript || '').join(' ').trim();
      transcriptRef.current = full;
      setTranscript(full);
    };
    recognition.onerror = (event) => {
      setError(event.error === 'not-allowed' || event.error === 'service-not-allowed'
        ? 'マイクを利用できません。ブラウザのマイク許可を確認してください。'
        : '音声を認識できませんでした。もう一度試してください。');
      recordingRef.current = false;
      setIsRecording(false);
    };
    recognition.onend = () => {
      if (recordingRef.current) {
        recordingRef.current = false;
        setAccuracy(calculateReadingMatch(targetSentence, transcriptRef.current));
      }
      setIsRecording(false);
    };
    recognitionRef.current = recognition;
    return () => {
      recordingRef.current = false;
      recognition.onresult = null;
      recognition.onend = null;
      recognition.onerror = null;
      try { recognition.abort(); } catch {}
      window.speechSynthesis?.cancel();
      recognitionRef.current = null;
    };
  }, [targetSentence]);

  const toggleRecording = () => {
    if (!recognitionRef.current) return;
    unlockTraceAudio();
    if (isRecording) {
      try { recognitionRef.current.stop(); }
      catch {
        recordingRef.current = false;
        setIsRecording(false);
        setAccuracy(calculateReadingMatch(targetSentence, transcriptRef.current));
      }
      return;
    }
    setError('');
    setTranscript('');
    transcriptRef.current = '';
    setAccuracy(null);
    try {
      window.speechSynthesis?.cancel();
      recognitionRef.current.start();
      recordingRef.current = true;
      setIsRecording(true);
    } catch {
      recordingRef.current = false;
      setError('録音を開始できませんでした。少し待って再試行してください。');
    }
  };

  const playExample = () => {
    if (!('speechSynthesis' in window)) {
      setError('このブラウザではお手本音声を再生できません。');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(targetSentence);
    utterance.lang = 'en-US';
    utterance.rate = 0.94;
    const voice = window.speechSynthesis.getVoices().find(v => v.lang?.toLowerCase().startsWith('en'));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  };

  const resetReading = () => {
    setAccuracy(null);
    setTranscript('');
    transcriptRef.current = '';
    setError('');
  };

  // Skip goes back to the *same* trace problem without awarding a correct answer.
  const skipOralPractice = () => {
    recordingRef.current = false;
    try { recognitionRef.current?.abort(); } catch {}
    try { window.speechSynthesis?.cancel(); } catch {}
    setIsRecording(false);
    if (typeof onSkip === 'function') onSkip();
  };

  const passed = accuracy !== null && accuracy >= 80;

  return (
    <section className="rm-mission" aria-label="リーディング・リカバリー">
      <header className="rm-heading">
        <span className="rm-heading-icon"><Mic size={20}/></span>
        <div><h3 id="tg-recovery-title">リーディング・リカバリー</h3><p>音読して、同じ英文に再挑戦</p></div>
        {battle&&<span className="rm-bonus">ミス −最大200 pt · 音読100% ＋300 pt（1問1回）</span>}
      </header>
      <div className="rm-answer">
        <button type="button" onClick={playExample} aria-label="お手本音声を聞く" title="お手本音声を聞く" className="rm-speaker"><Volume2 size={24}/></button>
        <div className="rm-answer-copy">
          <span className="rm-answer-label">{answerTokens?'正しい構造 · 音読する英文':'音読する英文'}</span>
          <p className="rm-sentence">{answerTokens?answerTokens.map((token,i)=><React.Fragment key={i}>{i>0?' ':''}<span className={targetIndices.includes(i)?'rm-target':''}>{token}</span></React.Fragment>):targetSentence}</p>
          {translation&&<p className="rm-translation">{translation}</p>}
        </div>
        {!battle&&grammarProblem&&<GrammarHelp topic={grammarTopic} problem={grammarProblem}/>}
      </div>
      <div className="rm-panels">
        <div className="rm-accuracy">
          <div className="rm-panel-title"><span>単語一致度</span><span className="rm-goal">目標 80%以上</span></div>
          <AccuracyGauge accuracy={animatedAccuracy} target={accuracy} celebrated={celebrated} id={idRef.current}/>
          <p className="rm-note">音声認識による単語の一致度</p>
        </div>
        <div className="rm-transcript">
          <div className="rm-panel-title"><span><Mic size={16}/> 文字起こし・認識結果</span>{isRecording&&<span className="rm-recording"><i/>録音中</span>}</div>
          <div role="status" aria-live="polite" className="rm-transcript-text">
            <p className={transcript?'rm-spoken':'rm-placeholder'}>{transcript || (isRecording?'音声を認識しています…':'音読した英文がここに表示されます')}</p>
          </div>
          <p className="rm-note">※ 発音の音響評価ではなく、単語一致率です。</p>
        </div>
      </div>
      {(!supported||error)&&<p role="alert" className="rm-alert"><AlertCircle size={17}/><span>{error||'このブラウザでは音声認識を利用できません。'}</span></p>}
      <div className="rm-actions">
        {accuracy === null ? (
          <button type="button" onClick={toggleRecording} disabled={!supported}
            className={`min-h-[52px] inline-flex flex-1 sm:flex-none items-center justify-center gap-2.5 px-6 md:px-10 py-3 rounded-xl font-bold text-base md:text-lg transition-colors shadow-[0_3px_0_rgba(51,85,68,.20)] ${isRecording ? 'bg-[#b78175] text-white hover:bg-[#a86e63]' : 'bg-[#548675] text-white hover:bg-[#447967] disabled:opacity-50'}`}>
            {isRecording ? <Square size={21}/> : <Mic size={22}/>}
            {isRecording ? '録音を止めて判定' : '音読して判定'}
          </button>
        ) : !finished ? (
          <button type="button" disabled className="rm-judging">判定中…</button>
        ) : passed ? (
          <button type="button" onClick={() => onComplete(accuracy)}
            className="min-h-[52px] inline-flex flex-1 sm:flex-none items-center justify-center gap-2.5 px-6 md:px-10 py-3 rounded-xl font-bold text-base md:text-lg bg-[#548675] text-white hover:bg-[#447967] transition-colors shadow-[0_3px_0_rgba(51,85,68,.20)]">
            <CheckCircle2 size={21}/> クリア！もう一度なぞる <ArrowRight size={20}/>
          </button>
        ) : (
          <button type="button" onClick={resetReading}
            className="min-h-[52px] inline-flex flex-1 sm:flex-none items-center justify-center gap-2.5 px-6 md:px-10 py-3 rounded-xl font-bold text-base md:text-lg border border-[#b9d2c2] bg-[#ecf5ee] text-[#48725e] hover:bg-[#e0eee3]">
            <RefreshCw size={21}/> もう一度音読
          </button>
        )}
        {typeof onSkip === 'function' && (
          <button type="button" onClick={skipOralPractice}
            className="min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#cbded0] bg-[#fffefa] text-[#5f8270] hover:bg-[#eef5ef] px-5 py-3 text-sm font-semibold transition-colors"
            aria-label="音読をスキップし、同じ英文のトレースに戻る">
            Skip <ArrowRight size={16}/> <span>音読をとばして再挑戦</span>
          </button>
        )}
      </div>

      {typeof onSkip !== 'function' && typeof onFallback === 'function' &&
        (!supported || /マイクを利用できません/.test(error)) && (
          <button type="button" onClick={onFallback}
            className="text-sm font-semibold text-[#548675] underline">
            音声認識を使わず、同じ問題をもう一度なぞる
          </button>
        )}
    </section>
  );
}
