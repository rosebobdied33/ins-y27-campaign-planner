'use client';
import {useEffect,useRef,useState,type CSSProperties,type FormEvent,type ReactNode} from 'react';
import {ArrowDownToLine,ArrowUpRight,BarChart3,CalendarDays,Check,ChevronDown,Copy,Database,LayoutGrid,LockKeyhole,LogOut,Moon,Plus,Search,Sun,Trash2,Wallet,X} from 'lucide-react';
import {allocation,backup,COLORS,csv,durationDays,EXPERIENCE_MODES,experienceModeLabel,filterProjects,FORM_FILTERS,HEADERS,PRIMARY_FORMS,primaryFormLabel,nextCode,number,parseMoney,percent,QUARTERS,quarter,readBackup,recordedSpend,rows,settlementMonths,STATUSES,spending,summary,yuan,type Project,type Tier} from '../lib/planner';
import {setOpeningReturn,setPresentation,presentationView,useCampaignArtwork,usePlanner,type BudgetReference,type ViewerData} from '../lib/storage';
import {briefLimits,campaignBrief} from '../lib/planning-brief';
import {PlanOverview} from './overview';
import {campaignTitles,type CampaignArtwork} from './campaign-gallery';
import {ProjectSettlement,readSettlement} from './project-settlement';
import {ResourceAnalysis,WeekdayBudget} from './year-insights';
import {milestoneLabel} from '../lib/calendar';
import {monthlyTotal,quarterlyWeekdayTotals,type WeekdayPlan} from '../lib/weekday';
import {LoginReel} from './login-reel';
import {ChapterJump,WorkspaceChapter} from './workspace-chapter';

