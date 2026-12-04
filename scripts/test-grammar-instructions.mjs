import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {prepareGrammarProblem} from '../src/lib/grammarInstructions.mjs';
import {ADDITIONAL_TRACE_PRACTICE,DIAGNOSTIC_TRACE_BANK} from '../src/data/traceDiagnosticBank.mjs';
const registry=readFileSync(new URL('../src/data/mockData.js',import.meta.url),'utf8');
const imports=[...registry.matchAll(/import\s*\{\s*(\w+)\s*\}\s*from\s*'\.\/categories\/([^']+)'/g)];
const hintText=registry.slice(registry.indexOf('const DETAILED_HINTS = ')+23,registry.indexOf('\n};',registry.indexOf('const DETAILED_HINTS = '))+2);
const hints=JSON.parse(hintText);
let count=0,marks=0,overlap=0,generic=0;const ids=new Set(),sentences=new Set();
for(const [,v,f] of imports){const catId=registry.match(new RegExp("categoryId: '([^']+)',[^\\n]*problems: "+v+"\\.problems"))[1];const raw=readFileSync(new URL('../src/data/categories/'+f+'.js',import.meta.url),'utf8');const mod=await import('data:text/javascript;base64,'+Buffer.from(raw).toString('base64'));for(const p of mod[v].problems){const q=prepareGrammarProblem(catId,p,hints[catId]);assert(q.hint.trim());assert(q.targetIndices.every(i=>Number.isInteger(i)&&i>=0&&i<q.tokens.length));assert(q.modifiedIndices.every(i=>Number.isInteger(i)&&i>=0&&i<q.tokens.length&&!q.targetIndices.includes(i)));assert(!ids.has(q.id));ids.add(q.id);sentences.add(q.tokens.join(' ').toLowerCase());count++;if(q.modifiedIndices.length)marks++;if((p.modifiedIndices||[]).some(i=>q.targetIndices.includes(i)))overlap++;if(/^「[^」]+」に当たる部分/.test(q.hint))generic++;}}
for(const {topic,problem:p} of ADDITIONAL_TRACE_PRACTICE){assert(!ids.has(p.id));ids.add(p.id);assert(!sentences.has(p.tokens.join(' ').toLowerCase()),p.id+' duplicate');assert(p.targetIndices.length);assert(p.modifiedIndices.every(i=>!p.targetIndices.includes(i)));assert(!DIAGNOSTIC_TRACE_BANK.some(q=>q.prompt===p.tokens.join(' ')));}console.log('Grammar instruction audit: '+count+' existing exercises, '+marks+' non-answer context highlights, '+overlap+' original overlapping cues removed, '+generic+' generic prompts remaining; '+ADDITIONAL_TRACE_PRACTICE.length+' new practice exercises checked.');

assert(prepareGrammarProblem('g_inf_adj',{id:'g_inf_adj-b-1',tokens:['We','need','a','place','to','rest.'],targetIndices:[4,5],modifiedIndices:[],hint:'不定詞'}).modifiedIndices.includes(3));
