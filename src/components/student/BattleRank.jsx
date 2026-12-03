import React,{useEffect,useRef} from 'react';
import {FriendAvatar} from './FriendPicker';
import {motion,useReducedMotion,AnimatePresence} from 'framer-motion';
import {Trophy,Zap,Target,TrendingUp,Crown,Sparkles,Mic,CheckCircle2} from 'lucide-react';
import {playBattleCue} from '../../lib/traceAudio';
export default function BattleRank({players,myId,score,combo,completed,total,event}){
 const roster=players.map(p=>p.id===myId?{...p,score,combo,completed}:p).sort((a,b)=>b.score-a.score||b.completed-a.completed||String(a.id).localeCompare(String(b.id)));
 const rank=roster.findIndex(p=>p.id===myId),leader=roster[0],gap=Math.max(0,(leader?.score||0)-score);
 const prev=useRef(-1),reduce=useReducedMotion();
 const climbed=prev.current>=0&&rank>=0&&rank<prev.current;
 useEffect(()=>{if(climbed&&!event)playBattleCue('climb');prev.current=rank},[rank,climbed,event]);
 return <section className="tb-rank" aria-label="リアルタイムランキング">
 <div className="tb-rank-head"><span><span className="tb-trophy"><Trophy size={19}/></span><span>LIVE RANKING <small>リアルタイム順位</small></span></span><span className="tb-rank-gap">{rank===0?<><Crown size={17}/> 首位をキープ</>:rank>=0?<><TrendingUp size={16}/> 首位まで {gap.toLocaleString()} pt</>:'接続中'}</span><span className={'tb-combo '+(combo>=3?'tb-hot':'')}><Zap size={17}/> {combo} COMBO</span></div>
 <div className="tb-players" style={{'--players':Math.max(1,roster.length)}}>{roster.map((p,i)=><motion.article layout={!reduce?'position':false} transition={{type:'spring',stiffness:380,damping:35}} key={p.id} className={'tb-player '+(p.id===myId?'tb-me ':'')+(i===0?'tb-first':'')}><div className="tb-player-line"><span className="tb-place">{String(i+1).padStart(2,'0')}</span><span className="tb-name">{p.id===myId?'あなた':p.name}</span>{i===0&&<Crown size={17} className="tb-crown"/>}</div><div className="tf-rank-score"><FriendAvatar id={p.avatar} className="tf-rank-avatar" decorative/><div><strong key={p.score}>{Number(p.score||0).toLocaleString()} <small>pt</small></strong><div className="tb-player-meta"><span>{p.completed||0}/{total}問</span><span>{p.finished?'終了':p.online===false?'再接続中':(p.combo||0)+' combo'}</span></div></div></div><div className="tb-track"><span style={{width:Math.min(100,(p.completed||0)/Math.max(1,total)*100)+'%'}}/></div></motion.article>)}</div>
 <div className="tb-event" aria-live="polite"><AnimatePresence mode="wait" initial={false}>{event?<motion.span initial={reduce?false:{opacity:0,y:7}} animate={{opacity:1,y:0}} exit={{opacity:0}} key={event.kind+'-'+completed+'-'+event.total} className={'tb-points tb-'+event.kind}>{event.kind==='reading'?<Mic size={15}/>:event.kind==='correct'?<Sparkles size={15}/>:<Target size={15}/>}<b>{event.total>=0?'+':''}{event.total.toLocaleString()} pt</b><small>{event.kind==='correct'?'基本 '+event.base+' · 速さ '+event.speed+' · コンボ '+event.streak:event.kind==='reading'?'音読一致率 '+event.accuracy+'%':'再挑戦で挽回しよう'}</small></motion.span>:<motion.span key="idle" initial={false}><Target size={14}/> 正確さ × スピード × コンボ</motion.span>}</AnimatePresence></div>
 </section>
}