const pct=(v:number,t:number)=>percent(v,t).toFixed(1)+'%';
const options=(values:readonly string[])=>values.map(x=><option key={x}>{x}</option>);
const dateLabel=(s:string)=>s.replaceAll('-','.');
function download(data:BlobPart,name:string,type:string) {
  const href=URL.createObjectURL(new Blob([data],{type}));
  const link=document.createElement('a');link.href=href;link.download=name;link.click();
  setTimeout(()=>URL.revokeObjectURL(href),1000);
}
type Segment = { value:number; color:string };
function Ratio({segments,label,scale}:{segments:Segment[];label:string;scale?:number}) {
  const sum=scale??segments.reduce((n,s)=>n+s.value,0);
  return <div className="ratio" role="img" aria-label={label}>{segments.map((s,i)=><span key={i} style={{width:pct(s.value,sum),background:s.color}}/>)}</div>;
}
const tierSegments=(S:number,A:number):Segment[]=>[{value:S,color:'var(--tier-s)'},{value:A,color:'var(--tier-a)'}];
const splitSegments=(build:number,experience:number):Segment[]=>[{value:build,color:'var(--build)'},{value:experience,color:'var(--experience)'}];
function Money({label,value,onChange,required=false,commitOnBlur=false,validate=false}:{
  label:string;value:number|null;onChange:(v:number|null)=>void;required?:boolean;commitOnBlur?:boolean;validate?:boolean;
}) {
  const [draft,setDraft]=useState('');
  const [editing,setEditing]=useState(false);
  const [error,setError]=useState(false);

  function read(raw:string) {
    const amount=parseMoney(raw);
    if(amount===null&&required)throw new Error('金额不能为空');
    return amount;
  }

  return <label className="money">
    <span>{label}</span>
    <span className="money-field"><b>¥</b><input aria-label={label} aria-invalid={error} inputMode="decimal"
      value={editing?draft:value===null?'':number(value)} placeholder="—"
      onFocus={e=>{setDraft(e.currentTarget.value);setEditing(true);if(!validate)setError(false);}}
      onChange={e=>{
        const raw=e.target.value;
        setDraft(raw);
        try{
          const amount=read(raw);
          if(!commitOnBlur)onChange(amount);
          setError(false);
          if(validate)e.currentTarget.setCustomValidity('');
        }catch{
          setError(true);
          if(validate)e.currentTarget.setCustomValidity('请输入有效金额，最多两位小数。');
        }
      }}
      onBlur={e=>{
        if(validate&&error)return;
        setEditing(false);
        if(!commitOnBlur){setError(false);return;}
        try{
          const amount=read(e.currentTarget.value);
          if(amount!==value)onChange(amount);
          setError(false);
        }catch{setError(true);}
      }}
      onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur();}}
    /></span>
    {error&&<small className="danger">{commitOnBlur&&!editing?'金额未更新，请重新输入':'请输入有效金额，最多两位小数'}</small>}
  </label>;
}
type Pane='overview'|'budget'|'projects'|'resources';
const PANE_INFO={
  overview:{label:'年度总览',icon:LayoutGrid},
  budget:{label:'预算看板',icon:Wallet},
  projects:{label:'项目规划',icon:CalendarDays},
  resources:{label:'资源分析',icon:BarChart3},
};
function usePane(owner:boolean) {
  const [requested,setRequested]=useState('');
  useEffect(()=>{
    const read=()=>{setRequested(window.location.hash.slice(1));window.scrollTo(0,0);};
    read();window.addEventListener('hashchange',read);
    return ()=>window.removeEventListener('hashchange',read);
  },[]);
  return (requested==='projects'||requested==='resources'||(requested==='budget'&&owner)?requested:'overview') as Pane;
}
function useProjectJump(pane:Pane) {
  const [target,setTarget]=useState<{id:string;budget:boolean}|null>(null);
  useEffect(()=>{
    if(pane!=='projects'||target===null)return;
    const project=document.getElementById(target.id);
    project?.scrollIntoView({block:'start'});
    if(target.budget)project?.querySelector<HTMLButtonElement>('.project-editor>button')?.click();
    else project?.focus({preventScroll:true});
    setTarget(null);
  },[pane,target]);
  return (id:string,budget=false)=>{
    setTarget({id,budget});
    window.location.hash='projects';
  };
}
function Brand() {return <span className="brand">INS<sup>®</sup></span>;}
function WorkspaceNavigation({pane,owner,children,onOpening}:{pane:Pane;owner:boolean;children:ReactNode;onOpening:()=>void}) {
  const links:Pane[]=owner?['overview','budget','projects','resources']:['overview','projects','resources'];
  return <header className="edition-nav">
    <button type="button" className="edition-brand" onClick={onOpening} aria-label="INS LAND · 返回开屏"><Brand/><small>LAND / Y27</small></button>
    <nav aria-label="工作台导航">{links.map(key=>{
      const {icon:Icon,label}=PANE_INFO[key];
      return <a href={'#'+key} key={key} aria-current={pane===key?'page':undefined}>
        <Icon aria-hidden="true"/><span>{label}</span>
      </a>;
    })}</nav>
    <div className="actions edition-account">{children}</div>
  </header>;
}
function CampaignDates({start,end}:{start:string;end:string}) {
  const days=durationDays(start,end);
  return <div className="date-caption"><CalendarDays size={13} aria-hidden="true"/><span>{dateLabel(start)} — {dateLabel(end)}</span>{days!==null&&<strong className="duration" title="含开始日和结束日">共 {days} 天</strong>}</div>;
}
function ProjectCollection({filters,children,count}:{filters:ReactNode;children:ReactNode;count:number}) {
  const [layout,setLayout]=useState<'folio'|'list'>('folio');
  return <div className="edition-collection">
    <div className="edition-collection-toolbar">
      <div className="filters">{filters}</div>
      <div className="segmented" aria-label="项目显示方式">
        <button aria-pressed={layout==='folio'} onClick={()=>setLayout('folio')}>卡册</button>
        <button aria-pressed={layout==='list'} onClick={()=>setLayout('list')}>清单</button>
      </div>
    </div>
    <div className="cards edition-projects" data-layout={layout} data-columns={count===5||count===6?3:4}>{children}</div>
  </div>;
}
function CoverOrbit({className}:{className:string}) {
  return <svg className={className} viewBox="0 0 194 150" aria-hidden="true">
      <g transform="rotate(-30 97 75)" fill="none" stroke="currentColor" strokeWidth=".75">
        <ellipse cx="97" cy="75" rx="90" ry="59"/><ellipse cx="97" cy="75" rx="90" ry="41"/><ellipse cx="97" cy="75" rx="90" ry="23"/>
        <ellipse cx="97" cy="75" rx="65" ry="59"/><ellipse cx="97" cy="75" rx="32" ry="59"/>
      </g>
      <circle cx="162" cy="34" r="2" fill="currentColor"/>
    </svg>;
}
function ProjectCover({project}:{project:Pick<Project,'id'|'code'|'start'|'color'>}) {
  const art=Object.hasOwn(campaignTitles,project.id)?campaignTitles[project.id]:undefined;
  return <header className={'project-cover'+(art?'':' is-index')} style={{
    '--cover-light':art?.cover[2]??project.color,
    '--cover-shade':project.color,
    ...(art?{'--cover-deep':art.cover[0],'--cover-mid':art.cover[1]}:{}),
  } as CSSProperties}>
    <CoverOrbit className="project-cover-orbit"/>
    <p className="project-cover-meta">{project.code} <span>/</span> {quarter(project.start)}</p>
    <p className="project-cover-title" lang="en">{art?.title??project.code}</p>
  </header>;
}
function ProjectSummary({project}:{project:Pick<ViewerData['projects'][number],'code'|'name'|'status'|'start'|'end'|'primary'|'primaryDetail'|'secondary'|'secondaryDetail'>}) {
  const milestone=milestoneLabel(project);
  return <div className="project-summary">
    <div className="project-summary-heading"><small className="project-list-code">{project.code}</small><h3>{project.name||'未命名项目'}</h3><span className="project-status">{project.status}</span></div>
    <CampaignDates start={project.start} end={project.end}/>
    {milestone&&<small className="project-milestone">节点 {milestone}</small>}
    <p className="project-list-form">{primaryFormLabel(project)} · {experienceModeLabel(project)}</p>
  </div>;
}
function PriorBudget({project,reference}:{project:Project;reference:BudgetReference}) {
  const amounts=[
    ['规划总额',project.budget,reference.plan.total],
    ['搭建',project.build,reference.plan.build],
    ['体验',project.experience,reference.plan.experience],
  ] as const;
  return <section className="prior-budget" aria-label="2026 年同档预算对照">
    <header><div><h4>2026 同档预算参考</h4><p>{project.id} · {reference.name}</p></div></header>
    <table><thead><tr><th scope="col">费用</th><th scope="col">2027 规划</th><th scope="col">2026 规划</th></tr></thead>
      <tbody>{amounts.map(([label,current,plan])=><tr key={label}><th scope="row">{label}</th>
        <td>{current===null?'—':yuan(current)}</td><td>{yuan(plan)}</td>
      </tr>)}</tbody>
    </table>
  </section>;
}
function Card({p:project,reference,edit:save,copy,remove}:{p:Project;reference?:BudgetReference;edit:(patch:Partial<Project>)=>void;copy:()=>void;remove:()=>void}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [draft,setDraft]=useState<Partial<Project>|null>(null);
  const [settlementError,setSettlementError]=useState('');
  const [dateError,setDateError]=useState('');
  const p={...project,...draft};
  const edit=(patch:Partial<Project>)=>setDraft(current=>({...current,...patch}));
  const isEditing=draft!==null;
  useEffect(()=>{
    if(isEditing&&!dialog.current?.open)dialog.current?.showModal();
  },[isEditing]);
  const closeEditor=()=>{
    dialog.current?.close();
    setDraft(null);setDateError('');setSettlementError('');
  };
  const submit=(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    if(!draft||dateError)return;
    let settlement:Project['settlement'];
    try{
      settlement=readSettlement(new FormData(event.currentTarget));
    }catch{
      setSettlementError('请填写有效金额与结算日期，无支出的费用项填 0。');
      return;
    }
    const patch={...draft};
    if(settlement&&(settlement.build!==project.settlement?.build||settlement.experience!==project.settlement.experience||settlement.date!==project.settlement.date)){
      patch.settlement=settlement;
    }
    closeEditor();
    if(Object.keys(patch).length)save(patch);
  };
  const brief=p.tier==='S'?campaignBrief(p):undefined;
  const gap=allocation(p), split=(p.build??0)+(p.experience??0);
  const changeDate=(which:'start'|'end', value:string)=>{
    if(!/^20\d\d-\d\d-\d\d$/.test(value)||(which==='start'?value>p.end:value<p.start)){
      setDateError('请填写有效日期，结束日期不得早于开始日期。');return;
    }
    setDateError('');edit({[which]:value});
  };
  return <article className="project" id={p.id} tabIndex={-1} style={{'--theme':p.color} as CSSProperties}>
    <ProjectCover project={project}/>
    <ProjectSummary project={project}/>
    <div className="project-editor">
      <button type="button" aria-haspopup="dialog" onClick={()=>setDraft({})}>
        <span className="project-budget-preview"><small>总预算</small><strong>{yuan(project.budget)}</strong></span>
        <span className="project-edit-trigger">编辑项目 <ArrowUpRight size={14} aria-hidden="true"/></span>
      </button>
    </div>
    <dialog className="project-edit-dialog" ref={dialog} aria-labelledby={project.id+'-edit-title'}
      onCancel={event=>{event.preventDefault();closeEditor();}}>
      {isEditing&&<form className="project-edit-form" data-has-brief={!!brief} onSubmit={submit}>
        <header className="project-dialog-head">
          <div><small>{project.code} / 编辑项目</small><h2 id={project.id+'-edit-title'}>{project.name||'未命名项目'}</h2></div>
          <button type="button" className="icon" aria-label="关闭编辑" onClick={closeEditor}><X size={18}/></button>
        </header>
        <div className="project-edit-body">
        <section className="project-edit-fields project-dialog-section">
        <h3>项目信息</h3>
        <label className="project-edit-name">主题名称<input aria-label="主题名称" maxLength={100} placeholder="输入项目主题" value={p.name} onChange={e=>edit({name:e.target.value})}/></label>
        <div className="date-pair"><label>开始<input aria-label="开始日期" type="date" min="2000-01-01" max={p.end} value={p.start} onChange={e=>changeDate('start',e.target.value)}/></label><label>结束<input aria-label="结束日期" type="date" min={p.start} max="2099-12-31" value={p.end} onChange={e=>changeDate('end',e.target.value)}/></label></div>
        {dateError&&<small className="danger" role="alert">{dateError}</small>}
        <div className="fields"><label>级别<select aria-label="级别" value={p.tier} onChange={e=>edit({tier:e.target.value as Tier})}><option value="S">S 级</option><option value="A">A 级</option></select></label>
        <label>状态<select aria-label="状态" value={p.status} onChange={e=>edit({status:e.target.value as Project['status']})}>{options(STATUSES)}</select></label></div>
        <div className="fields project-categories">
          <div><label>搭建形式<select aria-label="搭建形式" value={p.primary} onChange={e=>edit({primary:e.target.value as Project['primary']})}>
            {!PRIMARY_FORMS.some(value=>value===p.primary)&&<option value={p.primary} disabled>{p.primary}（历史值）</option>}
            {options(PRIMARY_FORMS.filter(value=>value!==p.secondary||value==='其他'))}
          </select></label>
          {p.primary==='其他'&&<label className="primary-detail">自定义搭建形式<input aria-label="自定义搭建形式" maxLength={80} placeholder="输入搭建形式" value={p.primaryDetail??''} onChange={e=>edit({primaryDetail:e.target.value})}/></label>}</div>
          <div><label>体验模式<select aria-label="体验模式" value={p.secondary} onChange={e=>edit({secondary:e.target.value as Project['secondary']})}>
            <option value="不叠加">待定</option>
            {p.secondary!=='不叠加'&&!EXPERIENCE_MODES.some(value=>value===p.secondary)&&<option value={p.secondary} disabled>{p.secondary}（历史值）</option>}
            {options(EXPERIENCE_MODES)}
          </select></label>
          {p.secondary==='其他'&&<label className="primary-detail">自定义体验模式<input aria-label="自定义体验模式" maxLength={80} placeholder="输入体验模式" value={p.secondaryDetail??''} onChange={e=>edit({secondaryDetail:e.target.value})}/></label>}</div>
        </div>
        <label className="project-dialog-notes">备注<textarea aria-label="备注" placeholder="记录创意方向、场景想法或特殊要求" maxLength={1000} rows={3} value={p.notes} onChange={e=>edit({notes:e.target.value})}/></label>
        </section>
        <section className="project-dialog-section project-dialog-budget">
          <h3>预算与结算</h3>
          <div className="card-budget">
          <div className="budget-top"><Money validate label="预算总额" value={p.budget} required onChange={budget=>budget!==null&&edit({budget})}/>
          <span className={'budget-state '+(gap<0?'danger':gap===0?'success':'')}>{gap<0?'超额 '+yuan(-gap):gap===0?'已分配完成':'待分配 '+yuan(gap)}</span></div>
          <div className="split"><Money validate label="搭建" value={p.build} onChange={build=>edit({build})}/><Money validate label="体验" value={p.experience} onChange={experience=>edit({experience})}/></div>
          <Ratio segments={[...splitSegments(p.build??0,p.experience??0),{value:Math.max(0,gap),color:'var(--unassigned)'}]} label={'项目预算分配：搭建 '+yuan(p.build??0)+'，体验 '+yuan(p.experience??0)+'，'+(gap<0?'超额 ':'待分配 ')+yuan(Math.abs(gap))}/>
          <div className="split-legend"><span><i/>搭建 {split&&p.build!==null?pct(p.build,split):'—'}</span><span><i/>体验 {split&&p.experience!==null?pct(p.experience,split):'—'}</span>{gap>0&&<span className="unassigned"><i/>待分配</span>}</div>
          <ProjectSettlement project={p} error={settlementError} onChange={()=>setSettlementError('')}/>
          {reference&&<PriorBudget project={p} reference={reference}/>}
          </div>
        </section>
        {brief&&<section className="project-dialog-section project-dialog-brief">
          <h3>主题概述</h3>
          <div className="planning-brief-fields">
            <label>定位<input aria-label="主题定位" maxLength={briefLimits.positioning} value={brief.positioning}
              onChange={event=>edit({planningBrief:{...brief,positioning:event.target.value}})}/></label>
            <label>主导方向<input aria-label="主题主导方向" maxLength={briefLimits.direction} value={brief.direction}
              onChange={event=>edit({planningBrief:{...brief,direction:event.target.value}})}/></label>
            <label>核心差异<textarea aria-label="主题核心差异" rows={2} maxLength={briefLimits.difference} value={brief.difference}
              onChange={event=>edit({planningBrief:{...brief,difference:event.target.value}})}/></label>
            <label>门店创意方向标题<input aria-label="门店创意方向标题" maxLength={briefLimits.storeTitle} value={brief.storeTitle??''}
              onChange={event=>edit({planningBrief:{...brief,storeTitle:event.target.value}})}/></label>
            <label>门店创意方向<textarea aria-label="门店创意方向" rows={2} maxLength={briefLimits.storeDirection} value={brief.storeDirection??''}
              onChange={event=>edit({planningBrief:{...brief,storeDirection:event.target.value}})}/></label>
            <fieldset><legend>关键词</legend><div>
              {Array.from({length:briefLimits.keywordCount},(_,i)=><input key={i} aria-label={'主题关键词 '+(i+1)}
                maxLength={briefLimits.keyword} value={brief.keywords[i]??''} onChange={event=>{
                  const keywords=Array.from({length:briefLimits.keywordCount},(_,index)=>index===i?event.target.value:brief.keywords[index]??'');
                  edit({planningBrief:{...brief,keywords}});
                }}/>)}
            </div></fieldset>
          </div>
        </section>}
        </div>
        <footer className="project-dialog-footer">
          <div className="card-actions">
            <button type="button" className="icon" title="复制项目" aria-label="复制项目" onClick={()=>{closeEditor();copy();}}><Copy/></button>
            <button type="button" className="icon" title="删除项目" aria-label="删除项目" onClick={remove}><Trash2/></button>
          </div>
          <div className="actions">
            <button type="button" onClick={closeEditor}>取消</button>
            <button type="submit" className="primary"><Check size={16}/>确认保存</button>
          </div>
        </footer>
      </form>}
    </dialog>
  </article>;
}
function SpendingBoard({items,baseline,weekday,history,openProject}:{items:Project[];baseline:number;weekday?:WeekdayPlan|null;history:BudgetReference[];openProject:(id:string)=>void}) {
  const [series,setSeries]=useState<'plan'|'paid'>('plan');
  const [selectedQuarter,setSelectedQuarter]=useState<string|null>(null);
  const totals=spending(items), plan=summary(items,baseline);
  const settledMonths=settlementMonths(items,'2027');
  const settledQuarters=QUARTERS.map((_,i)=>settledMonths.slice(i*3,i*3+3).reduce((sum,amount)=>sum+amount,0));
  const week=monthlyTotal(weekday);
  const weekQuarters=quarterlyWeekdayTotals(weekday);
  const plannedQuarters=plan.quarters.map((value,i)=>value+weekQuarters[i]);
  const peak=Math.max(...plannedQuarters,...settledQuarters);
  const coverage=totals.paid+totals.pending;
  const allocated=plan.build+plan.experience;
  const splitTotal=allocated+plan.unallocated;
  const actualSplit=items.reduce((split,project)=>{
    if(project.settlement){
      split.build+=project.settlement.build;
      split.experience+=project.settlement.experience;
      split.count++;
    }
    return split;
  },{build:0,experience:0,count:0});
  const historyPlan=history.reduce((total,entry)=>total+entry.plan.total,0);
  const paidLabel=totals.recorded?yuan(totals.paid):'—';

  return <>
    <div className="budget-tiles">
      <article className="panel budget-feature">
        <CoverOrbit className="budget-orbit"/>
        <h3 className="budget-title">全年规划预算</h3>
        <strong className="budget-number">{yuan(plan.total+week)}</strong>
        <div className="edition-finance-mix">
          <Ratio segments={[...tierSegments(plan.S,plan.A),{value:week,color:'var(--weekday-color)'}]} label={'S 级 '+yuan(plan.S)+'，A 级 '+yuan(plan.A)+'，周中 '+yuan(week)}/>
          <div className="budget-program-split"><span>S 级 <b>{yuan(plan.S)}</b></span><span>A 级 <b>{yuan(plan.A)}</b></span>{weekday&&<span>周中 <b>{yuan(week)}</b></span>}</div>
        </div>
        <div className="budget-feature-foot">
          <div className="budget-feature-meta"><span>S / A 基准 <b>{yuan(baseline)}</b> · {items.length} 项</span><span>项目规划率 <b>{pct(plan.total,baseline)}</b></span></div>
          <Ratio segments={[
            {value:Math.min(plan.total,baseline),color:'var(--budget-lilac)'},
            {value:Math.max(-plan.remaining,0),color:'var(--budget-coral)'},
          ]} scale={Math.max(plan.total,baseline)} label={'年度预算规划率 '+pct(plan.total,baseline)}/>
          <span className={'budget-feature-balance'+(plan.remaining<0?' is-over':'')}>{plan.remaining<0?'超出基准':'基准余量'} {yuan(Math.abs(plan.remaining))}</span>
        </div>
      </article>
      <section className="panel edition-settlement" aria-label="项目结算状态">
        <div className="edition-section-label"><b>S / A 项目结算</b><span>按项目汇总</span></div>
      <article className="budget-snapshot budget-paid">
        <h3 className="budget-title">已录入实际支出</h3><strong className="budget-number">{paidLabel}</strong>
        <Ratio segments={[{value:totals.paid,color:'var(--budget-teal)'}]} scale={coverage} label={'已支出占已支出与待结算预算合计 '+pct(totals.paid,coverage)}/>
        <p>{totals.recorded?`${totals.withPayment} 项已有支出`:'暂无支出记录'}{totals.over>0&&<b className="danger"> · 超支 {yuan(totals.over)}</b>}</p>
        {actualSplit.count>0&&<p>已结算搭建 {yuan(actualSplit.build)} · 体验 {yuan(actualSplit.experience)}</p>}
      </article>
      <article className="budget-snapshot budget-pending">
        <h3 className="budget-title">待结算预算</h3><strong className="budget-number">{yuan(totals.pending)}</strong>
        <Ratio segments={[{value:totals.pending,color:'var(--budget-gold)'}]} scale={coverage} label={'待支出占已支出与待结算预算合计 '+pct(totals.pending,coverage)}/>
        <p>{totals.withBalance} 项有待结算预算 · {items.length-totals.recorded} 项未录入实际支出</p>
      </article>
      </section>
    </div>

    {history.length>0&&<section className="panel prior-budget prior-budget-summary" aria-label="S / A 年度预算对照">
      <header><div><h3>S / A 年度对照</h3><p>两年同口径 · 仅 S / A</p></div><a href="#projects">项目规划 <ArrowUpRight size={14}/></a></header>
      <dl><div><dt>2027 规划</dt><dd>{yuan(plan.total)}</dd></div>
        <div><dt>2026 规划</dt><dd>{yuan(historyPlan)}</dd></div></dl>
    </section>}
    <div className="budget-modules">
      <article className="panel budget-quarter">
        <h3 className="budget-title">季度计划与实际</h3>
        <div className="budget-pair-legend"><span><i/>规划预算</span><span><i/>实际支出</span></div>
        <div className="budget-pairs" role="group" aria-label="季度预算比较">
          {QUARTERS.map((q,i)=><div key={q} className="budget-pair">
            <div className="budget-pair-bars">
              {([{key:'plan',amount:plannedQuarters[i],label:'规划预算'},{key:'paid',amount:settledQuarters[i],label:'实际支出'}] as const).map(entry=><button
                key={entry.key} type="button" className="budget-column" data-series={entry.key} data-quarter={q}
                aria-pressed={selectedQuarter===q&&series===entry.key}
                aria-label={q+' '+entry.label+' '+yuan(entry.amount)+'，查看项目明细'}
                onClick={()=>{
                  setSeries(entry.key);
                  setSelectedQuarter(q);
                  const ledger=document.getElementById('settlement-ledger');
                  ledger?.scrollIntoView({block:'start'});
                  ledger?.focus({preventScroll:true});
                }}>
                <span className="budget-pair-amount">{entry.amount?((entry.amount/1_000_000).toLocaleString('zh-CN',{maximumFractionDigits:2})+' 万'):'—'}</span>
                <span className="budget-pair-track" aria-hidden="true"><i style={{height:pct(entry.amount,peak)}}/></span>
              </button>)}
            </div>
            <strong>{q}</strong>
          </div>)}
        </div>
        <p className="budget-hint">计划包含当季启动的 S / A 项目和按月计入的周中预算。实际仅统计 2027 年结算的 S / A 项目。</p>
      </article>

      <article className="panel budget-structure">
        <h3 className="budget-title">S / A 项目预算结构</h3>
        <section className="budget-tier">
          <h4>S / A 级别</h4>
          <Ratio segments={tierSegments(plan.S,plan.A)} label={'S 级 '+pct(plan.S,plan.total)+'，A 级 '+pct(plan.A,plan.total)}/>
          <div className="budget-legend">
            <div><span><i style={{background:'var(--tier-s)'}}/>S 级 <small>{pct(plan.S,plan.total)}</small></span><b>{yuan(plan.S)}</b></div>
            <div><span><i style={{background:'var(--tier-a)'}}/>A 级 <small>{pct(plan.A,plan.total)}</small></span><b>{yuan(plan.A)}</b></div>
          </div>
        </section>
        <section className="budget-allocation">
          <h4>费用分配</h4>
          <Ratio segments={[...splitSegments(plan.build,plan.experience),{value:plan.unallocated,color:'var(--unassigned)'}]} scale={splitTotal}
            label={`搭建 ${yuan(plan.build)}，体验 ${yuan(plan.experience)}，待分配 ${yuan(plan.unallocated)}`}/>
          <div className="budget-legend">
            <div><span><i style={{background:'var(--build)'}}/>搭建</span><b>{yuan(plan.build)}</b></div>
            <div><span><i style={{background:'var(--experience)'}}/>体验</span><b>{yuan(plan.experience)}</b></div>
            <div><span><i style={{background:'var(--unassigned)'}}/>待分配</span><b>{yuan(plan.unallocated)}</b></div>
          </div>
          {plan.over>0&&<p className="danger">分配超额 {yuan(plan.over)}</p>}
        </section>
      </article>
    </div>

    <PaymentLedger items={items} weekdayAmount={selectedQuarter?weekQuarters[QUARTERS.findIndex(q=>q===selectedQuarter)]:week} selectedQuarter={selectedQuarter} bySettlement={series==='paid'} clearQuarter={()=>setSelectedQuarter(null)} openProject={openProject}/>
    {weekday&&<WeekdayBudget plan={weekday}/>}
  </>;
}

