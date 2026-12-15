'use client';
import {useEffect,useLayoutEffect,useMemo,useRef,useState,type CSSProperties} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,ChevronLeft,ChevronRight,Expand,Minimize2,RotateCw,X} from 'lucide-react';
import {readAtlas} from '../lib/storage';
import {assembleAtlas,filterAtlas,laneNames,quarterItems,reference,seasonImages,type AtlasItem,type AtlasProject,type AtlasReport,type Audience} from './atlas-data';
import {getInspirationBoard} from './campaign-inspiration';
import {campaignCopy} from './campaign-showcase';
import {AtlasTimeline} from './atlas-timeline';
import './annual-atlas.css';

const tones=['#ffb2a2','#98e0c7','#a4c6ff','#ffadd8'];
const filters:Audience[]=['all','G','C','B'];
const rank=['S','G','C','A','store','long','pop','lab'];
const quarterPhotos=['peace','market-2','','light'];
const quarters=['01 — 03','04 — 06','07 — 09','10 — 12'];
function Crystal(){
 return <svg width="62" height="44" viewBox="0 0 72 46" aria-hidden="true">
   <path d="M7 15 20 3H52L65 15 56 32 36 43 16 32Z" fill="#d4c0ff23" stroke="#fff6edb0"/>
   <path d="M7 15 23 12 20 3 36 9 52 3 49 12 65 15 53 25 56 32 36 36 16 32 19 25Z M23 12 36 9 49 12 53 25 36 36 19 25Z M36 36V43" fill="#dacfff16" stroke="#fceaf57a" strokeWidth=".8"/>
   <path d="M43 21H29L34 16M29 21 34 26" fill="none" stroke="#fff" strokeWidth="1.6"/>
 </svg>;
}
function ProjectBack({item,report,close,step,returnLabel}:{item:AtlasItem;report:AtlasReport;close:()=>void;step:(n:number)=>void;returnLabel:string}){
 const dlg=useRef<HTMLDialogElement>(null),panel=useRef<HTMLElement>(null);
 const [library,setLibrary]=useState(false);
 const [imageIndex,chooseImage]=useState(0);
 const [module,chooseModule]=useState<'insland'|'insClubs'|'brandPopups'>(item.lane==='store'?'insClubs':item.lane==='pop'?'brandPopups':'insland');
 const board=item.campaign?getInspirationBoard(item.campaign,module):undefined;
 const start=useRef<[number,number]|null>(null);
 const back=()=>library?setLibrary(false):close();
 useLayoutEffect(()=>{const node=dlg.current!;node.showModal();return ()=>node.close()},[]);
 useLayoutEffect(()=>{
   panel.current?.scrollTo(0,0);
   if(!dlg.current?.contains(document.activeElement))panel.current?.querySelector('button')?.focus({preventScroll:true});
 },[library,module]);
 const alt=report.images[item.id+'-2'];
 const credit=report.credits?.[item.id+(imageIndex?'-2':'')];
 return <dialog ref={dlg} className="atlas-project" aria-label={item.title} lang="zh-CN" style={{'--tone':tones[item.q-1]} as CSSProperties}
   onCancel={e=>{e.preventDefault();e.stopPropagation();back()}} onClick={e=>{if(e.target===dlg.current)back()}}
   onKeyDown={e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();if(!e.repeat)back()}else if(!library&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))step(e.key==='ArrowRight'?1:-1)}}
   onTouchStart={e=>{start.current=[e.touches[0].clientX,e.touches[0].clientY]}}
   onTouchEnd={e=>{if(!start.current||library)return;const dx=e.changedTouches[0].clientX-start.current[0],dy=e.changedTouches[0].clientY-start.current[1];if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(dy))step(dx<0?1:-1);start.current=null}}>
   <article ref={panel} className="atlas-paper">
     <header className="atlas-paper-top"><button onClick={back} aria-label={library?'返回项目':'返回'+returnLabel}><Crystal/>{library?'项目详情':returnLabel}</button>
     <div>{!library&&<><button aria-label="上一项" onClick={()=>step(-1)}><ChevronLeft/></button><button aria-label="下一项" onClick={()=>step(1)}><ChevronRight/></button></>}<button aria-label="关闭项目" onClick={close}><X/></button></div></header>
     {!library?<div className="atlas-facing">
       <div className="atlas-photograph">
         <figure data-fit={item.lane==='S'||item.lane==='store'||item.id==='wallet'||item.id==='arcade'}>
           <img key={imageIndex} src={imageIndex?alt:item.art} alt={credit?.subject||item.title+' · '+item.source}/>
           {alt&&<button className="atlas-next-photo" onClick={()=>chooseImage(1-imageIndex)}>{imageIndex?'02':'01'} / 02 <ArrowRight size={16}/></button>}
         </figure>
     <div className="atlas-credit">{credit?<>{credit.subject} · <a href={credit.url} target="_blank" rel="noreferrer">{credit.author}</a> · <a href={credit.licenseUrl} target="_blank" rel="noreferrer">{credit.license}</a> · 等比缩放转 WebP</>:item.source}</div>
       </div>
       <section className="atlas-essay">
         <div className="atlas-stamp">{item.lane==='lab'?'全年':'Q'+item.q}　/　{laneNames[item.lane]} {['A','S'].includes(item.lane)?item.id:''}　·　{item.status||'规划中'}</div>
         <h2>{item.title}</h2><div className="atlas-dates">{item.when}</div>
         {item.partner&&<div className="atlas-partner">拟联动　<strong>{item.partner}</strong></div>}
         <dl>{[['目的',item.why],['玩法提案',item.action],['预期价值',item.value]].map(([label,copy])=><div key={label}><dt>{label}</dt><dd>{copy}</dd></div>)}</dl>
         {board&&<button className="atlas-ideas" onClick={()=>setLibrary(true)}>查看{campaignCopy[item.campaign!].name}灵感库 <ArrowUpRight size={17}/></button>}
       </section>
     </div>:board&&<section className="atlas-library">
       <nav>{(['insland','insClubs','brandPopups'] as const).map((key,i)=><button key={key} aria-pressed={key===module} onClick={()=>chooseModule(key)}>{['大事件','门店','病毒快闪'][i]}</button>)}</nav>
       <h2>{board.title}</h2><p>{board.subtitle}</p>
       <div className="atlas-frames">{board.visualReferences.map((r,i)=><figure key={r.image}><img src={r.image} alt={r.caption}/><figcaption><b>0{i+1}</b><span>{r.caption}<small>{r.sourceName} · {r.creator} · {r.year}</small></span></figcaption></figure>)}</div>
       <div className="atlas-notes"><section><h3>主题灵感</h3><p>{board.themeInspiration}</p><h3>同期观察</h3>{board.seasonalSignals.map(s=><p key={s.name}><strong>{s.name} · {s.year}</strong>{s.description}</p>)}</section>
       <section><h3>落地方式</h3>{Object.values(board.activationIdeas).map(p=><p key={p}>{p}</p>)}<h3>资源参考</h3>{board.resources.map(r=><p key={r.name}><strong>{r.name} · {r.status}</strong>{r.potentialValue}</p>)}</section></div>
       <details><summary>资料来源与说明</summary>{board.visualReferences.map(r=><p key={r.image}>{r.caption}　{r.rightsStatus}</p>)}{board.sourceNotes.map(note=><p key={note}>{note}</p>)}</details>
     </section>}
   </article>
 </dialog>;
}

