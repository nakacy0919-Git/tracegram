// Winners are finalized only after the server closes the round.
// A disconnected or early-exiting player cannot win an incomplete round.
export function accuracyPercent(first,total){
 return Number.isInteger(first)&&Number.isInteger(total)&&total>0&&first>=0&&first<=total?Math.round(100*first/total):null;
}
export function battleStandings(players,total,phase){
 const list=Object.values(players||{}).map(p=>({...p,complete:p.finished===true&&total>0&&p.completed>=total,accuracy:accuracyPercent(p.firstCorrect,total)}));
 list.sort((a,b)=>(phase==='finished'?Number(b.complete)-Number(a.complete):0)||(b.score||0)-(a.score||0)||String(a.id).localeCompare(String(b.id)));
 const leader=list.find(p=>p.complete);
 const winnerIds=phase==='finished'&&leader?list.filter(p=>p.complete&&p.score===leader.score).map(p=>p.id):[];
 return {list,winnerIds,final:phase==='finished'};
}