const SETTLEMENT_STATUS = {unrecorded:'未录入',legacy:'旧支出记录',settled:'已结算',over:'超预算'} as const;

function settlementStatus(project:Project):keyof typeof SETTLEMENT_STATUS {
  const actual=recordedSpend(project);
  if(actual===null)return 'unrecorded';
  if(actual>project.budget)return 'over';
  return project.settlement?'settled':'legacy';
}

function PaymentLedger({items,weekdayAmount,selectedQuarter,bySettlement,clearQuarter,openProject}:{
  weekdayAmount:number;
  items:Project[];selectedQuarter:string|null;bySettlement:boolean;clearQuarter:()=>void;openProject:(id:string)=>void;
}) {
  const [view,setView]=useState<'project'|'time'>('project');
  const [filter,setFilter]=useState('all');
  const [query,setQuery]=useState('');
  const [year,setYear]=useState('2027');
  const [month,setMonth]=useState<string|null>(null);
  const needle=query.trim().toLocaleLowerCase();
  const visible=items.filter(project=>{
    const date=bySettlement?project.settlement?.date:project.start;
    return (!selectedQuarter||(date&&(!bySettlement||date.startsWith('2027-'))&&quarter(date)===selectedQuarter))
      &&(!needle||(project.code+' '+project.name).toLocaleLowerCase().includes(needle))
      &&(filter==='all'||settlementStatus(project)===filter);
  });
  const subtotal=spending(visible);
  const planned=visible.reduce((total,project)=>total+project.budget,0);
  const projectScale=Math.max(0,...items.map(project=>Math.max(project.budget,recordedSpend(project)??0)));
  const dated=visible.flatMap(project=>project.settlement?[{project,settlement:project.settlement}]:[])
    .sort((a,b)=>b.settlement.date.localeCompare(a.settlement.date));
  const years=[...new Set(['2027',...dated.map(entry=>entry.settlement.date.slice(0,4))])].sort();
  const activeYear=years.includes(year)?year:'2027';
  const activeMonth=activeYear===year?month:null;
  const monthly=settlementMonths(visible,activeYear);
  const monthScale=Math.max(...monthly);
  const listed=dated.filter(({settlement})=>settlement.date.startsWith(activeYear+'-'+(activeMonth??'')));
  const undated=visible.reduce((sum,project)=>sum+(project.settlement?0:recordedSpend(project)??0),0);

  return <article id="settlement-ledger" tabIndex={-1} className="panel payment-ledger">
    <div className="ledger-heading">
      <div><h3 className="budget-title">项目结算明细</h3></div>
      <div className="segmented" aria-label="支出查看方式"><button aria-pressed={view==='project'} onClick={()=>setView('project')}>按项目</button><button aria-pressed={view==='time'} onClick={()=>setView('time')}>按结算时间</button></div>
    </div>
    <div className="ledger-tools">
      <label className="ledger-search"><Search size={15} aria-hidden="true"/><input aria-label="搜索支出项目" placeholder="搜项目名称或编号" value={query} onChange={e=>setQuery(e.target.value)}/></label>
      <select aria-label="结算状态筛选" value={filter} onChange={e=>setFilter(e.target.value)}>
        <option value="all">全部结算状态</option>
        {Object.entries(SETTLEMENT_STATUS).map(([key,label])=><option key={key} value={key}>{label}</option>)}
      </select>
      {selectedQuarter&&<button className="budget-pill" onClick={clearQuarter} aria-label="清除季度筛选">{selectedQuarter} · {bySettlement?'按结算日期':'按项目开始日期'} ×</button>}
      <span className="ledger-count" aria-live="polite">{visible.length} / {items.length} 项</span>
    </div>
    {visible.length>0?<div className="spend-explorer">
      {view==='project'?<div className="spend-card-groups">
        <p className="spend-water-key"><i aria-hidden="true"/>背景水位按全年项目统一刻度 · 满格 {yuan(projectScale)}</p>
        {(['S','A'] as const).map(tier=>{
          const group=visible.filter(project=>project.tier===tier);
          if(!group.length)return null;
          return <section key={tier} className="spend-card-group" data-tier={tier} aria-labelledby={'spend-tier-'+tier}>
            <header><h4 id={'spend-tier-'+tier}>{tier} 级项目</h4><span>{group.length} 项</span></header>
            <div className="spend-card-grid">
              {group.map(project=>{
                const actual=recordedSpend(project);
                const state=settlementStatus(project);
                const {settlement}=project;
                return <details className="spend-project-row spend-card" key={project.id} data-state={state}
                  style={{'--budget-water':pct(project.budget,projectScale),'--project-tone':project.color} as CSSProperties}>
                  <summary className="spend-card-summary">
                    {project.budget>0&&<span className="spend-card-water" aria-hidden="true"/>}
                    <span className="spend-card-meta"><small>{project.code}</small><small>{SETTLEMENT_STATUS[state]}</small></span>
                    <strong className="spend-card-name">{project.name||'未命名项目'}</strong>
                    <span className="spend-card-actual">
                      <span>{actual===null?'实际支出 · 结案填写':'实际支出'}</span><b>{actual===null?'待录入':yuan(actual)}</b>
                      {state==='over'&&actual!==null&&<small>超预算 {yuan(actual-project.budget)}</small>}
                    </span>
                    <span className="spend-card-budget"><span>规划预算</span><b>{yuan(project.budget)}</b><ChevronDown size={16} aria-hidden="true"/></span>
                  </summary>
                  <div className="spend-inline-detail">
                    {settlement?<dl><div><dt>实际搭建费</dt><dd>{yuan(settlement.build)}</dd></div><div><dt>实际体验费</dt><dd>{yuan(settlement.experience)}</dd></div><div><dt>结算日期</dt><dd>{settlement.date}</dd></div></dl>:
                      <p>{actual===null?'暂无实际支出。':'旧支出记录 '+yuan(actual)+'，待补结算日期与费用分类。'}</p>}
                    <button onClick={()=>openProject(project.id)}>打开项目规划 <ArrowUpRight size={14}/></button>
                  </div>
                </details>;
              })}
            </div>
          </section>;
        })}
      </div>:<div className="spend-time">
        <div className="calendar-heading"><h4>月度结算</h4><select aria-label="结算年份" value={activeYear} onChange={e=>{setYear(e.target.value);setMonth(null);}}>{years.map(y=><option key={y}>{y}</option>)}</select></div>
        <div className="spend-months">{monthly.map((amount,i)=>{
          const key=String(i+1).padStart(2,'0');
          return <button className="spend-month" key={key} aria-pressed={activeMonth===key} aria-label={`${activeYear} 年 ${i+1} 月，${yuan(amount)}`} title={yuan(amount)} onClick={()=>setMonth(activeMonth===key?null:key)}>
            <span><i style={{height:pct(amount,monthScale)}}/></span><small>{i+1}月</small>
          </button>;
        })}</div>
        <div className="calendar-heading"><h4>{activeMonth?Number(activeMonth)+' 月结算':'全年结算'} · {yuan(listed.reduce((sum,{settlement})=>sum+settlement.build+settlement.experience,0))}</h4>{activeMonth&&<button onClick={()=>setMonth(null)}>查看全年</button>}</div>
        {listed.length>0?<ul>{listed.map(({project,settlement})=><li key={project.id}><span>{project.name||project.code}<small>{settlement.date} · 搭建 {yuan(settlement.build)} · 体验 {yuan(settlement.experience)}</small></span><b>{yuan(settlement.build+settlement.experience)}</b></li>)}</ul>:<p className="spend-undated">该期间暂无已结算项目。</p>}
        {undated>0&&<p className="spend-undated">未补结算日期的旧支出 {yuan(undated)}，已计入实际支出总额。</p>}
      </div>}
    </div>:<div className="ledger-empty"><p>当前条件下没有项目。</p><button onClick={()=>{setQuery('');setFilter('all');clearQuarter();}}>清除筛选</button></div>}
    {visible.length>0&&<div className="ledger-totals" aria-label="当前明细小计"><span>S / A 项目小计</span><span>预算 <b>{yuan(planned)}</b></span>
      <span>实际 <b>{subtotal.recorded?yuan(subtotal.paid):'—'}</b></span><span>待结算预算 <b>{yuan(subtotal.pending)}</b></span>
      {subtotal.over>0&&<span className="danger">超预算 <b>{yuan(subtotal.over)}</b></span>}
    </div>}
    {!bySettlement&&filter==='all'&&!needle&&weekdayAmount>0&&<p className="budget-hint">
      {selectedQuarter||'全年'}规划合计 {yuan(planned+weekdayAmount)}，含 S / A {yuan(planned)} 和周中预算 {yuan(weekdayAmount)}。周中由 B 负责。
    </p>}
  </article>;
}

