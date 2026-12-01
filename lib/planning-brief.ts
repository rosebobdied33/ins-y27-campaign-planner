import {campaignCopy,type CampaignCode} from '../app/campaign-showcase';
import {z} from 'zod';

export const briefLimits={positioning:36,direction:24,difference:48,keyword:12,keywordCount:3,storeTitle:24,storeDirection:80} as const;

export const planningBriefSchema=z.object({
  positioning:z.string().max(briefLimits.positioning),
  direction:z.string().max(briefLimits.direction),
  difference:z.string().max(briefLimits.difference),
  keywords:z.array(z.string().max(briefLimits.keyword)).max(briefLimits.keywordCount),
  storeTitle:z.string().max(briefLimits.storeTitle).optional(),
  storeDirection:z.string().max(briefLimits.storeDirection).optional(),
});
export type PlanningBrief=z.infer<typeof planningBriefSchema>;

const suggestions:Readonly<Partial<Record<string,PlanningBrief>>>={
  S01:{
    positioning:campaignCopy.S01.slogan,
    direction:'华埠街景 × 灯光互动',
    difference:'从单点新春装饰，升级为可探索、可参与的全楼好运街区。',
    keywords:campaignCopy.S01.keywords,
    storeTitle:'全楼开运计划',storeDirection:'各门店化身 INS TOWN 的好运据点，结合品牌特色打造灯光场景与羊年限定体验。',
  },
  S02:{
    positioning:campaignCopy.S02.slogan,
    direction:'市集运营 × 场景艺术',
    difference:'让市集内容成为主角，而不只是搭建一座市场。',
    keywords:campaignCopy.S02.keywords,
    storeTitle:'品牌主理人市集',storeDirection:'各门店化身市集主理人，打造品牌特色摊位与春日体验。',
  },
  S03:{
    positioning:campaignCopy.S03.slogan,
    direction:'数字互动 × 游戏场景',
    difference:'让用户成为游戏玩家，而不只是观看游戏装置。',
    keywords:campaignCopy.S03.keywords,
    storeTitle:'数字艺术实验场',storeDirection:'各门店打造数字艺术实验室，融合科技、影像与互动体验。',
  },
  S04:{
    positioning:campaignCopy.S04.slogan,
    direction:'沉浸场景 × 音乐事件',
    difference:'从静态水景美陈，升级为声光水结合的夜间体验。',
    keywords:campaignCopy.S04.keywords,
    storeTitle:'全楼泳池派对季',storeDirection:'各门店轮流打造夏日池畔场景，开启主题派对接力。',
  },
  S05:{
    positioning:campaignCopy.S05.slogan,
    direction:'季节场景 × 假日运营',
    difference:'减少静态装饰依赖，让体验在活动周期内持续更新。',
    keywords:campaignCopy.S05.keywords,
    storeTitle:'INS国际假日酒店',storeDirection:'各门店化身不同风格的度假酒店，打造国际假日体验。',
  },
  S06:{
    positioning:campaignCopy.S06.slogan,
    direction:'影像装置 × 沉浸演艺',
    difference:'让场景随演艺内容变化，而不是一次性的拍照装置。',
    keywords:campaignCopy.S06.keywords,
    storeTitle:'世界戏剧之夜',storeDirection:'各门店化身不同国家与风格的剧场，呈现沉浸式演绎。',
  },
  S07:{
    positioning:campaignCopy.S07.slogan,
    direction:'年度盛典 × 多元夜生活',
    difference:'以年度高光与跨年节点串联全楼夜生活体验。',
    keywords:campaignCopy.S07.keywords,
    storeTitle:'全楼盛典接力',storeDirection:'各门店呈现不同夜生活内容，形成盛典期间的跨店体验。',
  },
};

export function campaignBrief(project:{id:string;planningBrief?:PlanningBrief|null}) {
  const base=suggestions[project.id];
  const copy=campaignCopy[project.id as CampaignCode];
  const suggested=base&&copy?{...base,positioning:copy.slogan,keywords:copy.keywords}:base;
  const saved=project.planningBrief;
  if(!suggested)return saved??undefined;
  // Older saved briefs predate the store-direction fields. Merge defaults so
  // those records keep their custom overview copy while receiving new fields.
  return {...suggested,...saved,keywords:saved?.keywords??suggested.keywords};
}
