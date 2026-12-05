import {GRAMMAR_ROLES,cleanTransform,cleanStrokes,mergeRoles} from './teachingCanvas.mjs';
export const INK=[
 {id:'blue',name:'青',mark:'#a8d7fa',stroke:'#2875aa'},
 {id:'green',name:'緑',mark:'#b5e8bd',stroke:'#348657'},
 {id:'yellow',name:'黄',mark:'#ffe18d',stroke:'#a77a19'},
 {id:'pink',name:'桃',mark:'#f8c4d6',stroke:'#b74d83'},
 {id:'purple',name:'紫',mark:'#d9c6fc',stroke:'#7955b2'},
 {id:'orange',name:'橙',mark:'#ffd0a0',stroke:'#b86429'},
 {id:'black',name:'濃灰',mark:'#d5dce0',stroke:'#34454c'},
 {id:'red',name:'赤',mark:'#ffc9c9',stroke:'#dc3545'}
];
export const SAMPLE_BOARD={id:'teaching-demo-1',tokens:['The','little','girl','who','is','reading','a','book','is','my','sister.'],translation:'本を読んでいる小さな女の子は、私の姉（妹）です。',modifiedIndices:[2],targetIndices:[3,4,5,6,7],hint:'who is reading a book が girl を詳しく説明しています。'};
export const blankBoard=()=>({marks:{},boxes:[],arrows:[],labels:[],roles:[],strokes:[],effects:[],guide:null});
export const range=(a,b)=>Array.from({length:Math.abs(b-a)+1},(_,i)=>Math.min(a,b)+i);
export function applyMark(board,indices,color){const marks={...board.marks};for(const i of indices)if(color)marks[i]=color;else delete marks[i];return {...board,marks,effects:color?board.effects||[]:(board.effects||[]).map(e=>({...e,indices:e.indices.filter(i=>marks[i])})).filter(e=>e.indices.length)}}
export function addArrow(board,from,to,color,side='below',height='short'){if(!from.length||!to.length||from.some(i=>to.includes(i)))return board;if(board.arrows.some(a=>a.side===side&&a.from.join(',')===from.join(',')&&a.to.join(',')===to.join(',')))return board;return {...board,arrows:[...board.arrows,{from:[...from],to:[...to],color,side:side==='above'?'above':'below',height:validHeight(height)}]}}
function validRange(a,n){return Array.isArray(a)&&a.length>0&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<n)}
export function sanitizeBoard(board,n){const valid=i=>Number.isInteger(i)&&i>=0&&i<n;const validColor=c=>INK.some(x=>x.id===c);return {strokes:cleanStrokes(board?.strokes,INK.map(c=>c.id)),roles:mergeRoles((Array.isArray(board?.roles)?board.roles:[]).filter(r=>r&&validRange(r.indices,n)&&Object.hasOwn(GRAMMAR_ROLES,r.role)&&(r.role!=='other'||typeof r.label==='string'&&r.label.trim())).map(r=>({...r,label:typeof r.label==='string'?r.label.slice(0,30):'',transform:cleanTransform(r.transform)}))),effects:(Array.isArray(board?.effects)?board.effects:[]).filter(e=>e&&validRange(e.indices,n)&&validColor(e.color)).map(e=>({...e,mode:e.mode==='pulse'?'pulse':'glow'})),boxes:(Array.isArray(board?.boxes)?board.boxes:[]).filter(b=>b&&validRange(b.indices,n)&&validColor(b.color)).map(b=>({...b,width:[2,4,6].includes(b.width)?b.width:4})),labels:(Array.isArray(board?.labels)?board.labels:[]).filter(l=>l&&validRange(l.indices,n)&&['target','modifier'].includes(l.role)&&validColor(l.color)),guide:board?.guide&&validRange(board.guide.target,n)&&(!board.guide.modifier||validRange(board.guide.modifier,n)&&!board.guide.modifier.some(i=>board.guide.target.includes(i)))?{target:[...board.guide.target],modifier:board.guide.modifier?[...board.guide.modifier]:null}:null,marks:Object.fromEntries(Object.entries(board?.marks||{}).filter(([i,c])=>valid(Number(i))&&validColor(c))),arrows:(Array.isArray(board?.arrows)?board.arrows:[]).filter(a=>a&&Array.isArray(a.from)&&a.from.length&&a.from.every(valid)&&Array.isArray(a.to)&&a.to.length&&a.to.every(valid)&&!a.from.some(i=>a.to.includes(i))&&validColor(a.color)).map(a=>({...a,side:a.side==='above'?'above':'below',height:validHeight(a.height),transform:cleanTransform(a.transform),noteTransform:cleanTransform(a.noteTransform),label:typeof a.label==='string'?a.label.slice(0,60):undefined}))}}
function anchor(indices,rects,side){const available=indices.map(i=>rects[i]).filter(Boolean);if(!available.length)return null;const r=available[Math.floor((available.length-1)/2)];const row=available.filter(a=>Math.abs(a.top-r.top)<4);return {x:(Math.min(...row.map(a=>a.left))+Math.max(...row.map(a=>a.right)))/2,y:side==='above'?Math.min(...row.map(a=>a.top))-4:Math.max(...row.map(a=>a.bottom))+4,top:r.top,bottom:r.bottom}}
export function arrowPath(a,rects,width,lane=0){
 const side=a.side==='above'?'above':'below',sign=side==='above'?-1:1,from=anchor(a.from,rects,side),to=anchor(a.to,rects,side);if(!from||!to)return null;
 const offset=arrowOffset(a,lane);
 if(Math.abs(from.top-to.top)<4){const y=(sign===1?Math.max(from.y,to.y):Math.min(from.y,to.y))+sign*offset;return 'M '+from.x+' '+from.y+' V '+y+' H '+to.x+' V '+to.y}
 // For wrapped text, keep vertical cross-row travel in the right margin
 // so that the arrow does not run through the words. The final leg still points up.
 const fy=from.y+sign*offset,ty=to.y+sign*offset,rail=Math.max(from.x+10,to.x+10,width-18-(lane%3)*13);
 return 'M '+from.x+' '+from.y+' V '+fy+' H '+rail+' V '+ty+' H '+to.x+' V '+to.y;
}

