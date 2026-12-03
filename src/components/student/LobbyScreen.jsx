"use client";
import React from 'react';
import FriendPicker,{FriendAvatar} from './FriendPicker';
import { ArrowLeft, Users, UserPlus, Play, Copy, Wifi, Swords, MonitorPlay } from 'lucide-react';

export default function LobbyScreen({roomId,playersData,myPeerId,isHost,onExit,onStartBattle,onChooseLesson,preparing,errorMessage,battleSetup,friend,onChooseFriend,isTheater=false}) {
  const players=Object.values(playersData||{}).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  const online=players.filter(p=>p.online!==false);
  const ready=online.length>=2&&!!battleSetup&&!preparing;
  const [copied,setCopied]=React.useState(false);
  async function copyInvite(){try{await navigator.clipboard.writeText(window.location.origin+'/?room='+roomId);setCopied(true)}catch{setCopied(false)}}
  return <main className="tg-workspace tg-fluid-screen tl-secondary-screen tl-lobby">
    <div className="tl-secondary-wrap">
      <button type="button" onClick={onExit}
        className="inline-flex gap-2 items-center text-[#516e5e] text-sm font-semibold mb-5 py-2">
        <ArrowLeft size={18}/> 学習ホームへ
      </button>
      <section className="tg-paper tg-margin tg-holes rounded-[22px] p-5 pl-12 md:p-10 md:pl-16 tf-lobby">
        <span className="tg-tag">{isTheater?'HOST THEATER':'GROUP NOTE'}</span>
        <h1 className="tg-serif text-2xl md:text-3xl font-bold text-[#2e4637] mt-2">{isTheater?'実況・観戦ルーム':'対戦ルーム'}</h1>
        <div className="tf-room-row"><div className="bg-[#edf2e7] border border-[#d2dfd0] rounded-xl p-3 text-center tf-room-code">
          <p className="tg-tag mb-1">ROOM CODE</p>
          <p className="font-mono font-bold tracking-[.15em] text-3xl md:text-5xl text-[#315a41] tabular-nums">{roomId||'------'}</p>
          <p className="text-xs text-stone-500 mt-2">別のiPad・PCで最新版のTracegramを開き、この番号で参加</p><button type="button" onClick={copyInvite} className="tg-pill inline-flex gap-2 items-center mt-2"><Copy size={16}/>{copied?'招待リンクをコピー済み':'招待リンクをコピー'}</button>
        </div>{isTheater&&isHost?<div className="th-host-badge"><MonitorPlay size={32}/><div><strong>実況ホスト</strong><p>順位に参加せず、全員の戦況を投影します。</p></div></div>:<FriendPicker value={friend} onChange={onChooseFriend} disabled={preparing}/>}</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 tf-lobby-players">
          {Array.from({length:4},(_,i)=>{
            const person=players[i];
            return <div key={person?.id||i} className={`min-h-[110px] border rounded-xl p-3 flex flex-col justify-center items-center gap-2 text-center ${person?'border-[#b8cfb8] bg-[#f5f8f0]':'border-dashed border-[#d9dbd0] bg-white/50'}`}>
              {person?<FriendAvatar id={person.avatar} className="tf-lobby-avatar"/>:<UserPlus size={28} className="text-stone-300"/>}
              <span className="text-sm font-semibold text-[#3b513e] break-all line-clamp-2">{person?((person.id===myPeerId?'あなた':person.name)+(person.online===false?'（再接続中）':'')):'参加待ち'}</span>
            </div>;
          })}
        </div>
        <p className="mt-3 text-sm text-[#376b62] flex gap-2 items-center"><Wifi size={17}/> 接続中：{online.length}/4人 {preparing?'・全端末の教材確認中':''}</p>
        {battleSetup&&isHost&&<p className="mt-2 text-sm font-bold text-[#395a73]"><Swords size={16} className="inline"/> {battleSetup.subCategory.title} · {battleSetup.questionCount==='all'?'全問':battleSetup.questionCount+'問'}</p>}
        {errorMessage&&<p role="alert" className="mt-2 text-sm text-[#9e4d38]">{errorMessage}</p>}
        {isHost&&<button type="button" disabled={preparing} onClick={onChooseLesson} className="tg-outline rounded-xl px-4 py-2 mt-3">対戦教材を選び直す</button>}
        {isHost?(
          <button type="button" disabled={!ready} onClick={onStartBattle}
            className="tg-primary rounded-xl w-full mt-7 py-4 px-6 font-semibold flex items-center justify-center gap-2">
            <Play size={19} fill="currentColor"/>{preparing?'全端末の準備を確認中…':ready?(isTheater?'対戦開始・実況画面へ':'同じ問題で対戦開始'):'参加者・教材の準備待ち'}
          </button>
        ):<p className="text-center text-stone-500 text-sm font-semibold pt-7">ホストが開始するまでお待ちください。</p>}
      </section>
    </div>
  </main>;
}
