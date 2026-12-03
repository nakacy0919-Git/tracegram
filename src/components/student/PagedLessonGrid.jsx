"use client";
import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight} from 'lucide-react';
import {compactLessonGridSize} from '../../lib/lessonGridLayout.mjs';

export function lessonGridSize(width,height,minCardHeight=164){
  const columns=width>=1150?4:width>=800?3:width>=480?2:1;
  const rows=Math.max(1,Math.min(4,Math.floor((height+10)/(minCardHeight+10))));
  return {columns,rows,size:columns*rows};
}
export default function PagedLessonGrid({items,resetKey,label,renderItem,minCardHeight=164,compact=false}){
  const box=useRef(null);
  const [dimensions,setDimensions]=useState({columns:3,rows:2,size:6});
  const [index,setIndex]=useState(0);
  useLayoutEffect(()=>{
    const el=box.current;if(!el)return;
    const measure=()=>{const r=el.getBoundingClientRect();const next=compact?compactLessonGridSize(r.width,r.height,minCardHeight):lessonGridSize(r.width,r.height,minCardHeight);setDimensions(old=>old.size===next.size&&old.columns===next.columns&&old.rowHeight===next.rowHeight?old:next)};
    measure();const ro=new ResizeObserver(measure);ro.observe(el);return()=>ro.disconnect();
  },[minCardHeight,compact]);
  useEffect(()=>setIndex(0),[resetKey]);
  const pages=Math.max(1,Math.ceil(items.length/dimensions.size));
  const current=Math.min(index,pages-1);
  const start=current*dimensions.size;
  return <div className="tl-paged">
    <div ref={box} className={'tl-grid'+(compact?' tl-grid-compact':'')} role="group" aria-label={label} style={{'--tl-columns':dimensions.columns,'--tl-rows':dimensions.rows,...(compact?{'--tl-row-height':Math.max(minCardHeight,dimensions.rowHeight||minCardHeight)+'px'}:{})}}>
      {items.slice(start,start+dimensions.size).map((item,i)=>renderItem(item,start+i))}
      {!items.length&&<p className="tl-empty">該当する教材はありません。</p>}
    </div>
    <div className="tl-pagination" aria-label="教材ページ切り替え">
      <span className="tl-total">{items.length?start+1:0}–{Math.min(start+dimensions.size,items.length)} / {items.length}件</span>
      <button type="button" disabled={current===0} onClick={()=>setIndex(current-1)} aria-label="前のページ"><ChevronLeft size={20}/>前へ</button>
      <span aria-live="polite" className="tl-page-number">{current+1} / {pages}</span>
      <button type="button" disabled={current>=pages-1} onClick={()=>setIndex(current+1)} aria-label="次のページ">次へ<ChevronRight size={20}/></button>
    </div>
  </div>;
}
