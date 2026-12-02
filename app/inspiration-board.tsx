'use client';
import {useId,useRef,type ReactNode} from 'react';
import {ArrowUpRight} from 'lucide-react';
import type {InspirationBoard as Board} from './campaign-inspiration';

type Props={board:Board;name:string;open:boolean;onToggle:()=>void;children:ReactNode};
export function InspirationCard({board,name,open,onToggle,children}:Props){
  const crystalId=useId();
  const front=useRef<HTMLDivElement>(null);
  const back=useRef<HTMLDivElement>(null);
  const origin=useRef<{x:number;y:number}|null>(null);
  function toggle(){
    const card=front.current?.closest<HTMLElement>('.showcase-card');
    const from=card?.getBoundingClientRect();
    onToggle();
    window.requestAnimationFrame(()=>{
      const scroller=back.current?.closest('.showcase');
      scroller?.scrollTo({top:0,behavior:'instant'});
      if(card&&from&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        const to=card.getBoundingClientRect();
        card.animate([
          {translate:`${from.x-to.x}px ${from.y-to.y}px`,scale:`${from.width/to.width} ${from.height/to.height}`,transformOrigin:'top left'},
          {translate:'0 0',scale:'1 1',transformOrigin:'top left'},
        ],{duration:440,easing:'cubic-bezier(.22,.7,.2,1)'});
      }
      if(open)front.current?.focus({preventScroll:true});
      else{
        back.current?.scrollTo(0,0);
        back.current?.querySelector('button')?.focus({preventScroll:true});
      }
    });
  }
  return <div className="inspiration-turn" data-flipped={open}>
    <div className="inspiration-turn-inner">
      <div ref={front} className="inspiration-front" role="button" tabIndex={open?-1:0} aria-expanded={open} aria-label={`${name} · 探索灵感`} aria-hidden={open} inert={open}
        onPointerDown={event=>{origin.current={x:event.clientX,y:event.clientY};}}
        onClick={event=>{const start=origin.current;origin.current=null;if(start&&Math.hypot(start.x-event.clientX,start.y-event.clientY)>10)return;toggle();}}
        onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();event.stopPropagation();toggle();}}}>
        {children}<span className="inspiration-invitation">EXPLORE INSPIRATION <ArrowUpRight size={14} aria-hidden="true"/><small>点击展开灵感库</small></span>
      </div>
      <div ref={back} className="inspiration-board" role="region" aria-label={`${name} 灵感库`} aria-hidden={!open} inert={!open} onClick={event=>event.stopPropagation()}>
        <header className="inspiration-masthead"><span>{board.campaignId} / {name}</span><button className="inspiration-crystal-return" type="button" onClick={toggle} aria-label={`收起 ${name} 灵感库，返回四大模块`} title="收起灵感库，返回四大模块">
          <svg viewBox="0 0 140 88" aria-hidden="true"><defs>
            <linearGradient id={crystalId+'-body'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff9eb" stopOpacity=".3"/><stop offset=".3" stopColor="#c9e7ef" stopOpacity=".28"/><stop offset=".58" stopColor="#a6a1c9" stopOpacity=".06"/><stop offset=".8" stopColor="#ead1e8" stopOpacity=".16"/><stop offset="1" stopColor="#f5e7dc" stopOpacity=".16"/></linearGradient>
            <linearGradient id={crystalId+'-edge'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffdf3" stopOpacity=".85"/><stop offset=".5" stopColor="#c7dcf2" stopOpacity=".4"/><stop offset="1" stopColor="#e8bcd8" stopOpacity=".7"/></linearGradient>
          </defs>
          <path d="M18 27 42 6H98L122 27 104 58 70 80 36 58Z" fill={`url(#${crystalId}-body)`} stroke={`url(#${crystalId}-edge)`} strokeWidth="1"/>
          <path d="M18 27 49 24 42 6 70 17 98 6 91 24 122 27 97 46 104 58 70 65 36 58 43 46Z" fill="#ffffff0c"/>
          <path d="M42 6 49 24 18 27 43 46 36 58 70 80 70 65 104 58 97 46 122 27 91 24 98 6 70 17Z" fill="none" stroke="#ffffff42" strokeWidth=".9"/>
          <path d="M49 24 70 17 91 24 97 46 70 65 43 46Z" fill="#f0f5f70d" stroke="#ffffff4d" strokeWidth="1"/>
          <path d="M42 6 70 17 49 24Z" fill="#fff7de33"/><path d="M98 6 91 24 122 27Z" fill="#e3faff2b"/><path d="M36 58 43 46 70 65 70 80Z" fill="#969ac416"/><path d="M97 46 104 58 70 80 70 65Z" fill="#f0cbe92b"/>
          <path d="M82 39H57M66 29 56 39 66 49" fill="none" stroke="#fff5e7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M24 25 42 10M99 10 117 26" fill="none" stroke="#fffdf2aa" strokeWidth="1" strokeLinecap="round"/>
          </svg><span>收起 · 返回四大模块</span>
        </button></header>
        <div className="inspiration-intro"><div><h4>{board.title}</h4><p className="inspiration-deck">{board.subtitle}</p></div><ul className="inspiration-keywords">{board.keywords.map(word=><li key={word}>{word}</li>)}</ul></div>
        <section className="inspiration-visuals" aria-label="真实视觉参考"><div className="inspiration-references" data-count={board.visualReferences.length}>{board.visualReferences.map((ref,i)=><figure key={ref.image}><img src={ref.image} alt={ref.caption} loading={open?'eager':'lazy'} decoding="async"/><figcaption><div className="inspiration-reference-title"><span className="inspiration-reference-number" aria-label={`参考图 ${i+1}`}>{String(i+1).padStart(2,'0')}</span><b>{ref.caption}</b></div><span className="inspiration-reference-source">{ref.sourceName} · {ref.year}</span></figcaption></figure>)}</div>
          <details className="inspiration-credits"><summary>图源与授权说明 · 内部策划参考</summary>{board.visualReferences.map(ref=><p key={ref.image}>{ref.caption} — {ref.creator} · {ref.year} · {ref.rightsStatus}</p>)}</details>
        </section>
        <div className="inspiration-body">
          <div className="inspiration-story"><section className="inspiration-signals"><h5>SEASONAL SIGNAL <small>季度热点</small></h5>{board.seasonalSignals.map(signal=><div className="inspiration-signal" key={signal.name}><strong>{signal.name}</strong><small>{signal.status} · {signal.year}</small><p>{signal.description}</p></div>)}</section>
          <section className="inspiration-theme"><h5>THEME INSPIRATION <small>主题灵感</small></h5><p>{board.themeInspiration}</p></section></div>
          <section className="inspiration-radar"><h5>RESOURCE RADAR <small>真实资源</small></h5><dl className="inspiration-resources">{board.resources.map(resource=><div key={resource.name}><dt>{resource.name}<small>{resource.status}</small></dt><dd><em>{resource.category}</em>{resource.potentialValue}</dd></div>)}</dl></section>
          <section className="inspiration-activation"><h5>ACTIVATION BRIDGE <small>落地启发</small></h5><dl className="inspiration-bridges">{Object.entries(board.activationIdeas).map(([key,value])=><div key={key}><dt>{key.toUpperCase()}</dt><dd>{value}</dd></div>)}</dl></section>
        </div>
        <footer className="inspiration-notes">{board.sourceNotes.map(note=><p key={note}>{note}</p>)}</footer>
      </div>
    </div>
  </div>;
}
