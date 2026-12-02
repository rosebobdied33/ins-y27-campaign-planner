'use client';
import {useRef,useId,type CSSProperties} from 'react';
import {crystalThemes} from './crystal-themes';
export function CampaignTimeline({active,onChange,disabled=false,ornamental=false}:{active:number;onChange:(index:number)=>void;disabled?:boolean;ornamental?:boolean}){
 const bandId=useId();
 const drag=useRef<{start:number;width:number;moved:boolean}|null>(null);
 const locate=(x:number)=>{
  const element=track.current;if(!element)return active;
  const full=element.getBoundingClientRect();
  const inset=ornamental?(parseFloat(window.getComputedStyle(element).paddingLeft)||0):0;
  const box={left:full.left+inset,width:full.width-inset*2};
  return Math.max(0,Math.min(6,Math.round((x-box.left-box.width/14)/(box.width/7))));
 };
 const track=useRef<HTMLElement>(null);
 return <nav ref={track} className={"crystal-timeline"+(ornamental?" crystal-timeline-ornamental":"")} style={{'--charge':active/6,'--timeline-color':crystalThemes[active].crystalEmission} as CSSProperties} aria-label="Campaign 主题时间轴" onPointerDown={event=>{
  if(disabled||event.button!==0||event.target instanceof Element&&event.target.closest('[data-terminal]'))return;
  drag.current={start:event.clientX,width:event.currentTarget.clientWidth,moved:false};
  event.currentTarget.setPointerCapture(event.pointerId);
 }} onPointerMove={event=>{
  if(!drag.current)return;
  if(Math.abs(event.clientX-drag.current.start)>5)drag.current.moved=true;
  if(drag.current.moved)onChange(locate(event.clientX));
 }} onPointerUp={event=>{
  if(!drag.current)return;
  onChange(locate(event.clientX));drag.current=null;
 }} onPointerCancel={()=>{drag.current=null;}}
 onWheel={event=>event.stopPropagation()}
 onKeyDown={event=>{
  if(disabled)return;
  const delta=event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;
  const next=event.key==='Home'?0:event.key==='End'?6:Math.max(0,Math.min(6,active+delta));
  if(delta||event.key==='Home'||event.key==='End'){
   event.preventDefault();event.stopPropagation();onChange(next);track.current?.querySelector<HTMLButtonElement>('button[data-index="'+next+'"]')?.focus();
  }
 }}>
 {ornamental?<>
   <svg className="timeline-filigree" viewBox="0 0 1000 68" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id={bandId} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8f6ff" stopOpacity=".95"/><stop offset=".22" stopColor="#dbd9f3" stopOpacity=".72"/><stop offset=".48" stopColor="#a8b4ce" stopOpacity=".3"/><stop offset=".55" stopColor="#868ab5" stopOpacity=".55"/><stop offset=".8" stopColor="#d1bee8" stopOpacity=".65"/><stop offset="1" stopColor="#f1dbe9" stopOpacity=".85"/></linearGradient></defs>
    <path d="M22 24Q45 19 72 19H928Q955 19 978 24Q955 29 928 29H72Q45 29 22 24Z" fill={`url(#${bandId})`} stroke="#eeecff" strokeOpacity=".65" strokeWidth=".7"/>
    <path d="M54 21H946M55 27H945" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth=".7"/><path d="M74 24H926" stroke="#ead9fa" strokeOpacity=".45"/>
    <path d="M85 19l14 10 14-10 14 10M355 19l14 10 14-10 14 10M625 19l14 10 14-10 14 10M885 19l14 10 14-10" fill="none" stroke="#dce6f8" strokeOpacity=".45" strokeWidth=".7"/>
    <path d="M22 24C35 24 38 8 63 8C78 8 81 18 68 24M978 24C965 24 962 8 937 8C922 8 919 18 932 24" fill="none" stroke="#e4d8f0" strokeWidth="1.1"/>
   </svg>
   {([-1,1] as const).map(offset=><button data-terminal key={offset} className={'timeline-diamond '+(offset<0?'timeline-diamond-left':'timeline-diamond-right')} type="button" aria-label={offset<0?'上一主题':'下一主题'} disabled={disabled||(offset<0?active===0:active===6)} onClick={event=>{event.stopPropagation();onChange(active+offset);}}>
     <svg viewBox="0 0 56 56" aria-hidden="true"><defs><linearGradient id={bandId+'-star-'+offset} x2="1" y2="1"><stop stopColor="#f9f5e8"/><stop offset=".35" stopColor="#b8deee"/><stop offset=".65" stopColor="#a998c5"/><stop offset="1" stopColor="#f2d6cf"/></linearGradient></defs><path d="M28 3C30 19 37 26 53 28C37 30 30 37 28 53C26 37 19 30 3 28C19 26 26 19 28 3Z" fill={`url(#${bandId}-star-${offset})`} stroke="#fbf4e8" strokeWidth=".8"/><path d="M28 3L28 53M3 28L53 28M28 3L35 21 53 28 35 35 28 53 21 35 3 28 21 21Z" fill="none" stroke="#ffffff85" strokeWidth=".7"/><path d={offset<0?'M35 28H20M26 21L19 28 26 35':'M21 28H36M30 21L37 28 30 35'} fill="none" stroke="#34334f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
   </button>)}
 </>:<><span className="timeline-terminal timeline-terminal-left" aria-hidden="true"/><span className="timeline-terminal timeline-terminal-right" aria-hidden="true"/></>}
 {crystalThemes.map((theme,index)=><button key={theme.themeId} data-index={index} type="button" disabled={disabled} aria-pressed={active===index}
 onClick={()=>onChange(index)}><i aria-hidden="true"><b/><em/></i><span>{theme.themeId}</span>{!ornamental&&<strong>{theme.themeName}</strong>}</button>)}
 </nav>;
}
