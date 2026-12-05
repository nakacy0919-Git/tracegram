"use client";
import React,{useState,useEffect,useLayoutEffect,useRef,useMemo} from 'react';
import {ArrowLeft,ArrowRight,PencilLine,Highlighter,Eraser,Undo2,Trash2,Maximize,Minimize,Eye,EyeOff,ChevronLeft,ChevronRight,Save,Type,Volume2,VolumeX,Sparkles,Tag,Check,PanelLeftClose,PanelLeftOpen,Square,ArrowLeftRight} from 'lucide-react';
import {INK,SAMPLE_BOARD,blankBoard,range,applyMark,addArrow,sanitizeBoard,arrowPath,ROLE_LABEL,guideStage,markGuide,revealRelation,eraseAnnotations,labelPositions,relationLabelPosition,markGroups,bounds,snapGroup,addBox,arrowShape,fitFont} from '../../lib/teachingBoard.mjs';
import './teaching-board.css';
import {playTeachingSound,stopTeachingSound,isTraceMuted,setTraceMuted,unlockTraceAudio} from '../../lib/traceAudio';
const STORE='tracegram_teaching_board_v1';
function load(key,n){try{return sanitizeBoard(JSON.parse(localStorage.getItem(STORE+':'+key)||'null'),n)}catch{return blankBoard()}}
const ink=id=>INK.find(c=>c.id===id)||INK[0];
export default function TeachingBoard({categories,onBack}){
 const [category,setCategory]=useState('demo'),[index,setIndex]=useState(0),[custom,setCustom]=useState(''),[editing,setEditing]=useState(false),[draft,setDraft]=useState(''),[tool,setTool]=useState('guide'),[color,setColor]=useState('yellow'),[labelsVisible,setLabelsVisible]=useState(true),[muted,setMuted]=useState(false),[sidebar,setSidebar]=useState(true),[section,setSection]=useState('draw'),[arrowSide,setArrowSide]=useState('below'),[reverse,setReverse]=useState(false),[boxWidth,setBoxWidth]=useState(4),[pending,setPending]=useState([]),[selection,setSelection]=useState([]),[board,setBoard]=useState(blankBoard),[undo,setUndo]=useState([]),[focus,setFocus]=useState(false),[markGlow,setMarkGlow]=useState(false),[visible,setVisible]=useState(true),[translation,setTranslation]=useState(false),[full,setFull]=useState(false),[font,setFont]=useState(1),[geom,setGeom]=useState({rects:[],width:0,height:0}),[saved,setSaved]=useState(false);
 const root=useRef(null),paper=useRef(null),drag=useRef(null),wordsRef=useRef(null);
 useEffect(()=>{setMuted(isTraceMuted());return ()=>stopTeachingSound()},[]);
 function toggleSound(){const next=!isTraceMuted();setTraceMuted(next);setMuted(next);if(next)stopTeachingSound();else playTeachingSound('tap')}
 const lessons=useMemo(()=>categories.filter(c=>c.problems?.some(p=>p.tokens?.length)),[categories]);
 const course=lessons.find(c=>c.categoryId===category);
 const list=category==='demo'?[SAMPLE_BOARD]:category==='custom'?[{id:'custom:'+custom,tokens:custom.trim().split(/\s+/).filter(Boolean)}]:course?.problems.filter(p=>p.tokens?.length)||[SAMPLE_BOARD];
 const p=list[Math.min(index,list.length-1)]||SAMPLE_BOARD,tokens=p.tokens,key=category+':'+p.id;
 useEffect(()=>{setBoard(load(key,tokens.length));setUndo([]);setPending([]);setSelection([]);setFocus(false);setTranslation(false);setSaved(false);setColor('yellow');drag.current=null},[key,tokens.length]);
 const measure=()=>{
 const el=paper.current,row=wordsRef.current;if(!el||!row)return;
 const available=Math.max(1,el.clientWidth-36),desired=112;
 row.style.fontSize=desired+'px';
 const natural=row.getBoundingClientRect().width;
 const fitted=fitFont(natural,available,desired)*font;
 row.style.fontSize=fitted+'px';
 const measured=row.getBoundingClientRect().width;
 if(measured>available)row.style.fontSize=(fitted*available/measured*.999)+'px';
 el.style.setProperty('--tb-row-height',row.getBoundingClientRect().height+'px');
 const base=el.getBoundingClientRect();
 const rects=Array.from(row.querySelectorAll('[data-tb-token]')).map(t=>{const r=t.getBoundingClientRect();return {left:r.left-base.left-el.clientLeft,right:r.right-base.left-el.clientLeft,top:r.top-base.top-el.clientTop,bottom:r.bottom-base.top-el.clientTop}});
 const next={rects,width:el.clientWidth,height:el.clientHeight};
 setGeom(old=>JSON.stringify(old)===JSON.stringify(next)?old:next);
 };
 useLayoutEffect(()=>{measure();const el=paper.current;if(!el)return;const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(measure):null;ro?.observe(el);window.addEventListener('resize',measure);let active=true;document.fonts?.ready.then(()=>{if(active)measure()});return()=>{active=false;ro?.disconnect();window.removeEventListener('resize',measure)}},[key,font,full,sidebar,board.labels.length]);
 useEffect(()=>{const handler=()=>setFull(Boolean(document.fullscreenElement));document.addEventListener('fullscreenchange',handler);return()=>document.removeEventListener('fullscreenchange',handler)},[]);
 function persist(next){try{localStorage.setItem(STORE+':'+key,JSON.stringify(next));setSaved(true)}catch{setSaved(false)}}
 function commit(next){if(next===board)return;setUndo(u=>[...u,board].slice(-60));setBoard(next);persist(next)}
 function undoLast(){if(!undo.length)return;playTeachingSound('erase');const last=undo[undo.length-1];setBoard(last);setUndo(u=>u.slice(0,-1));persist(last);setPending([])}
 function chooseTool(t){playTeachingSound('tap');setTool(t);setPending([]);setSelection([]);if(t==='guide')setColor(guideStage(board)==='target'?'yellow':'blue')}
 function finishRange(indices){if(!indices.length)return;if(tool==='guide'){const stage=guideStage(board);const next=markGuide(board,indices,color);if(next===board)return;commit(next);setVisible(true);setLabelsVisible(true);playTeachingSound('label');if(stage==='target')setColor('blue');return}if(tool==='marker'){commit(applyMark(board,indices,color));setVisible(true);playTeachingSound('mark');return}if(tool==='box'){commit(addBox(board,indices,color,boxWidth));setVisible(true);playTeachingSound('mark');return}if(tool==='eraser'){playTeachingSound('erase');commit(eraseAnnotations(board,indices));return}const snapped=visible?snapGroup(board,indices):indices;if(!pending.length){setPending(snapped);playTeachingSound('anchor');return}if(pending.some(i=>snapped.includes(i))){setPending(snapped);playTeachingSound('anchor');return}commit(addArrow(board,reverse?snapped:pending,reverse?pending:snapped,color,arrowSide));setVisible(true);playTeachingSound('arrow');setPending([])}
 function hit(x,y){const e=document.elementFromPoint(x,y)?.closest('[data-tb-token]');if(e&&paper.current?.contains(e))return Number(e.dataset.tbToken);const row=wordsRef.current?.getBoundingClientRect();if(!row||y<row.top||y>row.bottom||x<row.left-8||x>row.right+8)return null;let best=null,dist=Infinity;for(const t of wordsRef.current.querySelectorAll('[data-tb-token]')){const r=t.getBoundingClientRect(),d=Math.abs(x-(r.left+r.right)/2);if(d<dist){best=Number(t.dataset.tbToken);dist=d}}return best}
 function down(e,i){if(e.pointerType==='mouse'&&e.button!==0)return;e.preventDefault();unlockTraceAudio();drag.current={pointer:e.pointerId,start:i,last:i};setSelection([i]);e.currentTarget.setPointerCapture?.(e.pointerId)}
 function move(e){const d=drag.current;if(!d||d.pointer!==e.pointerId)return;const i=hit(e.clientX,e.clientY);if(i!==null&&i!==d.last){d.last=i;setSelection(range(d.start,i))}}
 function end(e){const d=drag.current;if(!d||d.pointer!==e.pointerId)return;drag.current=null;setSelection([]);finishRange(range(d.start,d.last))}
 function cancel(){drag.current=null;setSelection([])}
 function changeCategory(value){playTeachingSound('tap');setCategory(value);setIndex(0)}
 async function fullscreen(){try{if(document.fullscreenElement){await document.exitFullscreen();return}if(root.current?.requestFullscreen){await root.current.requestFullscreen();return}}catch{}setFull(v=>!v)}
 function close(){if(document.fullscreenElement===root.current)document.exitFullscreen?.().catch(()=>{});onBack()}
 function edit(){setDraft(category==='custom'?custom:tokens.join(' '));setEditing(true)}
 function useCustom(){const text=draft.trim().replace(/\s+/g,' ');if(!text)return;setCustom(text);changeCategory('custom');setEditing(false)}
 const stage=guideStage(board);
 function showRelation(){const next=revealRelation(board,'black');if(next===board)return;commit(next);setColor('yellow');setVisible(true);setLabelsVisible(true);playTeachingSound('relation')}
 const instruction=tool==='box'?'1語または複数語をなぞって、四角で囲む':tool==='guide'?(stage==='target'?'① 修飾される語をなぞろう':stage==='modifier'?'② 修飾するまとまりをなぞろう':'③ 矢印を表示して修飾関係を伝えよう'):tool==='arrow'?(pending.length?'次に修飾先をなぞる／タップする':'始点の語句・色の帯を選ぶ → 終点を選ぶ') :tool==='eraser'?'消したい語句をなぞる・矢印をタップする':'色を選んで英文をなぞる';
 return <main ref={root} className={'tb-root'+(full?' tb-full':'')}>
  <div className="tb-lesson"><button type="button" onClick={close}><ArrowLeft size={18}/> ホーム</button><label><span>例文を選ぶ</span><select aria-label="文法教材" value={category} onChange={e=>changeCategory(e.target.value)}><option value="demo">関係詞のサンプル</option>{category==='custom'&&<option value="custom">自由入力の英文</option>}{lessons.map(c=><option key={c.categoryId} value={c.categoryId}>{c.title}</option>)}</select></label><button type="button" className="tb-nav" disabled={index===0} onClick={()=>setIndex(i=>i-1)} aria-label="前の例文"><ChevronLeft size={21}/></button><span className="tb-counter">{index+1} / {list.length}</span><button type="button" className="tb-nav" disabled={index+1>=list.length} onClick={()=>setIndex(i=>i+1)} aria-label="次の例文"><ChevronRight size={21}/></button><button type="button" onClick={edit}><PencilLine size={18}/> 自由入力</button><div className="tb-size"><Type size={17}/><button type="button" aria-label="文字を小さく" disabled={font<=.5} onClick={()=>setFont(f=>Math.max(.5,f-.125))}>−</button><button type="button" aria-label="文字を大きく" disabled={font>=1} onClick={()=>setFont(f=>Math.min(1,f+.125))}>＋</button></div><button type="button" onClick={fullscreen}>{full?<Minimize size={19}/>:<Maximize size={19}/>} 大画面</button></div>
  <div className="tb-workspace">
  <aside className={'tb-sidebar'+(sidebar?'':' tb-sidebar-closed')} aria-label="解説ツール">
    <button type="button" className="tb-sidebar-toggle" onClick={()=>{setSidebar(v=>!v);playTeachingSound('tap')}} aria-expanded={sidebar} aria-label={sidebar?'ツールを閉じる':'ツールを開く'}>{sidebar?<PanelLeftClose size={20}/>:<PanelLeftOpen size={20}/>} {sidebar&&'ツールを閉じる'}</button>
    {sidebar&&<div className="tb-sidebar-scroll">
    {['draw','arrow','view','edit'].map(id=><section key={id} className="tb-accordion"><button type="button" className="tb-accordion-title" aria-expanded={section===id} onClick={()=>{setSection(v=>v===id?'':id);playTeachingSound('tap')}}>{{draw:'描画・マーカー',arrow:'矢印・方向',view:'表示・効果音',edit:'編集'}[id]} <span>{section===id?'−':'＋'}</span></button>
    {section===id&&<div className="tb-accordion-body">
    {id==='draw'&&<><button type="button" aria-pressed={tool==='guide'} onClick={()=>chooseTool('guide')}><Sparkles size={19}/> 修飾関係ガイド</button><button type="button" aria-pressed={tool==='marker'} onClick={()=>chooseTool('marker')}><Highlighter size={19}/> マーカー</button><button type="button" aria-pressed={tool==='box'} onClick={()=>chooseTool('box')}><Square size={19}/> 四角で囲む</button><div className="tb-box-width"><span>枠の太さ</span>{[2,4,6].map(w=><button key={w} type="button" aria-pressed={boxWidth===w} onClick={()=>{setBoxWidth(w);chooseTool('box')}}>{w}</button>)}</div></>}
    {id==='arrow'&&<><button type="button" aria-pressed={tool==='arrow'&&arrowSide==='below'} onClick={()=>{setArrowSide('below');chooseTool('arrow')}}>∪ 下から上向き</button><button type="button" aria-pressed={tool==='arrow'&&arrowSide==='above'} onClick={()=>{setArrowSide('above');chooseTool('arrow')}}>∩ 上から下向き</button><button type="button" aria-pressed={reverse} onClick={()=>{setReverse(v=>!v);playTeachingSound('tap')}}><ArrowLeftRight size={18}/> 接続方向を反転</button><button type="button" disabled={!board.arrows.length} onClick={()=>{commit({...board,arrows:board.arrows.map((a,i)=>i===board.arrows.length-1?{...a,from:a.to,to:a.from}:a)});playTeachingSound('arrow')}}>最後の矢印を反転</button></>}
    {id==='view'&&<><button type="button" aria-pressed={labelsVisible} onClick={()=>{playTeachingSound('tap');setLabelsVisible(v=>!v)}}><Tag size={17}/> 文法ラベル {labelsVisible?'ON':'OFF'}</button><button type="button" disabled={!p.modifiedIndices?.length} aria-pressed={focus} onClick={()=>{playTeachingSound('glow');setFocus(v=>!v)}}>✦ 注目語を発光</button><button type="button" aria-pressed={markGlow} onClick={()=>{playTeachingSound('glow');setMarkGlow(v=>!v)}}>✦ マーカー発光</button><button type="button" disabled={!p.translation} aria-pressed={translation} onClick={()=>setTranslation(v=>!v)}>日本語訳 {translation?'非表示':'表示'}</button><button type="button" aria-pressed={!muted} onClick={toggleSound}>{muted?<VolumeX size={19}/>:<Volume2 size={19}/>} 音 {muted?'OFF':'ON'}</button></>}
    {id==='edit'&&<><button type="button" aria-pressed={tool==='eraser'} onClick={()=>chooseTool('eraser')}><Eraser size={18}/> 消しゴム</button><button type="button" disabled={!undo.length} onClick={undoLast}><Undo2 size={19}/> 元に戻す</button><button type="button" onClick={()=>{playTeachingSound('erase');commit(blankBoard());setPending([])}}><Trash2 size={18}/> 全消去</button><button type="button" aria-pressed={visible} onClick={()=>{playTeachingSound('tap');setVisible(v=>!v)}}>{visible?<Eye size={18}/>:<EyeOff size={18}/>} 注釈表示</button></>}
    </div>}</section>)}
    <div className="tb-palette-title">使用する色</div><div className="tb-colors" role="group" aria-label="色">{INK.map(c=><button key={c.id} type="button" title={c.name} aria-label={c.name} aria-pressed={color===c.id} onClick={()=>{setColor(c.id);playTeachingSound('tap')}} style={{'--ink':c.mark,'--stroke':c.stroke}}/>)}</div>
    <div className="tb-saved"><Save size={14}/> {saved?'端末に保存済み':'注釈は端末に自動保存'}</div>
    </div>}
  </aside>
  <section className="tb-board"><div className="tb-board-top"><span role="status">{instruction}</span></div>{tool==='guide'&&<div className="tb-guide-steps" aria-label="修飾関係の説明手順">{[["target","修飾される語"],["modifier","修飾するまとまり"],["relation","修飾関係"]].map(([id,name],i)=><span key={id} className={stage===id?'is-current':(stage==='relation'&&i<2||stage==='modifier'&&i===0)?'is-done':''}>{(stage==='relation'&&i<2||stage==='modifier'&&i===0)?<Check size={15}/>:<b>{i+1}</b>}{name}</span>)}<button type="button" className="tb-reveal" disabled={stage!=='relation'} onClick={showRelation}><Sparkles size={18}/> 修飾関係を表示</button></div>}<div className="tb-paper-scroll"><div className="tb-paper" ref={paper} style={{'--tb-reserve':Math.max(136,44+board.labels.length*32)+'px'}} onPointerMove={move} onPointerUp={end} onPointerCancel={cancel} onLostPointerCapture={cancel}>
   <div ref={wordsRef} className="tb-words" lang="en">{tokens.map((word,i)=><button key={key+':'+i} type="button" data-tb-token={i} aria-label={word+' を選択'} aria-pressed={selection.includes(i)||pending.includes(i)} className="tb-word" onPointerDown={e=>down(e,i)} onClick={e=>{if(e.detail===0)finishRange([i])}}>{word}</button>)}</div>
   <svg className="tb-fill-layer" viewBox={'0 0 '+Math.max(1,geom.width)+' '+Math.max(1,geom.height)} aria-hidden="true">
     {visible&&markGroups(board.marks).map((g,i)=>{const r=bounds(g.indices,geom.rects);return r&&<rect key={i} {...r} rx="5" fill={ink(g.color).mark} className={markGlow?'tb-group-glow':''} style={{'--glow':ink(g.color).mark}}/>})}
     {focus&&p.modifiedIndices?.length>0&&markGroups(Object.fromEntries(p.modifiedIndices.map(i=>[i,color]))).map((g,i)=>{const r=bounds(g.indices,geom.rects);return r&&<rect key={'focus'+i} {...r} rx="5" fill={ink(color).mark} className="tb-group-glow" style={{'--glow':ink(color).mark}}/>})}
     {selection.length>0&&['guide','marker'].includes(tool)&&(()=>{const r=bounds(selection,geom.rects);return r&&<rect {...r} rx="5" fill={ink(color).mark} opacity=".9"/>})()}
   </svg>
   <svg className="tb-arrows" viewBox={'0 0 '+Math.max(1,geom.width)+' '+Math.max(1,geom.height)} aria-label="囲みと修飾関係の矢印">
     {visible&&(board.boxes||[]).map((g,i)=>{const r=bounds(g.indices,geom.rects,3);return r&&<rect key={'box'+i} {...r} rx="3" fill="none" stroke={ink(g.color).stroke} strokeWidth={g.width}/>})}
     {visible&&board.arrows.map((a,i)=>{const shape=arrowShape(a,geom.rects,geom.width,i);return shape&&<g key={i}><path d={shape.path} fill="none" stroke={ink(a.color).stroke} strokeWidth="6" strokeLinejoin="miter" strokeLinecap="butt"/><polygon points={shape.head} fill={ink(a.color).stroke}/>{tool==='eraser'&&<path d={arrowPath(a,geom.rects,geom.width,i)} fill="none" stroke="transparent" strokeWidth="24" className="tb-arrow-hit" onPointerDown={e=>{e.stopPropagation();playTeachingSound('erase');commit({...board,arrows:board.arrows.filter((_,j)=>j!==i)})}}/>}</g>})}
     {(pending.length>0||selection.length>0&&['box','arrow','eraser'].includes(tool))&&(()=>{const r=bounds(selection.length?selection:pending,geom.rects,3);return r&&<rect {...r} rx="3" fill="none" stroke={ink(color).stroke} strokeWidth="2" strokeDasharray="6 4"/>})()}
   </svg>
   {visible&&labelsVisible&&<div className="tb-label-overlay" aria-label="文法ラベル">{labelPositions(board.labels||[],geom.rects,geom.width).map(l=><span key={key+':label:'+l.i+':'+l.indices.join('-')} className="tb-grammar-label" style={{left:l.x,top:l.y,'--label-bg':ink(l.color).mark,'--label-ink':ink(l.color).stroke}}>{ROLE_LABEL[l.role]}</span>)}{board.arrows.map((a,i)=>{const pos=a.relation&&relationLabelPosition(a,geom.rects,geom.width,i);return pos&&<span key={key+':relation:'+i} className="tb-relation-label" style={{left:pos.x,top:pos.y}}>修飾関係</span>})}</div>}
  </div></div>
  {translation&&p.translation&&<p className="tb-translation">{p.translation}</p>}</section>
  </div>
  {editing&&<div className="tb-edit-overlay" role="dialog" aria-modal="true" aria-label="英文を入力"><div><h2>英文を自由に入力</h2><textarea autoFocus value={draft} onChange={e=>setDraft(e.target.value)} rows={5}/><footer><button type="button" onClick={()=>setEditing(false)}>キャンセル</button><button type="button" disabled={!draft.trim()} onClick={useCustom}>ボードに表示 <ArrowRight size={17}/></button></footer></div></div>}
 </main>
}
