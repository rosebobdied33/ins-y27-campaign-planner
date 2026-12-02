'use client';
import {useRef,type ReactNode} from 'react';
import type {InspirationBoard as Board} from './campaign-inspiration';

type Props={board:Board;name:string;open:boolean;onToggle:()=>void;children:ReactNode};
export function InspirationCard({board,name,open,onToggle,children}:Props){
  const front=useRef<HTMLDivElement>(null);
  const back=useRef<HTMLDivElement>(null);
  const origin=useRef<{x:number;y:number}|null>(null);
  function toggle(){
    onToggle();
    window.requestAnimationFrame(()=>{if(open)front.current?.focus({preventScroll:true});else{back.current?.scrollTo(0,0);back.current?.querySelector('button')?.focus({preventScroll:true});}});
  }
  return <div className="inspiration-turn" data-flipped={open}>
    <div className="inspiration-turn-inner">
      <div ref={front} className="inspiration-front" role="button" tabIndex={open?-1:0} aria-expanded={open} aria-label={`${name} · 探索灵感`} aria-hidden={open} inert={open}
        onPointerDown={event=>{origin.current={x:event.clientX,y:event.clientY};}}
        onClick={event=>{const start=origin.current;origin.current=null;if(start&&Math.hypot(start.x-event.clientX,start.y-event.clientY)>10)return;toggle();}}
        onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();event.stopPropagation();toggle();}}}>
        {children}<span className="inspiration-invitation">EXPLORE INSPIRATION <span aria-hidden="true">↗</span><small>探索灵感</small></span>
      </div>
      <div ref={back} className="inspiration-board" role="region" aria-label={`${name} 灵感库`} aria-hidden={!open} inert={!open} onClick={event=>event.stopPropagation()} onTouchStart={event=>event.stopPropagation()} onTouchEnd={event=>event.stopPropagation()} onPointerDown={event=>event.stopPropagation()}>
        <header className="inspiration-masthead"><span>{board.campaignId} / {name}</span><button type="button" onClick={toggle} aria-label={`返回 ${name} 卡片`}>↩ 返回</button></header>
        <p className="inspiration-kicker">INSPIRATION LIBRARY</p><h4>{board.title}</h4><p className="inspiration-deck">{board.subtitle}</p>
        <ul className="inspiration-keywords">{board.keywords.map(word=><li key={word}>{word}</li>)}</ul>
        <section><h5><span>A</span> SEASONAL SIGNAL <small>季度热点</small></h5>{board.seasonalSignals.map(signal=><div className="inspiration-signal" key={signal.name}><strong>{signal.name}</strong><small>{signal.status} · {signal.year}</small><p>{signal.description}</p></div>)}</section>
        <section><h5><span>B</span> THEME INSPIRATION <small>主题灵感</small></h5><p>{board.themeInspiration}</p></section>
        <section><h5><span>C</span> RESOURCE RADAR <small>真实资源</small></h5><dl className="inspiration-resources">{board.resources.map(resource=><div key={resource.name}><dt>{resource.name}<small>{resource.status}</small></dt><dd><em>{resource.category}</em>{resource.potentialValue}</dd></div>)}</dl></section>
        <section><h5><span>D</span> VISUAL REFERENCES <small>真实案例</small></h5><div className="inspiration-references">{board.visualReferences.map((ref,i)=><figure key={ref.image}><img src={ref.image} alt={ref.caption} loading="lazy" decoding="async"/><figcaption><b>{String(i+1).padStart(2,'0')} / {ref.caption}</b><span>{ref.sourceName} · {ref.year}</span><span>{ref.creator}</span><small>{ref.rightsStatus}</small></figcaption></figure>)}</div></section>
        <section><h5><span>E</span> ACTIVATION BRIDGE <small>落地启发</small></h5><dl className="inspiration-bridges">{Object.entries(board.activationIdeas).map(([key,value])=><div key={key}><dt>{key.toUpperCase()}</dt><dd>{value}</dd></div>)}</dl></section>
        <footer className="inspiration-notes">{board.sourceNotes.map(note=><p key={note}>{note}</p>)}</footer>
      </div>
    </div>
  </div>;
}
