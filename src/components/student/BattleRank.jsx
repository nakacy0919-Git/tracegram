import React from 'react';
import {Trophy,Zap,Target,TrendingUp} from 'lucide-react';
export default function BattleRank({players,myId,score,combo,completed,total,event}){
 const roster=players.map(p=>p.id===myId?{...p,score,combo,completed}:p).sort((a,b)=>b.score-a.score||b.completed-a.completed||String(a.id).localeCompare(String(b.id)));
 const rank=roster.findIndex(p=>p.id===myId),leader=roster[0],gap=Math.max(0,(leader?.score||0)-score);
 return <section className="tb-rank" aria-label="リアルタイムランキング">
 <div className="tb-rank-head"><span><Trophy size={19}/> LIVE RANKING</span><span className="tb-rank-gap">{rank===0?'首位':rank>=0?'首位まで '+gap.toLocaleString()+' pt':'接続中'}</span><span className="tb-combo"><Zap size={17}/> {combo} COMBO</span></div>
 <div className="tb-players" style={{'--players':Math.max(1,roster.length)}}>{roster.map((p,i)=><article key={p.id} className={'tb-player '+(p.id===myId?'tb-me ':'')+(i===0?'tb-first':'')}><div className="tb-player-line"><span className="tb-place">{i+1}</span><span className="tb-name">{p.id===myId?'あなた':p.name}</span>{i===0&&<Trophy size={15}/>}</div><strong>{Number(p.score||0).toLocaleString()} <small>pt</small></strong><div className="tb-player-meta"><span>{p.completed||0}/{total}問</span><span>{p.finished?'終了':p.online===false?'再接続中':(p.combo||0)+' combo'}</span></div><div className="tb-track"><span style={{width:Math.min(100,(p.completed||0)/Math.max(1,total)*100)+'%'}}/></div></article>)}</div>
 <div className="tb-event" aria-live="polite">{event? <span key={event.kind+'-'+completed+'-'+event.total} className={'tb-points tb-'+event.kind}>{event.total>=0?'+':''}{event.total} pt {event.kind==='correct'?'・基本 '+event.base+' / 速さ '+event.speed+' / コンボ '+event.streak:event.kind==='reading'?'・音読一致率 '+event.accuracy+'%':'・再挑戦で挽回しよう'}</span>:<span><Target size={14}/> 正確さを優先。初回正解でスピード・コンボボーナス。</span>}</div>
 </section>
}