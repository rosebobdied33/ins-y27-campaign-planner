'use client';
import {useLayoutEffect,useRef,useState,type CSSProperties,type RefObject} from 'react';
import {ArrowUpRight,ChevronLeft,ChevronRight,Images,Maximize2} from 'lucide-react';
import {laneNames,quarterKey,type AtlasItem,type AtlasReport} from './atlas-data';
import {getInspirationBoard,inspirationBoards} from './campaign-inspiration';
import storeCredits from '../public/atlas/stores/credits.json';
import './atlas-project.css';

const tones=['#ffb2a2','#98e0c7','#a4c6ff','#ffadd8'];
const references=inspirationBoards.filter(b=>b.businessId!=='inssea').flatMap(b=>b.visualReferences);
const modules=['insland','insClubs','brandPopups'] as const;
type ModuleKey=typeof modules[number];
const serial=(n:number)=>String(n+1).padStart(2,'0');

export function QuarterTabs({active,jump,focusRef,allowed}:{active:number;jump:(q:number)=>void;focusRef?:RefObject<HTMLButtonElement|null>;allowed?:boolean[]}){
 return <nav className="atlas-switch" aria-label="切换季度">{tones.map((tone,i)=><button key={tone}
   type="button" ref={i+1===active?focusRef:undefined} aria-pressed={i+1===active} aria-keyshortcuts={String(i+1)}
   disabled={allowed&&!allowed[i]} title={allowed&&!allowed[i]?'当前筛选下无项目':'查看 Q'+(i+1)}
   style={{'--quarter':tone} as CSSProperties} onClick={()=>{if(i+1!==active)jump(i+1)}}>Q{i+1}</button>)}</nav>;
}

function Crystal(){
 return <svg width="58" height="42" viewBox="0 0 72 46" aria-hidden="true">
   <path d="M7 15 20 3H52L65 15 56 32 36 43 16 32Z" fill="#d4c0ff23" stroke="#fff6edb0"/>
   <path d="M7 15 23 12 20 3 36 9 52 3 49 12 65 15 53 25 56 32 36 36 16 32 19 25Z M23 12 36 9 49 12 53 25 36 36 19 25Z M36 36V43" fill="#dacfff16" stroke="#fceaf57a" strokeWidth=".8"/>
   <path d="M43 21H29L34 16M29 21 34 26" fill="none" stroke="#fff" strokeWidth="1.6"/>
 </svg>;
}
type Props={item:AtlasItem;report:AtlasReport;close:()=>void;step:(by:number)=>void;
 returnLabel:string;q:number;jump:(q:number)=>void;allowed:boolean[]};

