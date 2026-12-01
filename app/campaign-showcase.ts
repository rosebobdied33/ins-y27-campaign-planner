export type CampaignCode='S01'|'S02'|'S03'|'S04'|'S05'|'S06'|'S07';
export type ShowcaseContent={imageSrc:string|null;keywords:string[];description:string|null};
export const showcaseModules=[
  {key:'insland',name:'INSLAND',purpose:'楼内主题空间与主体验'},
  {key:'insClubs',name:'INS CLUBS',purpose:'INS 楼内各家门店的内容、互动及联动体验'},
  {key:'inssea',name:'INSSEA',purpose:'INSSEA 场域活动内容及创新体验'},
  {key:'brandPopups',name:'BRAND POP-UPS',purpose:'结合 Campaign 周期、季节及上海、全国和全球热点的专项品牌快闪与事件'},
] as const;
export type ShowcaseModule=typeof showcaseModules[number]['key'];
const empty=():Record<ShowcaseModule,ShowcaseContent>=>({
  insland:{imageSrc:null,keywords:[],description:null},
  insClubs:{imageSrc:null,keywords:[],description:null},
  inssea:{imageSrc:null,keywords:[],description:null},
  brandPopups:{imageSrc:null,keywords:[],description:null},
});
export const campaignShowcase:Record<CampaignCode,Record<ShowcaseModule,ShowcaseContent>>={
  S01:empty(),S02:empty(),S03:empty(),S04:empty(),S05:empty(),S06:empty(),S07:empty(),
};
