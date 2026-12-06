import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {GRAMMAR_TOPICS,matchesGrammar,grammarRank} from '../src/lib/grammarTopics.mjs';
const registry=readFileSync(new URL('../src/data/mockData.js',import.meta.url),'utf8');
const ids=[...registry.matchAll(/categoryId:\s*'([^']+)'/g)].map(m=>m[1]);
assert.deepEqual(Object.keys(GRAMMAR_TOPICS).sort(),ids.sort());
const fixtures=Object.keys(GRAMMAR_TOPICS).map(categoryId=>({categoryId,title:GRAMMAR_TOPICS[categoryId].title,problems:[]}));
for(const [q,id] of [['自動詞','g_intransitive'],['現在分詞 修飾','g_present_part_modifier'],['過去分詞が名詞を修飾','g_past_part_modifier'],['関係副詞','g_relative_adverb'],['関係代名詞 目的格','g_relative_object'],['仮定法過去完了','g_subjunctive_perfect'],['受け身','g_passive_advanced'],['比較級','g_comparison_degree'],['present perfect','g_present_perfect'],['間接疑問文','g_noun_clause']]){
 assert(fixtures.some(c=>c.categoryId===id&&matchesGrammar(c,{query:q})),q+' missing');
}
assert.equal(fixtures.filter(c=>matchesGrammar(c,{topic:'g_relative_adverb'})).length,1);
assert(fixtures.filter(c=>matchesGrammar(c,{strand:'比較'})).length>=3);
assert(grammarRank(fixtures.find(c=>c.categoryId==='g_intransitive'),'自動詞')>grammarRank(fixtures.find(c=>c.categoryId==='verb_transitive'),'自動詞'));
console.log('Grammar topic search: '+ids.length+' registered units, detailed Japanese/English aliases, stage/strand/exact filters verified.');
const {UNIT_IDS,unitLabel,unitNumber,unitQuery}=await import('../src/lib/unitNumbers.mjs');
assert.deepEqual([...UNIT_IDS].sort(),ids);
assert.equal(new Set(UNIT_IDS.map(unitNumber)).size,ids.length);
for(const course of fixtures){
 const n=unitNumber(course);assert(n);
 assert.equal(unitQuery(unitLabel(course)),n);
 assert.equal(fixtures.filter(c=>matchesGrammar(c,{query:'単元 '+n})).length,1);
}
const {PRACTICE_EXPANSION}=await import('../src/data/practiceExpansion.mjs');
assert.equal(PRACTICE_EXPANSION.length,ids.length*4);
assert.equal(new Set(PRACTICE_EXPANSION.map(x=>x.problem.id)).size,PRACTICE_EXPANSION.length);
for(const id of ids){
 const rows=PRACTICE_EXPANSION.filter(r=>r.topic===id);assert.equal(rows.length,4,id);
 assert.equal(new Set(rows.map(r=>r.problem.tokens.join(' '))).size,4,id);
 for(const {problem:p} of rows){assert(p.translation&&p.plainInstruction&&p.targetIndices.length&&p.tokens.length);assert(p.targetIndices.every(i=>Number.isInteger(i)&&i>=0&&i<p.tokens.length));assert(!p.tokens.some(w=>/[\[\]]/.test(w)))}
}
console.log('Stable unit IDs and '+PRACTICE_EXPANSION.length+' new translated trace questions validated.');
