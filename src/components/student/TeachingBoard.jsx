"use client";
import React,{useState,useEffect,useLayoutEffect,useRef,useMemo} from 'react';
import {ArrowLeft,ArrowRight,PencilLine,Highlighter,Eraser,Undo2,Trash2,Maximize,Minimize,Eye,EyeOff,ChevronLeft,ChevronRight,Save,Type,Volume2,VolumeX,Sparkles,Tag,Check,PanelLeftClose,PanelLeftOpen,Square,ArrowLeftRight,BookOpen,Search,X,Minus,Plus,Orbit,Mic,ExternalLink} from 'lucide-react';
import {INK,SAMPLE_BOARD,blankBoard,range,applyMark,addArrow,sanitizeBoard,arrowPath,ROLE_LABEL,guideStage,markGuide,revealRelation,eraseAnnotations,labelPositions,relationLabelPosition,markGroups,bounds,snapGroup,addBox,arrowShape,fitFont,ARROW_TERMS,arrowOffset,arrowLabel,arrowNotePosition,setArrowNote,addEffect,eraseObjects,resizeSidebar,clampPan,vocabularyWord,vocabularyUrl,translationTop,arrowVertices,annotationSpace,annotationNotes} from '../../lib/teachingBoard.mjs';
import './teaching-board.css';
import {unitTitle} from '../../lib/unitNumbers.mjs';
import TeachingExamplePicker from './TeachingExamplePicker';
import {CanvasObjectTools,GrammarRoleTools,CanvasSettings} from './TeachingCanvasControls';
import {GRAMMAR_ROLES,BOARD_FONTS,defaultCanvasSettings,sanitizeCanvasSettings,addRole,rolePlacements,roleReserve,markedEffectRanges,moveTransform,transformObject,strokePoints,layoutEditableArrow,editObjectBounds,constrainDrag,toolSection,arrowSegments,arrowHeadGeometry,arrowHit,arrowObstacles,effectByToken,settleArrowNotes} from '../../lib/teachingCanvas.mjs';
import {playTeachingSound,stopTeachingSound,isTraceMuted,setTraceMuted,unlockTraceAudio} from '../../lib/traceAudio';
const STORE='tracegram_teaching_board_v1';
const SETTINGS=STORE+':canvas-settings';
function load(key,n){try{return sanitizeBoard(JSON.parse(localStorage.getItem(STORE+':'+key)||'null'),n)}catch{return blankBoard()}}
const ink=id=>INK.find(c=>c.id===id)||INK[0];
export default function TeachingBoard({categories,onBack,onPractice}){
 const [category,setCategory]=useState('demo'),[pickerOpen,setPickerOpen]=useState(false),[index,setIndex]=useState(0),[custom,setCustom]=useState(''),[editing,setEditing]=useState(false),[draft,setDraft]=useState(''),[tool,setTool]=useState('guide'),[color,setColor]=useState('yellow'),[labelsVisible,setLabelsVisible]=useState(true),[muted,setMuted]=useState(false),[sidebarWidth,setSidebarWidth]=useState(205),[section,setSection]=useState('guide'),[arrowHeight,setArrowHeight]=useState('medium'),[note,setNote]=useState('修飾関係'),[activeArrow,setActiveArrow]=useState(null),[effectMode,setEffectMode]=useState('pulse'),[pan,setPan]=useState(0),[arrowSide,setArrowSide]=useState('below'),[reverse,setReverse]=useState(false),[boxWidth,setBoxWidth]=useState(4),[pending,setPending]=useState([]),[selection,setSelection]=useState([]),[board,setBoard]=useState(blankBoard),[undo,setUndo]=useState([]),[focus,setFocus]=useState(false),[markGlow,setMarkGlow]=useState(false),[visible,setVisible]=useState(true),[translation,setTranslation]=useState(true),[jpFont,setJpFont]=useState(23),[jpSizeOpen,setJpSizeOpen]=useState(false),[jpHeight,setJpHeight]=useState(44),[voca,setVoca]=useState(null),[full,setFull]=useState(false),[font,setFont]=useState(1),[geom,setGeom]=useState({rects:[],width:0,height:0}),[saved,setSaved]=useState(false);
 const [settings,setSettings]=useState(defaultCanvasSettings),[role,setRole]=useState('S'),[roleText,setRoleText]=useState(''),[objectEdit,setObjectEdit]=useState(null),[objectDelta,setObjectDelta]=useState(null),[strokeDraft,setStrokeDraft]=useState(null),[settingsReady,setSettingsReady]=useState(false);
 const objectDrag=useRef(null),penDrag=useRef(null),sidebarScroll=useRef(null);
 const root=useRef(null),paper=useRef(null),drag=useRef(null),wordsRef=useRef(null),touches=useRef(new Map()),panGesture=useRef(null),resizeDrag=useRef(null),actualPan=useRef(0),eraseHits=useRef(new Set()),lastErase=useRef(null),lastSidebar=useRef(205),hold=useRef(null),jpHold=useRef(null),jpRef=useRef(null),vocaDialog=useRef(null),jpStart=useRef(null);
 useEffect(()=>{try{setSettings(sanitizeCanvasSettings(JSON.parse(localStorage.getItem(SETTINGS)||'null')))}catch{}setSettingsReady(true)},[]);
 useEffect(()=>{if(settingsReady)try{localStorage.setItem(SETTINGS,JSON.stringify(settings))}catch{}},[settings,settingsReady]);
 useEffect(()=>{setMuted(isTraceMuted());return ()=>{stopTeachingSound();clearTimeout(hold.current);clearTimeout(jpHold.current)}},[]);
 useEffect(()=>{if(voca&&vocaDialog.current&&!vocaDialog.current.open)vocaDialog.current.showModal()},[voca]);
 function cancelHold(){clearTimeout(hold.current);hold.current=null}
 function openVoca(word){const normalized=vocabularyWord(word);if(!normalized)return;setPending([]);setSelection([]);setVoca({word:normalized,mode:'sheet'});playTeachingSound('tap')}
 function closeVoca(){vocaDialog.current?.close();setVoca(null)}
 useLayoutEffect(()=>{const el=jpRef.current;if(!el)return;const m=()=>setJpHeight(el.getBoundingClientRect().height);m();const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(m):null;ro?.observe(el);return()=>ro?.disconnect()},[translation,jpFont,category,index]);
 function toggleSound(){const next=!isTraceMuted();setTraceMuted(next);setMuted(next);if(next)stopTeachingSound();else playTeachingSound('tap')}
 const sidebar=sidebarWidth>0;
 const activeArrows=visible?board.arrows:[],activeLabels=visible&&labelsVisible?board.labels:[];
 const noteArrows=labelsVisible?activeArrows:activeArrows.map(a=>({...a,label:''}));
 const space=annotationSpace(noteArrows,activeLabels,geom.width||320);
 const activeRoles=visible&&labelsVisible?board.roles||[]:[];
 const rolesSpace=roleReserve(activeRoles,geom.rects,geom.width||320,settings.roleMode);
 const reserveTop=Math.max(95,space.above+24),reserveBottom=Math.max(100,space.below+24+rolesSpace)+(translation?jpHeight+24:0);
 const displayBoard=objectDelta?transformObject(board,objectDelta.object,t=>moveTransform(t,objectDelta.dx,objectDelta.dy,geom.width,geom.height)):board;
 const notesByIndex=new Map(annotationNotes(board.arrows,board.labels,geom.rects,geom.width).map(n=>[n.i,n]));
 const arrowLayouts=settleArrowNotes(displayBoard.arrows.map((a,i)=>{const shape=arrowShape(a,geom.rects,geom.width,i);return shape&&layoutEditableArrow(shape,arrowVertices(shape.path),labelsVisible?notesByIndex.get(i):null,a,geom.width,geom.height)}),geom.width,geom.height);
 const bottom=Math.max(0,...geom.rects.map(r=>r.bottom));
 const roleLayout=rolePlacements(visible&&labelsVisible?displayBoard.roles||[]:[],geom.rects,geom.width,bottom+settings.roleGap,settings.roleMode,visible?arrowLayouts.flatMap(arrowObstacles):[],geom.height||Infinity);
 const translationY=Math.min(Math.max(bottom+30,geom.height-jpHeight-8),Math.max(bottom+30,...roleLayout.map(r=>r.y+r.height),...(visible?arrowLayouts.filter(Boolean).flatMap(a=>arrowObstacles(a).filter(b=>b.bottom>bottom).map(b=>b.bottom)):[]))+16);
 const tokenEffects=visible?effectByToken(board.effects):{};
 const effectMarkers=visible?markGroups(board.marks).flatMap(g=>{
  const groups=[];for(const i of g.indices){const effect=tokenEffects[i],last=groups.at(-1);if(last&&last.effect===effect&&last.color===g.color&&last.indices.at(-1)===i-1)last.indices.push(i);else groups.push({indices:[i],color:g.color,effect})}return groups;
 }):[];
 const lessons=useMemo(()=>categories.map(c=>({...c,problems:(c.problems||[]).filter(p=>p.tokens?.length)})).filter(c=>c.problems.length),[categories]);
 const course=lessons.find(c=>c.categoryId===category);
 const list=category==='demo'?[SAMPLE_BOARD]:category==='free'?[{id:'custom:'+custom,tokens:custom.trim().split(/\s+/).filter(Boolean)}]:course?.problems||[SAMPLE_BOARD];
 const p=list[Math.min(index,list.length-1)]||SAMPLE_BOARD,tokens=p.tokens,key=(category==='free'?'custom':category)+':'+p.id;
 useEffect(()=>{setBoard(load(key,tokens.length));setUndo([]);setPending([]);setSelection([]);setFocus(false);setJpSizeOpen(false);setVoca(null);cancelHold();setSaved(false);setColor('yellow');setPan(0);setActiveArrow(null);setObjectEdit(null);setObjectDelta(null);objectDrag.current=null;penDrag.current=null;setStrokeDraft(null);drag.current=null;touches.current.clear();panGesture.current=null},[key,tokens.length]);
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
 useLayoutEffect(()=>{measure();const el=paper.current;if(!el)return;const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(measure):null;ro?.observe(el);window.addEventListener('resize',measure);let active=true;document.fonts?.ready.then(()=>{if(active)measure()});return()=>{active=false;ro?.disconnect();window.removeEventListener('resize',measure)}},[key,font,settings.fontFace,settings.spacing,full,sidebarWidth,pan,reserveTop,reserveBottom,translation]);
 useEffect(()=>{const handler=()=>setFull(Boolean(document.fullscreenElement));document.addEventListener('fullscreenchange',handler);return()=>document.removeEventListener('fullscreenchange',handler)},[]);
 function persist(next){try{localStorage.setItem(STORE+':'+key,JSON.stringify(next));setSaved(true)}catch{setSaved(false)}}
 function commit(next){if(next===board)return;setUndo(u=>[...u,board].slice(-60));setBoard(next);persist(next)}
 function undoLast(){if(!undo.length)return;playTeachingSound('erase');const last=undo[undo.length-1];setBoard(last);setUndo(u=>u.slice(0,-1));persist(last);setPending([]);setActiveArrow(null);setObjectEdit(null);setObjectDelta(null)}
 function chooseTool(t){playTeachingSound('tap');cancelHold();objectDrag.current=null;setObjectEdit(null);setObjectDelta(null);setTool(t);setSection(toolSection(t));if(sidebarScroll.current)sidebarScroll.current.scrollTop=0;setPending([]);setSelection([]);if(t==='guide')setColor(guideStage(board)==='target'?'yellow':'blue')}
 function finishRange(indices){if(!indices.length)return;if(tool==='guide'){const stage=guideStage(board);const next=markGuide(board,indices,color);if(next===board)return;commit(next);setVisible(true);setLabelsVisible(true);playTeachingSound('label');if(stage==='target')setColor('blue');return}if(tool==='marker'){commit(applyMark(board,indices,color));setVisible(true);playTeachingSound('mark');return}if(tool==='box'){commit(addBox(board,indices,color,boxWidth));setVisible(true);playTeachingSound('mark');return}if(tool==='role'){const next=addRole(board,indices,role,roleText);if(next!==board){commit(next);setVisible(true);setLabelsVisible(true);playTeachingSound('label')}return}if(tool==='effect'){const groups=markedEffectRanges(board.marks,indices);if(groups.length){commit(groups.reduce((b,g)=>addEffect(b,g,color,effectMode),board));setVisible(true);playTeachingSound('glow')}return}if(tool==='pen')return;if(tool==='eraser'){const groups=markGroups(board.marks),hits=[];for(const [kind,items] of [['mark',groups],['box',board.boxes||[]],['effect',board.effects||[]],['label',board.labels||[]],['role',board.roles||[]]])items.forEach((g,i)=>{if(g.indices.some(j=>indices.includes(j)))hits.push(kind+':'+i)});if(hits.length){commit(eraseObjects(board,hits));playTeachingSound('erase')}return}if(tool==='vocab'){openVoca(tokens[indices[0]]);return}if(tool==='arrowLabel')return;const snapped=visible?snapGroup(board,indices):indices;if(!pending.length){setPending(snapped);playTeachingSound('anchor');return}if(pending.some(i=>snapped.includes(i))){setPending(snapped);playTeachingSound('anchor');return}const next=addArrow(board,pending,snapped,color,arrowSide,arrowHeight);commit(next);setActiveArrow(next.arrows.length-1);setVisible(true);playTeachingSound('arrow');setPending([])}
 function hit(x,y){const e=document.elementFromPoint(x,y)?.closest('[data-tb-token]');if(e&&paper.current?.contains(e))return Number(e.dataset.tbToken);const row=wordsRef.current?.getBoundingClientRect();if(!row||y<row.top||y>row.bottom||x<row.left-8||x>row.right+8)return null;let best=null,dist=Infinity;for(const t of wordsRef.current.querySelectorAll('[data-tb-token]')){const r=t.getBoundingClientRect(),d=Math.abs(x-(r.left+r.right)/2);if(d<dist){best=Number(t.dataset.tbToken);dist=d}}return best}
 function eraseAt(x,y){
 const nodes=document.elementsFromPoint(x,y),pr=paper.current.getBoundingClientRect(),px=x-pr.left-paper.current.clientLeft,py=y-pr.top-paper.current.clientTop;
 if(!visible)return;
 if(visible&&!nodes.some(n=>n.closest?.('[data-tb-object]')))arrowLayouts.forEach((a,i)=>{if(arrowHit(a,px,py,8))eraseHits.current.add('arrow:'+i)});
 for(const node of nodes){const target=node.closest?.('[data-tb-erase]');if(target&&paper.current?.contains(target))eraseHits.current.add(target.dataset.tbErase)}
 const i=hit(x,y);if(i!==null){for(const [kind,items] of [['mark',markGroups(board.marks)],['box',board.boxes||[]],['effect',board.effects||[]],['role',board.roles||[]]])items.forEach((g,j)=>{if(g.indices.includes(i))eraseHits.current.add(kind+':'+j)})}
 }
 function canvasPoint(e){const r=paper.current.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-r.left-paper.current.clientLeft)/Math.max(1,geom.width))),Math.max(0,Math.min(1,(e.clientY-r.top-paper.current.clientTop)/Math.max(1,geom.height)))]}
 function editAction(action){
  if(!objectEdit)return;
  if(action==='delete'){commit(eraseObjects(board,[objectEdit.kind+':'+objectEdit.i]));setObjectEdit(null);setActiveArrow(null);playTeachingSound('erase');return}
  const nudges={left:[-6,0],right:[6,0],up:[0,-6],down:[0,6]};
  const next=transformObject(board,objectEdit,t=>nudges[action]?moveTransform(t,...nudges[action],geom.width,geom.height):action==='flip'?{...t,flip:!t.flip}:action==='flipY'?{...t,flipY:!t.flipY}:action==='rotate'?{...t,rotation:t.rotation+90}:{});commit(next);playTeachingSound('tap');
 }
 function startObject(e,object){
  e.preventDefault();cancelHold();unlockTraceAudio();
  const d={object,bounds:object.kind==='role'?(()=>{const r=roleLayout.find(r=>r.i===object.i);return r?{left:r.start,right:r.end,top:r.y,bottom:r.y+r.height}:null})():editObjectBounds(arrowLayouts[object.i],object.kind),pointer:e.pointerId,token:hit(e.clientX,e.clientY),x:e.clientX,y:e.clientY,dx:0,dy:0,ready:objectEdit?.kind===object.kind&&objectEdit?.i===object.i};
  objectDrag.current=d;e.currentTarget.setPointerCapture?.(e.pointerId);
  if(!d.ready)hold.current=setTimeout(()=>{if(objectDrag.current!==d)return;d.ready=true;setObjectEdit(object);if(object.kind!=='role'){setActiveArrow(object.i);setNote(arrowLabel(board.arrows[object.i])||'修飾関係')}setPending([]);setSelection([]);playTeachingSound('tap')},450);
 }
 function down(e){
 if(e.pointerType==='mouse'&&e.button!==0)return;
 if(e.pointerType==='touch'){touches.current.set(e.pointerId,e.clientY);if(touches.current.size>=2){cancelHold();const values=[...touches.current.values()];panGesture.current={start:(values[0]+values[1])/2,base:actualPan.current};drag.current=null;objectDrag.current=null;setObjectDelta(null);penDrag.current=null;setStrokeDraft(null);eraseHits.current.clear();setSelection([]);e.preventDefault();e.currentTarget.setPointerCapture?.(e.pointerId);return}}
 if(panGesture.current)return;
 if(tool==='pen'){
  e.preventDefault();unlockTraceAudio();const d={pointer:e.pointerId,points:[canvasPoint(e)],color,width:settings.penWidth};penDrag.current=d;setStrokeDraft({...d});e.currentTarget.setPointerCapture?.(e.pointerId);return
 }
 const object=e.target.closest?.('[data-tb-object]');
 const [px,py]=canvasPoint(e).map((v,j)=>v*(j?geom.height:geom.width));
 const arrowIndex=visible?arrowLayouts.findLastIndex(a=>arrowHit(a,px,py,hit(e.clientX,e.clientY)===null?11:5)):-1;
 if(visible&&object){const [kind,i]=object.dataset.tbObject.split(':');if(tool!=='eraser'){startObject(e,{kind,i:Number(i)});return}}
 if(arrowIndex>=0&&tool!=='eraser'){startObject(e,{kind:'arrow',i:arrowIndex});return}
 if(objectEdit){setObjectEdit(null);setObjectDelta(null)}
 if(tool==='arrowLabel'){const a=e.target.closest?.('[data-tb-arrow]');if(a){const i=Number(a.dataset.tbArrow);setActiveArrow(i);setNote(arrowLabel(board.arrows[i])||'修飾関係');playTeachingSound('tap');}return}
 const i=hit(e.clientX,e.clientY);if(i===null&&tool!=='eraser')return;
 e.preventDefault();unlockTraceAudio();drag.current={pointer:e.pointerId,start:i,last:i,erase:tool==='eraser',x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture?.(e.pointerId);
 if(tool==='eraser'){eraseHits.current.clear();lastErase.current={x:e.clientX,y:e.clientY};eraseAt(e.clientX,e.clientY)}else {setSelection([i]);}
 }
 function move(e){
 if(touches.current.has(e.pointerId))touches.current.set(e.pointerId,e.clientY);
 if(panGesture.current){if(touches.current.size>=2){const ys=[...touches.current.values()];setPan(panGesture.current.base+(ys[0]+ys[1])/2-panGesture.current.start)}return}
 const obj=objectDrag.current;
 if(obj?.pointer===e.pointerId){
  const dx=e.clientX-obj.x,dy=e.clientY-obj.y;
  if(!obj.ready){if(Math.hypot(dx,dy)>10){cancelHold();obj.cancelled=true;if(obj.token!==null&&tool!=='arrowLabel'){objectDrag.current=null;const i=hit(e.clientX,e.clientY)??obj.token;drag.current={pointer:e.pointerId,start:obj.token,last:i,erase:false,x:obj.x,y:obj.y};setSelection(range(obj.token,i))}}return}
  const limited=constrainDrag(obj.bounds,dx,dy,geom.width,geom.height);obj.dx=limited.dx;obj.dy=limited.dy;setObjectDelta({object:obj.object,...limited});return
 }
 const pen=penDrag.current;
 if(pen?.pointer===e.pointerId){const pt=canvasPoint(e),last=pen.points.at(-1);if(pen.points.length<2500&&Math.hypot((pt[0]-last[0])*geom.width,(pt[1]-last[1])*geom.height)>=1){pen.points.push(pt);setStrokeDraft({...pen,points:[...pen.points]})}return}
 const d=drag.current;if(!d||d.pointer!==e.pointerId)return;
 if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>9)cancelHold();
 if(d.erase){const old=lastErase.current||{x:e.clientX,y:e.clientY},dx=e.clientX-old.x,dy=e.clientY-old.y,n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/8));for(let k=1;k<=n;k++)eraseAt(old.x+dx*k/n,old.y+dy*k/n);lastErase.current={x:e.clientX,y:e.clientY};return}
 const i=hit(e.clientX,e.clientY);if(i!==null&&i!==d.last){d.last=i;setSelection(range(d.start,i))}
 }
 function end(e){
 cancelHold();touches.current.delete(e.pointerId);
 if(panGesture.current){if(!touches.current.size){panGesture.current=null;setPan(actualPan.current)}return}
 const obj=objectDrag.current;
 if(obj?.pointer===e.pointerId){
  objectDrag.current=null;setObjectDelta(null);
  if(obj.ready){if(Math.hypot(obj.dx,obj.dy)>1)commit(transformObject(board,obj.object,t=>moveTransform(t,obj.dx,obj.dy,geom.width,geom.height)))}
  else if(!obj.cancelled&&tool==='eraser'){commit(eraseObjects(board,[obj.object.kind+':'+obj.object.i]));setObjectEdit(null);setActiveArrow(null);playTeachingSound('erase')}
  else if(!obj.cancelled&&tool==='arrowLabel'&&obj.object.kind!=='role'){setActiveArrow(obj.object.i);setNote(arrowLabel(board.arrows[obj.object.i])||'修飾関係');playTeachingSound('tap')}
  else if(!obj.cancelled&&obj.token!==null)finishRange([obj.token]);
  return
 }
 const pen=penDrag.current;if(pen?.pointer===e.pointerId){penDrag.current=null;setStrokeDraft(null);const {points,color,width}=pen;commit({...board,strokes:[...(board.strokes||[]),{points,color,width}].slice(-300)});setVisible(true);return}
 const d=drag.current;if(!d||d.pointer!==e.pointerId)return;drag.current=null;setSelection([]);
 if(d.erase){eraseAt(e.clientX,e.clientY);if(eraseHits.current.size){commit(eraseObjects(board,[...eraseHits.current]));playTeachingSound('erase');setActiveArrow(null)}eraseHits.current.clear()}else finishRange(range(d.start,d.last));
 }
 function cancel(e){cancelHold();if(objectDrag.current?.pointer===e.pointerId){objectDrag.current=null;setObjectDelta(null)}if(penDrag.current?.pointer===e.pointerId){penDrag.current=null;setStrokeDraft(null)}touches.current.delete(e.pointerId);if(!touches.current.size)panGesture.current=null;if(drag.current?.pointer===e.pointerId){drag.current=null;eraseHits.current.clear();setSelection([])}}
 function resizeStart(e){e.preventDefault();resizeDrag.current={x:e.clientX,width:sidebarWidth};e.currentTarget.setPointerCapture?.(e.pointerId)}
 function resizeMove(e){const d=resizeDrag.current;if(!d)return;const max=Math.max(155,Math.min(460,(root.current?.clientWidth||900)*.43));const w=resizeSidebar(d.width,e.clientX-d.x,max);setSidebarWidth(w);if(w)lastSidebar.current=w}
 function toggleSidebar(){setSidebarWidth(w=>{if(w){lastSidebar.current=w;return 0}return lastSidebar.current||205});playTeachingSound('tap')}
 function applyNote(){const i=board.arrows[activeArrow]?activeArrow:board.arrows.length-1;if(!board.arrows[i])return;commit(setArrowNote(board,i,note));setLabelsVisible(true);setVisible(true);playTeachingSound('label')}
 function changeHeight(h){setArrowHeight(h);const i=activeArrow??board.arrows.length-1;if(tool==='arrow'&&board.arrows[i])commit({...board,arrows:board.arrows.map((a,j)=>i===j?{...a,height:h}:a)});playTeachingSound('tap')}
 function clearBoard(){commit(blankBoard());setPending([]);setSelection([]);setActiveArrow(null);setObjectEdit(null);setObjectDelta(null);setFocus(false);setMarkGlow(false);playTeachingSound('erase')}
 function changeCategory(value){playTeachingSound('tap');setCategory(value);setIndex(0)}
 async function fullscreen(){try{if(document.fullscreenElement){await document.exitFullscreen();return}if(root.current?.requestFullscreen){await root.current.requestFullscreen();return}}catch{}setFull(v=>!v)}
 function close(){if(document.fullscreenElement===root.current)document.exitFullscreen?.().catch(()=>{});onBack()}
 function edit(){setDraft(category==='free'?custom:tokens.join(' '));setEditing(true)}
 function useCustom(){const text=draft.trim().replace(/\s+/g,' ');if(!text)return;setCustom(text);changeCategory('free');setEditing(false)}
 const stage=guideStage(board);
 function showRelation(){const next=revealRelation(board,'black',arrowHeight);if(next===board)return;commit(next);setActiveArrow(next.arrows.length-1);setColor('yellow');setVisible(true);setLabelsVisible(true);playTeachingSound('relation')}
 const instruction=tool==='role'?((role==='other'?roleText||'自由ラベル':GRAMMAR_ROLES[role].name)+' を付ける語句をなぞる'):tool==='pen'?'ペンで自由に書き込む（2本指で英文の位置を調整）':tool==='vocab'?'単語をタップしてVocaDashを開く':tool==='effect'?(effectMode==='pulse'?'マーカー済みの語句をなぞって点滅':'マーカー済みの語句をなぞってゆっくり発光'):tool==='arrowLabel'?'矢印をタップして説明を選ぶ':tool==='box'?'1語または複数語をなぞって、四角で囲む':tool==='guide'?(stage==='target'?'① 修飾される語をなぞろう':stage==='modifier'?'② 修飾するまとまりをなぞろう':'③ 矢印を表示して修飾関係を伝えよう'):tool==='arrow'?(pending.length?'次に修飾先をなぞる／タップする':'始点の語句・色の帯を選ぶ → 終点を選ぶ') :tool==='eraser'?'消したい語句をなぞる・矢印をタップする':'色を選んで英文をなぞる';
 return <main ref={root} className={'tb-root'+(full?' tb-full':'')}>
  <div className="tb-lesson"><button type="button" onClick={close}><ArrowLeft size={18}/> ホーム</button><button type="button" className="tb-example-trigger" aria-haspopup="dialog" onClick={()=>{setPickerOpen(true);playTeachingSound('tap')}}><BookOpen size={18}/><span>{category==='demo'?'関係詞のサンプル':category==='free'?'自由入力の英文':course?unitTitle(course):'基本例文'}</span><small>例文を選ぶ</small><ChevronRight size={17}/></button><button type="button" className="tb-nav" disabled={index===0} onClick={()=>setIndex(i=>i-1)} aria-label="前の例文"><ChevronLeft size={21}/></button><span className="tb-counter">{index+1} / {list.length}</span><button type="button" className="tb-nav" disabled={index+1>=list.length} onClick={()=>setIndex(i=>i+1)} aria-label="次の例文"><ChevronRight size={21}/></button>{onPractice&&category!=='free'&&<button type="button" className="tb-practice-link" title="同じ単元の練習問題へ" onClick={()=>{const next=course||lessons.find(c=>c.categoryId==='g_relative_subject');if(next){if(document.fullscreenElement===root.current)document.exitFullscreen?.().catch(()=>{});onPractice(next)}}}>練習へ<ArrowRight size={16}/></button>}<button type="button" onClick={edit}><PencilLine size={18}/> 自由入力</button><div className="tb-size"><Type size={17}/><button type="button" aria-label="文字を小さく" disabled={font<=.5} onClick={()=>setFont(f=>Math.max(.5,f-.125))}>−</button><button type="button" aria-label="文字を大きく" disabled={font>=1} onClick={()=>setFont(f=>Math.min(1,f+.125))}>＋</button></div><button type="button" onClick={fullscreen}>{full?<Minimize size={19}/>:<Maximize size={19}/>} 大画面</button></div>
  <div className="tb-workspace">
  <aside className={'tb-sidebar'+(sidebarWidth>=315?' tb-sidebar-wide':'')+(sidebar?'':' tb-sidebar-closed')} style={{width:sidebarWidth,flexBasis:sidebarWidth}} aria-label="解説ツール">
    <div className="tb-sidebar-heading">解説ツール</div>
    {sidebar&&<><div className="tb-primary-tools"><button type="button" aria-pressed={tool==='marker'} onClick={()=>chooseTool('marker')}><Highlighter size={17}/> マーカー</button><button type="button" aria-pressed={tool==='box'} onClick={()=>chooseTool('box')}><Square size={17}/> 囲み</button><button type="button" aria-pressed={tool==='effect'&&effectMode==='glow'} onClick={()=>{setEffectMode('glow');chooseTool('effect')}}><Sparkles size={17}/> 発光</button><button type="button" aria-pressed={tool==='effect'&&effectMode==='pulse'} onClick={()=>{setEffectMode('pulse');chooseTool('effect')}}>✧ 点滅</button><button type="button" aria-pressed={tool==='vocab'} onClick={()=>chooseTool('vocab')}><Search size={17}/> 単語検索</button><button type="button" aria-pressed={tool==='guide'} onClick={()=>chooseTool('guide')}><Tag size={17}/> 修飾ガイド</button><button type="button" aria-pressed={tool==='role'} onClick={()=>{setSection('roles');chooseTool('role')}}><Tag size={17}/> S・V・O・C・M</button><button type="button" aria-pressed={tool==='pen'} onClick={()=>{setSection('pen');chooseTool('pen')}}><PencilLine size={17}/> 手書き</button><button type="button" aria-pressed={tool==='arrow'} onClick={()=>chooseTool('arrow')}><ArrowRight size={17}/> 矢印</button><button type="button" aria-pressed={tool==='arrowLabel'} onClick={()=>chooseTool('arrowLabel')}><Tag size={17}/> 矢印の説明</button></div><div className="tb-sidebar-scroll" ref={sidebarScroll}>
    {[...new Set([toolSection(tool),'view','settings'])].filter(Boolean).map(id=><section key={id} className="tb-accordion"><button type="button" className="tb-accordion-title" aria-expanded={section===id} onClick={()=>{setSection(v=>v===id?toolSection(tool):id);playTeachingSound('tap')}}>{{marker:'マーカー設定',effect:'発光・点滅設定',guide:'修飾ガイド設定',vocab:'単語検索',eraser:'消しゴム',draw:'囲み設定',arrow:'矢印・方向',view:'表示・効果音',notes:'矢印の説明',roles:'文法ラベル',pen:'手書き設定',settings:'詳細設定'}[id]} <span>{section===id?'−':'＋'}</span></button>
    {section===id&&<div className="tb-accordion-body">
    {id==='marker'&&<small className="tb-note-help">色を選び、英文をなぞってハイライトします。</small>}
    {id==='effect'&&<><div className="tb-box-width"><button type="button" aria-pressed={effectMode==='glow'} onClick={()=>{setEffectMode('glow');chooseTool('effect')}}>ゆっくり発光</button><button type="button" aria-pressed={effectMode==='pulse'} onClick={()=>{setEffectMode('pulse');chooseTool('effect')}}>点滅</button></div><small className="tb-note-help">ハイライト済みの語句をなぞると白い光が輝きます。枠や文字色は変わりません。</small></>}
    {id==='guide'&&<small className="tb-note-help">上の手順に沿って語句をなぞり、修飾関係を表示します。</small>}
    {id==='vocab'&&<small className="tb-note-help">単語をタップしてVocaDashで解説します。</small>}
    {id==='eraser'&&<small className="tb-note-help">消したい注釈や語句をなぞります。</small>}

    {id==='draw'&&<><div className="tb-box-width"><span>枠の太さ</span>{[2,4,6].map(w=><button key={w} type="button" aria-pressed={boxWidth===w} onClick={()=>{setBoxWidth(w);chooseTool('box')}}>{w}</button>)}</div></>}
    {id==='arrow'&&<><button type="button" aria-pressed={tool==='arrow'&&arrowSide==='below'} onClick={()=>{setArrowSide('below');chooseTool('arrow')}}>∪ 下から上向き</button><button type="button" aria-pressed={tool==='arrow'&&arrowSide==='above'} onClick={()=>{setArrowSide('above');chooseTool('arrow')}}>∩ 上から下向き</button><div className="tb-box-width"><span>高さ</span>{[['short','短'],['medium','中'],['long','長']].map(([h,t])=><button type="button" key={h} aria-pressed={arrowHeight===h} onClick={()=>changeHeight(h)}>{t}</button>)}</div><button type="button" disabled={!board.arrows.length} onClick={()=>{commit({...board,arrows:board.arrows.map((a,i)=>i===(board.arrows[activeArrow]?activeArrow:board.arrows.length-1)?{...a,from:a.to,to:a.from}:a)});playTeachingSound('arrow')}}>矢印を反転</button></>}
    {id==='notes'&&<><button type="button" aria-pressed={tool==='arrowLabel'} onClick={()=>chooseTool('arrowLabel')}><Tag size={17}/> 矢印を選択</button><select aria-label="説明用語" value={ARROW_TERMS.includes(note)?note:''} onChange={e=>setNote(e.target.value)}><option value="">自由入力</option>{ARROW_TERMS.map(t=><option key={t}>{t}</option>)}</select><input aria-label="自由な説明" value={note} maxLength={60} onChange={e=>setNote(e.target.value)} placeholder="自由に説明を入力"/><button type="button" disabled={!board.arrows.length} onClick={applyNote}>説明を表示・更新</button><small className="tb-note-help">{board.arrows.length?('矢印 '+((board.arrows[activeArrow]?activeArrow:board.arrows.length-1)+1)+' / '+board.arrows.length):'先に矢印を作成してください'}</small><button type="button" disabled={!board.arrows.length} onClick={()=>{const i=board.arrows[activeArrow]?activeArrow:board.arrows.length-1;commit(setArrowNote(board,i,''))}}>説明だけ消去</button></>}
    {id==='roles'&&<GrammarRoleTools role={role} setRole={setRole} roleText={roleText} setRoleText={setRoleText} choose={()=>chooseTool('role')} mode={settings.roleMode} setMode={v=>setSettings(s=>({...s,roleMode:v}))}/>}
    {id==='pen'&&<><div className="tb-box-width"><span>ペンの太さ</span>{[2,3,5,8].map(w=><button key={w} type="button" aria-pressed={settings.penWidth===w} onClick={()=>{setSettings(s=>({...s,penWidth:w}));chooseTool('pen')}}>{w}</button>)}</div><small className="tb-note-help">下の色パレットでペンの色を選択</small></>}
    {id==='settings'&&<CanvasSettings settings={settings} setSettings={setSettings}/>}
    {id==='view'&&<><button type="button" aria-pressed={labelsVisible} onClick={()=>{playTeachingSound('tap');setLabelsVisible(v=>!v);setObjectEdit(null);setObjectDelta(null)}}><Tag size={17}/> 文法ラベル {labelsVisible?'ON':'OFF'}</button><button type="button" disabled={!p.modifiedIndices?.length} aria-pressed={focus} onClick={()=>{playTeachingSound('glow');setFocus(v=>!v)}}>✦ 注目語を発光</button><button type="button" aria-pressed={!muted} onClick={toggleSound}>{muted?<VolumeX size={19}/>:<Volume2 size={19}/>} 音 {muted?'OFF':'ON'}</button></>}

    </div>}</section>)}
    <div className="tb-palette-title" hidden={tool==='effect'}>使用する色</div><div hidden={tool==='effect'} className="tb-colors" role="group" aria-label="色">{INK.map(c=><button key={c.id} type="button" title={c.name} aria-label={c.name} aria-pressed={color===c.id} onClick={()=>{setColor(c.id);playTeachingSound('tap')}} style={{'--ink':['pen','arrow','box','effect'].includes(tool)?c.stroke:c.mark,'--stroke':c.stroke}}/>)}</div>
    </div></>}
    {sidebar&&<div className="tb-quick-edit"><button type="button" aria-pressed={tool==='eraser'} onClick={()=>chooseTool('eraser')}><Eraser size={19}/> 消しゴム</button><button type="button" disabled={!undo.length} onClick={undoLast}><Undo2 size={19}/> 元に戻す</button><button type="button" onClick={clearBoard}><Trash2 size={19}/> 全消去</button><button type="button" aria-pressed={visible} onClick={()=>{playTeachingSound('tap');setVisible(v=>!v);setObjectEdit(null);setObjectDelta(null)}}>{visible?<Eye size={18}/>:<EyeOff size={18}/>} 注釈表示</button><div className="tb-saved"><Save size={13}/> {saved?'保存済み':'端末に自動保存'}</div></div>}
  </aside>
  <div className="tb-resizer" role="separator" aria-label="サイドバー幅を調整" aria-orientation="vertical" aria-valuenow={sidebarWidth} tabIndex={0} onPointerDown={resizeStart} onPointerMove={resizeMove} onPointerUp={()=>{resizeDrag.current=null}} onPointerCancel={()=>{resizeDrag.current=null}} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setSidebarWidth(w=>!w&&e.key==='ArrowRight'?Math.min(lastSidebar.current||205,(root.current?.clientWidth||900)*.43):resizeSidebar(w,e.key==='ArrowLeft'?-25:25,Math.min(460,(root.current?.clientWidth||900)*.43)))}}}><button type="button" aria-label={sidebar?'ツールを閉じる':'ツールを開く'} onPointerDown={e=>e.stopPropagation()} onClick={toggleSidebar}>{sidebar?<PanelLeftClose size={15}/>:<PanelLeftOpen size={15}/>}</button><span/></div>
  <section className="tb-board"><div className="tb-board-top"><span role="status">{instruction}</span><div className="tb-board-actions"><button type="button" disabled={!p.translation} aria-pressed={translation} onClick={()=>{setTranslation(v=>!v);playTeachingSound('tap')}}>日本語訳 {translation?'ON':'OFF'}</button><button type="button" title="英文を上へ" onClick={()=>setPan(actualPan.current-35)}>↑</button><button type="button" title="英文を下へ" onClick={()=>setPan(actualPan.current+35)}>↓</button><button type="button" onClick={()=>setPan(0)}>中央</button><button type="button" title="日本語訳の文字サイズ" disabled={!translation||!p.translation} aria-pressed={jpSizeOpen} onClick={()=>setJpSizeOpen(v=>!v)}>訳 Aa</button></div></div><div className="tb-object-slot"><CanvasObjectTools selected={objectEdit} onAction={editAction} onClose={()=>setObjectEdit(null)}/>{!objectEdit&&<small>矢印・説明文・文法ラベルを長押しで編集</small>}</div>{tool==='guide'&&<div className="tb-guide-steps" aria-label="修飾関係の説明手順">{[["target","修飾される語"],["modifier","修飾するまとまり"],["relation","修飾関係"]].map(([id,name],i)=><span key={id} className={stage===id?'is-current':(stage==='relation'&&i<2||stage==='modifier'&&i===0)?'is-done':''}>{(stage==='relation'&&i<2||stage==='modifier'&&i===0)?<Check size={15}/>:<b>{i+1}</b>}{name}</span>)}<button type="button" className="tb-reveal" disabled={stage!=='relation'} onClick={showRelation}><Sparkles size={18}/> 修飾関係を表示</button></div>}<div className="tb-paper-scroll"><div className={'tb-paper'+(tool==='pen'?' tb-pen-mode':'')+(tool==='eraser'?' tb-erase-mode':'')} ref={paper} style={{'--tb-reserve':reserveTop+'px','--tb-bottom':reserveBottom+'px'}} onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={cancel} onLostPointerCapture={cancel} onContextMenu={e=>{if(e.target.closest?.('[data-tb-object]')||tool==='pen')e.preventDefault()}}>
   <div ref={wordsRef} className="tb-words" lang="en" style={{'--tb-word-font':BOARD_FONTS.find(f=>f[0]===settings.fontFace)?.[2],'--tb-word-gap':settings.spacing+'em'}}>{tokens.map((word,i)=><button key={key+':'+i} type="button" data-tb-token={i} aria-label={word+' を選択'} aria-pressed={selection.includes(i)||pending.includes(i)} className={'tb-word'+(tokenEffects[i]?' tb-word-effect '+(tokenEffects[i].mode==='pulse'?'tb-light-blink':'tb-light-breathe'):'')}  onContextMenu={e=>{e.preventDefault();if(!objectDrag.current&&tool==='vocab'){cancelHold();drag.current=null;openVoca(word)}}} onClick={e=>{if(e.detail===0)finishRange([i])}}>{word}</button>)}</div>
   <div className="tb-fill-layer" aria-hidden="true">
     {effectMarkers.map((g,i)=>{const r=bounds(g.indices,geom.rects);return r&&<div key={i} className="tb-mark-fill" data-tb-erase={'mark:'+markGroups(board.marks).findIndex(m=>m.indices.includes(g.indices[0]))} style={{left:r.x,top:r.y,width:r.width,height:r.height,background:ink(g.color).mark}}>{g.effect&&<span className={'tb-mark-light '+(g.effect.mode==='pulse'?'tb-light-blink':'tb-light-breathe')}/>}</div>})}
     {focus&&p.modifiedIndices?.length>0&&(()=>{const r=bounds(p.modifiedIndices,geom.rects);return r&&<div className="tb-mark-fill tb-mark-light tb-light-breathe" style={{left:r.x,top:r.y,width:r.width,height:r.height}}/>})()}
     {selection.length>0&&['guide','marker','effect','role'].includes(tool)&&(()=>{const r=bounds(selection,geom.rects);return r&&<div className="tb-mark-fill" style={{left:r.x,top:r.y,width:r.width,height:r.height,background:tool==='role'?GRAMMAR_ROLES[role].bg:ink(color).mark,opacity:.8}}/>})()}
   </div>
   <svg className="tb-arrows" viewBox={'0 0 '+Math.max(1,geom.width)+' '+Math.max(1,geom.height)} aria-label="囲みと修飾関係の矢印">
     {visible&&(board.boxes||[]).map((g,i)=>{const r=bounds(g.indices,geom.rects,3);return r&&<rect key={'box'+i} data-tb-erase={'box:'+i} className={tool==='eraser'?'tb-erase-stroke':''} {...r} rx="3" fill="none" stroke={ink(g.color).stroke} strokeWidth={g.width}/>})}
     {(pending.length>0||selection.length>0&&['box','arrow','eraser'].includes(tool))&&(()=>{const r=bounds(selection.length?selection:pending,geom.rects,3);return r&&<rect {...r} rx="3" fill="none" stroke={ink(color).stroke} strokeWidth="2" strokeDasharray="6 4"/>})()}
   </svg>
   <div className="tb-arrow-layer" role="img" aria-label="編集可能な矢印">
    {visible&&displayBoard.arrows.map((a,i)=>{const shape=arrowLayouts[i];if(!shape)return null;const selected=objectEdit?.kind==='arrow'&&objectEdit.i===i;return <div key={i} className={'tb-arrow-object'+(selected?' tb-object-wiggle':'')} style={{'--arrow-color':ink(a.color).stroke}}>{arrowSegments(shape.line).map((r,j)=><span key={j} className="tb-arrow-segment" style={r}/>)}<span className="tb-arrow-tip" style={arrowHeadGeometry(shape.tip)}/></div>})}
   </div>
   <svg className={'tb-pen-layer'+(tool==='eraser'?' tb-pen-erase':'')} viewBox={'0 0 '+Math.max(1,geom.width)+' '+Math.max(1,geom.height)} aria-label="手書き注釈">
    {visible&&(board.strokes||[]).map((g,i)=><g key={i}><polyline points={strokePoints(g,geom.width,geom.height)} fill="none" stroke={ink(g.color).stroke} strokeWidth={g.width} strokeLinecap="round" strokeLinejoin="round"/>{tool==='eraser'&&<polyline data-tb-erase={'stroke:'+i} className="tb-pen-hit" points={strokePoints(g,geom.width,geom.height)} fill="none" stroke="transparent" strokeWidth={Math.max(20,g.width+10)} strokeLinecap="round"/>}</g>)}
    {strokeDraft&&<polyline points={strokePoints(strokeDraft,geom.width,geom.height)} fill="none" stroke={ink(strokeDraft.color).stroke} strokeWidth={strokeDraft.width} strokeLinecap="round" strokeLinejoin="round"/>}
   </svg>
   {visible&&labelsVisible&&<div className={'tb-label-overlay'+(tool==='eraser'||tool==='arrowLabel'?' tb-label-hit':'')} aria-label="文法ラベル">{labelPositions(board.labels||[],geom.rects,geom.width).map(l=><span key={key+':label:'+l.i+':'+l.indices.join('-')} data-tb-erase={'label:'+l.i} className="tb-grammar-label" style={{left:l.x,top:l.y,'--label-bg':ink(l.color).mark,'--label-ink':ink(l.color).stroke}}>{ROLE_LABEL[l.role]}</span>)}{arrowLayouts.map((layout,i)=>{const pos=layout?.label;if(!pos)return null;return <span key={key+':relation:'+i} data-tb-object={'note:'+i} data-tb-erase={'note:'+i} data-tb-arrow={i} className={'tb-relation-label tb-arrow-note tb-editable-note'+((tool==='arrowLabel'&&activeArrow===i||objectEdit?.kind==='note'&&objectEdit.i===i)?' tb-note-selected':'')+(objectEdit?.kind==='note'&&objectEdit.i===i?' tb-note-wiggle':'')} style={{left:pos.x,top:pos.y,width:pos.width,minHeight:pos.height,transform:'translate(-50%,-50%) rotate('+pos.rotation+'deg)'}}>{arrowLabel(board.arrows[i])}</span>})}
    {roleLayout.map(r=>{const meta=GRAMMAR_ROLES[r.role];return <div key={r.i} data-tb-erase={'role:'+r.i} data-tb-object={'role:'+r.i} className={'tb-syntax-role'+(r.role==='other'?' tb-syntax-other':'')+(objectEdit?.kind==='role'&&objectEdit.i===r.i?' tb-role-wiggle':'')} style={{left:r.x,top:r.y,width:r.w,'--role-ink':meta.ink,'--role-bg':meta.bg}}><span className="tb-role-rail" style={{left:r.left-r.x+r.w/2,width:r.right-r.left}}/>{r.role==='other'?<b>{r.label}</b>:<>{settings.roleMode!=='jp'&&<b>{r.role}</b>}{settings.roleMode!=='symbol'&&<span>{meta.name}</span>}</>}</div>})}</div>}
   {translation&&p.translation&&<div ref={jpRef} className="tb-jp-inline" style={{top:translationY,fontSize:jpFont}} onPointerDown={e=>{e.stopPropagation();clearTimeout(jpHold.current);jpStart.current={x:e.clientX,y:e.clientY};jpHold.current=setTimeout(()=>{setJpSizeOpen(true);playTeachingSound('tap')},500)}} onPointerUp={e=>{e.stopPropagation();clearTimeout(jpHold.current)}} onPointerCancel={()=>clearTimeout(jpHold.current)} onPointerMove={e=>{if(jpStart.current&&Math.hypot(e.clientX-jpStart.current.x,e.clientY-jpStart.current.y)>9)clearTimeout(jpHold.current)}} onContextMenu={e=>{e.preventDefault();setJpSizeOpen(true)}}><p>{p.translation}</p></div>}
  </div></div>
  {jpSizeOpen&&translation&&p.translation&&<div className="tb-jp-size-panel" role="group" aria-label="日本語訳の文字サイズ"><strong>日本語訳の文字サイズ</strong><button type="button" disabled={jpFont<=14} onClick={()=>setJpFont(s=>Math.max(14,s-2))}><Minus size={17}/></button><span>{jpFont}px</span><button type="button" disabled={jpFont>=44} onClick={()=>setJpFont(s=>Math.min(44,s+2))}><Plus size={17}/></button><button type="button" onClick={()=>setJpSizeOpen(false)}><X size={17}/></button></div>}</section>
  </div>
  {voca&&<dialog ref={vocaDialog} className="tb-voca-dialog tb-voca-expanded" aria-label={voca.word+' の語彙解説'} onCancel={e=>{e.preventDefault();closeVoca()}} onClose={()=>setVoca(null)}><header><div className="tb-voca-heading"><small>TRACEGRAM × VOCADASH</small><h2>{voca.word}</h2></div><nav aria-label="語彙機能の切替">{[['universe','VocaUniverse',Orbit],['sheet','見開き単語帳',BookOpen],['dash','DASH 音声操作',Mic]].map(([mode,label,Icon])=><button key={mode} type="button" title={label} aria-label={label} aria-pressed={voca.mode===mode} onClick={()=>{setVoca(v=>({...v,mode}));playTeachingSound('tap')}}><Icon size={23}/><span>{mode==='universe'?'Universe':mode==='sheet'?'単語帳':'DASH'}</span></button>)}</nav><a className="tb-voca-external" href={vocabularyUrl(voca.word,voca.mode)} target="_blank" rel="noopener noreferrer" aria-label="別タブで開く" title="別タブで開く"><ExternalLink size={19}/></a><button className="tb-voca-close" type="button" onClick={closeVoca} aria-label="閉じる"><X size={22}/></button></header><iframe key={voca.mode+voca.word} src={vocabularyUrl(voca.word,voca.mode)} title={voca.word+' の '+voca.mode} allow={voca.mode==='dash'?'microphone https://vocadash.pic-speak-story.com; autoplay https://vocadash.pic-speak-story.com':"autoplay https://vocadash.pic-speak-story.com"} referrerPolicy="strict-origin-when-cross-origin"/></dialog>}
  {pickerOpen&&<TeachingExamplePicker lessons={lessons} category={category} index={index} onClose={()=>setPickerOpen(false)} onSelect={(id,i)=>{setCategory(id);setIndex(i);setPickerOpen(false);playTeachingSound('tap')}}/>}
  {editing&&<div className="tb-edit-overlay" role="dialog" aria-modal="true" aria-label="英文を入力"><div><h2>英文を自由に入力</h2><textarea autoFocus value={draft} onChange={e=>setDraft(e.target.value)} rows={5}/><footer><button type="button" onClick={()=>setEditing(false)}>キャンセル</button><button type="button" disabled={!draft.trim()} onClick={useCustom}>ボードに表示 <ArrowRight size={17}/></button></footer></div></div>}
 </main>
}
