import assert from 'node:assert/strict';
import {DIAGNOSTIC_BANK,DIAGNOSTIC_STAGES} from '../src/data/grammarDiagnostic.mjs';
import {makeDiagnostic,summarizeDiagnostic} from '../src/lib/grammarDiagnostic.mjs';
import {GRAMMAR_TOPICS} from '../src/lib/grammarTopics.mjs';
assert.equal(DIAGNOSTIC_STAGES.length,7);assert.equal(DIAGNOSTIC_BANK.length,112);
assert.equal(new Set(DIAGNOSTIC_BANK.map(q=>q.id)).size,112);
for(const q of DIAGNOSTIC_BANK){assert(GRAMMAR_TOPICS[q.topic]);assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));assert(q.explanation.length>8)}
for(let s=1;s<=7;s++){const d=makeDiagnostic(s,()=>.3);assert.equal(d.length,20+6*(s-1));assert.equal(new Set(d.map(q=>q.id)).size,d.length);for(let k=1;k<=s;k++)assert.equal(d.filter(q=>q.stage===k).length,k===s?20:6);assert(d.every(q=>q.stage<=s));const a=Object.fromEntries(d.map(q=>[q.id,q.answer]));assert.equal(summarizeDiagnostic(d,a).accuracy,100);a[d[0].id]=null;const r=summarizeDiagnostic(d,a);assert.equal(r.correct,d.length-1);assert.equal(r.unknown,1);assert(r.review.includes(d[0].topic))}
assert.deepEqual(makeDiagnostic(0),[]);console.log('Grammar diagnostic: 112 original items, seven cumulative tests, valid topics/options, correct scoring and targeted review passed.');

import {DIAGNOSTIC_TRACE_BANK,ADDITIONAL_TRACE_PRACTICE} from '../src/data/traceDiagnosticBank.mjs';
import {sameTrace} from '../src/lib/grammarDiagnostic.mjs';
assert.equal(DIAGNOSTIC_TRACE_BANK.length,28);assert.equal(ADDITIONAL_TRACE_PRACTICE.length,28);for(const q of DIAGNOSTIC_TRACE_BANK){assert(GRAMMAR_TOPICS[q.topic]);assert(q.targetIndices.every(i=>i>=0&&i<q.tokens.length));assert(q.modifiedIndices.every(i=>!q.targetIndices.includes(i)));assert(sameTrace([...q.answer].reverse(),q.answer));assert(!sameTrace([...q.answer,999],q.answer));assert(!sameTrace(null,q.answer));}for(let s=1;s<=7;s++){const d=makeDiagnostic(s,()=>.3);assert.equal(d.filter(q=>q.type==='trace').length,4+2*(s-1));}console.log('Mixed diagnostic: 112 MCQ + 28 trace, exact-set scoring and 28 independent practice items passed.');