export const ROLE_LABEL={target:'修飾される語',modifier:'修飾するまとまり'};
export function guideStage(board){return !board.guide?.target?'target':!board.guide.modifier?'modifier':'relation'}
export function markGuide(board,indices,color){
 const stage=guideStage(board);
 if(!indices.length||stage==='relation'||(stage==='modifier'&&indices.some(i=>board.guide.target.includes(i))))return board;
 const marked=applyMark(board,indices,color);
 return {...marked,labels:[...(board.labels||[]),{role:stage,indices:[...indices],color}],guide:stage==='target'?{target:[...indices],modifier:null}:{...board.guide,modifier:[...indices]}};
}
export function revealRelation(board,color='black',height='medium'){
 if(guideStage(board)!=='relation')return board;
 const next=addArrow(board,board.guide.modifier,board.guide.target,color,'below',height);
 if(next===board)return board;
 return {...next,arrows:next.arrows.map((a,i)=>i===next.arrows.length-1?{...a,relation:true}:a),guide:null};
}
export function eraseAnnotations(board,indices){
 const overlaps=a=>a?.some(i=>indices.includes(i));
 const next=applyMark(board,indices,null);
 return {...next,roles:(next.roles||[]).filter(r=>!overlaps(r.indices)),boxes:(next.boxes||[]).filter(b=>!overlaps(b.indices)),labels:(next.labels||[]).filter(l=>!overlaps(l.indices)),arrows:next.arrows.filter(a=>!overlaps(a.from)&&!overlaps(a.to)),guide:overlaps(next.guide?.target)||overlaps(next.guide?.modifier)?null:next.guide};
}
export function labelPositions(labels,rects,width){
 const placed=[];
 for(const [i,l] of labels.entries()){
  const a=anchor(l.indices,rects,'above');if(!a)continue;
  const w=Math.min(width,l.role==='modifier'?164:138),x=Math.max(w/2+3,Math.min(width-w/2-3,a.x));
  let lane=0;while(placed.some(p=>Math.abs(p.top-a.top)<4&&p.lane===lane&&Math.abs(p.x-x)<(p.w+w)/2+7))lane++;
  placed.push({...l,i,w,x,top:a.top,lane,y:a.y-6-lane*31});
 }
 return placed;
}
export function relationLabelPosition(a,rects,width,lane=0){
 const from=anchor(a.from,rects,'below'),to=anchor(a.to,rects,'below');if(!from||!to)return null;
 const offset=arrowOffset(a,lane),rail=Math.max(from.x+10,to.x+10,width-18-(lane%3)*13);
 const same=Math.abs(from.top-to.top)<4;
 const x=same?(from.x+to.x)/2:(rail+to.x)/2;
 return {x:Math.max(53,Math.min(width-53,x)),y:(same?Math.max(from.y,to.y):to.y)+offset+10};
}

