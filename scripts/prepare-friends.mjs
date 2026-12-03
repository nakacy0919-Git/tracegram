import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {FRIENDS} from '../src/lib/tracegramFriends.mjs';
const src=Buffer.from(Array.from({length:14},(_,i)=>readFileSync(new URL('../assets/friends/part-'+String(i).padStart(2,'0')+'.b64',import.meta.url),'utf8').trim()).join(''),'base64');
if(src.length!==3313418||createHash('sha256').update(src).digest('hex')!=='3306da71dad24702a75fb56e9a01a42b56f5e6eb0d5b2e8e4444c8720b446b40')throw Error('Friends original image checksum mismatch');
const info=await sharp(src).metadata();if(info.width!==1448||info.height!==1086||!info.hasAlpha)throw Error('Unexpected Friends image');
const folder=new URL('../public/friends/',import.meta.url);mkdirSync(folder,{recursive:true});
writeFileSync(new URL('original.png',folder),src);
for(const {id,box:[left,top,width,height]} of FRIENDS){
 const {data,info}=await sharp(src).extract({left,top,width,height}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 for(let i=3;i<data.length;i+=4){if(data[i]<50)data[i]=0}
 const png=await sharp(data,{raw:{width:info.width,height:info.height,channels:4}}).resize(168,168,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).extend({top:8,bottom:8,left:8,right:8,background:{r:0,g:0,b:0,alpha:0}}).png({compressionLevel:9}).toBuffer();
 const meta=await sharp(png).metadata();if(meta.width!==184||meta.height!==184||!meta.hasAlpha)throw Error('Invalid friend '+id);
 writeFileSync(new URL(id+'.png',folder),png);
}
console.log('Tracegram Friends: 30 original transparent PNG avatars verified and generated.');
