"use client";
import React,{useState,useEffect,useLayoutEffect,useRef,useMemo} from 'react';
import {ArrowLeft,ArrowRight,PencilLine,Highlighter,Eraser,Undo2,Trash2,Maximize,Minimize,Eye,EyeOff,ChevronLeft,ChevronRight,Save,Type,Volume2,VolumeX,Sparkles,Tag,Check,PanelLeftClose,PanelLeftOpen,Square,ArrowLeftRight} from 'lucide-react';
import {INK,SAMPLE_BOARD,blankBoard,range,applyMark,addArrow,sanitizeBoard,arrowPath,ROLE_LABEL,guideStage,markGuide,revealRelation,eraseAnnotations,labelPositions,relationLabelPosition,markGroups,bounds,snapGroup,addBox,arrowShape,fitFont,ARROW_TERMS,arrowOffset,arrowLabel,arrowNotePosition,setArrowNote,addEffect,eraseObjects,resizeSidebar,clampPan} from '../../lib/teachingBoard.mjs';
import './teaching-board.css';
import {playTeachingSound,stopTeachingSound,isTraceMuted,setTraceMuted,unlockTraceAudio} from '../../lib/traceAudio';
const STORE='tracegram_teaching_board_v1';
function load(key,n){try{return sanitizeBoard(JSON.parse(localStorage.getItem(STORE+':'+key)||'null'),n)}catch{return blankBoard()}}
const ink=id=>INK.find(c=>c.id===id)||INK[0];
export default function TeachingBoard({categories,onBack}){
 const [category,setCategory]=useState('demo'),[index,setIndex]=useState(0),[custom,setCustom]=useState(''),[editing,setEditing]=useState(false),[draft,setDraft]=useState(''),[tool,setTool]=useState('guide'),[color,setColor]=useState('yellow'),[labelsVisible,setLabelsVisible]=useState(true),[muted,setMuted]=useState(false),[sidebarWidth,setSidebarWidth]=useState(205),[section,setSection]=useState('draw'),[arrowHeight,setArrowHeight]=useState('medium'),[note,setNote]=useState('修飾関係'),[activeArrow,setActiveArrow]=useState(null),[effectMode,setEffectMode]=useState('pulse'),[pan,setPan]=useState(0),[arrowSide,setArrowSide]=useState('below'),[reverse,setReverse]=useState(false),[boxWidth,setBoxWidth]=useState(4),[pending,setPending]=useState([]),[selection,setSelection]=useState([]),[board,setBoard]=useState(blankBoard),[undo,setUndo]=useState([]),[focus,setFocus]=useState(false),[markGlow,setMarkGlow]=useState(false),[visible,setVisible]=useState(true),[translation,setTranslation]=useState(false),[full,setFull]=useState(false),[font,setFont]=useState(1),[geom,setGeom]=useState({rects:[],width:0,height:0}),[saved,setSaved]=useState(false);
 const root=useRef(null),paper=useRef(null),drag=useRef(null),wordsRef=useRef(null),touches=useRef(new Map()),panGesture=useRef(null),resizeDrag=useRef(null),actualPan=useRef(0),eraseHits=useRef(new Set()),lastErase=useRef(null),lastSidebar=useRef(205);
 useEffect(()=>{setMuted(isTraceMuted());return ()=>stopTeachingSound()},[]);
 function toggleSound(){const next=!isTraceMuted();setTraceMuted(next);setMuted(next);if(next)stopTeachingSound();else playTeachingSound('tap')}
 const sidebar=sidebarWidth>0;
 const maxArrowTop=Math.max(0,...board.arrows.filter(a=>a.side==='above').map((a,i)=>arrowOffset(a,i)+26));
 const maxArrowBottom=Math.max(0,...board.arrows.filter(a=>a.side!=='above').map((a,i)=>arrowOffset(a,i)+36));
 const reserveTop=Math.max(95,44+board.labels.length*32,maxArrowTop),reserveBottom=Math.max(100,maxArrowBottom);
 const lessons=useMemo(()=>categories.filter(c=>c.problems?.some(p=>p.tokens?.length)),[categories]);
 const course=lessons.find(c=>c.categoryId===category);
 const list=category==='demo'?[SAMPLE_BOARD]:category==='custom'?[{id:'custom:'+custom,tokens:custom.trim().split(/\s+/).filter(Boolean)}]:course?.problems.filter(p=>p.tokens?.length)||[SAMPLE_BOARD];
 const p=list[Math.min(index,list.length-1)]||SAMPLE_BOARD,tokens=p.tokens,key=category+':'+p.id;
 useEffect(()=>{setBoard(load(key,tokens.length));setUndo([]);setPending([]);setSelection([]);setFocus(false);setTranslation(false);setSaved(false);setColor('yellow');setPan(0);setActiveArrow(null);drag.current=null;touches.current.clear();panGesture.current=null},[key,tokens.length]);
 const measure=()=>{
 const el=paper.current,row=wordsRef.current;if(!el||!row)return;
 const available=Math.max(1,el.clientWidth-36),desired=112;
 row.style.fontSize=desired+'px';
 const natural=row.getBoundingClientRect().width;
 const fitted=fitFont(natural,available,desired)*font;
 row.style.fontSize=fitted+'px';
 const measured=row.getBoundingClientRect().width;
 if(measured>available)row.style.fontSize=(fitted*available/measured*.999)+'px';
 row.style.transform='none';
 el.style.setProperty('--tb-row-height',row.getBoundingClientRect().height+'px');
 const naturalRect=row.getBoundingClientRect(),paperRect=el.getBoundingClientRect();
 const shift=clampPan(pan,naturalRect.top-paperRect.top-el.clientTop,naturalRect.bottom-paperRect.top-el.clientTop,el.clientHeight,reserveTop,reserveBottom);
 actualPan.current=shift;row.style.transform='translateY('+shift+'px)';
 const base=el.getBoundingClientRect();
 const rects=Array.from(row.querySelectorAll('[data-tb-token]')).map(t=>{const r=t.getBoundingClientRect();return {left:r.left-base.left-el.clientLeft,right:r.right-base.left-el.clientLeft,top:r.top-base.top-el.clientTop,bottom:r.bottom-base.top-el.clientTop}});
 const next={rects,width:el.clientWidth,height:el.clientHeight};
 setGeom(old=>JSON.stringify(old)===JSON.stringify(next)?old:next);
 };
 useLayoutEffect(()=>{measure();const el=paper.current;if(!el)return;const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(measure):null;ro?.observe(el);window.addEventListener('resize',measure);let active=true;document.fonts?.ready.then(()=>{if(active)measure()});return()=>{active=false;ro?.disconnect();window.removeEventListener('resize',measure)}},[key,font,full,sidebarWidth,pan,reserveTop,reserveBottom,translation]);
 useEffect(()=>{const handler=()=>setFull(Boolean(document.fullscreenElement));document.addEventListener('fullscreenchange',handler);return()=>document.removeEventListener('fullscreenchange',handler)},[]);
 function persist(next){try{localStorage.setItem(STORE+':'+key,JSON.stringify(next));setSaved(true)}catch{setSaved(false)}}
 function commit(next){if(next===board)return;setUndo(u=>[...u,board].slice(-60));setBoard(next);persist(next)}
 function undoLast(){if(!undo.length)return;playTeachingSound('erase');const last=undo[undo.length-1];setBoard(last);setUndo(u=>u.slice(0,-1));persist(last);setPending([])}
 function chooseTool(t){playTeachingSound('tap');setTool(t);setPending([]);setSelection([]);if(t==='guide')setColor(guideStage(board)==='target'?'yellow':'blue')}
 function finishRange(indices){if(!indices.length)return;if(tool==='guide'){const stage=guideStage(board);const next=markGuide(board,indices,color);if(next===board)return;commit(next);setVisible(true);setLabelsVisible(true);playTeachingSound('label');if(stage==='target')setColor('blue');return}if(tool==='marker'){commit(applyMark(board,indices,color));setVisible(true);playTeachingSound('mark');return}if(tool==='box'){commit(addBox(board,indices,color,boxWidth));setVisible(true);playTeachingSound('mark');return}if(tool==='effect'){commit(addEffect(board,indices,color,effectMode));setVisible(true);playTeachingSound('glow');return}if(tool==='eraser'){const groups=markGroups(board.marks),hits=[];for(const [kind,items] of [['mark',groups],['box',board.boxes||[]],['effect',board.effects||[]],['label',board.labels||[]]])items.forEach((g,i)=>{if(g.indices.some(j=>indices.includes(j)))hits.push(kind+':'+i)});if(hits.length){commit(eraseObjects(board,hits));playTeachingSound('erase')}return}if(tool==='arrowLabel')return;const snapped=visible?snapGroup(board,indices):indices;if(!pending.length){setPending(snapped);playTeachingSound('anchor');return}if(pending.some(i=>snapped.includes(i))){setPending(snapped);playTeachingSound('anchor');return}commit(addArrow(board,reverse?snapped:pending,reverse?pending:snapped,color,arrowSide,arrowHeight));setActiveArrow(board.arrows.length);setVisible(true);playTeachingSound('arrow');setPending([])}
 function hit(x,y){const e=document.elementFromPoint(x,y)?.closest('[data-tb-token]');if(e&&paper.current?.contains(e))return Number(e.dataset.tbToken);const row=wordsRef.current?.getBoundingClientRect();if(!row||y<row.top||y>row.bottom||x<row.left-8||x>row.right+8)return null;let best=null,dist=Infinity;for(const t of wordsRef.current.querySelectorAll('[data-tb-token]')){const r=t.getBoundingClientRect(),d=Math.abs(x-(r.left+r.right)/2);if(d<dist){best=Number(t.dataset.tbToken);dist=d}}return best}
 function eraseAt(x,y){
 const nodes=document.elementsFromPoint(x,y);
 for(const node of nodes){const target=node.closest?.('[data-tb-erase]');if(target&&paper.current?.contains(target))eraseHits.current.add(target.dataset.tbErase)}
 const i=hit(x,y);if(i!==null){for(const [kind,items] of [['mark',markGroups(board.marks)],['box',board.boxes||[]],['effect',board.effects||[]]])items.forEach((g,j)=>{if(g.indices.includes(i))eraseHits.current.add(kind+':'+j)})}
 }
 function down(e){
 if(e.pointerType==='mouse'&&e.button!==0)return;
 if(e.pointerType==='touch'){touches.current.set(e.pointerId,e.clientY);if(touches.current.size>=2){const values=[...touches.current.values()];panGesture.current={start:(values[0]+values[1])/2,base:actualPan.current};drag.current=null;eraseHits.current.clear();setSelection([]);e.preventDefault();e.currentTarget.setPointerCapture?.(e.pointerId);return}}
 if(panGesture.current)return;
 if(tool==='arrowLabel'){const a=e.target.closest?.('[data-tb-arrow]');if(a){const i=Number(a.dataset.tbArrow);setActiveArrow(i);setNote(arrowLabel(board.arrows[i])||'修飾関係');playTeachingSound('tap');}return}
 const i=hit(e.clientX,e.clientY);if(i===null&&tool!=='eraser')return;
 e.preventDefault();unlockTraceAudio();drag.current={pointer:e.pointerId,start:i,last:i,erase:tool==='eraser'};e.currentTarget.setPointerCapture?.(e.pointerId);
 if(tool==='eraser'){eraseHits.current.clear();lastErase.current={x:e.clientX,y:e.clientY};eraseAt(e.clientX,e.clientY)}else setSelection([i]);
 }
 function move(e){
 if(touches.current.has(e.pointerId))touches.current.set(e.pointerId,e.clientY);
 if(panGesture.current){if(touches.current.size>=2){const ys=[...touches.current.values()];setPan(panGesture.current.base+(ys[0]+ys[1])/2-panGesture.current.start)}return}
 const d=drag.current;if(!d||d.pointer!==e.pointerId)return;
 if(d.erase){const old=lastErase.current||{x:e.clientX,y:e.clientY},dx=e.clientX-old.x,dy=e.clientY-old.y,n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/8));for(let k=1;k<=n;k++)eraseAt(old.x+dx*k/n,old.y+dy*k/n);lastErase.current={x:e.clientX,y:e.clientY};return}
 const i=hit(e.clientX,e.clientY);if(i!==null&&i!==d.last){d.last=i;setSelection(range(d.start,i))}
 }
 function end(e){
 touches.current.delete(e.pointerId);
 if(panGesture.current){if(!touches.current.size){panGesture.current=null;setPan(actualPan.current)}return}
 const d=drag.current;if(!d||d.pointer!==e.pointerId)return;drag.current=null;setSelection([]);
 if(d.erase){eraseAt(e.clientX,e.clientY);if(eraseHits.current.size){commit(eraseObjects(board,[...eraseHits.current]));playTeachingSound('erase');setActiveArrow(null)}eraseHits.current.clear()}else finishRange(range(d.start,d.last));
 }
 function cancel(e){touches.current.delete(e.pointerId);if(!touches.current.size)panGesture.current=null;if(drag.current?.pointer===e.pointerId){drag.current=null;eraseHits.current.clear();setSelection([])}}
 function resizeStart(e){e.preventDefault();resizeDrag.current={x:e.clientX,width:sidebarWidth};e.currentTarget.setPointerCapture?.(e.pointerId)}
 function resizeMove(e){const d=resizeDrag.current;if(!d)return;const max=Math.max(155,Math.min(460,(root.current?.clientWidth||900)*.43));const w=resizeSidebar(d.width,e.clientX-d.x,max);setSidebarWidth(w);if(w)lastSidebar.current=w}
 function toggleSidebar(){setSidebarWidth(w=>{if(w){lastSidebar.current=w;return 0}return lastSidebar.current||205});playTeachingSound('tap')}
 function applyNote(){const i=activeArrow??board.arrows.length-1;if(!board.arrows[i])return;commit(setArrowNote(board,i,note));playTeachingSound('label')}
 function changeHeight(h){setArrowHeight(h);const i=activeArrow??board.arrows.length-1;if(tool==='arrow'&&board.arrows[i])commit({...board,arrows:board.arrows.map((a,j)=>i===j?{...a,height:h}:a)});playTeachingSound('tap')}
 function clearBoard(){commit(blankBoard());setPending([]);setSelection([]);setActiveArrow(null);setFocus(false);setMarkGlow(false);playTeachingSound('erase')}
 function changeCategory(value){playTeachingSound('tap');setCategory(value);setIndex(0)}
 async function fullscreen(){try{if(document.fullscreenElement){await document.exitFullscreen();return}if(root.current?.requestFullscreen){await root.current.requestFullscreen();return}}catch{}setFull(v=>!v)}
 function close(){if(document.fullscreenElement===root.current)document.exitFullscreen?.().catch(()=>{});onBack()}
 function edit(){setDraft(category==='custom'?custom:tokens.join(' '));setEditing(true)}
 function useCustom(){const text=draft.trim().replace(/\s+/g,' ');if(!text)return;setCustom(text);changeCategory('custom');setEditing(false)}
 const stage=guideStage(board);
 function showRelation(){const next=revealRelation(board,'black',arrowHeight);if(next===board)return;commit(next);setColor('yellow');setVisible(true);setLabelsVisible(true);playTeachingSound('relation')}
 const instruction=tool==='effect'?'発光・点滅させる語句をなぞる':tool==='arrowLabel'?'矢印をタップして説明を選ぶ':tool==='box'?'1語または複数語をなぞって、四角で囲む':tool==='guide'?(stage==='target'?'① 修飾される語をなぞろう':stage==='modifier'?'② 修飾するまとまりをなぞろう':'③ 矢印を表示して修飾関係を伝えよう'):tool==='arrow'?(pending.length?'次に修飾先をなぞる／タップする':'始点の語句・色の帯を選ぶ → 終点を選ぶ') :tool==='eraser'?'消したい語句をなぞる・矢印をタップする':'色を選んで英文をなぞる';
 return <main ref={root} className={'tb-root'+(full?' tb-full':'')}>
  <div className="tb-lesson"><button type="button" onClick={close}><ArrowLeft size={18}/> ホーム</button><label><span>例文を選ぶ</span><select aria-label="文法教材" value={category} onChange={e=>changeCategory(e.target.value)}><option value="demo">関係詞のサンプル</option>{category==='custom'&&<option value="custom">自由入力の英文</option>}{lessons.map(c=><option key={c.categoryId} value={c.categoryId}>{c.title}</option>)}</select></label><button type="button" className="tb-nav" disabled={index===0} onClick={()=>setIndex(i=>i-1)} aria-label="前の例文"><ChevronLeft size={21}/></button><span className="tb-counter">{index+1} / {list.length}</span><button type="button" className="tb-nav" disabled={index+1>=list.length} onClick={()=>setIndex(i=>i+1)} aria-label="次の例文"><ChevronRight size={21}/></button><button type="button" onClick={edit}><PencilLine size={18}/> 自由入力</button><div className="tb-size"><Type size={17}/><button type="button" aria-label="文字を小さく" disabled={font<=.5} onClick={()=>setFont(f=>Math.max(.5,f-.125))}>−</button><button type="button" aria-label="文字を大きく" disabled={font>=1} onClick={()=>setFont(f=>Math.min(1,f+.125))}>＋</button></div><button type="button" onClick={fullscreen}>{full?<Minimize size={19}/>:<Maximize size={19}/>} 大画面</button></div>
  <div className="tb-workspace">
  <aside className={'tb-sidebar'+(sidebarWidth>=315?' tb-sidebar-wide':'')+(sidebar?'':' tb-sidebar-closed')} style={{width:sidebarWidth,flexBasis:sidebarWidth}} aria-label="解説ツール">
    <div className="tb-sidebar-heading">解説ツール</div>
    {sidebar&&<div className="tb-sidebar-scroll">
    {['draw','arrow','notes','view'].map(id=><section key={id} className="tb-accordion"><button type="button" className="tb-accordion-title" aria-expanded={section===id} onClick={()=>{setSection(v=>v===id?'':id);playTeachingSound('tap')}}>{{draw:'描画・マーカー',arrow:'矢印・方向',view:'表示・効果音',notes:'矢印の説明'}[id]} <span>{section===id?'−':'＋'}</span></button>
    {section===id&&<div className="tb-accordion-body">
    {id==='draw'&&<><button type="button" aria-pressed={tool==='guide'} onClick={()=>chooseTool('guide')}><Sparkles size={19}/> 修飾関係ガイド</button><button type="button" aria-pressed={tool==='marker'} onClick={()=>chooseTool('marker')}><Highlighter size={19}/> マーカー</button><button type="button" aria-pressed={tool==='box'} onClick={()=>chooseTool('box')}><Square size={19}/> 四角で囲む</button><div className="tb-box-width"><span>枠の太さ</span>{[2,4,6].map(w=><button key={w} type="button" aria-pressed={boxWidth===w} onClick={()=>{setBoxWidth(w);chooseTool('box')}}>{w}</button>)}</div></>}
    {id==='arrow'&&<><button type="button" aria-pressed={tool==='arrow'&&arrowSide==='below'} onClick={()=>{setArrowSide('below');chooseTool('arrow')}}>∪ 下から上向き</button><button type="button" aria-pressed={tool==='arrow'&&arrowSide==='above'} onClick={()=>{setArrowSide('above');chooseTool('arrow')}}>∩ 上から下向き</button><div className="tb-box-width"><span>高さ</span>{[['short','短'],['medium','中'],['long','長']].map(([h,t])=><button type="button" key={h} aria-pressed={arrowHeight===h} onClick={()=>changeHeight(h)}>{t}</button>)}</div><button type="button" aria-pressed={reverse} onClick={()=>{setReverse(v=>!v);playTeachingSound('tap')}}><ArrowLeftRight size={18}/> 接続方向を反転</button><button type="button" disabled={!board.arrows.length} onClick={()=>{commit({...board,arrows:board.arrows.map((a,i)=>i===board.arrows.length-1?{...a,from:a.to,to:a.from}:a)});playTeachingSound('arrow')}}>最後の矢印を反転</button></>}
    {id==='notes'&&<><button type="button" aria-pressed={tool==='arrowLabel'} onClick={()=>chooseTool('arrowLabel')}><Tag size={17}/> 矢印を選択</button><select aria-label="説明用語" value={ARROW_TERMS.includes(note)?note:''} onChange={e=>setNote(e.target.value)}><option value="">自由入力</option>{ARROW_TERMS.map(t=><option key={t}>{t}</option>)}</select><input aria-label="自由な説明" value={note} maxLength={60} onChange={e=>setNote(e.target.value)} placeholder="自由に説明を入力"/><button type="button" disabled={!board.arrows.length} onClick={applyNote}>説明を表示・更新</button><button type="button" disabled={!board.arrows.length} onClick={()=>{const i=activeArrow??board.arrows.length-1;commit(setArrowNote(board,i,''))}}>説明だけ消去</button></>}
    {id==='view'&&<><button type="button" aria-pressed={labelsVisible} onClick={()=>{playTeachingSound('tap');setLabelsVisible(v=>!v)}}><Tag size={17}/> 文法ラベル {labelsVisible?'ON':'OFF'}</button><button type="button" disabled={!p.modifiedIndices?.length} aria-pressed={focus} onClick={()=>{playTeachingSound('glow');setFocus(v=>!v)}}>✦ 注目語を発光</button><button type="button" aria-pressed={tool==='effect'&&effectMode==='glow'} onClick={()=>{setEffectMode('glow');chooseTool('effect')}}>✦ 語句を発光</button><button type="button" aria-pressed={tool==='effect'&&effectMode==='pulse'} onClick={()=>{setEffectMode('pulse');chooseTool('effect')}}>✧ 語句を点滅</button><button type="button" aria-pressed={markGlow} onClick={()=>{playTeachingSound('glow');setMarkGlow(v=>!v)}}>✦ マーカー発光</button><button type="button" disabled={!p.translation} aria-pressed={translation} onClick={()=>setTranslation(v=>!v)}>日本語訳 {translation?'非表示':'表示'}</button><button type="button" aria-pressed={!muted} onClick={toggleSound}>{muted?<VolumeX size={19}/>:<Volume2 size={19}/>} 音 {muted?'OFF':'ON'}</button></>}

    </div>}</section>)}
    <div className="tb-palette-title">使用する色</div><div className="tb-colors" role="group" aria-label="色">{INK.map(c=><button key={c.id} type="button" title={c.name} aria-label={c.name} aria-pressed={color===c.id} onClick={()=>{setColor(c.id);playTeachingSound('tap')}} style={{'--ink':c.mark,'--stroke':c.stroke}}/>)}</div>
    </div>}
    {sidebar&&<div className="tb-quick-edit"><button type="button" aria-pressed={tool==='eraser'} onClick={()=>chooseTool('eraser')}><Eraser size={19}/> 消しゴム</button><button type="button" disabled={!undo.length} onClick={undoLast}><Undo2 size={19}/> 元に戻す</button><button type="button" onClick={clearBoard}><Trash2 size={19}/> 全消去</button><button type="button" aria-pressed={visible} onClick={()=>{playTeachingSound('tap');setVisible(v=>!v)}}>{visible?<Eye size={18}/>:<EyeOff size={18}/>} 注釈表示</button><div className="tb-saved"><Save size={13}/> {saved?'保存済み':'端末に自動保存'}</div></div>}
  </aside>
  <div className="tb-resizer" role="separator" aria-label="サイドバー幅を調整" aria-orientation="vertical" aria-valuenow={sidebarWidth} tabIndex={0} onPointerDown={resizeStart} onPointerMove={resizeMove} onPointerUp={()=>{resizeDrag.current=null}} onPointerCancel={()=>{resizeDrag.current=null}} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setSidebarWidth(w=>resizeSidebar(w,e.key==='ArrowLeft'?-25:25,Math.min(460,(root.current?.clientWidth||900)*.43)))}}}><button type="button" aria-label={sidebar?'ツールを閉じる':'ツールを開く'} onPointerDown={e=>e.stopPropagation()} onClick={toggleSidebar}>{sidebar?<PanelLeftClose size={15}/>:<PanelLeftOpen size={15}/>}</button><span/></div>
  <section className="tb-board"><div className="tb-board-top"><span role="status">{instruction}</span><div className="tb-board-actions"><button type="button" disabled={!p.translation} aria-pressed={translation} onClick={()=>{setTranslation(v=>!v);playTeachingSound('tap')}}>日本語訳 {translation?'ON':'OFF'}</button><button type="button" title="英文を上へ" onClick={()=>setPan(actualPan.current-35)}>↑</button><button type="button" title="英文を下へ" onClick={()=>setPan(actualPan.current+35)}>↓</button><button type="button" onClick={()=>setPan(0)}>中央</button></div></div>{tool==='guide'&&<div className="tb-guide-steps" aria-label="修飾関係の説明手順">{[["target","修飾される語"],["modifier","修飾するまとまり"],["relation","修飾関係"]].map(([id,name],i)=><span key={id} className={stage===id?'is-current':(stage==='relation'&&i<2||stage==='modifier'&&i===0)?'is-done':''}>{(stage==='relation'&&i<2||stage==='modifier'&&i===0)?<Check size={15}/>:<b>{i+1}</b>}{name}</span>)}<button type="button" className="tb-reveal" disabled={stage!=='relation'} onClick={showRelation}><Sparkles size={18}/> 修飾関係を表示</button></div>}<div className="tb-paper-scroll"><div className="tb-paper" ref={paper} style={{'--tb-reserve':reserveTop+'px','--tb-bottom':reserveBottom+'px'}} onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={cancel} onLostPointerCapture={cancel}>
   <div ref={wordsRef} className="tb-words" lang="en">{tokens.map((word,i)=><button key={key+':'+i} type="button" data-tb-token={i} aria-label={word+' を選択'} aria-pressed={selection.includes(i)||pending.includes(i)} className="tb-word"  onClick={e=>{if(e.detail===0)finishRange([i])}}>{word}</button>)}</div>
   <svg className={'tb-fill-layer'+(tool==='eraser'?' tb-object-hit':'')} viewBox={'0 0 '+Math.max(1,geom.width)+' '+Math.max(1,geom.height)} aria-hidden="true">
     {visible&&markGroups(board.marks).map((g,i)=>{const r=bounds(g.indices,geom.rects);return r&&<rect key={i} data-tb-erase={'mark:'+i} {...r} rx="5" fill={ink(g.color).mark} className={markGlow?'tb-group-glow tb-effect-pulse':''} style={{'--glow':ink(g.color).mark}}/>})}
     {focus&&p.modifiedIndices?.length>0&&markGroups(Object.fromEntries(p.modifiedIndices.map(i=>[i,color]))).map((g,i)=>{const r=bounds(g.indices,geom.rects);return r&&<rect key={'focus'+i} {...r} rx="5" fill={ink(color).mark} className="tb-group-glow tb-effect-pulse" style={{'--glow':ink(color).stroke}}/>})}
     {visible&&(board.effects||[]).map((g,i)=>{const r=bounds(g.indices,geom.rects,3);return r&&<rect key={'effect'+i} data-tb-erase={'effect:'+i} {...r} rx="5" fill={ink(g.color).mark} stroke={ink(g.color).stroke} strokeWidth="2" className={'tb-group-glow '+(g.mode==='pulse'?'tb-effect-pulse':'tb-effect-steady')} style={{'--glow':ink(g.color).stroke}}/>})}
     {selection.length>0&&['guide','marker','effect'].includes(tool)&&(()=>{const r=bounds(selection,geom.rects);return r&&<rect {...r} rx="5" fill={ink(color).mark} opacity=".9"/>})()}
   </svg>
   <svg className="tb-arrows" viewBox={'0 0 '+Math.max(1,geom.width)+' '+Math.max(1,geom.height)} aria-label="囲みと修飾関係の矢印">
     {visible&&(board.boxes||[]).map((g,i)=>{const r=bounds(g.indices,geom.rects,3);return r&&<rect key={'box'+i} data-tb-erase={'box:'+i} className={tool==='eraser'?'tb-erase-stroke':''} {...r} rx="3" fill="none" stroke={ink(g.color).stroke} strokeWidth={g.width}/>})}
     {visible&&board.arrows.map((a,i)=>{const shape=arrowShape(a,geom.rects,geom.width,i);return shape&&<g key={i}><path d={shape.path} fill="none" stroke={ink(a.color).stroke} strokeWidth="6" strokeLinejoin="miter" strokeLinecap="butt"/><polygon points={shape.head} fill={ink(a.color).stroke}/>{['eraser','arrowLabel'].includes(tool)&&<path data-tb-erase={'arrow:'+i} data-tb-arrow={i} d={arrowPath(a,geom.rects,geom.width,i)} fill="none" stroke="transparent" strokeWidth="28" className="tb-arrow-hit"/>}</g>})}
     {(pending.length>0||selection.length>0&&['box','arrow','eraser'].includes(tool))&&(()=>{const r=bounds(selection.length?selection:pending,geom.rects,3);return r&&<rect {...r} rx="3" fill="none" stroke={ink(color).stroke} strokeWidth="2" strokeDasharray="6 4"/>})()}
   </svg>
   {visible&&labelsVisible&&<div className={'tb-label-overlay'+(tool==='eraser'||tool==='arrowLabel'?' tb-label-hit':'')} aria-label="文法ラベル">{labelPositions(board.labels||[],geom.rects,geom.width).map(l=><span key={key+':label:'+l.i+':'+l.indices.join('-')} data-tb-erase={'label:'+l.i} className="tb-grammar-label" style={{left:l.x,top:l.y,'--label-bg':ink(l.color).mark,'--label-ink':ink(l.color).stroke}}>{ROLE_LABEL[l.role]}</span>)}{board.arrows.map((a,i)=>{const label=arrowLabel(a),pos=label&&arrowNotePosition(a,geom.rects,geom.width,i);return pos&&<span key={key+':relation:'+i} data-tb-erase={'note:'+i} data-tb-arrow={i} className="tb-relation-label tb-arrow-note" style={{left:pos.x,top:pos.y}}>{label}</span>})}</div>}
  </div></div>
  {translation&&p.translation&&<p className="tb-translation">{p.translation}</p>}</section>
  </div>
  {editing&&<div className="tb-edit-overlay" role="dialog" aria-modal="true" aria-label="英文を入力"><div><h2>英文を自由に入力</h2><textarea autoFocus value={draft} onChange={e=>setDraft(e.target.value)} rows={5}/><footer><button type="button" onClick={()=>setEditing(false)}>キャンセル</button><button type="button" disabled={!draft.trim()} onClick={useCustom}>ボードに表示 <ArrowRight size={17}/></button></footer></div></div>}
 </main>
}
