"use client";
import React,{useEffect,useRef} from 'react';
import {Crown,Trophy,Sparkles,Target,CheckCircle2,RotateCcw,Home,Clock3} from 'lucide-react';
import {FriendAvatar} from './FriendPicker';
import {playBattleCue} from '../../lib/traceAudio';
import {accuracyPercent,battleStandings} from '../../lib/battleResults.mjs';

function AccuracyRing({value,label='Accuracy',large=false}){
 const valid=value!==null&&value!==undefined;
 return <div className={'tr-ring '+(large?'tr-ring-large':'')} role="img" aria-label={label+' '+(valid?value+'%':'未計測')}>
   <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" className="tr-ring-track"/><circle cx="50" cy="50" r="42" className="tr-ring-value" pathLength="100" strokeDasharray={(valid?value:0)+' 100'} transform="rotate(-90 50 50)"/></svg><span><strong>{valid?value+'%':'—'}</strong><small>{label}</small></span>
 </div>
}
export default function BattleResult({playersData,myPeerId,score,activeCategory,correctCount,firstTryCount,wrongAttempts,totalCount,battlePhase,onBackToLobby,onExitBattle}){
 const {list,winnerIds,final}=battleStandings(playersData,totalCount,battlePhase);
 const win=winnerIds.includes(myPeerId);
 const played=useRef(false);
 useEffect(()=>{if(final&&!played.current){played.current=true;playBattleCue(win?'winner':'finish')}},[final,win]);
 const champions=list.filter(p=>winnerIds.includes(p.id));
 const ownAccuracy=accuracyPercent(firstTryCount,totalCount);
 return <main className="tr-results tg-workspace tg-fluid-screen">
  <div className="tr-confetti" aria-hidden="true">{final&&winnerIds.length>0&&Array.from({length:28},(_,i)=><i key={i} style={{'--x':(i*37%100)+'%','--delay':(i%9)*.07+'s','--spin':(i%2?1:-1)*360+'deg','--color':['#d7ad4c','#8e9af1','#58cbbf','#f1a5cc'][i%4]}}/>)}</div>
  <section className="tr-shell">
   <header className="tr-top"><span><Trophy size={20}/> TRACEGRAM BATTLE · RESULTS</span><span>{activeCategory?.title||'Tracegram'}</span></header>
   <div className={'tr-hero '+(final&&champions.length?'tr-celebrate':'')}>
    <div className="tr-hero-copy"><span className="tr-kicker">{final?(champions.length?'CHAMPION':'ROUND COMPLETE'):'LIVE RESULTS'}</span><h1>{final?(champions.length?(champions.length>1?'JOINT WINNERS':'WINNER'):'対戦終了'):'全員の終了を待っています'}</h1><p>{final?(win?'優勝おめでとう！':champions.length?'最後までよく頑張りました！':'お疲れさまでした。'):'順位はまだ確定していません。'}</p></div>
    <div className="tr-champions">{final?champions.map(p=><div className="tr-champion" key={p.id}><Crown className="tr-crown" size={29}/><FriendAvatar id={p.avatar} decorative/><strong>{p.id===myPeerId?'あなた':p.name}</strong><span>{Number(p.score||0).toLocaleString()} pt</span></div>):<div className="tr-wait"><Clock3 size={35}/><span>{list.filter(p=>p.finished).length} / {list.length} 人終了</span></div>}</div>
    <div className="tr-self"><AccuracyRing value={ownAccuracy} large/><div><small>あなたの得点</small><strong>{Number(score||0).toLocaleString()} <small>pt</small></strong><span>初回 {firstTryCount}/{totalCount}問 · クリア {correctCount}/{totalCount}問</span><span>誤答 {wrongAttempts}回</span></div></div>
   </div>
   <div className="tr-standings-title"><h2>{final?'FINAL RANKING':'LIVE RANKING'}</h2><span>Accuracy＝初回正解数 ÷ 全出題数</span></div>
   <div className="tr-standings" style={{'--count':Math.max(1,list.length)}}>{list.map((p,i)=>{const winner=winnerIds.includes(p.id);return <article className={'tr-player '+(winner?'tr-winner ':'')+(p.id===myPeerId?'tr-mine':'')} key={p.id}><div className="tr-player-top"><span>{winner?<Crown size={19}/>:i+1}</span><FriendAvatar id={p.avatar} decorative/><strong>{p.id===myPeerId?'あなた':p.name}</strong></div><div className="tr-player-body"><AccuracyRing value={p.id===myPeerId?ownAccuracy:p.accuracy}/><div><strong>{Number(p.id===myPeerId?score:p.score||0).toLocaleString()} <small>pt</small></strong><span>{p.id===myPeerId?correctCount:p.completed||0}/{totalCount}問クリア</span><span>{winner?'WINNER':final?(p.complete?'FINISH':'未完了'):p.finished?'終了':'対戦中'}</span></div></div></article>})}</div>
   <footer className="tr-footer"><button type="button" onClick={onExitBattle} className="tr-home"><Home size={18}/> {final?'ホーム':'対戦を退出'}</button><button type="button" className="tr-return" onClick={onBackToLobby} disabled={!final}><RotateCcw size={18}/> {final?'ロビーへ戻る':'結果確定待ち'}</button></footer>
  </section>
 </main>
}