export function markGroups(marks){
 const groups=[];
 for(const i of Object.keys(marks||{}).map(Number).sort((a,b)=>a-b)){
  const color=marks[i],last=groups[groups.length-1];
  if(last&&last.color===color&&last.indices[last.indices.length-1]===i-1)last.indices.push(i);
  else groups.push({color,indices:[i]});
 }
 return groups;
}
export function bounds(indices,rects,pad=2){
 const rs=indices.map(i=>rects[i]).filter(Boolean);if(!rs.length)return null;
 const x=Math.min(...rs.map(r=>r.left))-pad,y=Math.min(...rs.map(r=>r.top))-pad;
 return {x,y,width:Math.max(...rs.map(r=>r.right))+pad-x,height:Math.max(...rs.map(r=>r.bottom))+pad-y};
}
export function snapGroup(board,indices){
 const groups=[...(board.boxes||[])].reverse().concat(markGroups(board.marks));
 const g=groups.find(g=>indices.every(i=>g.indices.includes(i)));
 return g?[...g.indices]:indices;
}
export function addBox(board,indices,color,width=4){
 if(!indices.length)return board;
 return {...board,boxes:[...(board.boxes||[]).filter(b=>b.indices.join(',')!==indices.join(',')),{indices:[...indices],color,width}]};
}
export function arrowShape(a,rects,width,lane=0){
 const path=arrowPath(a,rects,width,lane),side=a.side==='above'?'above':'below',to=anchor(a.to,rects,side);
 if(!path||!to)return null;
 const sign=side==='above'?-1:1,base=to.y+sign*18;
 return {path:path.replace(/ V [-.\d]+$/,' V '+(base-sign*3)),head:to.x+','+to.y+' '+(to.x-10)+','+base+' '+(to.x+10)+','+base};
}
// Explicit numeric vertices keep the full horizontal rail and arrowhead connected.
export function arrowVertices(path){
 if(!path)return [];
 const [_,x,y,...commands]=path.split(' ');let px=Number(x),py=Number(y);
 const vertices=[[px,py]];
 for(let i=0;i<commands.length;i+=2){const value=Number(commands[i+1]);if(commands[i]==='H')px=value;else if(commands[i]==='V')py=value;vertices.push([px,py])}
 return vertices;
}
export function fitFont(natural,available,desired){return natural>0?Math.min(desired,desired*available/natural):desired}

export const HEIGHTS={short:30,medium:64,long:110};
export const ARROW_TERMS=['修飾関係','修飾している','具体的に説明','内容を説明','同格','主語と動詞','目的語と補語','時・理由・条件','指し示す','対比','因果関係'];
export function validHeight(h){return Object.hasOwn(HEIGHTS,h)?h:'short'}
export function arrowOffset(a,lane=0){return HEIGHTS[validHeight(a.height)]+(a.side==='above'?55:0)+(lane%3)*13}
export function arrowLabel(a){return typeof a.label==='string'?a.label:a.relation?'修飾関係':''}
export function arrowNotePosition(a,rects,width,lane=0){const side=a.side==='above'?'above':'below',f=anchor(a.from,rects,side),t=anchor(a.to,rects,side);if(!f||!t)return null;const offset=arrowOffset(a,lane);const y=(side==='above'?Math.min(f.y,t.y)-offset-22:Math.max(f.y,t.y)+offset+22);return {x:Math.max(12,Math.min(width-12,(f.x+t.x)/2)),y,side}}
export function setArrowNote(board,index,label){if(!board.arrows[index])return board;return {...board,arrows:board.arrows.map((a,i)=>i===index?{...a,label:String(label).trim().slice(0,60)}:a)}}
export function addEffect(board,indices,color,mode){return {...board,effects:[...(board.effects||[]).map(e=>({...e,indices:e.indices.filter(i=>!indices.includes(i))})).filter(e=>e.indices.length),{indices:[...indices],color,mode:mode==='pulse'?'pulse':'glow'}]}}
export function eraseObjects(board,objects){
 const keys=new Set(objects),marks={...board.marks};
 markGroups(board.marks).forEach((g,i)=>{if(keys.has('mark:'+i))for(const j of g.indices)delete marks[j]});
 const remove=(items,kind)=>(items||[]).filter((_,i)=>!keys.has(kind+':'+i));
 const labels=remove(board.labels,'label');
 const guide=labels.length!==(board.labels||[]).length||keys.size&&markGroups(board.marks).some((g,i)=>keys.has('mark:'+i)&&g.indices.some(j=>board.guide?.target?.includes(j)||board.guide?.modifier?.includes(j)))?null:board.guide;
 return {...board,marks,roles:remove(board.roles,'role'),strokes:remove(board.strokes,'stroke'),boxes:remove(board.boxes,'box'),effects:remove(board.effects,'effect').map(e=>({...e,indices:e.indices.filter(i=>marks[i])})).filter(e=>e.indices.length),labels,guide,arrows:board.arrows.map((a,i)=>keys.has('note:'+i)?{...a,label:''}:a).filter((_,i)=>!keys.has('arrow:'+i))};
}
export function resizeSidebar(start,dx,max){const n=start+dx;return n<105?0:Math.max(155,Math.min(max,n))}
export function clampPan(value,top,bottom,height,above,below){const min=above-top,max=height-below-bottom;return min>max?0:Math.min(max,Math.max(min,value))}

