'use client';
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,X} from 'lucide-react';
import {reference} from './atlas-data';
import {inspirationBoards} from './campaign-inspiration';
import './atlas-cover.css';

// Layout is composed around a central opening. The adjacent pictures have
// different distances from the viewer, so close prints move first.
const frames=[
 ['hermes-paper-0',11,27,14,1.27,-12,1.2],
 ['gm-bouquet-7',30,12,19,.68,7,.72],
 ['uva-embodied-6',53,8,13,1.03,-8,.9],
 ['jacquemus-2026-0',76,14,19,.71,-9,1.25],
 ['uva-live-6',94,31,17,1.12,10,.8],
 ['drift-manar-6',87,67,22,.69,-7,1.15],
 ['hermes-space-8',72,89,13,1.17,11,.85],
 ['gm-haus-7',52,94,18,.68,-6,1.18],
 ['uva-live-11',28,82,19,.76,9,.76],
 ['gm-bouquet-9',8,66,17,.84,-9,1.15],
] as const;
const refs=inspirationBoards.flatMap(board=>board.visualReferences);
const credits=frames.map(([slug])=>refs.find(r=>r.image.endsWith('/'+slug+'.webp'))!);
export function AtlasCover({enter,ready}:{enter:()=>void;ready:boolean}){
 const field=useRef<HTMLDivElement>(null),viewer=useRef<HTMLDialogElement>(null);
 const [index,setIndex]=useState(0);
 const start=useRef<number|null>(null);
 const step=(direction:number)=>setIndex(i=>(i+frames.length+direction)%frames.length);
 useEffect(()=>{
   const el=field.current!;
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   const cards=Array.from(el.querySelectorAll<HTMLElement>('.folio-print'));
   let raf=0;
   const reset=()=>{cancelAnimationFrame(raf);for(const card of cards)card.style.translate='0px 0px';};
   const move=(e:PointerEvent)=>{
     if(e.pointerType==='touch'||motion.matches||viewer.current?.open)return;
     cancelAnimationFrame(raf);
     raf=requestAnimationFrame(()=>{
       const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
       cards.forEach((card,i)=>{
         const [,cx,cy,,,,z]=frames[i],dx=x-r.width*cx/100,dy=y-r.height*cy/100;
         const near=Math.max(0,1-Math.hypot(dx,dy)/320);
         card.style.translate=((x/r.width-.5)*32*z+dx*.17*near)+'px '+((y/r.height-.5)*26*z+dy*.17*near)+'px';
       });
     });
   };
   el.addEventListener('pointermove',move);el.addEventListener('pointerleave',reset);
   return ()=>{reset();el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',reset);};
 },[]);
 return <div ref={field} className="folio" lang="zh-CN">
   <div className="folio-portal">
     <h1>Hi <span>2027</span></h1>
     <div className="folio-sub"><i/>INSLAND 年度品牌营销地图<i/></div>
     <button className="folio-cta" onClick={enter}>进入年度地图 <ArrowUpRight size={19}/></button>
     {!ready&&<span className="folio-note">内部汇报 · 使用 Workshop 账号登录</span>}
   </div>
   {frames.map(([slug,x,y,w,h,rot],i)=><button type="button" aria-haspopup="dialog" key={slug} className="folio-print"
     aria-label={'放大参考图 '+credits[i].caption.split('｜')[0]}
     onClick={()=>{setIndex(i);viewer.current?.showModal()}}
     style={{'--x':x+'%','--y':y+'%','--w':w+'%','--angle':rot+'deg','--ratio':1/h,'--i':i} as CSSProperties}>
     <img src={reference(slug)} alt="" draggable={false}/>
     <small>{String(i+1).padStart(2,'0')}</small>
   </button>)}
   <div className="folio-ticket" aria-hidden="true"><span>SHANGHAI</span><em>Pass 27</em><i/></div>
   <div className="folio-foil" aria-hidden="true">INS<br/>LAND</div>
   <dialog ref={viewer} className="folio-view" aria-label="影像参考" onClick={e=>{if(e.target===viewer.current)viewer.current.close()}}
     onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.stopPropagation();step(e.key==='ArrowLeft'?-1:1)}}}
     onTouchStart={e=>{start.current=e.touches[0].clientX}} onTouchEnd={e=>{if(start.current!==null){const dx=e.changedTouches[0].clientX-start.current;if(Math.abs(dx)>48)step(dx<0?1:-1);start.current=null;}}}>
     <div className="folio-lightbox">
       <button className="folio-close" aria-label="收起参考图" onClick={()=>viewer.current?.close()}><X/></button>
       <img alt={credits[index].caption} src={reference(frames[index][0])}/>
       <div><button aria-label="上一张" onClick={()=>step(-1)}><ArrowLeft/></button>
         <p>{credits[index].caption.split('｜')[0]}<small>{credits[index].sourceName}　{credits[index].year}　/　{index+1} of {frames.length}</small></p>
         <button aria-label="下一张" onClick={()=>step(1)}><ArrowRight/></button></div>
     </div>
   </dialog>
 </div>;
}