export function AnnualAtlas({projects,onClose,onWorkshop}:{projects:AtlasProject[];onClose:()=>void;onWorkshop:()=>void}){
 const modal=useRef<HTMLDialogElement>(null);
 const [report,setReport]=useState<AtlasReport|null>(null),[error,setError]=useState('');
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
   readAtlas(ctrl.signal).then(r=>{if(!ctrl.signal.aborted)setReport(r)}).catch(e=>{if(!ctrl.signal.aborted)setError(e.message)});
   return ()=>ctrl.abort();
 },[attempt]);
 const items=useMemo(()=>report?assembleAtlas(report,projects):[],[report,projects]);
 const filtered=filterAtlas(items,audience);
 const visible=q?quarterItems(filtered,q).sort((a,b)=>rank.indexOf(a.lane)-rank.indexOf(b.lane)||a.start-b.start):filtered;
 const current=report?.quarters[q-1],selected=visible.find(i=>i.id===picked);
 const openQuarter=(n:number)=>{
   if(!q)previousTop.current=modal.current?.scrollTop||0;
   setQ(n);
   requestAnimationFrame(()=>{modal.current?.scrollTo({top:n?0:previousTop.current,behavior:'instant'});if(n)quarterBar.current?.focus({preventScroll:true});else modal.current?.querySelector<HTMLElement>('[data-qcard="'+q+'"]')?.focus({preventScroll:true})});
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
 return <dialog className="atlas-shell" data-expanded={expanded&&!q} ref={modal} aria-label="INSLAND 年度品牌营销地图" lang="zh-CN" onCancel={e=>{e.preventDefault();back()}}
   onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();if(!e.repeat)back()}else if(q&&!picked&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change(e.key==='ArrowLeft'?-1:1)}}}
   style={{'--tone':tones[q-1]||'#ffbbd9'} as CSSProperties}>
   <div className="atlas-inner">
   <header className="atlas-head">
     <button className="atlas-exit" onClick={back}><ArrowLeft size={17}/>{q?'全年总览':expanded?'退出汇报':'首页'}</button>
     <span>INS LAND <b>/</b> 2027</span>
     <div><button className="atlas-ws" onClick={onWorkshop}>Workshop <ArrowUpRight size={15}/></button>
     {!q&&<button onClick={present}>{expanded?<Minimize2 size={16}/>:<Expand size={16}/>}{expanded?'还原':'全屏汇报'}</button>}</div>
   </header>
   {!report?<div className="atlas-loading">{error?<><p>{error}</p><button onClick={()=>retry(v=>v+1)}>重新加载</button></>:<span>正在展开年度地图…</span>}</div>:<>
   {!current?<section className="atlas-year">
    <div className="atlas-intro"><h1>2027 年度品牌营销地图</h1><p>把熟悉的上海日常，变成意想不到的潮流现场。<em>Social First</em></p></div>
    <div className="atlas-seasons">{report.quarters.map((part,i)=><button key={part.q} data-qcard={part.q} onClick={()=>openQuarter(part.q)} className="atlas-season" style={{'--tone':tones[i],'--n':i} as CSSProperties}>
     <img src={report.images[quarterPhotos[i]]||seasonImages[i]} alt=""/>
     <span className="atlas-code">Q{part.q}<small>{quarters[i]}</small></span>
     <span className="atlas-card-text"><strong>{part.title}</strong><span>{items.filter(t=>t.q===part.q&&t.lane==='S').map(t=>t.title).join('　/　')}</span></span><ArrowUpRight/>
    </button>)}</div>
   </section>:<section className="atlas-brief" key={q} onTouchStart={e=>{touch.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{const a=touch.current;if(!a)return;const dx=e.changedTouches[0].clientX-a[0];if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-a[1])*2)change(dx>0?-1:1);touch.current=null}}>
    <nav className="atlas-switch">{report.quarters.map(p=><button key={p.q} ref={p.q===q?quarterBar:null} aria-pressed={p.q===q} onClick={()=>openQuarter(p.q)}>Q{p.q}</button>)}</nav>
    <div className="atlas-mission"><strong>Q{q}</strong><div><h1>{current.title}</h1><p>{current.goal}</p></div>
    <dl><dt>政策方向</dt><dd>{current.policy}</dd><dt>观察指标</dt><dd>{current.measure}</dd></dl></div>
   </section>}
   <div className="atlas-controls"><h2>{q?'季度项目':'全年排期'}<small>{visible.length} 项</small></h2>
    <nav aria-label="按合作对象或人群筛选">{filters.map(a=><button key={a} aria-pressed={a===audience} onClick={()=>filter(a)}>{a==='all'?'全部':'To '+a}</button>)}</nav>
   </div>
   {current?<div key={q+'-'+audience} className="atlas-collection">
    {visible.map((item,index)=><button key={item.id} className="atlas-piece" onClick={()=>pick(item.id)} data-lane={item.lane} data-id={item.id} style={{'--n':Math.min(index,8)} as CSSProperties}>
      <div className="atlas-image"><img src={item.art} alt="" loading={index<7?'eager':'lazy'}/><span>{item.lane==='S'||item.lane==='A'?item.id:String(index+1).padStart(2,'0')}</span><RotateCw size={17}/></div>
      <div className="atlas-label"><small>{laneNames[item.lane]}{item.q!==q&&item.lane!=='lab'?' · 跨季':''}</small><strong>{item.title}</strong><span>{item.when}</span>
      {item.partner&&<span>拟联动 · {item.partner}</span>}</div>
    </button>)}
    {!visible.length&&<div className="atlas-none"><p>本季暂无该类合作排期。</p><button onClick={()=>filter('all')}>查看本季全部项目 <ArrowRight size={16}/></button></div>}
   </div>:<AtlasTimeline items={visible} expanded={expanded} onOpen={item=>pick(item.id)}/>}
   <div className="atlas-legend">内部规划 · 合作及执行时间以最终确认为准<span>INSLAND　/　SHANGHAI</span></div>
   {selected&&<ProjectBack key={selected.id} item={selected} report={report} close={()=>pick('')} step={step} returnLabel={q?'Q'+q:'全年排期'}/>}
   </>}
   </div>
 </dialog>;
}
