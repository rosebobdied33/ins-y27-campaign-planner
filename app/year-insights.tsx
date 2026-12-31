'use client';
import {useState,type CSSProperties} from 'react';
import {experienceModeLabel,percent,primaryFormLabel,QUARTERS,summary,yuan,type Project} from '../lib/planner';
import {coverageDays,monthBounds,monthlyTotal,type ScheduleProject,type WeekdayPlan} from '../lib/weekday';
import type {ViewerData} from '../lib/storage';
import {ChapterJump,WorkspaceChapter} from './workspace-chapter';

const short=(date:string)=>date.slice(5).replace('-','.');
const share=(value:number,total:number)=>percent(value,total).toFixed(1)+'%';

export function WeekdayBudget({plan}:{plan:WeekdayPlan}) {
  const total=monthlyTotal(plan);
  const max=Math.max(...plan.monthly);
  return <section id="weekday-budget" tabIndex={-1} className="panel weekday-budget" aria-labelledby="weekday-budget-heading">
    <header className="weekday-heading">
      <div><p className="project-index-kicker">WEEKDAY BUDGET / 2027</p><h3 id="weekday-budget-heading">周中活动预算</h3></div>
      <div className="weekday-total"><strong>{yuan(total)}</strong><span>B 负责 · 已计入全年总预算</span></div>
    </header>
    <div className="weekday-months" role="list" aria-label="周中逐月预算">
      {plan.monthly.map((value,i)=><div className="weekday-month" role="listitem" key={i} aria-label={i+1+' 月 '+yuan(value)}>
        <strong>{(value/1_000_000).toLocaleString('zh-CN')} 万</strong>
        <span className="weekday-month-track" aria-hidden="true"><i style={{height:percent(value,max)+'%'}}/></span><small>{i+1} 月</small>
      </div>)}
    </div>
  </section>;
}

type AnalysisProject=ScheduleProject & Pick<ViewerData['projects'][number],'primary'|'primaryDetail'|'secondary'|'secondaryDetail'>;
const colors=['var(--tier-s)','var(--tier-a)'];
const categories=['S 级','A 级'];
const quarterBounds=QUARTERS.map((_,i)=>[monthBounds(i*3)[0],monthBounds(i*3+2)[1]] as const);