export function ProjectBack({item,report,close,step,returnLabel,q,jump,allowed}:Props){
 const dialog=useRef<HTMLDialogElement>(null),panel=useRef<HTMLElement>(null),start=useRef<[number,number]|null>(null);
 const [library,setLibrary]=useState(false),[index,setIndex]=useState(0),[zoom,magnify]=useState(false);
 const [imageIndex,chooseImage]=useState(0);
 const [module,chooseModule]=useState<ModuleKey>(item.lane==='store'?'insClubs':item.lane==='pop'?'brandPopups':'insland');
 const curated=report.gallery?.[item.id];
 const board=item.campaign?getInspirationBoard(item.campaign,module):null;
 const original=board?.visualReferences.map(visual=>({visual,note:visual.caption.split('｜').at(-1)}))||[];
 const specific=curated?.flatMap(({slug,note})=>{
   const visual=references.find(r=>r.image.endsWith('/'+slug+'.webp'));
   return visual?[{visual,note}]:[];
 })||[];
 const pictures=specific.length?specific:original;
 const active=pictures[index]||pictures[0];
 const alt=report.images[item.id+'-2'];
 const photos=[{src:item.art,credit:item.lane==='store'&&item.campaign?storeCredits[item.campaign]:report.credits?.[item.id]}];
 if(alt)photos.push({src:alt,credit:report.credits?.[item.id+'-2']});
 const mainImage=imageIndex?alt:item.art;
 const move=(n:number)=>{
   if(library)setIndex(i=>(i+n+pictures.length)%pictures.length);
   else if(zoom){if(alt)chooseImage(i=>1-i)}
   else step(n);
 };
 const back=()=>{if(zoom)magnify(false);else if(library)setLibrary(false);else close()};
 useLayoutEffect(()=>{const d=dialog.current!;d.showModal();return ()=>d.close()},[]);
 useLayoutEffect(()=>{
   panel.current?.scrollTo(0,0);
   if(!dialog.current?.contains(document.activeElement))panel.current?.querySelector('button')?.focus({preventScroll:true});
 },[library,module,zoom]);
 return <dialog ref={dialog} className="atlas-project" aria-label={item.title} lang="zh-CN"
   style={{'--tone':tones[q-1]} as CSSProperties}
   onCancel={e=>{e.preventDefault();e.stopPropagation();back()}} onClick={e=>{if(e.target===dialog.current)back()}}
   onKeyDown={e=>{
     e.stopPropagation();
     const n=quarterKey(e.nativeEvent);
     if(e.key==='Escape'){e.preventDefault();if(!e.repeat)back()}
     else if(!zoom&&n&&n!==q&&allowed[n-1]){e.preventDefault();jump(n)}
     else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
   }}
   onTouchStart={e=>{start.current=[e.touches[0].clientX,e.touches[0].clientY]}}
   onTouchEnd={e=>{if(!start.current)return;const dx=e.changedTouches[0].clientX-start.current[0],dy=e.changedTouches[0].clientY-start.current[1];if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(dy))move(dx<0?1:-1);start.current=null}}>
   <img className="project-haze" src={library?active.visual.image:item.art} alt=""/>
   <article ref={panel} className="atlas-paper" data-zoom={zoom}>
     <header className="atlas-paper-top">
       <button className="project-back" onClick={back} aria-label={'返回'+(zoom?'上页':library?'项目详情':returnLabel)}><Crystal/><span>{zoom?'收起':library?'项目详情':returnLabel}</span></button>
       {!zoom&&<QuarterTabs active={q} jump={jump} allowed={allowed}/>}
       <div className="project-step">
         {(!zoom||library||alt)&&<><button aria-label={library||zoom?'上一张':'上一项'} onClick={()=>move(-1)}><ChevronLeft size={20}/></button>
         <button aria-label={library||zoom?'下一张':'下一项'} onClick={()=>move(1)}><ChevronRight size={20}/></button></>}
       </div>
     </header>
     {zoom?<button className="atlas-zoom" aria-label="收起大图" onClick={back}><img src={library?active.visual.image:mainImage} alt={library?active.visual.caption:item.title}/></button>:
     !library?<div className="atlas-facing">
       <div className="project-title">
         <div><span>{laneNames[item.lane]}{['S','A'].includes(item.lane)?'　'+item.id:''}</span><h2>{item.title}</h2></div>
         <div className="project-meta"><strong>{item.when}</strong>
           <div>{item.audiences.map(a=><span key={a}>To {a}</span>)}<span>{item.status||'规划中'}</span></div>
         </div>
       </div>
       <div className="atlas-photograph">
         <figure data-fill={!!alt||item.lane==='store'||item.lane==='A'} data-id={item.id}>
           {photos.map(({src,credit},i)=><button key={i} className="project-expand" aria-label={'查看大图 '+serial(i)} onClick={()=>{chooseImage(i);magnify(true)}}>
             <img src={src} alt={credit?.subject||item.title+' · '+item.source}/><Maximize2 size={17}/>
           </button>)}
         </figure>
         <div className="atlas-credit">{photos[0].credit?photos.map(({credit},i)=>credit&&<div key={i}>{credit.subject} · <a href={credit.url} target="_blank" rel="noreferrer">{credit.author}</a> · <a href={credit.licenseUrl} target="_blank" rel="noreferrer">{credit.license}</a> · 缩放转 WebP</div>):item.source}</div>
         <section className="project-aim"><h3><em>Objective</em>项目目标</h3><p>{item.why}</p></section>
       </div>
       <div className="atlas-essay">
         {item.partner&&<div className="project-partner"><span>拟联动</span><strong>{item.partner}</strong></div>}
         <section><h3><em>Experience</em>参与方式</h3><p>{item.action}</p></section>
         <section><h3><em>Impact</em>预期价值</h3><p>{item.value}</p></section>
         {active&&<button className="atlas-ideas" onClick={()=>setLibrary(true)}><span><Images size={18}/>查看灵感库</span>
           <span className="idea-minis">{pictures.map(({visual})=><img key={visual.image} src={visual.image} alt=""/>)}</span><ArrowUpRight size={18}/></button>}
       </div>
     </div>:<section className="atlas-library">
       <div className="library-title"><div><em>Inspiration</em><h2>{item.title}</h2></div>
        {!specific.length&&board&&<nav>{modules.map((key,i)=><button key={key} aria-pressed={key===module} onClick={()=>{setIndex(0);chooseModule(key)}}>{['大事件','门店','病毒快闪'][i]}</button>)}</nav>}
       </div>
       <div className="reference-view">
        <button className="project-expand" aria-label="放大灵感图" onClick={()=>magnify(true)}><img key={active.visual.image} src={active.visual.image} alt={active.visual.caption}/><Maximize2 size={17}/></button>
        <div className="reference-copy">
          <span className="reference-number">{serial(index)} <small>/ {serial(pictures.length-1)}</small></span>
          <h3>{active.visual.sourceName}</h3>
          <small>{active.visual.creator} · {active.visual.year}</small>
          <h4>可以借鉴什么</h4><p>{active.note}</p>
          <div className="reference-strip">{pictures.map(({visual},i)=><button key={visual.image} aria-label={'查看参考图 '+serial(i)} aria-pressed={i===index} onClick={()=>setIndex(i)}><img src={visual.image} alt=""/><b>{serial(i)}</b></button>)}</div>
        </div>
       </div>
       {!specific.length&&board&&<details className="reference-detail"><summary>{board.title} · 查看落地思路</summary>
         <div><section><h3>主题灵感</h3><p>{board.themeInspiration}</p><h3>同期观察</h3>{board.seasonalSignals.map(s=><p key={s.name}><strong>{s.name} · {s.year}</strong>{s.description}</p>)}</section>
         <section><h3>落地方式</h3>{Object.values(board.activationIdeas).map(p=><p key={p}>{p}</p>)}<h3>资源参考</h3>{board.resources.map(r=><p key={r.name}><strong>{r.name} · {r.status}</strong>{r.potentialValue}</p>)}</section></div>
       </details>}
       <details className="reference-detail"><summary>图源与说明</summary>{pictures.map(({visual})=><p key={visual.image}><a href={visual.sourceUrl} target="_blank" rel="noreferrer">{visual.sourceName} ↗</a> · {visual.creator} · {visual.rightsStatus}</p>)}{!specific.length&&board?.sourceNotes.map(note=><p key={note}>{note}</p>)}</details>
     </section>}
   </article>
 </dialog>;
}
