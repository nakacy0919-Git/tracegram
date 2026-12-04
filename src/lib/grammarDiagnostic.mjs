import {DIAGNOSTIC_BANK} from '../data/grammarDiagnostic.mjs';
import {DIAGNOSTIC_TRACE_BANK} from '../data/traceDiagnosticBank.mjs';
import {GRAMMAR_TOPICS} from './grammarTopics.mjs';
export function shuffled(items,random=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function makeDiagnostic(stage,random=Math.random){
 if(!Number.isInteger(stage)||stage<1||stage>7)return [];
 const pool=[];
 for(let s=1;s<=stage;s++){
  const items=DIAGNOSTIC_BANK.filter(q=>q.stage===s);
  const trace=DIAGNOSTIC_TRACE_BANK.filter(q=>q.stage===s);
  if(s===stage){pool.push(...items,...trace);continue}
  pool.push(...shuffled(trace,random).slice(0,2));
  const groups=new Map();for(const q of items){const strand=GRAMMAR_TOPICS[q.topic].strand;if(!groups.has(strand))groups.set(strand,[]);groups.get(strand).push(q)}
  const queues=shuffled([...groups.values()],random).map(g=>shuffled(g,random));
  let n=0;while(n<4&&queues.some(g=>g.length))for(const g of queues){if(n<4&&g.length){pool.push(g.pop());n++}}
 }
 return shuffled(pool,random).map(q=>({...q,...(q.type==='trace'?{}:{options:shuffled(q.options,random)})}));
}
export function summarizeDiagnostic(questions,answers){
 const scored=questions.map(q=>({...q,chosen:answers[q.id]??null,correct:q.type==='trace'?sameTrace(answers[q.id],q.answer):answers[q.id]===q.answer}));
 const correct=scored.filter(q=>q.correct).length;
 const group=key=>{const map=new Map();for(const q of scored){const id=key(q);if(!map.has(id))map.set(id,{id,total:0,correct:0});const g=map.get(id);g.total++;if(q.correct)g.correct++}return [...map.values()]};
 return {correct,total:scored.length,accuracy:scored.length?Math.round(100*correct/scored.length):0,unknown:scored.filter(q=>q.chosen===null).length,scored,stages:group(q=>q.stage).sort((a,b)=>a.id-b.id),strands:group(q=>GRAMMAR_TOPICS[q.topic].strand),review:[...new Set(scored.filter(q=>!q.correct).map(q=>q.topic))]};
}

export function sameTrace(a,b){return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&new Set(a).size===a.length&&a.every(i=>b.includes(i))}
export function answerText(q,a){return a==null?'わからない':q.type==='trace'?a.map(i=>q.tokens[i]).join(' '):String(a)}
