// Host Theater reconstructs learning state from room snapshots. No microphone,
// device screen recording, selected words, or solution indices are transmitted.
export const LIVE_LABELS={answering:'考え中',tracing:'トレース中',correct:'正解！',wrong:'復習・音読ミッション',reading:'音読ボーナス',finished:'FINISH',offline:'再接続待ち',incomplete:'未完了'};
export function theaterPlayer(player,total,phase='running'){
 const completed=Math.max(0,Math.min(total,Number(player.completed)||0));
 const finished=player.finished===true;
 const index=Number.isInteger(player.questionIndex)?Math.max(0,Math.min(total-1,player.questionIndex)):Math.max(0,Math.min(total-1,completed));
 const status=finished?(completed===total?'finished':'incomplete'):phase==='finished'?'incomplete':player.online===false?'offline':Object.hasOwn(LIVE_LABELS,player.liveStatus)?player.liveStatus:'answering';
 const first=player.firstCorrect;
 const accuracy=completed>0&&Number.isInteger(first)&&first>=0&&first<=completed?Math.round(first/completed*100):null;
 return {...player,completed,index,status,accuracy,progress:total?Math.round(completed/total*100):0};
}
export function theaterEvents(previous,next){
 const before=new Map(previous.map(p=>[p.id,p]));
 return next.flatMap(p=>{
  const old=before.get(p.id);if(!old)return [];
  const events=[];
  if(p.completed>old.completed)events.push({id:p.id,name:p.name,kind:'correct',text:p.completed+'問クリア'});
  if(Number(p.wrongAttempts||0)>Number(old.wrongAttempts||0))events.push({id:p.id,name:p.name,kind:'wrong',text:'復習ミッションへ'});
  if(p.status==='reading'&&old.status!=='reading')events.push({id:p.id,name:p.name,kind:'reading',text:'音読ボーナス獲得'});
  if(p.status==='finished'&&old.status!=='finished')events.push({id:p.id,name:p.name,kind:'finished',text:'全問クリア！'});
  return events;
 });
}
