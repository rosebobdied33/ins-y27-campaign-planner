'use client';
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,Pause,Play,X} from 'lucide-react';
import {reference} from './atlas-data';
import {inspirationBoards} from './campaign-inspiration';
import {publicAsset} from './dreamscape-assets';
import './atlas-cover.css';

// Image, starting angle, width in % of the field, height ratio, tilt, distance.
const outer=[
 ['hermes-paper-0',211,13,1.18,-13,1],['gm-bouquet-7',240,17,.69,7,1.02],
 ['uva-embodied-6',272,11,.9,-7,1.06],['jacquemus-2026-0',304,17,.73,-9,1.01],
 ['uva-live-6',340,15,1.04,11,.99],['drift-manar-6',24,17,.72,-9,1.02],
 ['hermes-space-8',58,12,1.04,12,.99],['gm-haus-7',93,16,.68,-7,1.06],
 ['uva-live-11',126,16,.76,9,1],['gm-bouquet-9',162,15,.86,-10,1.03],
] as const;
const inner=[
 ['hermes-water-4',190,6.9,1.25,12,.99],['drift-manar-2',228,9,.71,-8,1.06],
 ['hermes-space-3',259,6.1,.99,11,.97],['grolet-patio-3',301,7,.98,14,.98],
 ['uva-suns-6',351,7.4,1.08,-9,1.04],['hermes-water-1',34,6.8,1.14,13,1],
 ['gm-bouquet-5',79,9.1,.69,-11,1.04],['uva-embodied-5',116,7.5,.72,8,1.01],
 ['loewe-world-5',152,7,1.12,-7,.98],
] as const;
const frames=[...outer,...inner];
// These two editorial prints belong to the homepage, independently of any business module.
const coverPrints=[
 {image:'./inspiration-references/curated-2026/gm-bouquet-7.webp',caption:'超现实花园装置',sourceName:'2026 Bouquet Collection',creator:'Gentle Monster',year:'2026'},
 {image:'./inspiration-references/curated-2026/drift-manar-6.webp',caption:'共同抬头的庆典时刻',sourceName:'Manar Abu Dhabi: Unfold / Whispers / Wind of Change',creator:'DRIFT / Arjen van Eijk, Xinix Films',year:'2025—2026'},
];
const refs=[...coverPrints,...inspirationBoards.flatMap(board=>board.visualReferences)];
const credits=frames.map(([slug])=>refs.find(r=>r.image.endsWith('/'+slug+'.webp'))!);
const label=(i:number)=>credits[i].sourceName.split(':')[0];
const serial=(i:number)=>String(i+1).padStart(2,'0');
const logo=publicAsset('atlas/ins-land.svg');

