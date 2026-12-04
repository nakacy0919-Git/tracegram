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

for(const q of rows){assert.equal(q.translation.length,q.sentences.length);assert(q.translation.every(s=>typeof s==='string'&&s.trim().length>0));}
assert.doesNotMatch(html, /id="hint"|id="score"|id="combo"|id="best"|id="misses"|id="wrong"|id="total"/);
assert.doesNotMatch(script,/\$\('hint'\)|querySelector\('\.mission'\)|querySelector\('\.stats'\)/);
assert.match(html,/id="translation-toggle"/);assert.match(html,/id="translation-panel" class="lq-translation hidden"/);
assert.match(script,/setTranslation\(false\);epoch\+\+/);assert.match(script,/q\.translation\.join/);
assert.match(script,/\$\('lock-selection'\)\.disabled=!full/);
assert.match(script,/aria-current','step'/);
assert.match(style,/\.lq-actionbar \.actions \.primary,\.lq-actionbar \.actions #next\{flex:0 0 auto/);
console.log('Logic Quest v0.8: all 24 translations aligned, guided steps, compact actions and no visible score clutter passed.');

const art=readFileSync(new URL('../public/logic-quest/illustrations-v1.webp',import.meta.url));
assert.equal(art.toString('ascii',0,4),'RIFF');assert.equal(art.toString('ascii',8,12),'WEBP');
assert.equal(createHash('sha256').update(art).digest('hex'),'b6b6d582974fe37dd7e408edfda3d58ffe057706df8e3877fc8c47de190b56f4');
const artCode=script.slice(script.indexOf('const LEVEL_ART='),script.indexOf('const genres='));
const artMaps=vm.runInNewContext(artCode+';({LEVEL_ART,GENRE_ART})');
for(const level of ['基礎','標準','発展'])assert(style.includes('.art-'+artMaps.LEVEL_ART[level]+'{'));
for(const genre of ['すべて',...new Set(rows.map(q=>q.genre))])assert(style.includes('.art-'+artMaps.GENRE_ART[genre]+'{'));
assert.match(html,/img-src 'self'/);assert.match(html,/id="all-genre"/);assert.match(html,/class="lq-launch-row"/);
assert.match(script,/genre==='すべて'\?all:g/);assert.match(script,/matching\(data,level,'すべて'\)\.length/);
assert.match(style,/background-image:url\('\/logic-quest\/illustrations-v1.webp'\)/);
assert.match(style,/\.lq-genres\{grid-template-rows:repeat\(2,minmax\(0,1fr\)\)\}/);
console.log('Logic Quest v0.9: approved illustrations checksum, 3 level and 7 genre asset mappings, live counts, responsive grid, CSP passed.');

assert.match(style,/#setup\.lq-setup\{width:100%;min-width:0;grid-template-columns:minmax\(0,1fr\);justify-items:stretch;align-items:stretch\}/);
assert.match(style,/#setup\.lq-setup>\.lq-intro,#setup\.lq-setup>\.lq-stage\{width:100%;min-width:0;grid-column:1\/-1\}/);
assert.match(style,/#setup \.lq-levels,#setup \.lq-genres\{grid-template-columns:repeat\(3,minmax\(0,1fr\)\)\}/);
console.log('Logic Quest v0.9.1: explicit full-width grid, three equal cards and responsive launch row verified.');

assert.match(html,/id="setup-sound"/);
assert.match(script,/\$\('setup-sound'\)\.onclick=toggleSound;\$\('sound-toggle'\)\.onclick=toggleSound/);
assert.match(script,/playTone\(container\.id==='length-cards'\?'count':container\.id==='level-cards'\?'select':'genre'\);onClick\(\)/);
assert.match(script,/render\(\);window\.scrollTo\(0,0\);playTone\('start'\)/);
const cueSource=script.slice(script.indexOf('let soundOn=true'),script.indexOf("window.addEventListener('pagehide'"));
const buttons=new Map(),played=[],stopped=[],prefs=new Map();
class MockAudio{state='running';currentTime=0;destination={};createOscillator(){return {frequency:{},connect(){},disconnect(){},start(t){played.push([this.frequency.value,t])},stop(t){stopped.push(t)}}}createGain(){return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}}}resume(){return Promise.resolve()}}
const env={window:{AudioContext:MockAudio},document:{addEventListener(){}},localStorage:{getItem:k=>prefs.get(k),setItem:(k,v)=>prefs.set(k,v)},$:id=>{if(!buttons.has(id))buttons.set(id,{setAttribute(){}});return buttons.get(id)}};
const audioTest=vm.runInNewContext(cueSource+';({playTone,toggleSound,CUES})',env);
for(const name of ['select','genre','count','start']){const before=played.length;audioTest.playTone(name);assert(played.length>before);assert(audioTest.CUES[name].volume<=.055)}
assert(audioTest.CUES.start.notes.length>audioTest.CUES.select.notes.length);
audioTest.toggleSound();const before=played.length;audioTest.playTone('start');assert.equal(played.length,before);assert.equal(prefs.get('tracegram_logic_sound'),'off');assert.equal(buttons.get('setup-sound').textContent,buttons.get('sound-toggle').textContent);
audioTest.toggleSound();assert(played.length>before);assert.equal(prefs.get('tracegram_logic_sound'),'on');
console.log('Logic Quest v0.9.2: selection chimes, mission start melody, shared mute and mock Web Audio playback passed.');

assert.match(script,/lq-count-rec/);assert.match(script,/lq-count-check/);assert.match(script,/YOUR MISSION/);assert(Array.from(lengthOptions(24)).includes(20));assert(!Array.from(lengthOptions(9)).includes(10));
console.log('Logic Quest guided count cards and expanded safe count options passed.');
