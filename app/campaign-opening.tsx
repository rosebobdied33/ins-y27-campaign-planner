'use client';

import {useEffect,useLayoutEffect,useRef,useState,type CSSProperties,type ReactNode,type RefObject} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,X} from 'lucide-react';
import {durationDays} from '../lib/planner';
import {loginEditions} from './login-editions';
import {campaignShowcase,campaignCopy,showcaseModules,type CampaignCode} from './campaign-showcase';
import {InspirationCard} from './inspiration-board';
import {getInspirationBoard} from './campaign-inspiration';
import {CampaignTimeline} from './campaign-timeline';
import {openingMedia,hasCurrentCampaignArtwork} from './campaign-opening-media';

const editions=loginEditions[2027];
const pageTurnMs=240;
const returnMs=180;
const openingMs=540;
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const decodedPosters=new Map<string,Promise<string|null>>();
const posterImages=new Map<string,HTMLImageElement>();

function preparePoster(index:number) {
  if(!hasCurrentCampaignArtwork(editions[index]?.code))return Promise.resolve(null);
  const original=openingMedia[editions[index]?.code]?.stillImage;
  if(!original)return Promise.resolve(null);
  const mobile=window.innerWidth<=700;
  const width=mobile?window.innerWidth*.94:Math.min(window.innerWidth*.96,1600)*.65;
  const pixels=width*Math.min(window.devicePixelRatio||1,2);
  const size=pixels<=1024?1024:pixels<=1600?1600:2560;
  const src=original.replace(/cover\.webp(?=\?|$)/, `cover-${size}.webp`);
  const cached=decodedPosters.get(src);
  if(cached)return cached;
  const img=new Image();
  img.fetchPriority='high';
  img.src=src;
  const decoded=img.decode().then(()=>{posterImages.set(src,img);return src;},async()=>{
    // A sparse workspace or an older release may only contain the original.
    img.src=original;
    try{await img.decode();posterImages.set(original,img);return original;}
    catch{decodedPosters.delete(src);return null;}
  });
  decodedPosters.set(src,decoded);
  return decoded;
}

const moduleLoads=new Map<string,Promise<void>>();
function prepareModuleImages(index:number) {
  const content=campaignShowcase[editions[index].code as CampaignCode];
  return Promise.all(Object.values(content).map(item=>{
    const src=item.imageSrc;if(!src)return Promise.resolve();
    const cached=moduleLoads.get(src);if(cached)return cached;
    const img=new Image();img.src=src;
    const ready=img.decode().then(()=>{posterImages.set(src,img);},()=>{moduleLoads.delete(src);});
    moduleLoads.set(src,ready);return ready;
  }));
}

function ModuleDescription({text}:{text:string|null}) {
  const value=text||'内容待完善';
  const comma=value.indexOf('，');
  const lines=(comma<0?[value]:[value.slice(0,comma),value.slice(comma+1)]).map(line=>line.replace(/[，。]/g,''));
  const length=Math.max(...lines.map(line=>Array.from(line).reduce((n,char)=>n+(/^[\x00-\x7f]$/.test(char)?.55:1),0)));
  return <p className="showcase-module-description" style={{'--description-length':length+.3} as CSSProperties}>{lines.map((line,i)=><span className="showcase-description-line" key={i}>{line.split(/(跨店参与|限定体验|限时快闪|城市度假|独立传播|跨店探索|夜间消费|城市市集|假日玩法|夜间线路|跨年仪式|品牌盛典|好运体验)/g).map((part,j)=>j%2?<mark key={j}>{part}</mark>:part)}</span>)}</p>;
}

