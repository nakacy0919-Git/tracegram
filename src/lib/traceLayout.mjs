// Width-adaptive typography: preserve sensible word hit areas and allow intentional wrapping.
export const TRACE_SCALES=[.75,.9,1,1.15,1.3,1.5,1.75];
export function traceFontSize(width, wordEms, scale=1) {
  if(!width||!wordEms.length)return 40;
  const total=wordEms.reduce((a,b)=>a+b,0);
  const maxWord=Math.max(...wordEms);
  const minimum=Math.min(44,Math.max(25,width*.075));
  const maximum=Math.min(90,Math.max(36,width*.085));
  const base=Math.max(minimum,Math.min(maximum,width*.96/total));
  return Math.max(12,Math.floor(Math.min(base*scale,width*.98/maxWord,150)));
}
export function traceRows(tops) {
  let row=0;
  return tops.map((top,i)=>{if(i&&Math.abs(top-tops[i-1])>3)row++;return row;});
}