function distribution(items:AnalysisProject[],label:(item:AnalysisProject)=>string,budgets:Map<string,number>) {
  const groups=new Map<string,{count:number;budget:number}>();
  for(const item of items){
    const name=label(item);
    const entry=groups.get(name)??{count:0,budget:0};
    entry.count++;entry.budget+=budgets.get(item.id)??0;
    groups.set(name,entry);
  }
  return [...groups].sort((a,b)=>Number(a[0]==='待定')-Number(b[0]==='待定')||b[1].count-a[1].count||a[0].localeCompare(b[0],'zh'));
}
export function ResourceAnalysis({items,financial,approx,hidden}:{
  items:AnalysisProject[];financial?:{items:Project[]};
  approx?:ViewerData['charts'];hidden:boolean;
}) {
  const [peakDate,setPeakDate]=useState<string|null>(null);
  const [type,setType]=useState<'build'|'experience'>('build');
  const t=financial?summary(financial.items):null;
  const amounts=[t?.S??0,t?.A??0];
  const overall=t?.total??0;
  const ordered=[...items].sort((a,b)=>a.start.localeCompare(b.start)||a.code.localeCompare(b.code));
  const rowsInYear=ordered.filter(row=>coverageDays([row])>0&&(!peakDate||(row.start<=peakDate&&row.end>=peakDate)));
  const quarterLoad=quarterBounds.map(([start,end])=>{
    let peak=0, date='', free=0;
    for(let day=start;day<end;day++){
      const iso=new Date(day*86_400_000).toISOString().slice(0,10);
      const active=ordered.filter(item=>item.start<=iso&&item.end>=iso).length;
      if(active>peak){peak=active;date=iso;}
      if(active===0)free++;
    }
    return {peak,date,free};
  });
  const tiers=[ordered.filter(p=>p.tier==='S'),ordered.filter(p=>p.tier==='A')];
  const budgets=new Map(financial?.items.map(p=>[p.id,p.budget]));
  const types=distribution(items,type==='build'?primaryFormLabel:experienceModeLabel,budgets);

  return <section id="resources" className="section pane resource-page" hidden={hidden}>
    <WorkspaceChapter pane="resources"><ChapterJump target="resource-periods">周期矩阵</ChapterJump><ChapterJump target="resource-allocation">预算构成</ChapterJump></WorkspaceChapter>
    <section className="edition-quarter-band" aria-label="季度排期覆盖率">
      <div className="edition-section-label"><h2>季度排期覆盖率</h2><span>2027</span></div>
        <div className="resource-quarter-grid">
          {quarterBounds.map(([start,end],i)=><section key={QUARTERS[i]}>
            <h4>{QUARTERS[i]} <small>{end-start} 天</small></h4>
            <div className="quarter-load">
              <button type="button" disabled={!quarterLoad[i].peak} aria-pressed={peakDate!==null&&peakDate===quarterLoad[i].date}
                onClick={()=>{
                  setPeakDate(quarterLoad[i].date);
                  const matrix=document.getElementById('resource-periods');
                  matrix?.scrollIntoView({block:'start'});
                  matrix?.focus({preventScroll:true});
                }}>高峰 <b>{quarterLoad[i].peak} 项</b>{quarterLoad[i].date&&<small>{short(quarterLoad[i].date)}</small>}</button>
              <span>空档 <b>{quarterLoad[i].free} 天</b></span>
            </div>
            {tiers.map((group,j)=>{
              const days=coverageDays(group,start,end);
              return <div className="resource-quarter-track" key={categories[j]}>
                <span>{categories[j]}</span><b title={days+' 天'}>{share(days,end-start)}</b>
                <div className="ratio" aria-label={categories[j]+' '+days+' 天'} role="img"><span style={{width:percent(days,end-start)+'%',background:colors[j]}}/></div>
              </div>;
            })}
          </section>)}
        </div>
      <p>覆盖率按季度自然日计算，类别内重叠只计一次。高峰和空档按 S / A 项目计算，高峰取最早出现的一天。</p>
    </section>
    <div className="resource-grid">
      <article className="panel resource-panel resource-schedule">
        <header><h3>时间规划分析</h3></header>
        <div id="resource-periods" tabIndex={-1} className="resource-matrix-heading">
          <div><h4>S / A 项目周期明细</h4><p>各格为项目落在该季度的天数与占比。</p></div>
        </div>
        {peakDate&&<button className="resource-peak-filter" type="button" onClick={()=>setPeakDate(null)}>{short(peakDate)} 并行项目 · 查看全部 ×</button>}
        <div className="resource-matrix-scroll" tabIndex={0} role="region" aria-label="按季度查看活动周期">
          <table className="resource-matrix">
            <thead><tr><th scope="col">活动 / 日期</th>{QUARTERS.map(q=><th key={q} scope="col">{q}</th>)}</tr></thead>
            <tbody>{rowsInYear.map(project=><tr key={project.id}>
              <th scope="row"><strong>{project.name||project.code}</strong><small>{project.code} · {short(project.start)}–{project.end.startsWith('2027-')?short(project.end):project.end.replaceAll('-','.')}</small></th>
              {quarterBounds.map(([from,to],i)=>{
                const days=coverageDays([project],from,to);
                const value=percent(days,to-from);
                return <td key={QUARTERS[i]}>{days?<span className="resource-period" style={{'--period-color':colors[project.tier==='S'?0:1],'--period-fill':value+'%'} as CSSProperties}>
                  <b>{days} 天</b><small>{share(days,to-from)}</small>
                </span>:<span className="resource-period-empty" aria-label="无排期">—</span>}</td>;
              })}
            </tr>)}</tbody>
          </table>
          {!rowsInYear.length&&<p>当前没有落在 2027 年的排期。</p>}
        </div>
        <p className="resource-note">跨季、跨年项目仅统计落在 2027 年各季度内的天数。</p>
      </article>
      <div className="resource-sidebar">
        <article id="resource-allocation" tabIndex={-1} className="panel resource-panel resource-allocation">
          <header><h3>S / A 项目预算构成</h3></header>
          <div className="resource-budget-total"><span>S / A 项目小计</span><strong>{t?yuan(overall):'****'}</strong></div>
          {t&&overall>0&&<div className="ratio resource-budget-ratio" role="img" aria-label={amounts.map((amount,i)=>categories[i]+' '+share(amount,overall)).join('，')}>
            {amounts.map((amount,i)=><span key={i} style={{width:percent(amount,overall)+'%',background:colors[i]}}/>)}
          </div>}
          <dl className="resource-budget-breakdown">{categories.map((label,i)=><div key={label}>
            <dt><i style={{background:colors[i]}}/>{label}</dt><dd>{t?yuan(amounts[i]):'****'} <small>{t?share(amounts[i],overall):approx?.tier!=null?'约 '+(i===0?approx.tier:100-approx.tier)+'%*':'—'}</small></dd>
          </div>)}</dl>
          {!t&&<p className="resource-note">* 浏览模式仅显示 S / A 项目内部的估算占比。</p>}
        </article>
        <article className="panel resource-panel resource-types">
          <header><h3>项目类型分析</h3></header>
          <div className="segmented" aria-label="项目类型维度"><button aria-pressed={type==='build'} onClick={()=>setType('build')}>搭建形式</button><button aria-pressed={type==='experience'} onClick={()=>setType('experience')}>体验模式</button></div>
          <div className="resource-type-list">{types.map(([name,group])=><div className="insight-track" key={name}>
            <div><span>{name}</span><b>{group.count} 项 · {share(group.count,items.length)}</b></div>
            <div className="ratio" role="img" aria-label={name+' '+group.count+' 项'}><span style={{width:percent(group.count,items.length)+'%',background:type==='build'?colors[0]:'var(--experience)'}}/></div>
            {t&&<small>项目预算 {yuan(group.budget)} · {share(group.budget,t.total)}{name==='待定'?' · 尚未分类':''}</small>}
          </div>)}{!types.length&&<p>暂无项目</p>}</div>
        </article>
      </div>
    </div>
  </section>;
}
