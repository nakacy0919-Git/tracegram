// Geometry and persistent model for the teacher's editable canvas.
export const GRAMMAR_ROLES={
 S:{name:'主語',bg:'#eee5ff',ink:'#6846aa'},
 V:{name:'動詞',bg:'#ffedc6',ink:'#a2580b'},
 O:{name:'目的語',bg:'#deebff',ink:'#255fae'},
 C:{name:'補語',bg:'#d8f4e4',ink:'#137b55'},
 M:{name:'修飾語',bg:'#d6f2f6',ink:'#16768a'},
 O1:{name:'間接目的語',bg:'#deebff',ink:'#255fae'},
 O2:{name:'直接目的語',bg:'#deebff',ink:'#255fae'},
 other:{name:'自由ラベル',bg:'#f6e5e6',ink:'#9b5368'}
};
export const BOARD_FONTS=[
 ['classic','Georgia（従来）','Georgia, "Times New Roman", serif'],
 ['readable','Arial（読みやすい）','Arial, Helvetica, sans-serif'],
 ['humanist','Verdana（文字が明瞭）','Verdana, Geneva, sans-serif'],
 ['rounded','Trebuchet（やわらかい）','"Trebuchet MS", Arial, sans-serif'],
 ['textbook','Times（教科書風）','"Times New Roman", Times, serif']
];
export const defaultCanvasSettings={fontFace:'classic',spacing:.18,roleMode:'both',roleGap:12,penWidth:3};
export function sanitizeCanvasSettings(s){
 return {fontFace:BOARD_FONTS.some(f=>f[0]===s?.fontFace)?s.fontFace:'classic',
 spacing:Number.isFinite(s?.spacing)?Math.min(.65,Math.max(.04,s.spacing)):.18,
 roleMode:['symbol','jp','both'].includes(s?.roleMode)?s.roleMode:'both',
 roleGap:Number.isFinite(s?.roleGap)?clamp(s.roleGap,4,80):12,
 penWidth:[2,3,5,8].includes(s?.penWidth)?s.penWidth:3};
}
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
export function cleanTransform(t){
 return {dx:Number.isFinite(t?.dx)?clamp(t.dx,-2,2):0,dy:Number.isFinite(t?.dy)?clamp(t.dy,-2,2):0,
  rotation:Number.isFinite(t?.rotation)?((Math.round(t.rotation/90)*90%360)+360)%360:0,flip:Boolean(t?.flip),flipY:Boolean(t?.flipY)};
}
// Re-tracing the same grammatical role updates it, rather than creating a duplicate.
export function mergeRoles(roles){
 return roles.reduce((out,r)=>{
  const same=a=>a.role===r.role&&(r.role!=='other'||a.label===r.label)&&a.indices.some(i=>r.indices.includes(i));
  return [...out.filter(a=>!same(a)&&a.indices.join(',')!==r.indices.join(',')),r];
 },[]);
}
export function addRole(board,indices,role,label=''){
 if(!indices.length||!Object.hasOwn(GRAMMAR_ROLES,role)||role==='other'&&!label.trim())return board;
 return {...board,roles:mergeRoles([...(board.roles||[]),{indices:[...indices].sort((a,b)=>a-b),role,label:role==='other'?label.trim().slice(0,30):''}])};
}
export const toolSection=t=>({marker:'marker',box:'draw',arrow:'arrow',arrowLabel:'notes',role:'roles',pen:'pen',effect:'effect',guide:'guide',vocab:'vocab',eraser:'eraser'}[t]||'');
export function roleSize(role,mode,width){
 const content=role.role==='other'?role.label:(mode==='symbol'?role.role:GRAMMAR_ROLES[role.role].name);
 return Math.min(Math.max(35,width-10),Math.max(35,Array.from(content||'').length*(mode==='symbol'?11:14)+14));
}
export function rolePlacements(roles,rects,width,base,mode,obstacles=[],height=Infinity){
 const output=[];
 // Allocate actual rail and badge geometry separately. Adjacent grammatical
 // phrases share a baseline, even when the badge is wider than a short word.
 for(const [i,r] of roles.entries()){
  const rs=r.indices.map(j=>rects[j]).filter(Boolean);if(!rs.length)continue;
  const left=Math.min(...rs.map(a=>a.left)),right=Math.max(...rs.map(a=>a.right));
  const w=roleSize(r,mode,width),ideal=clamp((left+right)/2,w/2+5,Math.max(w/2+5,width-w/2-5));
  const h=r.role==='other'?Math.max(53,Math.ceil(Array.from(r.label||'').length/Math.max(1,Math.floor((w-14)/14)))*18+32):roleRowHeight(mode);
  let y=base,x=ideal;
  for(let pass=0;pass<obstacles.length+output.length+2;pass++){
   const peers=output.filter(p=>y<p.y+p.height+4&&y+h>p.y-4);
   const overlapping=peers.filter(p=>left<p.right-.5&&right>p.left+.5);
   const blocks=obstacles.filter(o=>left<o.right+1&&right>o.left-1&&y<o.bottom+5&&y+h>o.top-5);
   if(overlapping.length||blocks.length){y=Math.max(y,...overlapping.map(p=>p.y+p.height+6),...blocks.map(o=>o.bottom+6));continue}
   const badgeBlocks=[...peers.map(p=>({left:p.x-p.w/2,right:p.x+p.w/2,bottom:p.y+p.height})),...obstacles.filter(o=>y+5<o.bottom+3&&y+h>o.top-3)];
   const lo=w/2+5,hi=Math.max(lo,width-w/2-5);
   const candidates=[ideal,lo,hi,...badgeBlocks.flatMap(o=>[o.left-w/2-3,o.right+w/2+3])].filter(a=>a>=lo&&a<=hi).sort((a,b)=>Math.abs(a-ideal)-Math.abs(b-ideal));
   const valid=candidates.find(a=>badgeBlocks.every(o=>a+w/2<=o.left-3||a-w/2>=o.right+3));
   if(valid!==undefined){x=valid;break}
   y=Math.max(y+h+6,...badgeBlocks.map(o=>o.bottom+6));
  }
  const t=cleanTransform(r.transform),start=Math.min(left,x-w/2),end=Math.max(right,x+w/2);
  const dx=clamp(t.dx*width,5-start,Math.max(5-start,width-end-5));
  output.push({...r,i,left:left+dx,right:right+dx,x:x+dx,w,start:start+dx,end:end+dx,height:h,y:Math.max(4,Math.min(height-h-4,y+t.dy*(Number.isFinite(height)?height:0)))});
 }
 return output;
}
export const roleRowHeight=mode=>mode==='both'?69:43;
export function roleReserve(roles,rects,width,mode){
 if(!roles.length)return 0;
 if(!rects.length)return roles.length*roleRowHeight(mode)+12;
 return Math.max(0,...rolePlacements(roles,rects,width,0,mode).map(r=>r.y+r.height))+12;
}
export function pointsBounds(points){
 if(!points.length)return null;
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 return {left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...ys),bottom:Math.max(...ys)};
}
export const centerOf=b=>[(b.left+b.right)/2,(b.top+b.bottom)/2];
export function transformedPoint(point,center,t,width,height){
 const a=cleanTransform(t),theta=a.rotation*Math.PI/180,c=Math.round(Math.cos(theta)),s=Math.round(Math.sin(theta));
 const x=(point[0]-center[0])*(a.flip?-1:1),y=(point[1]-center[1])*(a.flipY?-1:1);
 return [center[0]+c*x-s*y+a.dx*width,center[1]+s*x+c*y+a.dy*height];
}
export function moveTransform(t,dx,dy,width,height){
 const a=cleanTransform(t);return cleanTransform({...a,dx:a.dx+dx/Math.max(1,width),dy:a.dy+dy/Math.max(1,height)});
}
export function transformObject(board,object,change){
 if(object.kind==='role'){
  if(!board.roles?.[object.i])return board;
  return {...board,roles:board.roles.map((r,i)=>i===object.i?{...r,transform:cleanTransform(change(cleanTransform(r.transform)))}:r)};
 }
 const a=board.arrows[object.i];if(!a)return board;
 const field=object.kind==='note'?'noteTransform':'transform';
 return {...board,arrows:board.arrows.map((arrow,i)=>i===object.i?{...arrow,[field]:cleanTransform(change(cleanTransform(arrow[field])))}:arrow)};
}
export function strokePoints(stroke,w,h){
 const p=stroke.points.map(([x,y])=>[x*w,y*h]);if(p.length===1)p.push([p[0][0]+.1,p[0][1]+.1]);
 return p.map(a=>a.join(',')).join(' ');
}
export function cleanStrokes(strokes,colors){
 return (Array.isArray(strokes)?strokes:[]).slice(-300).filter(s=>s&&colors.includes(s.color)&&Array.isArray(s.points)&&s.points.length&&s.points.length<=2500&&s.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))).map(s=>({...s,width:[2,3,5,8].includes(s.width)?s.width:3,points:s.points.map(p=>p.map(v=>clamp(v,0,1)))}));
}
export function markedEffectRanges(marks,indices){
 const selected=new Set(indices),groups=[];
 for(const i of Object.keys(marks||{}).map(Number).sort((a,b)=>a-b)){
  const prev=groups.at(-1);if(prev&&prev.color===marks[i]&&prev.indices.at(-1)===i-1)prev.indices.push(i);else groups.push({color:marks[i],indices:[i]});
 }
 return groups.filter(g=>g.indices.some(i=>selected.has(i))).map(g=>g.indices);
}
// Keep a label clear of the actual arrow strokes (including its arrowhead)
 // even when its parent is rotated or the label itself is dragged or rotated.
