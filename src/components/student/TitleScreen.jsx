"use client";
import React from 'react';
import FriendPicker from './FriendPicker';
import { Users, ArrowLeft, LogIn, PencilLine, Wifi } from 'lucide-react';

export default function TitleScreen({
  onSinglePlayer, onCreateRoom, joinPin, setJoinPin, onJoinRoom,
  connectionStatus, errorMessage, friend, onChooseFriend
}) {
  const connecting = connectionStatus === 'connecting';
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
          <div className="tf-title-picker"><FriendPicker value={friend} onChange={onChooseFriend} disabled={connecting}/></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-xl border border-[#dce0d4] bg-[#fffef8] p-5 space-y-3">
              <div className="w-11 h-11 flex items-center justify-center rounded-full bg-[#e2ebe1] text-[#456951]"><PencilLine size={22}/></div>
              <h2 className="font-semibold text-xl text-[#2e4435]">ルームを作る</h2>
              <p className="text-stone-500 text-sm min-h-[40px]">教材を選んで、ルーム番号を友達に伝えます。</p>
              <button type="button" onClick={onCreateRoom} disabled={connecting}
                className="tg-primary w-full rounded-xl py-3.5 font-semibold flex justify-center items-center gap-2">
                <Users size={18}/> ルームを作成
              </button>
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
              <button type="button" onClick={()=>onJoinRoom(joinPin)} disabled={connecting || !/^\d{6}$/.test(joinPin)}
                className="tg-primary w-full rounded-xl py-3.5 font-semibold flex items-center justify-center gap-2">
                <LogIn size={18}/> 参加する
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