export function AtlasCover({enter}:{enter:()=>void}){
 const field=useRef<HTMLDivElement>(null),viewer=useRef<HTMLDialogElement>(null);
 const [index,setIndex]=useState(0),[paused,pause]=useState(false);
 const start=useRef<number|null>(null),elapsed=useRef(0);
 const step=(direction:number)=>setIndex(i=>(i+frames.length+direction)%frames.length);
 const center=credits[index];
 useEffect(()=>{
   const el=field.current!,media=matchMedia('(prefers-reduced-motion: reduce)');
   let raf=0,active=true,hover=false,previous=0,clock=elapsed.current;
   const draw=(time:number)=>{
     const dt=Math.min(time-previous,55);
     previous=time;
     if(!hover&&!paused&&!media.matches&&!document.hidden&&!document.querySelector('dialog[open]')&&!el.querySelector('.folio-print:focus-visible')){
       clock+=dt;elapsed.current=clock;
       el.style.setProperty('--orbit',clock*.0023+'deg');
       el.style.setProperty('--reverse',clock*-.0036+'deg');
     }
     if(active&&!media.matches&&!paused)raf=requestAnimationFrame(draw);
   };
   function refresh(){cancelAnimationFrame(raf);if(!media.matches&&active&&!paused)raf=requestAnimationFrame(draw)}
   const watch=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;refresh()});watch.observe(el);
   const move=(e:PointerEvent)=>{
     if(e.pointerType==='touch'||media.matches)return;
     hover=!!(e.target as Element).closest('.folio-print');
     const r=el.getBoundingClientRect();
     el.style.setProperty('--mx',(e.clientX-r.left-r.width/2)/r.width*33+'px');
     el.style.setProperty('--my',(e.clientY-r.top-r.height/2)/r.height*30+'px');
   };
   const reset=()=>{hover=false;el.style.setProperty('--mx','0px');el.style.setProperty('--my','0px')};
   media.addEventListener('change',refresh);el.addEventListener('pointermove',move);el.addEventListener('pointerleave',reset);
   return ()=>{cancelAnimationFrame(raf);watch.disconnect();media.removeEventListener('change',refresh);el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',reset)};
 },[paused]);
 return <div ref={field} className="folio" lang="en">
   <div className="folio-portal">
     <h1>Hi <span>2027</span></h1>
     <div className="folio-sub">INSLAND <i/> Annual Brand Marketing Map</div>
     <button className="folio-cta" onClick={enter}>Explore the Map <ArrowUpRight size={18}/></button>
   </div>
   {[outer,inner].map((orbit,r)=><div key={r} className="folio-orbit" data-depth={r?'inner':'outer'}>
     {orbit.map(([slug,phase,w,h,rot,z],j)=>{
       const i=j+(r?outer.length:0);
       return <button type="button" aria-haspopup="dialog" key={slug} className="folio-print" title={label(i)}
         aria-label={'View '+label(i)+' · '+serial(i)}
         onClick={()=>{setIndex(i);viewer.current?.showModal()}}
         style={{'--start':phase+'deg','--w':w,'--angle':rot+'deg','--ratio':1/h,'--z':z,'--i':j} as CSSProperties}>
         <img src={reference(slug)} alt="" draggable={false}/>
         <small>{serial(i)}</small><span>{label(i)}</span>
       </button>
     })}
   </div>)}
   <div className="folio-ticket" aria-hidden="true"><div><span>SHANGHAI</span><em>Pass 27</em></div><i/></div>
   <div className="folio-foil" aria-hidden="true"><img src={logo} alt=""/></div>
   <button className="folio-play" aria-label={paused?'Resume rotation':'Pause rotation'} onClick={e=>{pause(!paused);e.currentTarget.blur()}}>{paused?<Play size={14}/>:<Pause size={14}/>}</button>
   <dialog ref={viewer} className="folio-view" aria-label="Inspiration gallery" onClick={e=>{if(e.target===viewer.current)viewer.current.close()}}
     onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.stopPropagation();step(e.key==='ArrowLeft'?-1:1)}}}
     onTouchStart={e=>{start.current=e.touches[0].clientX}} onTouchEnd={e=>{if(start.current!==null){const dx=e.changedTouches[0].clientX-start.current;if(Math.abs(dx)>48)step(dx<0?1:-1);start.current=null;}}}>
     <button className="folio-close" aria-label="Close image" onClick={()=>viewer.current?.close()}><X/></button>
     <div className="folio-satellites" aria-label="Image index">
       {frames.map(([slug,,,,rot],n)=><button key={slug} aria-pressed={index===n} onClick={()=>setIndex(n)}
         aria-label={label(n)+' · '+serial(n)} style={{'--theta':(n*360/frames.length-90)+'deg','--angle':rot+'deg'} as CSSProperties}><img src={reference(slug)} alt=""/></button>)}
     </div>
     <div className="folio-lightbox">
       <img key={index} alt={center.caption} src={reference(frames[index][0])}/>
       <div><button aria-label="Previous image" onClick={()=>step(-1)}><ArrowLeft/></button>
         <p aria-live="polite"><em>{label(index)}</em><span>{center.creator.split(/[；/]/)[0]}　·　{center.year.split('开幕')[0]}</span><small>{serial(index)} / {frames.length}</small></p>
         <button aria-label="Next image" onClick={()=>step(1)}><ArrowRight/></button></div>
     </div>
   </dialog>
 </div>;
}