export function clearArrowLabel(line,tip,x,y,halfW,halfH,w,h,extra=[]){
 const margin=5,gap=10;
 const minX=halfW+margin,maxX=Math.max(minX,w-halfW-margin);
 const minY=halfH+margin,maxY=Math.max(minY,h-halfH-margin);
 x=clamp(x,minX,maxX);y=clamp(y,minY,maxY);
 const obstacles=[...line.slice(1).map((p,i)=>pointsBounds([line[i],p])),pointsBounds(tip),...extra].filter(Boolean)
  .map(b=>({left:b.left-halfW-gap,right:b.right+halfW+gap,top:b.top-halfH-gap,bottom:b.bottom+halfH+gap}));
 const clear=(a,b)=>!obstacles.some(o=>a>o.left&&a<o.right&&b>o.top&&b<o.bottom);
 if(clear(x,y))return [x,y];
 const xs=[x,minX,maxX],ys=[y,minY,maxY];
 for(const o of obstacles){xs.push(clamp(o.left,minX,maxX),clamp(o.right,minX,maxX));ys.push(clamp(o.top,minY,maxY),clamp(o.bottom,minY,maxY))}
 let best=[x,y],distance=Infinity;
 for(const a of xs)for(const b of ys){const d=(a-x)**2+(b-y)**2;if(d<distance&&clear(a,b)){best=[a,b];distance=d}}
 return best;
}
// Transform the arrow as a single object, including its arrowhead, then keep the
// associated explanation upright unless the explanation itself is rotated.
export function layoutEditableArrow(shape,vertices,note,arrow,w,h){
 if(!shape||!w||!h)return null;
 const head=shape.head.split(' ').map(p=>p.split(',').map(Number));
 const box=pointsBounds([...vertices,...head]),center=centerOf(box),t=cleanTransform(arrow.transform);
 const apply=p=>transformedPoint(p,center,t,w,h);
 let line=vertices.map(apply),tip=head.map(apply);
 const raw=pointsBounds([...line,...tip]),margin=8;
 const scale=Math.min(1,(Math.max(1,w-2*margin))/Math.max(1,raw.right-raw.left),(Math.max(1,h-2*margin))/Math.max(1,raw.bottom-raw.top));
 const mid=centerOf(raw),scaled=p=>[mid[0]+(p[0]-mid[0])*scale,mid[1]+(p[1]-mid[1])*scale];
 line=line.map(scaled);tip=tip.map(scaled);
 const b=pointsBounds([...line,...tip]),dx=b.left<margin?margin-b.left:b.right>w-margin?w-margin-b.right:0,dy=b.top<margin?margin-b.top:b.bottom>h-margin?h-margin-b.bottom:0;
 const shift=p=>[p[0]+dx,p[1]+dy];line=line.map(shift);tip=tip.map(shift);
 let label=null;
 if(note){
  const nt=cleanTransform(arrow.noteTransform);
  const nc=shift(scaled(apply([note.x,note.y+note.height/2])));
  // Reversing a label changes its position across the arrow, not glyph direction.
  const ac=centerOf(pointsBounds([...line,...tip]));
  const x=(nt.flip?2*ac[0]-nc[0]:nc[0])+nt.dx*w,y=(nt.flipY?2*ac[1]-nc[1]:nc[1])+nt.dy*h;
  const sideways=nt.rotation%180!==0,halfW=(sideways?note.height:note.width)/2,halfH=(sideways?note.width:note.height)/2;
  const [safeX,safeY]=clearArrowLabel(line,tip,x,y,halfW,halfH,w,h);
  label={...note,x:safeX,y:safeY,rotation:nt.rotation};
 }
 return {line,tip,label,box:pointsBounds([...line,...tip])};
}

