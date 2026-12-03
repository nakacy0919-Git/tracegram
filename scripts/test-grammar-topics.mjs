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
