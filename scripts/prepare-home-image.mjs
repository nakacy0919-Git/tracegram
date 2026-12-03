import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

// Transport the original PNG in text chunks to stay within the repository
// connector's per-request size limit; reconstruct the exact original at build.
const chunks = Array.from({length:14}, (_, i) => readFileSync(new URL('../assets/home-background/part-'+String(i).padStart(2,'0')+'.b64', import.meta.url), 'utf8').trim());
const png = Buffer.from(chunks.join(''), 'base64');
const digest = createHash('sha256').update(png).digest('hex');
if (png.length !== 3168924 || digest !== '086b67fb8ca3a8bbad6598b1e6ee9bab90039b2514c522e694c55607db00c549') {
  throw new Error('Tracegram original background checksum mismatch');
}
mkdirSync(new URL('../public/',import.meta.url),{recursive:true});
writeFileSync(new URL('../public/tracegram-home-background.png',import.meta.url), png);
const home=readFileSync(new URL('../src/components/student/NotebookHome.jsx',import.meta.url),'utf8');
const student=readFileSync(new URL('../src/components/StudentMode.jsx',import.meta.url),'utf8');
const menu=readFileSync(new URL('../src/components/student/MenuScreen.jsx',import.meta.url),'utf8');
if(!home.includes('src="/tracegram-home-background.png"')||student.includes('OpeningSplash')||student.includes('showOpening')||menu.includes('onReplayOpening')) throw new Error('Home background/direct-entry regression');
console.log('Original Tracegram background SHA-256 verified; exact PNG restored; direct home entry verified.');
