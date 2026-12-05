export const INK=[
 {id:'blue',name:'青',mark:'#a8d7fa',stroke:'#2875aa'},
 {id:'green',name:'緑',mark:'#b5e8bd',stroke:'#348657'},
 {id:'yellow',name:'黄',mark:'#ffe18d',stroke:'#a77a19'},
 {id:'pink',name:'桃',mark:'#f8c4d6',stroke:'#b74d83'},
 {id:'purple',name:'紫',mark:'#d9c6fc',stroke:'#7955b2'},
 {id:'orange',name:'橙',mark:'#ffd0a0',stroke:'#b86429'},
 {id:'black',name:'濃灰',mark:'#d5dce0',stroke:'#34454c'}
];
export const SAMPLE_BOARD={id:'teaching-demo-1',tokens:['The','little','girl','who','is','reading','a','book','is','my','sister.'],translation:'本を読んでいる小さな女の子は、私の姉（妹）です。',modifiedIndices:[2],targetIndices:[3,4,5,6,7],hint:'who is reading a book が girl を詳しく説明しています。'};
export const blankBoard=()=>({marks:{},boxes:[],arrows:[],labels:[],guide:null});
export const range=(a,b)=>Array.from({length:Math.abs(b-a)+1},(_,i)=>Math.min(a,b)+i);
export function applyMark(board,indices,color){const marks={...board.marks};for(const i of indices)if(color)marks[i]=color;else delete marks[i];return {...board,marks}}
export function addArrow(board,from,to,color,side='below'){if(!from.length||!to.length||from.some(i=>to.includes(i)))return board;return {...board,arrows:[...board.arrows,{from:[...from],to:[...to],color,side:side==='above'?'above':'below'}]}}
function validRange(a,n){return Array.isArray(a)&&a.length>0&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<n)}
export function sanitizeBoard(board,n){const valid=i=>Number.isInteger(i)&&i>=0&&i<n;const validColor=c=>INK.some(x=>x.id===c);return {boxes:(Array.isArray(board?.boxes)?board.boxes:[]).filter(b=>b&&validRange(b.indices,n)&&validColor(b.color)).map(b=>({...b,width:[2,4,6].includes(b.width)?b.width:4})),labels:(Array.isArray(board?.labels)?board.labels:[]).filter(l=>l&&validRange(l.indices,n)&&['target','modifier'].includes(l.role)&&validColor(l.color)),guide:board?.guide&&validRange(board.guide.target,n)&&(!board.guide.modifier||validRange(board.guide.modifier,n)&&!board.guide.modifier.some(i=>board.guide.target.includes(i)))?{target:[...board.guide.target],modifier:board.guide.modifier?[...board.guide.modifier]:null}:null,marks:Object.fromEntries(Object.entries(board?.marks||{}).filter(([i,c])=>valid(Number(i))&&validColor(c))),arrows:(Array.isArray(board?.arrows)?board.arrows:[]).filter(a=>a&&Array.isArray(a.from)&&a.from.length&&a.from.every(valid)&&Array.isArray(a.to)&&a.to.length&&a.to.every(valid)&&!a.from.some(i=>a.to.includes(i))&&validColor(a.color)).map(a=>({...a,side:a.side==='above'?'above':'below'}))}}
function anchor(indices,rects,side){const available=indices.map(i=>rects[i]).filter(Boolean);if(!available.length)return null;const r=available[Math.floor((available.length-1)/2)];const row=available.filter(a=>Math.abs(a.top-r.top)<4);return {x:(Math.min(...row.map(a=>a.left))+Math.max(...row.map(a=>a.right)))/2,y:side==='above'?Math.min(...row.map(a=>a.top))-4:Math.max(...row.map(a=>a.bottom))+4,top:r.top,bottom:r.bottom}}
export function arrowPath(a,rects,width,lane=0){
 const side=a.side==='above'?'above':'below',sign=side==='above'?-1:1,from=anchor(a.from,rects,side),to=anchor(a.to,rects,side);if(!from||!to)return null;
 const offset=(side==='above'?85:30)+(lane%3)*13;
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
export function revealRelation(board,color='black'){
 if(guideStage(board)!=='relation')return board;
 const next=addArrow(board,board.guide.modifier,board.guide.target,color);
 if(next===board)return board;
 return {...next,arrows:next.arrows.map((a,i)=>i===next.arrows.length-1?{...a,relation:true}:a),guide:null};
}
export function eraseAnnotations(board,indices){
 const overlaps=a=>a?.some(i=>indices.includes(i));
 const next=applyMark(board,indices,null);
 return {...next,boxes:(next.boxes||[]).filter(b=>!overlaps(b.indices)),labels:(next.labels||[]).filter(l=>!overlaps(l.indices)),arrows:next.arrows.filter(a=>!overlaps(a.from)&&!overlaps(a.to)),guide:overlaps(next.guide?.target)||overlaps(next.guide?.modifier)?null:next.guide};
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
 const offset=30+(lane%3)*13,rail=Math.max(from.x+10,to.x+10,width-18-(lane%3)*13);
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
 return {path:path.replace(/ V [-.\d]+$/,' V '+(base+sign*2)),head:to.x+','+to.y+' '+(to.x-10)+','+base+' '+(to.x+10)+','+base};
}
export function fitFont(natural,available,desired){return natural>0?Math.min(desired,desired*available/natural):desired}
