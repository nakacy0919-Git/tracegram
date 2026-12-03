"use client";
import {useCallback,useEffect,useRef,useState} from 'react';
import {validScore} from '../lib/battleProtocol.mjs';
import {DEFAULT_FRIEND,readFriend,saveFriend,validFriend} from '../lib/tracegramFriends.mjs';
const errors={missing:'ルームが見つかりません。ホストの番号を確認してください。',pin:'6桁のルーム番号を確認してください。',full:'このルームは満員です。',started:'対戦中です。終了後に参加してください。',host_offline:'ホストとの接続が切れました。ルームを作り直してください。',session:'参加情報が失効しました。もう一度参加してください。',not_ready:'参加者が2人以上そろい、前の対戦が終了してから開始してください。',config:'教材情報が一致しません。全端末でページを再読み込みしてください。',capacity:'対戦ルームが混み合っています。少し時間をおいて再試行してください。',unavailable:'対戦サーバーに接続できません。インターネット接続を確認してください。'};
const terminal=new Set(['missing','host_offline','session']);
async function call(body){
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),9500);
  try{const r=await fetch('/api/battle',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',signal:controller.signal});const data=await r.json();if(!r.ok&&!data.error)return {error:'unavailable'};return data}catch{return {error:'unavailable'}}finally{clearTimeout(timer)}
}
export function useMultiplayer(validateConfig){
  const [isMultiplayer,setIsMultiplayer]=useState(false),[isHost,setIsHost]=useState(false),[roomId,setRoomId]=useState('');
  const [connectionStatus,setConnectionStatus]=useState('idle'),[errorMessage,setErrorMessage]=useState('');
  const [playersData,setPlayersData]=useState({}),[battleConfig,setBattleConfig]=useState(null),[preparing,setPreparing]=useState(false);
  const [myPeerId,setMyPeerId]=useState(''),[battlePhase,setBattlePhase]=useState('waiting'),[isTheater,setIsTheater]=useState(false);
  const [friend,setFriend]=useState(DEFAULT_FRIEND),friendRef=useRef(DEFAULT_FRIEND);
  useEffect(()=>{const id=readFriend();friendRef.current=id;setFriend(id)},[]);
  const chooseFriend=useCallback(id=>{if(!validFriend(id)||!saveFriend(id))return;friendRef.current=id;setFriend(id)},[]);
  const session=useRef(null),epoch=useRef(0),timer=useRef(null),lastVersion=useRef(0),lastRound=useRef(null),readyRound=useRef(null),phase=useRef('waiting'),pendingScore=useRef(null),seq=useRef(0),failures=useRef(0),validate=useRef(validateConfig),busy=useRef(false);
  validate.current=validateConfig;
  const reset=()=>{clearTimeout(timer.current);epoch.current++;session.current=null;lastVersion.current=0;lastRound.current=null;readyRound.current=null;phase.current='waiting';pendingScore.current=null;seq.current=0;failures.current=0;busy.current=false;setIsMultiplayer(false);setIsHost(false);setRoomId('');setMyPeerId('');setPlayersData({});setBattleConfig(null);setPreparing(false);setBattlePhase('waiting');setIsTheater(false)};
  const exitMultiplayer=useCallback(()=>{const old=session.current;reset();setConnectionStatus('idle');setErrorMessage('');if(old)void call({...old,action:'leave'})},[]);
  const fatal=code=>{reset();setConnectionStatus('error');setErrorMessage(errors[code]||errors.unavailable)};
  function apply(data){
    if(!data||data.error||Number(data.version)<lastVersion.current)return;
    lastVersion.current=Number(data.version)||0;setPlayersData(data.players||{});setIsTheater(data.theater===true);setPreparing(data.phase==='preparing');
    const previous=phase.current;phase.current=data.phase;setBattlePhase(data.phase);
    if(previous==='preparing'&&data.phase==='waiting'){setErrorMessage('開始準備が完了しませんでした。教材・接続を確認してもう一度開始してください。')}
    if(data.phase==='running'&&data.config?.round&&lastRound.current!==data.config.round){
      if(!validate.current?.(data.config)){setErrorMessage(errors.config);return}
      lastRound.current=data.config.round;seq.current=0;pendingScore.current=null;setBattleConfig(data.config);
    }
  }
  async function tick(current){
    if(current!==epoch.current||!session.current)return;
    if(busy.current){timer.current=setTimeout(()=>tick(current),350);return}
    busy.current=true;const s=session.current;const score=pendingScore.current;
    let data=await call({...s,...(score||{action:'poll',...(['waiting','finished'].includes(phase.current)?{avatar:friendRef.current}:{})})});
    if(current!==epoch.current)return;
    if(data.error){
      if(terminal.has(data.error)){fatal(data.error);return}
      failures.current++;if(failures.current>=2)setErrorMessage('通信を再接続しています。ルームを閉じずにお待ちください。');
    }else{
      if(failures.current)setErrorMessage('');
      failures.current=0;
      if(score&&pendingScore.current===score)pendingScore.current=null;
      apply(data);
      if(data.phase==='preparing'&&data.config?.round&&data.players?.[s.player]?.ready!==true&&readyRound.current!==data.config.round){
        const round=data.config.round;const ok=!!validate.current?.(data.config);const ready=await call({...s,action:'ready',round,ok});
        if(current!==epoch.current)return;
        if(!ready.error){readyRound.current=round;apply(ready);if(!ok)setErrorMessage(errors.config)}
      }
    }
    busy.current=false;
    if(current===epoch.current&&session.current)timer.current=setTimeout(()=>tick(current),document.visibilityState==='hidden'?2500:phase.current==='running'?850:1200);
  }
  async function connect(action,pin,roomMode){
    if(busy.current)return;
    const old=session.current;reset();if(old)void call({...old,action:'leave'});
    const current=epoch.current;busy.current=true;setConnectionStatus('connecting');setErrorMessage('');
    const data=await call({action,room:pin,avatar:friendRef.current,...(action==='create'&&roomMode==='theater'?{roomMode:'theater'}:{})});
    if(current!==epoch.current){if(data?.token)void call({action:'leave',room:data.room,player:data.player,token:data.token});return}
    busy.current=false;
    if(data.error||!data.token){fatal(data.error||'unavailable');return}
    session.current={room:data.room,player:data.player,token:data.token};setMyPeerId(data.player);setRoomId(data.room);setIsHost(!!data.host);setIsMultiplayer(true);setConnectionStatus('connected');apply(data);timer.current=setTimeout(()=>tick(current),150);
  }
  const createRoom=useCallback(mode=>connect('create',undefined,mode),[]);
  const joinRoom=useCallback(id=>{if(!/^\d{6}$/.test(id)){setErrorMessage(errors.pin);return}return connect('join',id)},[]);
  const startBattle=useCallback(async config=>{
    if(!session.current||!config?.problemIds?.length||phase.current==='preparing')return false;
    const requestEpoch=epoch.current;
    for(let i=0;busy.current&&i<50;i++)await new Promise(resolve=>setTimeout(resolve,100));
    if(requestEpoch!==epoch.current||!session.current||busy.current){setErrorMessage('通信確認中です。もう一度開始してください。');return false;}
    if(!validate.current?.(config)){setErrorMessage(errors.config);return false}
    const current=epoch.current;busy.current=true;setPreparing(true);setErrorMessage('');
    const data=await call({...session.current,action:'start',config});
    if(current!==epoch.current)return false;
    busy.current=false;if(data.error){setPreparing(false);setErrorMessage(errors[data.error]||errors.unavailable);return false}
    readyRound.current=null;apply(data);return true;
  },[]);
  const syncMyScore=useCallback((score,combo,completed,finished,firstCorrect,wrongAttempts,liveStatus,questionIndex)=>{
    const round=lastRound.current;if(!round||!session.current)return;
    const next={action:'score',round,score,combo,completed,finished,seq:++seq.current,...(Number.isInteger(firstCorrect)&&Number.isInteger(wrongAttempts)?{firstCorrect,wrongAttempts}:{}),...(typeof liveStatus==='string'&&Number.isInteger(questionIndex)?{liveStatus,questionIndex}:{})};
    if(validScore(next,round)){const old=pendingScore.current;if(old?.finished||old&&old.completed>completed)return;pendingScore.current=next}
  },[]);
  useEffect(()=>()=>{clearTimeout(timer.current);epoch.current++;session.current=null},[]);
  return {isMultiplayer,isHost,roomId,connectionStatus,errorMessage,playersData,myPeerId,battleConfig,battlePhase,isTheater,preparing,friend,chooseFriend,createRoom,joinRoom,syncMyScore,startBattle,exitMultiplayer};
}
