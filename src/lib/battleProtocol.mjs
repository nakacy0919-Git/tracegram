export function orderedBattleProblems(course,config,getLevel){
  if(!course||course.categoryId!==config?.categoryId||!Array.isArray(config.problemIds)||!config.problemIds.length||config.problemIds.length>300||new Set(config.problemIds).size!==config.problemIds.length)return null;
  if(!['all',1,2,3].includes(config.level))return null;
  const map=new Map(course.problems.map(p=>[p.id,p]));
  const problems=config.problemIds.map(id=>map.get(id));
  if(problems.some(p=>!p||(config.level!=='all'&&getLevel(p)!==config.level)))return null;
  return problems;
}
export function makeBattleConfig(course,level,qty,getLevel,random=Math.random){
  const pool=course.problems.filter(p=>level==='all'||getLevel(p)===level);
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
  const n=Number(qty);const selected=pool.slice(0,Math.min(300,Number.isInteger(n)&&n>0?n:pool.length));
  return {categoryId:course.categoryId,level,problemIds:selected.map(p=>p.id),mode:'flow'};
}
export function validScore(payload,round){
  return !!round&&payload?.round===round&&Number.isSafeInteger(payload.score)&&payload.score>=0&&payload.score<=10000000&&Number.isSafeInteger(payload.combo)&&payload.combo>=0&&payload.combo<=10000&&Number.isSafeInteger(payload.completed)&&payload.completed>=0&&payload.completed<=300&&typeof payload.finished==='boolean'&&validLiveStatus(payload)&&((payload.firstCorrect===undefined&&payload.wrongAttempts===undefined)||(Number.isSafeInteger(payload.firstCorrect)&&payload.firstCorrect>=0&&payload.firstCorrect<=payload.completed&&Number.isSafeInteger(payload.wrongAttempts)&&payload.wrongAttempts>=0&&payload.wrongAttempts<=999999));
}

export function validLiveStatus(payload){
 if(payload?.liveStatus===undefined&&payload?.questionIndex===undefined)return true;
 return ['answering','tracing','correct','wrong','reading','finished'].includes(payload?.liveStatus)&&Number.isSafeInteger(payload.questionIndex)&&payload.questionIndex>=Math.max(0,payload.completed-1)&&payload.questionIndex<=payload.completed&&payload.questionIndex<300;
}
