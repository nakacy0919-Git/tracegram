"use client";
import React from 'react';
import {Move,FlipHorizontal2,FlipVertical2,RotateCw,Trash2,X,Settings2} from 'lucide-react';
import {BOARD_FONTS,GRAMMAR_ROLES} from '../../lib/teachingCanvas.mjs';
export function CanvasObjectTools({selected,onAction,onClose}){
 if(!selected)return null;
 return <div className="tb-object-toolbar" role="group" aria-label="選択した注釈の編集">
  <span>{selected.kind==='note'?'説明文':selected.kind==='role'?'文法ラベル':'矢印'}を編集</span>
  <span className="tb-object-hint"><Move size={15}/> ドラッグで移動</span>
  {selected.kind!=='role'&&<><button type="button" title="左右反転" onClick={()=>onAction('flip')}><FlipHorizontal2 size={16}/> 左右</button>
  <button type="button" title="上下反転" onClick={()=>onAction('flipY')}><FlipVertical2 size={16}/> 上下</button>
  <button type="button" title="90度回転" onClick={()=>onAction('rotate')}><RotateCw size={16}/> 90°</button></>}
  <div className="tb-nudge" aria-label="細かい位置調整">{[['left','←','左へ'],['right','→','右へ'],['up','↑','上へ'],['down','↓','下へ']].map(([id,text,title])=><button type="button" key={id} title={title} aria-label={title} onClick={()=>onAction(id)}>{text}</button>)}</div>
  <button type="button" title="位置と角度を戻す" onClick={()=>onAction('reset')}>元の位置</button>
  <button type="button" className="tb-object-delete" title="選択した注釈を消す" onClick={()=>onAction('delete')}><Trash2 size={16}/> 消去</button>
  <button type="button" aria-label="注釈編集を閉じる" onClick={onClose}><X size={17}/></button>
 </div>
}
export function GrammarRoleTools({role,setRole,roleText,setRoleText,choose,mode,setMode}){
 return <div className="tb-role-tools" role="group" aria-label="文法ラベル">
  <div className="tb-role-grid">{['S','V','O','C','M','O1','O2','other'].map(id=><button type="button" key={id} aria-pressed={role===id} style={{'--role-ink':GRAMMAR_ROLES[id].ink,'--role-bg':GRAMMAR_ROLES[id].bg}} onClick={()=>{setRole(id);choose()}}><b>{id==='other'?'＋':id}</b><span>{GRAMMAR_ROLES[id].name}</span></button>)}</div>
  {role==='other'&&<input value={roleText} maxLength={30} aria-label="自由な文法ラベル" placeholder="例：接続詞・同格" onChange={e=>setRoleText(e.target.value)}/>}
  <div className="tb-role-format">{[['symbol','S/V'],['jp','日本語'],['both','両方']].map(([v,t])=><button key={v} type="button" aria-pressed={mode===v} onClick={()=>setMode(v)}>{t}</button>)}</div>
  <small>文法事項を選び、英文をなぞるとラベルを追加</small>
 </div>
}
export function CanvasSettings({settings,setSettings}){
 const update=(k,v)=>setSettings(s=>({...s,[k]:v}));
 return <div className="tb-canvas-settings">
  <label>英文フォント<select aria-label="英文フォント" value={settings.fontFace} onChange={e=>update('fontFace',e.target.value)}>{BOARD_FONTS.map(([id,label,font])=><option style={{fontFamily:font}} key={id} value={id}>{label}</option>)}</select></label>
  <label>単語の間隔 <b>{Math.round(settings.spacing*100)}%</b><input type="range" min=".04" max=".65" step=".01" value={settings.spacing} aria-label="単語間隔" onChange={e=>update('spacing',Number(e.target.value))}/></label>
  <label>文法ラベルの距離 <b>{settings.roleGap}px</b><input type="range" min="4" max="80" step="2" value={settings.roleGap} aria-label="文法ラベルの距離" onChange={e=>update('roleGap',Number(e.target.value))}/></label>
  <button type="button" onClick={()=>setSettings(s=>({...s,fontFace:'classic',spacing:.18,roleGap:12}))}>表示間隔をリセット</button>
  <small>フォント・間隔は端末に自動保存されます。</small>
 </div>
}