export function editObjectBounds(layout,kind){
 if(!layout)return null;
 const label=layout.label;
 let noteBox=null;
 if(label){const sideways=label.rotation%180!==0,w=(sideways?label.height:label.width)/2,h=(sideways?label.width:label.height)/2;noteBox={left:label.x-w,right:label.x+w,top:label.y-h,bottom:label.y+h}}
 if(kind==='note')return noteBox;
 return noteBox?{left:Math.min(noteBox.left,layout.box.left),right:Math.max(noteBox.right,layout.box.right),top:Math.min(noteBox.top,layout.box.top),bottom:Math.max(noteBox.bottom,layout.box.bottom)}:layout.box;
}
export function constrainDrag(bounds,dx,dy,width,height){
 if(!bounds)return {dx,dy};
 const limit=(v,min,max)=>min<=max?clamp(v,min,max):0;
 return {dx:limit(dx,5-bounds.left,width-5-bounds.right),dy:limit(dy,5-bounds.top,height-5-bounds.bottom)};
}

// Pixel-aligned orthogonal segments and a single head, independent of SVG rasterization.
export function arrowSegments(line,stroke=6){
 return line.slice(1).map((p,i)=>{
  const a=line[i],x=Math.min(a[0],p[0]),y=Math.min(a[1],p[1]);
  return {left:x-stroke/2,top:y-stroke/2,width:Math.abs(a[0]-p[0])+stroke,height:Math.abs(a[1]-p[1])+stroke};
 });
}
export function arrowHeadGeometry(tip){
 const b=pointsBounds(tip),width=Math.max(1,b.right-b.left),height=Math.max(1,b.bottom-b.top);
 return {left:b.left,top:b.top,width,height,clipPath:'polygon('+tip.map(([x,y])=>((x-b.left)/width*100)+'% '+((y-b.top)/height*100)+'%').join(',')+')'};
}
export function arrowHit(layout,x,y,tolerance=12){
 if(!layout)return false;
 return arrowSegments(layout.line,tolerance*2).some(r=>x>=r.left&&x<=r.left+r.width&&y>=r.top&&y<=r.top+r.height)||
  (x>=Math.min(...layout.tip.map(p=>p[0]))-tolerance&&x<=Math.max(...layout.tip.map(p=>p[0]))+tolerance&&y>=Math.min(...layout.tip.map(p=>p[1]))-tolerance&&y<=Math.max(...layout.tip.map(p=>p[1]))+tolerance);
}
export function arrowObstacles(layout){
 if(!layout)return [];
 const b=editObjectBounds(layout,'note');
 return [...arrowSegments(layout.line).map(r=>({left:r.left,right:r.left+r.width,top:r.top,bottom:r.top+r.height})),pointsBounds(layout.tip),...(b?[b]:[])];
}
export function effectByToken(effects){
 const map={};for(const e of effects||[])for(const i of e.indices)map[i]=e;return map;
}

// A moved explanation must also avoid the other arrows and already placed notes.
export function settleArrowNotes(layouts,w,h){
 const rails=layouts.flatMap(l=>l?arrowObstacles({...l,label:null}):[]),placed=[];
 return layouts.map(l=>{
  if(!l?.label)return l;
  const n=l.label,sideways=n.rotation%180!==0,hw=(sideways?n.height:n.width)/2,hh=(sideways?n.width:n.height)/2;
  const [x,y]=clearArrowLabel([],[],n.x,n.y,hw,hh,w,h,[...rails,...placed]);
  const next={...l,label:{...n,x,y}};placed.push(editObjectBounds(next,'note'));return next;
 });
}
