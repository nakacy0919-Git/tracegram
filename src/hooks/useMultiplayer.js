"use client";
import {useState,useRef,useCallback,useEffect} from 'react';
import {validScore} from '../lib/battleProtocol.mjs';
const peerOptions={config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]}};
const MAX=4;
export function useMultiplayer(validateConfig){
  const [isMultiplayer,setIsMultiplayer]=useState(false),[isHost,setIsHost]=useState(false),[roomId,setRoomId]=useState('');
  const [connectionStatus,setConnectionStatus]=useState('idle'),[errorMessage,setErrorMessage]=useState('');
  const [playersData,setPlayersData]=useState({}),[battleConfig,setBattleConfig]=useState(null),[preparing,setPreparing]=useState(false);
  const peerRef=useRef(null),conns=useRef(new Map()),hostConn=useRef(null),me=useRef(''),roster=useRef({}),round=useRef(null),pending=useRef(null),timer=useRef(null),epoch=useRef(0),validate=useRef(validateConfig);
  validate.current=validateConfig;
  const clearTimer=()=>{clearTimeout(timer.current);timer.current=null};
  const send=(conn,payload)=>{try{if(conn?.open){conn.send(payload);return true}}catch{}return false};
  const broadcast=payload=>{for(const conn of conns.current.values())send(conn,payload)};
  const publish=next=>{roster.current=next;setPlayersData(next);broadcast({type:'ROSTER',players:next})};
  const cleanup=()=>{epoch.current++;clearTimer();const p=peerRef.current;peerRef.current=null;conns.current.clear();hostConn.current=null;pending.current=null;round.current=null;roster.current={};me.current='';if(p&&!p.destroyed)p.destroy()};
  const reset=()=>{setIsMultiplayer(false);setIsHost(false);setRoomId('');setPlayersData({});setBattleConfig(null);setPreparing(false)};
  const fail=message=>{cleanup();reset();setConnectionStatus('error');setErrorMessage(message)};
  const exitMultiplayer=useCallback(()=>{cleanup();reset();setConnectionStatus('idle');setErrorMessage('')},[]);
  const beginAttempt=()=>{cleanup();reset();setConnectionStatus('connecting');setErrorMessage('');const current=epoch.current;timer.current=setTimeout(()=>{if(epoch.current===current)fail('接続がタイムアウトしました。Wi-Fi・インターネット接続を確認して再試行してください。')},20000);return current};
  const watchPeer=(peer,current)=>{peer.on('error',err=>{if(epoch.current!==current)return;if(err.type==='peer-unavailable')fail('ルームが見つかりません。番号を確認してください。');else if(err.type==='unavailable-id')fail('ルーム番号が重複しました。もう一度作成してください。');else if(!peer.open)fail('接続できませんでした。Wi-Fiやネットワーク設定を確認してください。');else setErrorMessage('通信に問題が発生しました。再接続を試みています。')});peer.on('disconnected',()=>{if(epoch.current!==current)return;try{if(!peer.destroyed)peer.reconnect()}catch{}})};
  const cancelPrepare=message=>{clearTimer();pending.current=null;setPreparing(false);broadcast({type:'ABORT'});if(message)setErrorMessage(message)};
  const commitStart=()=>{const p=pending.current;if(!p||p.waiting.size)return;clearTimer();pending.current=null;round.current=p.config.round;setPreparing(false);publish(Object.fromEntries(Object.entries(roster.current).map(([id,v])=>[id,{...v,score:0,combo:0,completed:0,finished:false}])));broadcast({type:'START',round:p.config.round});setBattleConfig(p.config)};
  const createRoom=useCallback(async()=>{
    const current=beginAttempt();try{
      const {default:Peer}=await import('peerjs');if(epoch.current!==current)return;
      const id=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);const pid='tracegram-v2-'+id;
      const peer=new Peer(pid,peerOptions);peerRef.current=peer;me.current=pid;watchPeer(peer,current);
      peer.on('open',()=>{if(epoch.current!==current)return;clearTimer();setIsMultiplayer(true);setIsHost(true);setRoomId(id);setConnectionStatus('connected');publish({[pid]:{id:pid,name:'ホスト',score:0,combo:0,completed:0,finished:false}})});
      peer.on('connection',conn=>{
        conn.on('open',()=>{if(epoch.current!==current){conn.close();return}if(conns.current.size>=MAX-1||pending.current||round.current){send(conn,{type:'REJECT',message:round.current?'対戦中です。新しいルームを作成してください。':'満員または開始準備中です。'});setTimeout(()=>conn.close(),350);return}
          if(conns.current.has(conn.peer)){conn.close();return}
          conns.current.set(conn.peer,conn);const next={...roster.current,[conn.peer]:{id:conn.peer,name:'Player '+conns.current.size,score:0,combo:0,completed:0,finished:false}};publish(next);send(conn,{type:'WELCOME',room:id,players:next});
        });
        conn.on('data',p=>{if(epoch.current!==current||conns.current.get(conn.peer)!==conn||!p)return;
          if(p.type==='READY'&&pending.current?.config.round===p.round&&pending.current.waiting.has(conn.peer)){if(p.ok!==true){cancelPrepare('参加端末の教材が一致しません。全端末で再読み込みしてください。');return}pending.current.waiting.delete(conn.peer);commitStart();return}
          if(p.type==='SCORE'&&validScore(p,round.current)){const old=roster.current[conn.peer];if(!old||p.completed<old.completed||old.finished)return;publish({...roster.current,[conn.peer]:{...old,score:p.score,combo:p.combo,completed:p.completed,finished:p.finished}})}
        });
        const remove=()=>{if(epoch.current!==current||conns.current.get(conn.peer)!==conn)return;conns.current.delete(conn.peer);const next={...roster.current};delete next[conn.peer];publish(next);if(pending.current)cancelPrepare('参加者が切断されました。もう一度開始してください。');else if(round.current)setErrorMessage('参加者が切断されました。残りのメンバーで続けられます。')};
        conn.on('close',remove);conn.on('error',remove);
      });
    }catch{if(epoch.current===current)fail('対戦の準備に失敗しました。再試行してください。')}
  },[]);
  const joinRoom=useCallback(async id=>{
    if(!/^\d{6}$/.test(id)){setErrorMessage('6桁のルーム番号を入力してください。');return}
    const current=beginAttempt();try{const {default:Peer}=await import('peerjs');if(epoch.current!==current)return;const peer=new Peer(peerOptions);peerRef.current=peer;watchPeer(peer,current);
      peer.on('open',pid=>{if(epoch.current!==current)return;me.current=pid;const conn=peer.connect('tracegram-v2-'+id,{reliable:true,serialization:'json'});hostConn.current=conn;
        conn.on('data',p=>{if(epoch.current!==current||!p||typeof p!=='object')return;
          if(p.type==='REJECT'){fail(String(p.message||'参加できません'));return}
          if(p.type==='WELCOME'&&p.room===id&&p.players?.[pid]){clearTimer();roster.current=p.players;setPlayersData(p.players);setIsHost(false);setIsMultiplayer(true);setRoomId(id);setConnectionStatus('connected');return}
          if(p.type==='ROSTER'&&p.players&&Object.keys(p.players).length<=MAX){roster.current=p.players;setPlayersData(p.players);return}
          if(p.type==='PREPARE'&&typeof p.config?.round==='string'){let ok=false;try{ok=!!validate.current?.(p.config)}catch{}pending.current=ok?{config:p.config}:null;setPreparing(ok);setErrorMessage(ok?'':'教材が一致しません。ページを再読み込みしてください。');send(conn,{type:'READY',round:p.config.round,ok});return}
          if(p.type==='ABORT'){pending.current=null;setPreparing(false);return}
          if(p.type==='START'&&pending.current?.config.round===p.round){round.current=p.round;setBattleConfig(pending.current.config);pending.current=null;setPreparing(false)}
        });
        conn.on('close',()=>{if(epoch.current===current)fail('ホストとの通信が切断されました。もう一度参加してください。')});
        conn.on('error',()=>{if(epoch.current===current)fail('対戦接続に失敗しました。ネットワーク設定を確認してください。')});
      });
    }catch{if(epoch.current===current)fail('対戦接続を準備できませんでした。')}
  },[]);
  const startBattle=useCallback(config=>{
    if(!config?.problemIds?.length||conns.current.size<1||pending.current)return false;
    if(round.current&&!Object.values(roster.current).every(p=>p.finished)){setErrorMessage('全員の学習が終わるまで再戦できません。');return false}
    const next={...config,round:crypto.randomUUID()};if(!validate.current?.(next)){setErrorMessage('教材を確認してください。');return false}
    setErrorMessage('');setPreparing(true);pending.current={config:next,waiting:new Set(conns.current.keys())};broadcast({type:'PREPARE',config:next});clearTimer();timer.current=setTimeout(()=>cancelPrepare('開始準備がタイムアウトしました。参加端末を確認して再試行してください。'),12000);return true;
  },[]);
  const syncMyScore=useCallback((score,combo,completed,finished)=>{if(!round.current)return;const p={type:'SCORE',round:round.current,score,combo,completed,finished};if(!validScore(p,round.current))return;
    if(isHost){const old=roster.current[me.current];if(old&&!old.finished&&completed>=old.completed)publish({...roster.current,[me.current]:{...old,score,combo,completed,finished}})}else send(hostConn.current,p);
  },[isHost]);
  useEffect(()=>()=>cleanup(),[]);
  return {isMultiplayer,isHost,roomId,connectionStatus,errorMessage,playersData,myPeerId:me.current,battleConfig,preparing,createRoom,joinRoom,syncMyScore,startBattle,exitMultiplayer};
}
