"use client";
import React,{useState} from 'react';
import {FriendAvatar} from './FriendPicker';
import {FRIENDS,friendById} from '../../lib/tracegramFriends.mjs';
import { Users, ArrowLeft, LogIn, PencilLine, Wifi, ChevronLeft, ChevronRight, Check, Sparkles, MonitorPlay } from 'lucide-react';

export default function TitleScreen({
  onSinglePlayer, onCreateRoom, joinPin, setJoinPin, onJoinRoom,
  connectionStatus, errorMessage, friend, onChooseFriend
}) {
  const connecting = connectionStatus === 'connecting';
  const [intent,setIntent]=useState(null),[page,setPage]=useState(0),[selected,setSelected]=useState(null);
  const begin=(action)=>{setSelected(friendById(friend).id);setPage(Math.max(0,Math.floor(FRIENDS.findIndex(f=>f.id===friendById(friend).id)/10)));setIntent(action)};
  const confirm=()=>{if(!selected||connecting)return;onChooseFriend(selected);if(intent==='create')onCreateRoom();else if(/^\d{6}$/.test(joinPin))onJoinRoom(joinPin)};
  if(intent)return <main className="tg-workspace tg-fluid-screen tf-entry">
    <section className="tf-entry-panel">
      <header><button type="button" className="tf-entry-back" disabled={connecting} onClick={()=>setIntent(null)}><ArrowLeft size={18}/> 戻る</button><span><Sparkles size={18}/> TRACEGRAM FRIENDS</span><span className="tf-entry-room">{intent==='join'?'ROOM '+joinPin:'新規ルーム'}</span></header>
      <div className="tf-entry-heading"><h1>一緒に戦う相棒を選ぼう！</h1><p>好きなキャラクターを選んで、対戦に進もう。</p></div>
      <div className="tf-grid">{FRIENDS.slice(page*10,page*10+10).map(f=><button type="button" key={f.id} className="tf-option" aria-pressed={selected===f.id} disabled={connecting} onClick={()=>setSelected(f.id)}><FriendAvatar id={f.id} decorative/><strong>{f.name}</strong>{selected===f.id&&<span className="tf-check"><Check size={14}/></span>}</button>)}</div>
      <div className="tf-entry-pager"><button type="button" onClick={()=>setPage(p=>p-1)} disabled={page===0||connecting}><ChevronLeft size={18}/>前へ</button><span aria-live="polite">{page+1} / {Math.ceil(FRIENDS.length/10)}</span><button type="button" onClick={()=>setPage(p=>p+1)} disabled={page>=Math.ceil(FRIENDS.length/10)-1||connecting}>次へ<ChevronRight size={18}/></button></div>
      {errorMessage&&<p role="alert" className="tf-entry-error">{errorMessage}</p>}
      <footer><span><FriendAvatar id={selected} decorative/> <strong>{friendById(selected).name}</strong></span><button type="button" className="tf-entry-confirm" disabled={connecting||!selected} onClick={confirm}>{connecting?'接続確認中…':intent==='join'?'この相棒で参加する':'この相棒でルームを作成'}<ChevronRight size={20}/></button></footer>
    </section>
  </main>;
  return (
    <main className="tg-workspace tg-fluid-screen tl-secondary-screen tl-title">
      <div className="tl-secondary-wrap">
        <button type="button" onClick={onSinglePlayer}
          className="inline-flex items-center gap-1.5 text-[#506f5d] text-sm font-semibold mb-5 py-2">
          <ArrowLeft size={17}/> 学習ホーム
        </button>
        <section className="tg-paper tg-margin tg-holes rounded-[22px] py-7 px-6 pl-12 md:px-10 md:pl-16">
          <span className="tg-tag">GROUP TRACE</span>
          <h1 className="tg-serif font-bold text-[#304235] text-2xl md:text-4xl mt-2">友達といっしょに、なぞる。</h1>
          <p className="text-sm text-stone-600 mt-2 mb-3">同じ英文・同じ問題順で競争。2〜4人で遊べます。</p>
          <p className="tf-entry-teaser"><FriendAvatar id={friend} decorative/><span>30種類のTracegram Friendsから相棒を選んで参加できます。</span></p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-xl border border-[#dce0d4] bg-[#fffef8] p-5 space-y-3">
              <div className="w-11 h-11 flex items-center justify-center rounded-full bg-[#e2ebe1] text-[#456951]"><PencilLine size={22}/></div>
              <h2 className="font-semibold text-xl text-[#2e4435]">ルームを作る</h2>
              <p className="text-stone-500 text-sm">自分も参加して友達と対戦します。</p>
              <button type="button" onClick={()=>begin('create')} disabled={connecting}
                className="tg-primary w-full rounded-xl py-3.5 font-semibold flex justify-center items-center gap-2">
                <Users size={18}/> 相棒を選んで作成
              </button>
              <button type="button" onClick={()=>onCreateRoom('theater')} disabled={connecting} className="th-create"><MonitorPlay size={25}/><span><small>HOST THEATER</small><strong>実況・観戦ルームを作る</strong><span>先生は観戦専用・生徒2〜4人</span></span><ChevronRight size={20}/></button>
            </section>
            <section className="rounded-xl border border-[#dce0d4] bg-[#fffef8] p-5 space-y-3">
              <div className="w-11 h-11 flex items-center justify-center rounded-full bg-[#e2ebe1] text-[#456951]"><LogIn size={22}/></div>
              <h2 className="font-semibold text-xl text-[#2e4435]">ルームに入る</h2>
              <label className="block text-sm text-stone-500" htmlFor="battle-pin">6桁のルーム番号</label>
              <input id="battle-pin" inputMode="numeric" autoComplete="off"
                maxLength={6} pattern="[0-9]{6}"
                value={joinPin} onChange={e=>setJoinPin(e.target.value.replace(/\D/g,'').slice(0,6))}
                placeholder="123456"
                className="w-full rounded-xl border border-[#d7dcd0] bg-[#fcfaf4] text-center text-xl tracking-[.24em] font-semibold px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#749980]"/>
              <button type="button" onClick={()=>begin('join')} disabled={connecting || !/^\d{6}$/.test(joinPin)}
                className="tg-primary w-full rounded-xl py-3.5 font-semibold flex items-center justify-center gap-2">
                <LogIn size={18}/> 相棒を選んで参加
              </button>
            </section>
          </div>
          <p className="mt-3 text-sm text-[#406b63] flex gap-2 items-center"><Wifi size={18}/> 通常のHTTPS通信で接続します。別のiPad・PCからもルーム番号で参加できます（インターネット接続が必要）。</p>
          {connecting&&<p role="status" className="mt-2 text-sm font-semibold text-[#376b62]">接続確認中…</p>}
          {errorMessage && <p role="alert" className="bg-[#f7e6df] border border-[#e7c3b6] text-[#854a3d] p-3 rounded-xl mt-4 text-sm">{errorMessage}</p>}
        </section>
      </div>
    </main>
  );
}
