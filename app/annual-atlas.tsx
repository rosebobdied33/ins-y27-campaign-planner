'use client';
import {useEffect,useLayoutEffect,useMemo,useRef,useState,type CSSProperties} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,Expand,Minimize2,RotateCw} from 'lucide-react';
import {readAtlas} from '../lib/storage';
import {assembleAtlas,filterAtlas,laneNames,quarterGroups,quarterJump,quarterKey,laneEnglish,seasonImages,type PublishedAtlas,type Audience} from './atlas-data';
import {ProjectBack,QuarterTabs} from './atlas-project';
import {AtlasTimeline} from './atlas-timeline';
import './annual-atlas.css';

const tones=['#ffb2a2','#98e0c7','#a4c6ff','#ffadd8'];
const filters:Audience[]=['all','G','C','B'];
const seasonNames=['New Traditions','City Walks','Summer Leisure','Nightlife'];
const quarters=['01 — 03','04 — 06','07 — 09','10 — 12'];
export function AnnualAtlas({onClose,onWorkshop}:{onClose:()=>void;onWorkshop:()=>void}){
 const modal=useRef<HTMLDialogElement>(null);
 const [edition,setEdition]=useState<PublishedAtlas|null>(null),[error,setError]=useState('');
 const report=edition?.report;
 const [attempt,retry]=useState(0),[audience,filter]=useState<Audience>('all'),[q,setQ]=useState(0);
 const [expanded,expand]=useState(false),[picked,pick]=useState('');
 const previousTop=useRef(0),quarterBar=useRef<HTMLButtonElement>(null);
 // Let the four prints on the cover land in the places they occupy on the year sheet.
 useLayoutEffect(()=>{
   if(!report||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const prints=document.querySelectorAll<HTMLElement>('.folio-print');
   const cards=modal.current!.querySelectorAll<HTMLElement>('.atlas-season');
   const movements=Array.from(cards,(card,i)=>{
     const print=prints[[0,1,3,4][i]];
     if(!print)return;
     const a=print.getBoundingClientRect(),b=card.getBoundingClientRect();
     const x=a.left+a.width/2-b.left-b.width/2,y=a.top+a.height/2-b.top-b.height/2;
     return card.animate([
       {transform:'translate('+x+'px,'+y+'px) rotate('+print.style.getPropertyValue('--angle')+') scale('+Math.min(.9,a.width/b.width)+')',opacity:.28},
       {transform:'none',opacity:1},
     ],{duration:530,delay:i*40,easing:'cubic-bezier(.2,.73,.23,1)',fill:'backwards'});
   });
   return ()=>movements.forEach(a=>a?.cancel());
 },[report]);
 const touch=useRef<[number,number]|null>(null);
 useLayoutEffect(()=>{
   const d=modal.current!,old=document.body.style.overflow;
   document.body.style.overflow='hidden';d.showModal();
   return ()=>{d.close();document.body.style.overflow=old;document.querySelector<HTMLElement>('.folio-cta')?.focus({preventScroll:true})};
 },[]);
 useEffect(()=>{
   const ctrl=new AbortController();setError('');
   readAtlas(ctrl.signal).then(r=>{if(!ctrl.signal.aborted)setEdition(r)}).catch(e=>{if(!ctrl.signal.aborted)setError(e.message)});
   return ()=>ctrl.abort();
 },[attempt]);
 const items=useMemo(()=>edition?assembleAtlas(edition.report,edition.projects):[],[edition]);
 const filtered=filterAtlas(items,audience);
 const groups=quarterGroups(filtered,q);
 const visible=q?groups.flatMap(group=>group.items):filtered;
 const current=report?.quarters[q-1],selected=visible.find(i=>i.id===picked);
 const openQuarter=(n:number,fromDetail=false)=>{
   if(!q)previousTop.current=modal.current?.scrollTop||0;
   setQ(n);
   requestAnimationFrame(()=>{modal.current?.scrollTo({top:n?0:previousTop.current,behavior:'instant'});if(fromDetail)return;if(n)quarterBar.current?.focus({preventScroll:true});else modal.current?.querySelector<HTMLElement>('[data-qcard="'+q+'"]')?.focus({preventScroll:true})});
 };
 const jump=(n:number)=>{
   if(!selected)return;
   const next=quarterJump(filtered,n,selected);
   openQuarter(n,!!next);
   pick(next?.id||'');
 };
 const closeDetail=()=>{
   pick('');
   if(q)requestAnimationFrame(()=>{
     const card=modal.current?.querySelector<HTMLElement>('.atlas-piece[data-id="'+CSS.escape(picked)+'"]');
     if(!card)return;
     card.focus({preventScroll:true});
     const {top,bottom}=card.getBoundingClientRect();
     if(top<74||bottom>window.innerHeight)card.scrollIntoView({block:'center'});
   });
 };
 const present=()=>{
   const d=modal.current!;
   if(!expanded){previousTop.current=d.scrollTop;d.scrollTop=0;expand(true);if(document.fullscreenEnabled&&!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>{});}
   else{expand(false);if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});requestAnimationFrame(()=>d.scrollTo(0,previousTop.current))}
 };
 const back=()=>{if(picked)pick('');else if(q)openQuarter(0);else if(expanded)present();else onClose()};
 const step=(by:number)=>pick(visible[(visible.findIndex(i=>i.id===picked)+by+visible.length)%visible.length].id);
 const change=(by:number)=>openQuarter((q-1+by+4)%4+1);
 useEffect(()=>{const out=()=>{if(!document.fullscreenElement)expand(false)};document.addEventListener('fullscreenchange',out);return ()=>{document.removeEventListener('fullscreenchange',out);if(document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{})}},[]);
 return <dialog className="atlas-shell" data-season={q} data-expanded={expanded&&!q} ref={modal} aria-label="INSLAND 年度品牌营销地图" lang="zh-CN" onCancel={e=>{e.preventDefault();back()}}
   onKeyDown={e=>{
     if(e.key==='Escape'){e.preventDefault();if(!e.repeat)back();return}
     if(!report||picked)return;
     const n=quarterKey(e.nativeEvent);
     if(n&&n!==q){e.preventDefault();openQuarter(n)}
     else if(q&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change(e.key==='ArrowLeft'?-1:1)}
   }}
   style={{'--tone':tones[q-1]||'#ffbbd9'} as CSSProperties}>
   <div className="atlas-haze" aria-hidden="true"><img key={q} src={current?report?.images[current.cover||'']||seasonImages[q-1]:seasonImages[1]} alt=""/></div>
   <div className="atlas-inner">
   <header className="atlas-head">
     <button className="atlas-exit" onClick={back}><ArrowLeft size={17}/>{q?'全年总览':expanded?'退出汇报':'首页'}</button>
     <span>INS LAND <b>/</b> 2027</span>
     <div><button className="atlas-ws" onClick={onWorkshop}>Workshop <ArrowUpRight size={15}/></button>
     {!q&&<button onClick={present}>{expanded?<Minimize2 size={16}/>:<Expand size={16}/>}{expanded?'还原':'全屏汇报'}</button>}</div>
   </header>
   {!report?<div className="atlas-loading">{error?<><p>{error}</p><button onClick={()=>retry(v=>v+1)}>重新加载</button></>:<span>正在展开年度地图…</span>}</div>:<>
   {current&&<QuarterTabs active={q} jump={openQuarter} focusRef={quarterBar}/>}
   {!current?<section className="atlas-year">
    <div className="atlas-intro"><h1 lang="en"><em>2027</em> Annual Brand Marketing Map</h1><p>把熟悉的上海日常，变成意想不到的潮流现场。<em>Social First</em></p></div>
    <div className="atlas-seasons">{report.quarters.map((part,i)=><button key={part.q} data-qcard={part.q} onClick={()=>openQuarter(part.q)} className="atlas-season" style={{'--tone':tones[i],'--n':i} as CSSProperties}>
     <img src={report.images[part.cover||'']||seasonImages[i]} alt=""/>
     <span className="atlas-code"><i>Q{part.q}</i><small>{quarters[i]}</small></span>
     <span className="atlas-card-text">
       <em>{part.keyword||seasonNames[i]}{part.theme&&<small>{part.theme}</small>}</em>
       <strong>{part.title}</strong>
       <span>{items.filter(t=>t.q===part.q&&t.lane==='S').map(t=>t.title).join('　/　')}</span>
     </span><ArrowUpRight/>
    </button>)}</div>
   </section>:<section className="atlas-brief" key={q} onTouchStart={e=>{touch.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{const a=touch.current;if(!a)return;const dx=e.changedTouches[0].clientX-a[0];if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-a[1])*2)change(dx>0?-1:1);touch.current=null}}>
    <div className="atlas-mission">
     <div className="atlas-season-title"><em>{current.keyword||seasonNames[q-1]}</em><h1>{current.title}</h1></div>
     <div className="atlas-target"><b>季度目标{current.theme&&' · '+current.theme}</b><p>{current.goal}</p></div>
    <dl><dt>政策方向</dt><dd>{current.policy}</dd><dt>观察指标</dt><dd>{current.measure}</dd></dl></div>
   </section>}
   <div className="atlas-controls"><h2>{q?'季度项目':'全年排期'}<small>{visible.length} 项</small></h2>
    <nav aria-label="按合作对象或人群筛选">{filters.map(a=><button key={a} aria-pressed={a===audience} onClick={()=>filter(a)}>{a==='all'?'全部':'To '+a}</button>)}</nav>
   </div>
   {current?<div key={q+'-'+audience} className="atlas-collection" data-groups={groups.length} style={{
     '--lane-count':Math.max(groups.length,1),
     '--lane-tracks':groups.map(g=>g.lane==='S'?'1.28fr':'1fr').join(' ')||'auto',
   } as CSSProperties}>
    {groups.map(({lane,items})=><section key={lane} className="atlas-lane" data-group={lane}>
      <header><em>{laneEnglish[lane]}</em><h3>{laneNames[lane]}<small>{String(items.length).padStart(2,'0')}</small></h3></header>
      <div className="atlas-run" data-count={items.length}>
      {items.map((item,index)=><button key={item.id} className="atlas-piece" onClick={()=>pick(item.id)} data-lane={item.lane} data-id={item.id} style={{'--n':Math.min(index,8)} as CSSProperties}>
      <div className="atlas-image"><img src={item.art} alt="" loading={index<7?'eager':'lazy'}/><span>{item.lane==='S'||item.lane==='A'?item.id:String(index+1).padStart(2,'0')}</span><RotateCw size={17}/></div>
      <div className="atlas-label">{item.q!==q&&item.lane!=='lab'&&<small>跨季</small>}<strong>{item.title}</strong><span>{item.when}</span>
      {item.partner&&<span className="atlas-partner">拟联动 · {item.partner}</span>}</div>
      {items.length===1&&<p className="atlas-purpose">{item.why}</p>}
    </button>)}
      </div>
    </section>)}
    {!visible.length&&<div className="atlas-none"><p>本季暂无该类合作排期。</p><button onClick={()=>filter('all')}>查看本季全部项目 <ArrowRight size={16}/></button></div>}
   </div>:<AtlasTimeline items={visible} expanded={expanded} onOpen={item=>pick(item.id)}/>}
   <div className="atlas-legend">年度规划 · 合作及执行时间以最终确认为准<span>{q?'数字 1–4 切换季度　·　点击卡片查看详情　·　Esc 返回':'INSLAND　/　SHANGHAI'}</span></div>
   {selected&&<ProjectBack key={selected.id+'-'+q} item={selected} report={report} close={closeDetail} step={step} q={q||selected.q} jump={jump} allowed={report.quarters.map(p=>!!quarterJump(filtered,p.q,selected))} returnLabel={q?'Q'+q:'全年排期'}/>}
   </>}
   </div>
 </dialog>;
}