export const VOCADASH_ORIGIN='https://vocadash.pic-speak-story.com';
export function vocabularyWord(raw){return String(raw||'').trim().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'').replace(/’/g,"'").slice(0,100)}
export function vocabularyUrl(raw,mode){const word=vocabularyWord(raw);if(!word)return null;const q=encodeURIComponent(word);const path=mode==='sheet'?'vocasheet=1&embed=1&q='+q:mode==='universe'?'universe='+q:mode==='dash'?'dash='+q:null;return path?VOCADASH_ORIGIN+'/?'+path:null}
export function translationTop(rects,arrows){const bottom=Math.max(0,...rects.map(r=>r.bottom));return bottom+Math.max(30,...arrows.map((a,i)=>a.side==='above'?0:arrowOffset(a,i)+(arrowLabel(a)?58:20)))+20}

// Notes occupy dedicated rows beyond all arrows and grammar labels, not the rail itself.
// A conservative per-character width accounts for Japanese, Latin text and emoji.
export function arrowNoteMetrics(a,width){
 const text=arrowLabel(a);const available=Math.max(40,width-20);
 const w=Math.min(available,Math.max(80,Array.from(text).length*18+26));
 const charsPerLine=Math.max(1,Math.floor((w-24)/18));
 return {width:w,height:Math.ceil(Array.from(text).length/charsPerLine)*20+12};
}
export function annotationSpace(arrows,labels,width){
 const topRail=Math.max(0,...arrows.map((a,i)=>a.side==='above'?arrowOffset(a,i)+4:0),labels.length?44+labels.length*32:0);
 const bottomRail=Math.max(0,...arrows.map((a,i)=>a.side!=='above'?arrowOffset(a,i)+4:0));
 let above=topRail,below=bottomRail;
 const notes=[];
 arrows.forEach((a,i)=>{
  if(!arrowLabel(a))return;
  const metrics=arrowNoteMetrics(a,width);
  const side=a.side==='above'?'above':'below';
  const distance=(side==='above'?above:below)+12;
  notes.push({i,side,distance,...metrics});
  if(side==='above')above=distance+metrics.height;else below=distance+metrics.height;
 });
 return {above,below,notes};
}
export function annotationNotes(arrows,labels,rects,width){
 if(!rects.length||!width)return [];
 const top=Math.min(...rects.map(r=>r.top)),bottom=Math.max(...rects.map(r=>r.bottom));
 return annotationSpace(arrows,labels,width).notes.flatMap(n=>{
  const a=arrows[n.i],f=anchor(a.from,rects,n.side),t=anchor(a.to,rects,n.side);
  if(!f||!t)return [];
  const x=Math.max(n.width/2+10,Math.min(width-n.width/2-10,(f.x+t.x)/2));
  const y=n.side==='above'?top-n.distance-n.height:bottom+n.distance;
  return [{...n,x,y}];
 });
}
