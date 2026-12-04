import assert from 'node:assert/strict';
import {DIAGNOSTIC_BANK,DIAGNOSTIC_STAGES} from '../src/data/grammarDiagnostic.mjs';
import {makeDiagnostic,summarizeDiagnostic} from '../src/lib/grammarDiagnostic.mjs';
import {GRAMMAR_TOPICS} from '../src/lib/grammarTopics.mjs';
assert.equal(DIAGNOSTIC_STAGES.length,7);assert.equal(DIAGNOSTIC_BANK.length,112);
assert.equal(new Set(DIAGNOSTIC_BANK.map(q=>q.id)).size,112);
for(const q of DIAGNOSTIC_BANK){assert(GRAMMAR_TOPICS[q.topic]);assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));assert(q.explanation.length>8)}
for(let s=1;s<=7;s++){const d=makeDiagnostic(s,()=>.3);assert.equal(d.length,16+4*(s-1));assert.equal(new Set(d.map(q=>q.id)).size,d.length);for(let k=1;k<=s;k++)assert.equal(d.filter(q=>q.stage===k).length,k===s?16:4);assert(d.every(q=>q.stage<=s));const a=Object.fromEntries(d.map(q=>[q.id,q.answer]));assert.equal(summarizeDiagnostic(d,a).accuracy,100);a[d[0].id]=null;const r=summarizeDiagnostic(d,a);assert.equal(r.correct,d.length-1);assert.equal(r.unknown,1);assert(r.review.includes(d[0].topic))}
assert.deepEqual(makeDiagnostic(0),[]);console.log('Grammar diagnostic: 112 original items, seven cumulative tests, valid topics/options, correct scoring and targeted review passed.');