function Viewer({data,artwork,dark,toggle,logout,error,onOpening}:{onOpening:()=>void;data:ViewerData;artwork:CampaignArtwork;dark:boolean;toggle:()=>void;logout:()=>void;error:string}) {
  const [filter,setFilter]=useState<'all'|Tier>('all');
  const [quarterFilter,setQuarterFilter]=useState('all');
  const pane=usePane(false);
  const jumpToProject=useProjectJump(pane);
  const projects=data.projects.filter(p=>(filter==='all'||p.tier===filter)&&(quarterFilter==='all'||quarter(p.start)===quarterFilter));
  return <div className="shell edition-shell viewer">
    <WorkspaceNavigation pane={pane} owner={false} onOpening={onOpening}><span className="role-chip">浏览者</span><button className="icon" aria-label={dark?'切换浅色主题':'切换深色主题'} onClick={toggle}>{dark?<Sun/>:<Moon/>}</button><button className="icon" aria-label="退出登录" onClick={logout}><LogOut/></button>
    </WorkspaceNavigation>
    <main><div className="content edition-content">
        <section id="overview" className="pane" hidden={pane!=='overview'}>
          <WorkspaceChapter pane="overview"><ChapterJump target="annual-schedule">查看全年排期</ChapterJump></WorkspaceChapter>
          <PlanOverview visible={pane==='overview'} items={data.projects} artwork={artwork} openQuarter={q=>{setFilter('all');setQuarterFilter(q);window.location.hash='projects';}} openProject={id=>{setFilter('all');setQuarterFilter('all');jumpToProject(id);}}/>
        </section>
        {error&&<p className="banner" role="alert">{error}</p>}
        <section id="projects" className="section pane" hidden={pane!=='projects'}><WorkspaceChapter pane="projects" detail={projects.length+' / '+data.projects.length+' 项'}/>
          <ProjectCollection count={projects.length} filters={<><div className="segmented">{(['all','S','A'] as const).map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f==='all'?'全部':f+' 级'}</button>)}</div><label><CalendarDays size={15}/><select aria-label="季度筛选" value={quarterFilter} onChange={e=>setQuarterFilter(e.target.value)}><option value="all">全年</option>{options(QUARTERS)}</select></label></>}>
          {projects.map(p=><article key={p.id} className="project viewer-project" id={p.id} tabIndex={-1} style={{'--theme':p.color} as CSSProperties}>
            <ProjectCover project={p}/>
            <ProjectSummary project={p}/>
            <dl className="viewer-categories"><div><dt>搭建形式</dt><dd>{primaryFormLabel(p)}</dd></div><div><dt>体验模式</dt><dd>{experienceModeLabel(p)}</dd></div></dl>
            <div className="viewer-budget"><span>预算 <b>****</b></span><span>搭建 <b>****</b></span><span>体验 <b>****</b></span></div>
          </article>)}</ProjectCollection>
          {!projects.length&&<p className="panel">这个级别暂无项目。</p>}
        </section>
        <ResourceAnalysis items={data.projects} approx={data.charts} hidden={pane!=='resources'}/>
        <footer><LockKeyhole size={14}/> 规划只读 · 费用隐藏<span>INS LAND / 2027</span></footer>
      </div>
    </main>
  </div>;
}
type Confirmation={title:string;description:string;action:()=>void};
export default function Planner() {
  const store=usePlanner();
  const artwork=useCampaignArtwork(store.snapshot?.role);
  const pane=usePane(true);
  const jumpToProject=useProjectJump(pane);
  const [tier,setTier]=useState('S'),[q,setQ]=useState('all'),[form,setForm]=useState('all');
  const [atOpening,setAtOpening]=useState(false);
  useEffect(()=>{if(presentationView())setAtOpening(true)},[]);
  const [dark,setDark]=useState(true),[notice,setNotice]=useState('');
  const [confirm,setConfirm]=useState<Confirmation|null>(null);
  const [resetStep,setResetStep]=useState(false);
  const input=useRef<HTMLInputElement>(null),dialog=useRef<HTMLDialogElement>(null),menu=useRef<HTMLDetailsElement>(null);
  const [excelBusy,setExcelBusy]=useState(false);
  useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';},[dark]);
  useEffect(()=>{if(confirm&&!dialog.current?.open)dialog.current?.showModal();else if(!confirm&&dialog.current?.open)dialog.current.close();},[confirm]);
  const ask=(value:Confirmation)=>{setResetStep(false);setConfirm(value);};
  const toggle=()=>setDark(current=>!current);
  const items=store.items??[], shown=filterProjects(items,tier,q,form), baseline=store.snapshot?.role==='owner'?store.snapshot.baseline:0, t=summary(items,baseline);
  const weekday=store.snapshot?.role==='owner'?store.snapshot.weekdayPlan:undefined;
  const budgetReference=store.snapshot?.role==='owner'?store.snapshot.budgetPlanReference:null;
  const edit=(id:string,patch:Partial<Project>)=>{
    const active=items.find(x=>x.id===id);
    if(active&&patch.tier&&active.tier!==patch.tier){patch.code=nextCode(items,patch.tier);setTier(patch.tier);}
    if(patch.primary&&form!=='all'&&patch.primary!==form&&active?.secondary!==form)setForm('all');
    if(patch.secondary&&form!=='all'&&patch.secondary!==form&&active?.primary!==form)setForm('all');
    if(patch.start&&q!=='all'&&quarter(patch.start)!==q)setQ('all');
    store.change(items.map(p=>p.id===id?{...p,...patch}:p));
  };
  const add=(source?:Project)=>{
    if(items.length>=300){setNotice('已达 300 项上限。');return;}
    const chosen=source?.tier??(tier==='A'?'A':'S'), code=nextCode(items,chosen);
    const p:Project={build:null,experience:null,notes:'',primary:'待定',secondary:'不叠加',status:'规划中',name:'新建项目',start:'2027-01-01',end:'2027-01-01',budget:0,color:COLORS[items.length%COLORS.length],
      ...(source?{...source,name:source.name.slice(0,95)+'（副本）'}:{}),id:crypto.randomUUID(),code,tier:chosen,spent:null,payments:[],settlement:undefined};
    store.change([p,...items]);setTier(chosen);setQ('all');setForm('all');setNotice(source?'已复制 '+p.code:'已新增 '+p.code);
    requestAnimationFrame(()=>{
      const project=document.getElementById(p.id);
      project?.scrollIntoView({block:'nearest'});
      project?.querySelector<HTMLButtonElement>('.project-editor>button')?.click();
    });
  };
  const exportExcel=async()=>{
    setExcelBusy(true);
    try{
      const {default:ExcelJS}=await import('exceljs');
      const book=new ExcelJS.Workbook(),sheet=book.addWorksheet('2027 年度项目');
      sheet.addRow(HEADERS);rows(items).forEach(row=>sheet.addRow(row));
      sheet.getRow(1).font={bold:true};sheet.views=[{state:'frozen',ySplit:1}];
      sheet.columns.forEach((col,i)=>{col.width=i===2?25:i===14?36:18;if((i>=8&&i<=11)||(i>=15&&i<=18))col.numFmt='"¥"#,##0.00';});
      const bytes=await book.xlsx.writeBuffer();
      download(new Uint8Array(bytes),'INS-Y27-Campaign.xlsx','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    }catch{setNotice('Excel 导出失败，请重试或导出 CSV。');}finally{setExcelBusy(false);}
  };
  const goToOpening=(active:boolean)=>{
    setPresentation(null);
    setOpeningReturn(active);
    setAtOpening(active);
    window.scrollTo(0,0);
  };
  const showOpening=()=>goToOpening(true);
  if(atOpening||!store.snapshot)return <LoginReel busy={store.loading} error={store.error}
    onResume={atOpening&&store.snapshot?()=>goToOpening(false):undefined}
    onLogin={(name,password,register)=>{
      goToOpening(false);
      void store.login(name,password,register);
    }}/>;
  if(store.snapshot.role==='viewer')return <Viewer data={store.snapshot} artwork={artwork} dark={dark} toggle={toggle} logout={()=>void store.logout()} error={store.error} onOpening={showOpening}/>;

  return <div className="shell edition-shell">
    <WorkspaceNavigation pane={pane} owner onOpening={showOpening}><span className="save" aria-live="polite"><span className="dot"/>{store.status}</span><button className="icon" aria-label={dark?'切换浅色主题':'切换深色主题'} onClick={toggle}>{dark?<Sun/>:<Moon/>}</button><span className="role-chip">管理者</span><button className="icon" aria-label="退出登录" disabled={store.dirty} onClick={()=>void store.logout()}><LogOut/></button>
    </WorkspaceNavigation>
    <main><div className="content edition-content">
      <section id="overview" className="pane" hidden={pane!=='overview'}>
        <WorkspaceChapter pane="overview"><ChapterJump target="annual-schedule">查看全年排期</ChapterJump></WorkspaceChapter>
        <PlanOverview visible={pane==='overview'} items={items} artwork={artwork} budget={t} weekday={weekday} openQuarter={q=>{setTier('all');setQ(q);setForm('all');window.location.hash='projects';}} openProject={id=>{setTier('all');setQ('all');setForm('all');jumpToProject(id);}}/>
      </section>
      <section id="budget" className="section pane" hidden={pane!=='budget'}>
        <WorkspaceChapter pane="budget">
          {weekday&&<ChapterJump target="weekday-budget">周中预算</ChapterJump>}
          <ChapterJump target="settlement-ledger">项目结算</ChapterJump>
        </WorkspaceChapter>
        <SpendingBoard items={items} baseline={baseline} weekday={weekday} history={Object.values(budgetReference??{})} openProject={id=>{setTier('all');setQ('all');setForm('all');jumpToProject(id,true);}}/>
      </section>
      {store.error&&<div className="banner" role="alert">{store.error}<div className="actions">
        {store.dirty&&<button onClick={()=>void store.flush()}>重试同步</button>}
        <button onClick={()=>ask({title:'重新加载工作台？',description:'未保存的修改会丢失。建议先导出 JSON 草稿。',action:()=>void store.load()})}>重新加载</button>
      </div></div>}
      <section id="projects" className="section pane" hidden={pane!=='projects'}>
        <WorkspaceChapter pane="projects" detail={shown.length+' / '+items.length+' 项'}>
        <div className="actions"><details className="menu" ref={menu} onClick={e=>{if(e.target instanceof Element&&e.target.closest('button')&&menu.current)menu.current.open=false;}}><summary><ArrowDownToLine size={15}/> 数据 <ChevronDown size={13}/></summary><div>
          <button disabled={excelBusy} onClick={()=>void exportExcel()}>导出 Excel</button><button onClick={()=>download(csv(items),'INS-Y27-Campaign.csv','text/csv;charset=utf-8')}>导出 CSV</button>
          <button onClick={()=>download(backup(items),'INS-Y27-Backup.json','application/json')}>导出 JSON 备份</button><button onClick={()=>input.current?.click()}>导入 JSON 备份</button>
          <button className="danger" onClick={()=>{setResetStep(true);setConfirm({title:'恢复初始化数据？',description:'此操作将用 17 个初始项目替换当前计划。建议先导出 JSON 备份。',action:()=>{void store.reset().then(ok=>{if(ok){setTier('S');setQ('all');setForm('all');setNotice('已恢复初始计划');}});}});}}>恢复初始化数据</button>
        </div></details>
        <button className="primary" onClick={()=>add()}><Plus size={16}/>新增项目</button></div></WorkspaceChapter>
        <input type="file" accept=".json,application/json" hidden ref={input} onChange={async e=>{
          const file=e.target.files?.[0];e.target.value='';if(!file)return;
          try{if(file.size>2_000_000)throw new Error();const next=readBackup(await file.text());
            ask({title:'导入并替换当前计划？',description:'备份包含 '+next.length+' 个项目。导入后会替换当前所有项目。',action:()=>{store.change(next);setTier('all');setQ('all');setForm('all');setNotice('已导入 '+next.length+' 个项目');}});
          }catch{setNotice('导入失败：请选择有效的 2027 年度 JSON 备份。');}
        }}/>
        {notice&&<p className="notice" role="status">{notice}<button className="icon" onClick={()=>setNotice('')} aria-label="关闭提示">×</button></p>}
        <ProjectCollection count={shown.length} filters={<><div className="segmented" aria-label="级别筛选">{[['S','S 级'],['A','A 级'],['all','全部']].map(([value,label])=><button key={value} aria-pressed={tier===value} onClick={()=>setTier(value)}>{label}</button>)}</div>
          <label><CalendarDays size={15}/><select aria-label="季度筛选" value={q} onChange={e=>setQ(e.target.value)}><option value="all">全年</option>{options(QUARTERS)}</select></label>
          <label><select aria-label="搭建形式与体验模式筛选" value={form} onChange={e=>setForm(e.target.value)}><option value="all">搭建 / 体验</option>{options(FORM_FILTERS.filter(value=>PRIMARY_FORMS.some(primary=>primary===value)||EXPERIENCE_MODES.some(mode=>mode===value)||items.some(p=>p.primary===value||p.secondary===value)))}</select></label></>}>

        {shown.map(p=><Card key={p.id} p={p} reference={p.id.startsWith(p.tier)?budgetReference?.[p.id]:undefined} edit={patch=>edit(p.id,patch)} copy={()=>add(p)} remove={()=>ask({title:'删除 '+p.code+'？',description:'将从年度计划移除「'+p.name+'」，预算会随之更新。',action:()=>store.change(items.filter(x=>x.id!==p.id))})}/>)}</ProjectCollection>
        {!shown.length&&<div className="empty panel">当前筛选下没有项目。<button onClick={()=>{setTier('all');setQ('all');setForm('all');}}>清除筛选</button></div>}
      </section>
      <ResourceAnalysis items={items} financial={{items}} hidden={pane!=='resources'}/>
      <footer><Database size={14}/> 云端工作台<span>INS LAND / 2027</span></footer>
      </div>
    </main>
    <dialog ref={dialog} onClose={()=>setConfirm(null)}><h2>{confirm?.title}</h2><p>{confirm?.description}</p><div className="actions"><button autoFocus onClick={()=>setConfirm(null)}>取消</button>
      <button className="primary" onClick={()=>{
        if(resetStep){setResetStep(false);setConfirm(v=>v&&{...v,title:'再次确认恢复？',description:'确认后将覆盖当前年度计划。'});return;}
        confirm?.action();setConfirm(null);
      }}><Check size={16}/>{resetStep?'继续':'确认'}</button></div></dialog>
  </div>;
}
