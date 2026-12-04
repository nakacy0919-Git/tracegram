// Keep choices within the selected lesson pool, with no duplicate full count.
export function missionCounts(available){
 if(!Number.isSafeInteger(available)||available<=0)return [];
 return [...[5,10,20,50].filter(n=>n<available),'all'];
}
export function resolveMissionCount(requested,available){
 const choices=missionCounts(available);
 if(!choices.length)return null;
 if(choices.includes(requested))return requested;
 if(requested===available)return 'all';
 if(choices.includes(10))return 10;
 return 'all';
}
export function missionCountLabel(q,n){
 if(q==='all')return {title:'すべて',detail:'収録問題に挑戦'};
 if(n<=5)return {title:'お試し',detail:'サクッと確認'};
 if(n<=10)return {title:'スタンダード',detail:'理解を定着'};
 if(n<=20)return {title:'じっくり',detail:'しっかり練習'};
 return {title:'チャレンジ',detail:'集中トレーニング'};
}
