'use client';
import {useRef,type CSSProperties} from 'react';
import {crystalThemes} from './crystal-themes';
export function CampaignTimeline({active,onChange,disabled=false,ornamental=false}:{active:number;onChange:(index:number)=>void;disabled?:boolean;ornamental?:boolean}){
 const drag=useRef<{start:number;width:number;moved:boolean}|null>(null);
 const locate=(x:number)=>{
  const element=track.current;if(!element)return active;
  const full=element.getBoundingClientRect();
  const inset=ornamental?(window.innerWidth<=700?29:54):0;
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
   <svg className="timeline-filigree" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth=".8"><path d="M24 39 C110 10 170 14 238 37 S376 68 500 39 S722 12 786 38 S914 68 976 39"/><path d="M24 39 C126 69 186 67 250 43 S398 15 500 39 S734 68 804 42 S931 18 976 39"/><path d="M76 43 Q118 82 226 57 M774 57 Q882 82 924 43 M360 57 Q500 106 640 57"/><path d="M474 76 L500 88 L526 76 M488 88 L500 97 L512 88"/></g><g fill="currentColor"><path d="M500 83l4 5-4 5-4-5z"/><circle cx="245" cy="55" r="1.5"/><circle cx="755" cy="55" r="1.5"/></g></svg>
   {([-1,1] as const).map(offset=><button data-terminal key={offset} className={'timeline-diamond '+(offset<0?'timeline-diamond-left':'timeline-diamond-right')} type="button" aria-label={offset<0?'上一主题':'下一主题'} disabled={disabled||(offset<0?active===0:active===6)} onClick={event=>{event.stopPropagation();onChange(active+offset);}}>
     <svg viewBox="0 0 52 72" aria-hidden="true"><path d="M26 2L49 24 42 54 26 70 10 54 3 24Z" fill="#d8e7ed"/><path d="M26 2L17 25 3 24Z" fill="#ecffd9"/><path d="M26 2L35 25 49 24Z" fill="#c8a4dc"/><path d="M17 25L26 13 35 25 31 51 26 70 21 51Z" fill="#eefaff"/><path d="M3 24L17 25 21 51 10 54Z" fill="#5a8c9e"/><path d="M49 24L35 25 31 51 42 54Z" fill="#9398cf"/><path d="M10 54L21 51 26 70Z" fill="#b6d7aa"/><path d="M42 54L31 51 26 70Z" fill="#eaacb6"/><path d="M26 2L17 25 21 51 26 70M26 2L35 25 31 51 26 70M3 24L49 24M10 54L42 54" fill="none" stroke="#ffffff9c" strokeWidth=".5"/><path d={offset<0?'M30 29L23 36 30 43':'M22 29L29 36 22 43'} fill="none" stroke="#243744" strokeWidth="2"/></svg>
     <span>{offset<0?'上一主题':'下一主题'}</span>
   </button>)}
 </>:<><span className="timeline-terminal timeline-terminal-left" aria-hidden="true"/><span className="timeline-terminal timeline-terminal-right" aria-hidden="true"/></>}
 {crystalThemes.map((theme,index)=><button key={theme.themeId} data-index={index} type="button" disabled={disabled} aria-pressed={active===index}
 onClick={()=>onChange(index)}><i aria-hidden="true"><b/><em/></i><span>{theme.themeId}</span><strong>{theme.themeName}</strong></button>)}
 </nav>;
}
