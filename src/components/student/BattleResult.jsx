"use client";
import React,{useEffect,useRef} from 'react';
import {Crown,Trophy,CheckCircle2,RotateCcw,Home,Clock3,Target,Flag,WifiOff} from 'lucide-react';
import {FriendAvatar} from './FriendPicker';
import {playBattleCue} from '../../lib/traceAudio';
import {accuracyPercent,battleStandings} from '../../lib/battleResults.mjs';

function AccuracyRing({value,label='Accuracy',large=false}){
 const valid=Number.isFinite(value)&&value>=0&&value<=100;
 return <div className={'tr-ring '+(large?'tr-ring-large':'')} role="img" aria-label={label+' '+(valid?value+'%':'未計測')}>
   <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43" className="tr-ring-track"/>{valid&&value>0&&<circle cx="50" cy="50" r="43" className="tr-ring-value" pathLength="100" strokeDasharray={value+' 100'} transform="rotate(-90 50 50)"/>}<text x="50" y="51" textAnchor="middle" className="tr-ring-number">{valid?value:'—'}{valid&&<tspan className="tr-ring-percent">%</tspan>}</text><text x="50" y="65" textAnchor="middle" className="tr-ring-label">{label}</text></svg>
 </div>
}
function Metric({label,value,suffix}){
 return <div className="tr-metric"><span>{label}</span><strong>{value??'—'}{suffix&&<small>{suffix}</small>}</strong></div>
}
export default function BattleResult({playersData,myPeerId,score,activeCategory,correctCount,firstTryCount,wrongAttempts,totalCount,battlePhase,onBackToLobby,onExitBattle}){
 const {list,winnerIds,final}=battleStandings(playersData,totalCount,battlePhase);
 const win=winnerIds.includes(myPeerId);
 const played=useRef(false);
 useEffect(()=>{if(final&&!played.current){played.current=true;playBattleCue(win?'winner':'finish')}},[final,win]);
 const champions=list.filter(p=>winnerIds.includes(p.id));
 const ownAccuracy=accuracyPercent(firstTryCount,totalCount);
 const done=list.filter(p=>p.finished).length;
 const completion=list.length?Math.round(done/list.length*100):0;
 return <main className="tr-results tg-workspace tg-fluid-screen">
  <div className="tr-confetti" aria-hidden="true">{final&&winnerIds.length>0&&Array.from({length:36},(_,i)=><i key={i} style={{'--x':(i*37%100)+'%','--delay':(i%9)*.07+'s','--spin':(i%2?1:-1)*360+'deg','--color':['#d7ad4c','#8e9af1','#58cbbf','#f1a5cc'][i%4]}}/>)}</div>
  <section className="tr-shell" data-count={list.length}>
   <header className="tr-top"><span><Trophy size={20}/> TRACEGRAM BATTLE · RESULTS</span><span>{activeCategory?.title||'Tracegram'}</span></header>
   <div className={'tr-hero '+(final&&champions.length?'tr-celebrate':final?'':'tr-pending')}>
    <div className="tr-hero-copy"><span className="tr-kicker">{final?(champions.length?'CHAMPION':'ROUND COMPLETE'):'LIVE RESULTS'}</span><h1>{final?(champions.length?(champions.length>1?'JOINT WINNERS':'WINNER'):'対戦終了'):'全員の終了を待っています'}</h1><p>{final?(win?'優勝おめでとう！':champions.length?'最後までよく頑張りました！':'お疲れさまでした。'):'順位はまだ確定していません。'}</p></div>
    <div className="tr-champions">{final?champions.length?champions.map(p=><div className="tr-champion" key={p.id}><Crown className="tr-crown" size={29}/><FriendAvatar id={p.avatar} decorative/><strong>{p.id===myPeerId?'あなた':p.name}</strong><span>{Number(p.score||0).toLocaleString()} pt</span></div>):<div className="tr-wait"><Flag size={30}/><strong>ROUND COMPLETE</strong></div>:<div className="tr-wait"><div className="tr-wait-icon"><Clock3 size={27}/></div><strong><b>{done}</b><small> / {list.length} 人終了</small></strong><div className="tr-wait-track" role="progressbar" aria-label="対戦終了人数" aria-valuemin={0} aria-valuemax={Math.max(1,list.length)} aria-valuenow={done}><i style={{width:completion+'%'}}/></div></div>}</div>
    <div className="tr-self"><AccuracyRing value={ownAccuracy} large/><div><small>YOUR SCORE</small><strong>{Number(score||0).toLocaleString()} <small>pt</small></strong><div className="tr-self-stats"><Metric label="初回正解" value={firstTryCount+'/'+totalCount}/><Metric label="クリア" value={correctCount+'/'+totalCount}/><Metric label="誤答" value={wrongAttempts} suffix="回"/></div></div></div>
   </div>
   <div className="tr-standings-title"><h2>{final?'FINAL RANKING':'LIVE RANKING'}</h2><span>Accuracy＝初回正解数 ÷ 全出題数</span></div>
   <div className="tr-standings" data-count={list.length}>{list.map((p,i)=>{
    const winner=winnerIds.includes(p.id),mine=p.id===myPeerId,completed=mine?correctCount:p.completed||0,first=mine?firstTryCount:p.firstCorrect,misses=mine?wrongAttempts:p.wrongAttempts;
    const progress=totalCount>0?Math.max(0,Math.min(100,completed/totalCount*100)):0;
    const status=winner?'WINNER':final?(p.complete?'FINISH':'未完了'):p.finished?'終了':p.online===false?'再接続中':'対戦中';
    return <article className={'tr-player '+(winner?'tr-winner ':!final&&i===0?'tr-leading ':'')+(mine?'tr-mine':'')} key={p.id}>
      <div className="tr-player-identity"><div className="tr-player-top"><span>{winner?<Crown size={22}/>:String(i+1).padStart(2,'0')}</span><strong>{mine?'あなた':p.name}</strong></div><FriendAvatar id={p.avatar} decorative/><span className="tr-player-status">{winner?<Crown size={13}/>:p.finished?<CheckCircle2 size={13}/>:p.online===false?<WifiOff size={13}/>:<Clock3 size={13}/>} {status}</span></div>
      <AccuracyRing value={mine?ownAccuracy:p.accuracy}/>
      <div className="tr-player-detail"><span className="tr-score-label">TOTAL SCORE</span><strong className="tr-player-score">{Number(mine?score:p.score||0).toLocaleString()} <small>pt</small></strong><div className="tr-player-stats"><Metric label="初回正解" value={Number.isInteger(first)?first+'/'+totalCount:null}/><Metric label="クリア" value={completed+'/'+totalCount}/><Metric label="誤答" value={misses} suffix="回"/></div><div className="tr-player-progress" role="progressbar" aria-label={(mine?'あなた':p.name)+'のクリア進捗'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><i style={{width:progress+'%'}}/></div></div>
    </article>
   })}</div>
   <footer className="tr-footer"><button type="button" onClick={onExitBattle} className="tr-home"><Home size={18}/> {final?'ホーム':'対戦を退出'}</button><button type="button" className="tr-return" onClick={onBackToLobby} disabled={!final}><RotateCcw size={18}/> {final?'ロビーへ戻る':'結果確定待ち'}</button></footer>
  </section>
 </main>
}
