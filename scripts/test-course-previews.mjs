import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {COURSE_PREVIEWS,ROLE_LABELS,getCoursePreview} from '../src/lib/coursePreviews.mjs';
import {compactLessonGridSize} from '../src/lib/lessonGridLayout.mjs';
const registry=readFileSync(new URL('../src/data/mockData.js',import.meta.url),'utf8');
const ids=[...registry.matchAll(/categoryId:\s*'([^']+)'/g)].map(m=>m[1]);
assert.equal(ids.length,82);
assert.deepEqual(Object.keys(COURSE_PREVIEWS).sort(),ids.sort());
const allSentences=new Set();
for(const name of readdirSync(new URL('../src/data/categories/',import.meta.url)).filter(n=>n.endsWith('.js'))){
  const source=readFileSync(new URL('../src/data/categories/'+name,import.meta.url),'utf8');
  for(const m of source.matchAll(/tokens:\s*\[([^\]]*)\]/g)){
    const words=[...m[1].matchAll(/"([^"]*)"|'([^']*)'/g)].map(x=>x[1]??x[2]);
    allSentences.add(words.join(' ').toLowerCase());
  }
}
for(const [id,ex] of Object.entries(COURSE_PREVIEWS)){
  assert.ok(ex.focus&&ex.parts.length>1,id+' missing focus or phrases');
  assert.ok(ex.parts.some(p=>p[1]),id+' missing target');
  for(const p of ex.parts){assert.ok(p[0].trim());if(p[1])assert.ok(ROLE_LABELS[p[1]],id+' invalid role')}
  const sentence=ex.parts.map(p=>p[0]).join(' ');
  assert.ok(!allSentences.has(sentence.toLowerCase()),id+' repeats a scored exercise');
  assert.ok(sentence.length<=68,id+' overly long example');
}
assert.deepEqual(COURSE_PREVIEWS.basic_5patterns.parts.map(p=>p[1]),['S','V','O','M']);
assert.deepEqual(COURSE_PREVIEWS.comp_svoc.parts.map(p=>p[1]),['S','V','O','C']);
assert.deepEqual(COURSE_PREVIEWS.obj_svoo.parts.map(p=>p[1]),['S','V','O1','O2']);
assert.equal(getCoursePreview({categoryId:'custom',problems:[{tokens:['She','runs.'],targetIndices:[1],targetRole:'V (動詞)'}]}).parts[1][1],'V');
for(const [w,h] of [[1445,470],[1150,390],[950,340],[740,650],[330,320]]){
 const r=compactLessonGridSize(w,h);
 assert.ok(r.size===r.columns*r.rows);
 assert.ok(r.rowHeight*r.rows+(r.rows-1)*12<=h);
 assert.ok(r.rowHeight<=205);
 assert.ok(w<258||r.columns*258+(r.columns-1)*12<=w+12);
}
assert.equal(compactLessonGridSize(1445,470).columns,5);
console.log('82 independent grammar card examples, semantic phrase colors and compact grid sizing verified.');
