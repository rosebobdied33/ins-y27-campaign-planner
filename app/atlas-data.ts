import {loginEditions} from './login-editions';
import {campaignCopy,campaignShowcase,type CampaignCode} from './campaign-showcase';
import {campaignBrief} from '../lib/planning-brief';
import {getInspirationBoard} from './campaign-inspiration';
import {publicAsset} from './dreamscape-assets';

export type AtlasQuarter={
  q:number;title:string;goal:string;policy:string;measure:string;
  theme?:string;keyword?:string;cover?:string;
};
export type AtlasLane='S'|'A'|'G'|'C'|'store'|'long'|'pop'|'lab';
export type Audience='all'|'G'|'C'|'B';
type Idea={why:string;action:string;value:string};
export type AtlasItem=Idea & {
  id:string;q:number;lane:AtlasLane;title:string;short:string;when:string;partner:string;
  audiences:string[];art:string;start:number;end:number;from?:string;to?:string;
  source:string;status?:string;campaign?:CampaignCode;
};
export type AtlasReport={
  quarters:AtlasQuarter[];events:AtlasItem[];nodes:Record<string,Idea & {name?:string}>;
  gallery?:Record<string,{slug:string;note:string}[]>;
  images:Record<string,string>;credits?:Record<string,{author:string;license:string;licenseUrl:string;url:string;subject:string}>;
};
export type AtlasProject={tier:'A'|'S';code:string;name:string;start:string;end:string;status:string};
export type PublishedAtlas={report:AtlasReport;projects:AtlasProject[]};
export const laneNames:Record<AtlasLane,string>={S:'大事件',A:'A 级节点',G:'核心战役 To G',C:'核心战役 To C',store:'门店',long:'快闪与慢闪',pop:'病毒快闪',lab:'艺术家扶持'};
export const quarterCodes:number[]=[1,2,2,3,3,4,4];
export const plate=(code:string)=>publicAsset('atlas/'+code+'.webp');
export const reference=(slug:string)=>publicAsset('inspiration-references/curated-2026/'+slug+'.webp');
export const seasonImages=['hermes-paper-0','gm-bouquet-7','jacquemus-2026-0','uva-live-6'].map(reference);
const storeShort=['全楼开运','主理人市集','数字艺术','泳池派对','假日酒店','戏剧之夜','盛典接力'];
const months=(date:string)=>(Number(date.slice(0,4))-2027)*12+Number(date.slice(5,7));
function timing(from:string,to:string){
  const label=(v:string)=>(v.startsWith('2027')?v.slice(5):v).replaceAll('-','.');
  return {from,to,start:months(from),end:months(to),when:label(from)+' – '+label(to)};
}
const nodeImages=['hermes-paper-0','hermes-paper-3','gm-bouquet-9','gm-bouquet-5','gm-haus-7','hermes-space-8','jacquemus-2026-6','drift-manar-2','uva-embodied-6','drift-manar-6'];
const popCampaign:Record<string,CampaignCode>={arcade:'S03',pawn:'S04',wallet:'S06'};
export function assembleAtlas(report:AtlasReport,projects:AtlasProject[]):AtlasItem[]{
  const items:AtlasItem[]=[];
  const nodePlates:Record<string,string>={A01:report.images.light,A02:report.images['photo-2'],A03:report.images['flora-2'],A06:campaignShowcase.S03.insland.imageSrc!};
  for(const [i,edition] of loginEditions[2027].entries()){
    const code=edition.code as CampaignCode;
    const current=projects.find(p=>p.tier==='S'&&p.code===code);
    const brief=campaignBrief({id:code})!;
    const board=getInspirationBoard(code,'insland');
    const store=getInspirationBoard(code,'insClubs');
    const common={...timing(current?.start||edition.start,current?.end||edition.end),q:quarterCodes[i],campaign:code,
      partner:'',audiences:['C'],source:'主题概念图'};
    items.push({...common,id:code,lane:'S',title:edition.name,short:edition.name,art:plate(code),
      status:current?.status||'规划中',why:campaignCopy[code].slogan,
      action:board.activationIdeas.experience,value:board.activationIdeas.commerce});
    items.push({...common,id:'store-'+code,lane:'store',title:brief.storeTitle!,short:storeShort[i],
      art:publicAsset('atlas/stores/'+code+'.webp'),source:'门店场景参考',why:brief.storeDirection!,
      action:store.activationIdeas.experience,value:store.activationIdeas.commerce});
  }
  for(const p of projects.filter(p=>p.tier==='A').sort((a,b)=>a.start.localeCompare(b.start))){
    const i=Number(p.code.slice(1))-1;
    const idea=report.nodes[p.code];
    const linked=idea&&(!idea.name||idea.name===p.name);
    const q=Math.min(4,Math.max(1,Math.ceil(months(p.start)/3)));
    if(months(p.start)>13||months(p.end)<1)continue;
    items.push({...timing(p.start,p.end),id:p.code,lane:'A',q,title:p.name,short:p.name,partner:'',audiences:['C'],
      status:p.status,source:'视觉参考',art:linked&&nodeImages[i]?nodePlates[p.code]||reference(nodeImages[i]):seasonImages[q-1],
      why:linked?idea.why:'按当季主题安排节日到店活动。',action:linked?idea.action:'具体玩法待确认。',value:linked?idea.value:'观察节点期间的到店与参与情况。'});
  }
  for(const e of report.events)items.push({...e,art:report.images[e.art]||seasonImages[e.q-1],campaign:popCampaign[e.id]});
  return items;
}
export function quarterItems(items:AtlasItem[],quarter:number){
  return items.filter(i=>i.end>=(quarter*3-2)&&i.start<=quarter*3);
}
export function filterAtlas(items:AtlasItem[],audience:Audience){
  return audience==='all'?items:items.filter(i=>i.audiences.includes(audience));
}

export const laneOrder:AtlasLane[]=['S','A','G','C','store','long','pop','lab'];
export const laneEnglish:Record<AtlasLane,string>={
  S:'Campaigns',A:'Calendar',G:'Public Affairs',C:'Community',store:'In Store',
  long:'Pop-ups',pop:'Viral Pop-ups',lab:'Artist Program',
};
export function quarterGroups(items:AtlasItem[],q:number){
  const entries=quarterItems(items,q);
  return laneOrder.map(lane=>({
    lane,items:entries.filter(i=>i.lane===lane)
      .sort((a,b)=>Number(b.q===q)-Number(a.q===q)||a.start-b.start||a.id.localeCompare(b.id)),
  })).filter(group=>group.items.length);
}
export function quarterJump(items:AtlasItem[],q:number,current:AtlasItem){
  const groups=quarterGroups(items,q);
  const same=groups.find(g=>g.lane===current.lane);
  return (same||groups[0])?.items[0];
}

export function quarterKey(event:Pick<KeyboardEvent,'key'|'altKey'|'ctrlKey'|'metaKey'|'shiftKey'|'isComposing'|'repeat'>){
  if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.isComposing||event.repeat)return 0;
  return /^[1-4]$/.test(event.key)?Number(event.key):0;
}
