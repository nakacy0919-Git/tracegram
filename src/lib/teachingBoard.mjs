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
export const blankBoard=()=>({marks:{},arrows:[]});
export const range=(a,b)=>Array.from({length:Math.abs(b-a)+1},(_,i)=>Math.min(a,b)+i);
export function applyMark(board,indices,color){const marks={...board.marks};for(const i of indices)if(color)marks[i]=color;else delete marks[i];return {...board,marks}}
export function addArrow(board,from,to,color,side='below'){if(!from.length||!to.length||from.some(i=>to.includes(i)))return board;return {...board,arrows:[...board.arrows,{from:[...from],to:[...to],color,side:'below'}]}}
export function sanitizeBoard(board,n){const valid=i=>Number.isInteger(i)&&i>=0&&i<n;const validColor=c=>INK.some(x=>x.id===c);return {marks:Object.fromEntries(Object.entries(board?.marks||{}).filter(([i,c])=>valid(Number(i))&&validColor(c))),arrows:(Array.isArray(board?.arrows)?board.arrows:[]).filter(a=>a&&Array.isArray(a.from)&&a.from.length&&a.from.every(valid)&&Array.isArray(a.to)&&a.to.length&&a.to.every(valid)&&!a.from.some(i=>a.to.includes(i))&&validColor(a.color)).map(a=>({...a,side:'below'}))}}
function anchor(indices,rects,side){const available=indices.map(i=>rects[i]).filter(Boolean);if(!available.length)return null;const r=available[Math.floor((available.length-1)/2)];const row=available.filter(a=>Math.abs(a.top-r.top)<4);return {x:(Math.min(...row.map(a=>a.left))+Math.max(...row.map(a=>a.right)))/2,y:side==='above'?Math.min(...row.map(a=>a.top))-4:Math.max(...row.map(a=>a.bottom))+4,top:r.top,bottom:r.bottom}}
export function arrowPath(a,rects,width,lane=0){
 const from=anchor(a.from,rects,'below'),to=anchor(a.to,rects,'below');if(!from||!to)return null;
 const offset=30+(lane%3)*13;
 // A square U: down from modifier, horizontal rail, up to modified word.
 if(Math.abs(from.top-to.top)<4){const y=Math.max(from.y,to.y)+offset;return 'M '+from.x+' '+from.y+' V '+y+' H '+to.x+' V '+to.y}
 // For wrapped text, keep vertical cross-row travel in the right margin
 // so that the arrow does not run through the words. The final leg still points up.
 const fy=from.y+offset,ty=to.y+offset,rail=Math.max(from.x+10,to.x+10,width-18-(lane%3)*13);
 return 'M '+from.x+' '+from.y+' V '+fy+' H '+rail+' V '+ty+' H '+to.x+' V '+to.y;
}
