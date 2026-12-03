// Per-question progress is local to the browser. Distinct solved IDs
// determine coverage; retries never inflate the numerator.
export const PROGRESS_KEY='tracegram_problem_progress_v1';
export function readProgress(storage=globalThis.localStorage){
  try{const raw=JSON.parse(storage.getItem(PROGRESS_KEY)||'{}');return raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{}}catch{return {}}
}
export function recordProblem(id,correct,storage=globalThis.localStorage){
  if(typeof id!=='string'||!id||id==='__proto__'||id==='constructor'||id==='prototype')return;
  try{const data=readProgress(storage);const old=data[id]||{};data[id]={attempts:(Number(old.attempts)||0)+1,correct:(Number(old.correct)||0)+(correct?1:0),solved:!!old.solved||correct,firstCorrect:old.attempts?!!old.firstCorrect:correct,at:Date.now()};storage.setItem(PROGRESS_KEY,JSON.stringify(data))}catch{}
}
export function courseProgress(course,data){
  const ids=[...new Set((course.problems||[]).map(p=>p.id).filter(Boolean))];
  let solved=0,attempted=0,first=0;
  for(const id of ids){const p=data[id];if(p?.attempts>0){attempted++;if(p.solved)solved++;if(p.firstCorrect)first++}}
  return {total:ids.length,solved,attempted,coverage:ids.length?Math.round(solved/ids.length*100):0,accuracy:attempted?Math.round(first/attempted*100):null};
}
export function aggregateProgress(courses,data){return courseProgress({problems:courses.flatMap(c=>c.problems||[])},data)}
