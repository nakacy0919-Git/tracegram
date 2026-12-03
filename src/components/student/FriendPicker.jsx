"use client";
import React,{useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,X,Sparkles,Check} from 'lucide-react';
import {FRIENDS,friendById,friendSrc} from '../../lib/tracegramFriends.mjs';

export function FriendAvatar({id,className='',decorative=false}){
 const friend=friendById(id);
 return <img src={friendSrc(friend.id)} alt={decorative?'':friend.name} draggable={false} className={'tf-avatar '+className} width={184} height={184}/>;
}
export default function FriendPicker({value,onChange,disabled=false}){
 const [open,setOpen]=useState(false),[page,setPage]=useState(0),ref=useRef(null);
 const selected=friendById(value);
 useEffect(()=>{if(open&&!ref.current.open)ref.current.showModal();else if(!open&&ref.current.open)ref.current.close()},[open]);
 function show(){setPage(Math.floor(FRIENDS.findIndex(f=>f.id===selected.id)/10));setOpen(true)}
 return <>
  <button type="button" className="tf-trigger" disabled={disabled} onClick={show}><FriendAvatar id={value} decorative/><span><small><Sparkles size={13}/> TRACEGRAM FRIENDS</small><strong>{selected.name}</strong><span>キャラクターを選ぶ</span></span><ChevronRight size={19}/></button>
  <dialog ref={ref} className="tf-dialog" onCancel={e=>{e.preventDefault();setOpen(false)}} aria-labelledby="tf-title">
   {open&&<div className="tf-dialog-inner"><header><div><span>TRACEGRAM FRIENDS</span><h2 id="tf-title">相棒を選ぼう！</h2><p>30種類のキャラクターから選べます。</p></div><button type="button" aria-label="閉じる" onClick={()=>setOpen(false)}><X size={24}/></button></header>
   <div className="tf-grid">{FRIENDS.slice(page*10,page*10+10).map(f=><button type="button" key={f.id} className="tf-option" aria-pressed={value===f.id} onClick={()=>{onChange?.(f.id);setOpen(false)}}><FriendAvatar id={f.id} decorative/><strong>{f.name}</strong>{value===f.id&&<span className="tf-check"><Check size={14}/></span>}</button>)}</div>
   <footer><button type="button" disabled={page===0} onClick={()=>setPage(p=>p-1)}><ChevronLeft size={20}/>前へ</button><span aria-live="polite">{page+1} / 3</span><button type="button" disabled={page===2} onClick={()=>setPage(p=>p+1)}>次へ<ChevronRight size={20}/></button></footer></div>}
  </dialog>
 </>;
}
