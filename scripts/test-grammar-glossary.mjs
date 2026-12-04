import assert from 'node:assert/strict';
import {GRAMMAR_TOPICS} from '../src/lib/grammarTopics.mjs';
import {GRAMMAR_GLOSSARY,splitGrammarTerms,problemGlossary,explanationFor} from '../src/lib/grammarGlossary.mjs';
import {DIAGNOSTIC_TRACE_BANK,ADDITIONAL_TRACE_PRACTICE} from '../src/data/traceDiagnosticBank.mjs';
import {DIAGNOSTIC_BANK} from '../src/data/grammarDiagnostic.mjs';
import {makeDiagnostic,summarizeDiagnostic} from '../src/lib/grammarDiagnostic.mjs';
assert.equal(Object.keys(GRAMMAR_GLOSSARY).length,110);
for(const id of Object.keys(GRAMMAR_TOPICS)){const g=GRAMMAR_GLOSSARY[id];assert(g&&g.definition&&g.example&&g.translation&&g.point,id)}
assert.equal(splitGrammarTerms('非制限用法と制限用法').filter(x=>x.id).map(x=>x.id).join(','),'g_relative_nonrestrictive,restrictive');
assert.equal(splitGrammarTerms('現在分詞と過去分詞').filter(x=>x.id).length,2);
assert.equal(DIAGNOSTIC_TRACE_BANK.length,56);
assert.equal(ADDITIONAL_TRACE_PRACTICE.length,56);
const seen=new Set();
for(const p of [...DIAGNOSTIC_TRACE_BANK,...ADDITIONAL_TRACE_PRACTICE.map(x=>({...x.problem,topic:x.topic}))]){
 assert(!seen.has(p.id),p.id);seen.add(p.id);assert(p.explanation.length>10&&p.translation);assert(p.targetIndices.length&&p.targetIndices.every(i=>Number.isInteger(i)&&i>=0&&i<p.tokens.length));assert(p.modifiedIndices.every(i=>!p.targetIndices.includes(i)));assert(problemGlossary(p.topic,p).length);assert(explanationFor(p.topic,p).length>10);
}
for(const p of DIAGNOSTIC_BANK)assert(problemGlossary(p.topic,p).length);
for(let stage=1;stage<=7;stage++){const deck=makeDiagnostic(stage,()=>.3);assert.equal(deck.length,24+6*(stage-1));assert.equal(deck.filter(p=>p.type==='trace').length,8+2*(stage-1));assert.equal(summarizeDiagnostic(deck,Object.fromEntries(deck.map(p=>[p.id,p.answer]))).accuracy,100)}
assert(explanationFor('g_be_verb',{tokens:['They','are','ready.'],targetIndices:[1],explanation:'対象：are'}).includes('正解の範囲は「are」'));
console.log('Glossary: 110 entries covering 82 registered grammar units; 56 diagnostic traces and 56 practice traces validated.');
