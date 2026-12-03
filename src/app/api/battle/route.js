import {NextResponse} from 'next/server';
export const dynamic='force-dynamic';
export const runtime='nodejs';
const headers={'Cache-Control':'no-store, private','X-Content-Type-Options':'nosniff'};
const actions=new Set(['create','join','poll','start','ready','score','leave']);
const reply=(body,status=200)=>NextResponse.json(body,{status,headers});
export async function POST(request){
  const origin=request.headers.get('origin');
  if(origin&&origin!==new URL(request.url).origin)return reply({error:'origin'},403);
  try{
    const raw=await request.text();
    if(raw.length>22000)return reply({error:'size'},413);
    let req;try{req=JSON.parse(raw)}catch{return reply({error:'request'},400)}
    if(!req||!actions.has(req.action))return reply({error:'request'},400);
    const url=process.env.TRACEGRAM_BATTLE_URL,key=process.env.TRACEGRAM_BATTLE_API_KEY,gateway=process.env.TRACEGRAM_BATTLE_GATEWAY;
    if(!url||!key||!gateway)return reply({error:'unavailable'},503);
    const upstream=await fetch(url+'/rest/v1/rpc/tracegram_battle_v3',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({gateway_key:gateway,req}),cache:'no-store',signal:AbortSignal.timeout(7000)});
    if(!upstream.ok){console.error('Tracegram battle upstream status',upstream.status);return reply({error:'unavailable'},503)}
    const data=await upstream.json();
    if(data?.error==='gateway'){console.error('Tracegram battle gateway rejected');return reply({error:'unavailable'},503)}
    return reply(data);
  }catch{return reply({error:'unavailable'},503)}
}