function OpeningPoster({index,src,modules,onExplore,onBack}:{index:number;src:string|null;modules:boolean;onExplore:()=>void;onBack:()=>void}) {
  const edition=editions[index];
  const copy=campaignCopy[edition.code as CampaignCode];
  const [kvFailed,setKvFailed]=useState(false);
  const [activeModule,setActiveModule]=useState<string|null>(null);
  useEffect(()=>setActiveModule(null),[index,modules]);
  const kv=src;
  useEffect(()=>setKvFailed(false),[index]);
  const [sample,setSample]=useState<{src:string;deep:string;accent:string;tones:string[]}|null>(null);
  function sampleArtwork(image:HTMLImageElement) {
    try {
      const canvas=document.createElement('canvas');canvas.width=32;canvas.height=24;
      const context=canvas.getContext('2d');if(!context)return;
      context.drawImage(image,0,0,32,24);
      const pixels=context.getImageData(0,0,32,24).data;
      const buckets=new Map<string,{rgb:number[];weight:number}>();
      let r=0,g=0,b=0,total=0;let accent=[220,220,220],best=-1;
      for(let i=0;i<pixels.length;i+=4){
        const red=pixels[i],green=pixels[i+1],blue=pixels[i+2];
        r+=red;g+=green;b+=blue;total++;
        const hi=Math.max(red,green,blue),lo=Math.min(red,green,blue);
        const score=(hi-lo)*(1-Math.abs((hi+lo)/2-155)/255);
        if(hi-lo>28&&hi>65){const key=[red,green,blue].map(v=>Math.floor(v/48)).join(',');const entry=buckets.get(key)||{rgb:[red,green,blue],weight:0};entry.weight+=score;buckets.set(key,entry);}
        if(score>best){best=score;accent=[red,green,blue];}
      }
      const rgb=(values:number[])=>'rgb('+values.map(v=>Math.round(v)).join(' ')+')';
      const palette:number[][]=[];
      for(const candidate of [...buckets.values()].sort((a,b)=>b.weight-a.weight)){if(palette.every(tone=>Math.hypot(...tone.map((v,i)=>v-candidate.rgb[i]))>85))palette.push(candidate.rgb);if(palette.length===showcaseModules.length)break;}
      const fallback=[[154,209,211],[234,176,187],[232,211,157]];
      const tones=Array.from({length:showcaseModules.length},(_,i)=>rgb((palette[i]||fallback[i]).map(v=>v*.52+122)));
      setSample({src:kv!,tones,deep:rgb([r/total,g/total,b/total]),accent:rgb(accent.map(v=>v*.5+127.5))});
    }catch{/* The existing palette remains available when image sampling is unavailable. */}
  }
  const sampled=sample?.src===kv?sample:null;

  return <article className="showcase" style={{'--show-deep':edition.deep,'--show-wash':edition.wash,'--show-glow':edition.glow,'--campaign-accent':edition.glow,'--show-sampled':sampled?.deep??edition.deep,...Object.fromEntries(Array.from({length:showcaseModules.length},(_,i)=>['--show-tone-'+(i+1),sampled?.tones[i]??[edition.wash,edition.glow,'#ead6a1'][i]]))} as CSSProperties}>
    <div className="showcase-atmosphere" aria-hidden="true">{kv&&!kvFailed&&<img src={kv} alt="" onLoad={event=>sampleArtwork(event.currentTarget)}/>}</div>
    {modules?<section className="showcase-modules" key="modules">
      <button className="showcase-link" onClick={onBack}>← CAMPAIGN OVERVIEW</button>
      <h2 className="showcase-modules-heading"><span className="showcase-art-heading" aria-label={edition.name}>{Array.from(edition.name).map((char,i)=><span key={i} aria-hidden="true" className={/\d/.test(char)?"showcase-title-digit":undefined}>{char}</span>)}</span><span className="showcase-modules-subtitle">Three Experience Modules</span></h2>
      <div className="showcase-row" onDragStart={event=>event.preventDefault()}>{showcaseModules.map((module,i)=>{
        const content=campaignShowcase[edition.code as CampaignCode][module.key];
        return <article className="showcase-card" style={{'--module-tone':`var(--show-tone-${i+1})`} as CSSProperties} key={module.key} aria-label={module.name}>
          <InspirationCard board={getInspirationBoard(edition.code as CampaignCode,module.key)} name={module.name} open={activeModule===module.key} onToggle={()=>setActiveModule(value=>value===module.key?null:module.key)}>
          <div className="showcase-media"><span>{String(i+1).padStart(2,'0')}</span>{content.imageSrc?<img src={content.imageSrc} decoding="async" alt={edition.name+" / "+module.name} onError={e=>{e.currentTarget.hidden=true;}}/>:<small>图片待补充 / IMAGE RESERVED</small>}</div>
          <div className="showcase-card-copy"><h3>{module.name}</h3><ul className="showcase-module-tags" aria-label="创意关键词">{(content.keywords.length?content.keywords:['待完善']).map(keyword=><li key={keyword}>{keyword}</li>)}</ul><ModuleDescription text={content.description}/></div>
          </InspirationCard>
        </article>;
      })}</div>
    </section>:<section className="showcase-overview" key="overview">
      <div className={"showcase-kv"+(kv&&!kvFailed?" has-artwork":"")} >{kv&&!kvFailed?<img src={kv} decoding="sync" fetchPriority="high" alt={edition.name+" 主 KV"} onError={()=>setKvFailed(true)}/>:<><span>MAIN KV / 16:9</span><small>主题 KV 待更新</small></>}</div>
      <div className="showcase-copy"><small>{edition.code} / 2027</small><h2 aria-label={edition.name}>{Array.from(edition.name).map((char,i)=><span key={i} className={/\d/.test(char)?"showcase-title-digit":undefined} aria-hidden="true">{char}</span>)}</h2><p className="showcase-english">{edition.title}</p>
        <p className="showcase-date">{edition.start.replaceAll('-','.')} — {edition.end.replaceAll('-','.')} / {durationDays(edition.start,edition.end)} DAYS</p>
        <p className="showcase-slogan">{copy.slogan}</p><ul className="showcase-keywords" aria-label="Campaign 创意关键词">{copy.keywords.map(keyword=><li key={keyword}>{keyword}</li>)}</ul>
        <button className="showcase-link" onClick={onExplore}>EXPLORE THREE MODULES →</button>
      </div>
    </section>}
  </article>;
}

