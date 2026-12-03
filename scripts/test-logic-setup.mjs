import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
const html=readFileSync(new URL('../public/logic-trace.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1],style=html.match(/<style>([\s\S]*?)<\/style>/)[1];
for(const source of [script,style])assert(html.includes('sha256-'+createHash('sha256').update(source).digest('base64')),'CSP hash');
new vm.Script(script);
const rows=JSON.parse(script.match(/const RAW_DATA=([\s\S]*?);\n\n'use strict'/)[1]);
const code=script.slice(script.indexOf('function matching('),script.indexOf('function optionCard('));
const {matching,lengthOptions}=vm.runInNewContext(code+';({matching,lengthOptions})');
for(const level of ['基礎','標準','発展'])for(const genre of ['すべて',...new Set(rows.map(q=>q.genre))]){
 const pool=matching(rows,level,genre);assert(pool.every(q=>q.level===level&&(genre==='すべて'||q.genre===genre)));
 const opts=Array.from(lengthOptions(pool.length));assert(opts.every(n=>n>=1&&n<=pool.length));if(pool.length)assert.equal(opts.at(-1),pool.length);
}
assert.match(html,/<section id="game" class="panel hidden">/);
assert.match(html,/<section id="setup" class="lq-setup panel"/);
assert.match(script,/\$\('setup-start'\)\.onclick=start;setupUI\(\);\s*$/);
assert.match(script,/deck=deck\.slice\(0,chosenCount\)/);
assert.match(script,/chosenGenre=null;chosenCount=null;setupUI\(\)/);
console.log('Logic Quest: initial setup, 3 levels, genre filtering, available counts, CSP and JS syntax passed.');