type Phase='home'|'opening'|'expanded'|'switching'|'closing';
type OpeningProps={
  index:number;
  image:string;
  request:{origin:HTMLButtonElement}|null;
  stage:RefObject<HTMLElement|null>;
  onIndex:(index:number)=>void;
  onClose:()=>void;
  onWorkshop:()=>void;
};

export function CampaignOpening({index,image,request,stage,onIndex,onClose,onWorkshop}:OpeningProps) {
  const [modules,setModules]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  const frame=useRef<HTMLDivElement>(null);
  const flip=useRef<HTMLDivElement>(null);
  const phase=useRef<Phase>('home');
  const animations=useRef<Animation[]>([]);
  const [status,setStatus]=useState<Phase>('home');
  const [previous,setPrevious]=useState<number|null>(null);
  const [direction,setDirection]=useState(1);
  const [focusIndex,setFocusIndex]=useState(index);
  const workshop=useRef(false);
  const switchTimer=useRef<number|undefined>(undefined);
  const changePhase=(next:Phase)=>{phase.current=next;setStatus(next);};

  const [start,setStart]=useState<OpeningProps['request']>(null);
  const [stills,setStills]=useState<Partial<Record<number,string|null>>>({});
  const pendingPage=useRef<symbol|null>(null);
  const pendingModules=useRef<symbol|null>(null);
  useEffect(()=>{if(request)void prepareModuleImages(index);},[request,index]);
  function exploreModules(){
    const token=Symbol();pendingModules.current=token;
    void prepareModuleImages(index).then(()=>{if(pendingModules.current===token&&phase.current==='expanded')setModules(true);});
  }

  useEffect(()=>{
    void preparePoster(index);
    if(index>0)void preparePoster(index-1);
    if(index+1<editions.length)void preparePoster(index+1);
  },[index]);

  useEffect(()=>{
    if(!request)return;
    let current=true;
    const cover=preparePoster(index);
    if(index+1<editions.length)void preparePoster(index+1);
    void cover.then(src=>{
      if(!current)return;
      setStills(stills=>({...stills,[index]:src}));
      setStart(request);
    });
    return ()=>{current=false;};
    // The request captures the initially selected card.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[request]);

  useLayoutEffect(()=>{
    if(!request||start!==request||!dialog.current)return;
    const element=dialog.current;
    element.showModal();
    const overflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    setModules(false);
    changePhase('opening');
    setFocusIndex(index);
    const origin=request.origin.getBoundingClientRect();
    const panel=frame.current!;
    const end=panel.getBoundingClientRect();
    const startTransform=`translate(-50%,-50%) translate(${origin.x+origin.width/2-end.x-end.width/2}px,${origin.y+origin.height/2-end.y-end.height/2}px) scale(${origin.width/end.width},${origin.height/end.height})`;
    const options:KeyframeAnimationOptions={duration:reduced()?0:openingMs,easing:'cubic-bezier(.3,.7,.25,1)',fill:'both'};
    animations.current=[
      panel.animate([{transform:startTransform},{transform:'translate(-50%,-50%)'}],options),
      flip.current!.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(180deg)'}],options),
    ];
    void Promise.all(animations.current.map(animation=>animation.finished)).then(()=>{
      animations.current.forEach(animation=>animation.cancel());
      changePhase('expanded');
    }).catch(()=>{});
    return ()=>{
      pendingPage.current=null;
      window.clearTimeout(switchTimer.current);
      animations.current.forEach(animation=>animation.cancel());
      document.body.style.overflow=overflow;
      if(element.open)element.close();
      phase.current='home';
    };
    // The request identifies a single opening session, even as its active edition changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[request,start]);

  useEffect(()=>{
    if(status!=='switching'&&status!=='expanded')return;
    if(index+1<editions.length)void preparePoster(index+1);
    if(status==='expanded'&&index>0)void preparePoster(index-1);
  },[index,status]);

  useEffect(()=>{
    const element=dialog.current;
    if(status==='expanded'&&element?.open&&!element.contains(document.activeElement))element.querySelector<HTMLButtonElement>('.showcase-link')?.focus({preventScroll:true});
  },[modules,index,status]);

  function step(offset:number) {
    pendingModules.current=null;
    const next=index+offset;
    if(phase.current!=='expanded'||pendingPage.current||next<0||next>=editions.length)return;
    const load=Symbol();
    pendingPage.current=load;
    const keepModules=modules;
    void Promise.all([preparePoster(next),keepModules?prepareModuleImages(next):Promise.resolve()]).then(([src])=>{
      if(pendingPage.current!==load)return;
      pendingPage.current=null;
      setStills(stills=>({...stills,[next]:src}));
      setDirection(offset);
      setPrevious(reduced()?null:index);
      setFocusIndex(next);
      changePhase('switching');
      setModules(keepModules);
      onIndex(next);
      switchTimer.current=window.setTimeout(()=>{
        setPrevious(null);
        changePhase('expanded');
      },reduced()?0:pageTurnMs);
    });
  }

  function close(enterWorkshop=false) {
    if(phase.current!=='expanded'&&phase.current!=='switching')return;
    pendingPage.current=null;
    pendingModules.current=null;
    workshop.current=enterWorkshop;
    window.clearTimeout(switchTimer.current);
    setPrevious(null);
    changePhase('closing');
    const target=stage.current?.querySelector<HTMLButtonElement>('.reel-card[data-position="0"]')??request?.origin;
    const panel=frame.current;
    if(!panel||!target)return;
    const from=panel.getBoundingClientRect();
    const to=target.getBoundingClientRect();
    const shrink=panel.animate([
      {transform:'translate(-50%,-50%)',opacity:1},
      {transform:`translate(-50%,-50%) translate(${to.x+to.width/2-from.x-from.width/2}px,${to.y+to.height/2-from.y-from.height/2}px) scale(${to.width/from.width},${to.height/from.height})`,opacity:.35},
    ],{duration:reduced()?0:returnMs,easing:'cubic-bezier(.25,.8,.25,1)',fill:'both'});
    animations.current=[shrink];
    void shrink.finished.then(()=>{
      dialog.current?.close();
      changePhase('home');
      onClose();
      target.focus({preventScroll:true});
      if(workshop.current)onWorkshop();
    }).catch(()=>{});
  }

  const actions=useRef({step,close});
  actions.current={step,close};
  useEffect(()=>{
    const element=dialog.current;
    if(!request||!element)return;
    let last=-Infinity;
    let sum=0;
    let latched=false;
    let peak=0;
    let sign=0;
    const wheel=(event:WheelEvent)=>{
      // The mobile copy scrolls independently of gestures on the artwork.
      if(window.innerWidth<=700&&event.target instanceof Element&&event.target.closest('.opening-copy'))return;
      const horizontal=Math.abs(event.deltaX)>Math.abs(event.deltaY);
      // Content keeps native vertical reading; horizontal trackpad gestures navigate this dialog.
      if(event.ctrlKey||event.target instanceof Element&&event.target.closest('.showcase')&&!horizontal)return;
      event.preventDefault();
      event.stopPropagation();
      const now=event.timeStamp;
      const delta=(horizontal?event.deltaX:event.deltaY)*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1);
      if(!delta)return;
      const idle=now-last;
      last=now;
      // Ignore a weaker same-direction tail even when wheel events arrive in bursts.
      const tail=latched&&idle<720&&Math.sign(delta)===sign&&Math.abs(delta)<peak*.55;
      if(idle>240&&!tail){sum=0;peak=0;latched=false;}
      peak=Math.max(peak,Math.abs(delta));
      if(latched)return;
      sum+=delta;
      if(Math.abs(sum)<35)return;
      latched=true;
      sign=Math.sign(sum);
      actions.current.step(sign);
    };
    element.addEventListener('wheel',wheel,{passive:false});
    return ()=>element.removeEventListener('wheel',wheel);
  },[request]);
  function backOneLayer(){
    if(phase.current!=='expanded')return;
    const returnCard=dialog.current?.querySelector<HTMLButtonElement>('.opening-layer:not(.opening-out) [data-flipped="true"] .inspiration-crystal-return');
    if(returnCard){returnCard.click();return;}
    if(modules){setModules(false);return;}
    close();
  }

  const touch=useRef<{x:number;y:number}|null>(null);
  const suppressClick=useRef(0);
  const front=editions[focusIndex];
  const poster=(posterIndex:number,classes:string):ReactNode=>
    <div key={posterIndex} className={classes} style={{'--opening-slip':direction*100+'%'} as CSSProperties}>
      <OpeningPoster index={posterIndex} src={stills[posterIndex]??null} modules={modules} onExplore={exploreModules} onBack={()=>setModules(false)}/>
    </div>;

  return <dialog ref={dialog} className="campaign-opening" aria-label={editions[index].name} lang="zh-CN"
    data-phase={status}
    onCancel={event=>{event.preventDefault();backOneLayer();}}
    onKeyDown={event=>{
      if(event.altKey||event.ctrlKey||event.metaKey)return;
      if(event.key==='Escape'){
        event.preventDefault();event.stopPropagation();
        if(!event.repeat)backOneLayer();
        return;
      }
      if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
        event.preventDefault();
        if(!event.repeat)step(event.key==='ArrowLeft'?-1:1);
      }
    }}
    onClick={event=>{
      if(event.button!==0||performance.now()<=suppressClick.current||!(event.target instanceof Element)||event.target.closest('button'))return;
      if(event.target===event.currentTarget)close();
    }}
    onPointerDown={event=>{
      event.stopPropagation();
      if(event.pointerType==='mouse'&&event.button===0&&event.target instanceof Element&&event.target.closest('.showcase-row')&&!event.target.closest('button')){touch.current={x:event.clientX,y:event.clientY};}
    }}
    onPointerMove={event=>{if(event.pointerType==='mouse'&&touch.current&&Math.abs(touch.current.x-event.clientX)>10)event.currentTarget.setPointerCapture(event.pointerId);}}
    onPointerUp={event=>{
      if(event.pointerType!=='mouse'||!touch.current)return;
      const start=touch.current;touch.current=null;
      const dx=start.x-event.clientX;
      if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(start.y-event.clientY)*1.3){suppressClick.current=performance.now()+450;step(Math.sign(dx));}
    }}
    onPointerCancel={()=>{touch.current=null;}}
    onTouchStart={event=>{
      event.stopPropagation();
      if(event.target instanceof Element&&event.target.closest('button,.opening-copy'))return;
      const point=event.touches[0];
      touch.current={x:point.clientX,y:point.clientY};
    }}
    onTouchCancel={()=>{touch.current=null;}}
    onTouchEnd={event=>{
      const start=touch.current;
      touch.current=null;
      if(!start)return;
      const point=event.changedTouches[0];
      const dx=start.x-point.clientX;
      if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(start.y-point.clientY)){
        suppressClick.current=performance.now()+450;
        step(Math.sign(dx));
      }
    }}>
    {request&&<div ref={frame} className="opening-frame">
      <div ref={flip} className="opening-flip">
        <div className="opening-front reel-paper-front" aria-hidden="true" style={{
          '--tile-x':focusIndex%3*50+'%','--tile-y':Math.floor(focusIndex/3)*50+'%',
          '--card-glow':front.glow,'--card-deep':front.deep,'--card-wash':front.wash,
          ...(image&&hasCurrentCampaignArtwork(front.code)?{'--reel-image':'url('+image+')'}:{'--reel-image':'none'}),
        } as CSSProperties}>
          {front.poster&&<img className="opening-front-poster" src={front.poster} alt={front.name+" / "+front.title}/> }
        </div>
        <div className="opening-back">
          <div className="showcase-topline"><span className="showcase-window-dots" aria-hidden="true"><i/><i/><i/></span>{editions[index].code} / 2027 CAMPAIGN <span>{modules?'THREE MODULES':'THEME OVERVIEW'}</span></div>
          {previous!==null&&poster(previous,'opening-layer opening-out')}
          {poster(index,'opening-layer'+(previous!==null?' opening-in':''))}
          <div className="opening-controls">
            <button type="button" aria-label="进入 Workshop" onClick={()=>close(true)}>Workshop <ArrowUpRight size={15}/></button>
            <button type="button" aria-label="关闭画册" onClick={()=>close()} autoFocus><X size={20}/></button>
          </div>
          <div className="opening-navigation">
            <CampaignTimeline ornamental active={index} onChange={next=>step(next-index)} disabled={status!=='expanded'}/>
          </div>
        </div>
      </div>
    </div>}
  </dialog>;
}
