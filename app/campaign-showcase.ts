export type CampaignCode='S01'|'S02'|'S03'|'S04'|'S05'|'S06'|'S07';
export type ShowcaseContent={imageSrc:string|null;keywords:string[];description:string|null};
export const showcaseModules=[
  {key:'insland',name:'INSLAND',purpose:'楼内主题空间与主体验'},
  {key:'insClubs',name:'INS CLUBS',purpose:'INS 楼内各家门店的内容、互动及联动体验'},
  {key:'inssea',name:'INSSEA',purpose:'独立城市微度假场地，围绕草坪、泳池、餐酒、休闲与度假生活方式建立产品'},
  {key:'brandPopups',name:'BRAND POP-UPS',purpose:'结合 Campaign 周期、季节及上海、全国和全球热点的专项品牌快闪与事件'},
] as const;
export type ShowcaseModule=typeof showcaseModules[number]['key'];
export const campaignCopy:Record<CampaignCode,{name:string;title:string;slogan:string;keywords:string[]}>= {
  "S01": {
    "name": "好事灯场",
    "title": "INS LUCKY TOWN",
    "slogan": "走进一座好事不断发生的奇想唐人街。",
    "keywords": [
      "华埠街区",
      "好运灯场",
      "羊年奇遇"
    ]
  },
  "S02": {
    "name": "春日市场",
    "title": "SPRING MARKET",
    "slogan": "把春天做成一座会生长的市集。",
    "keywords": [
      "主题市集",
      "艺术花园",
      "内容更新"
    ]
  },
  "S03": {
    "name": "游戏世界4",
    "title": "GAME WORLD",
    "slogan": "将游戏规则带进现实空间。",
    "keywords": [
      "实体游戏",
      "互动设备",
      "周年事件"
    ]
  },
  "S04": {
    "name": "夏夜泳池",
    "title": "SWIMMING POOL",
    "slogan": "一座在夜晚被音乐唤醒的泳池。",
    "keywords": [
      "夜间水景",
      "灯光音乐",
      "互动现场"
    ]
  },
  "S05": {
    "name": "枫林假日",
    "title": "ROCKWOOD",
    "slogan": "让秋日假期成为持续发生的事件。",
    "keywords": [
      "秋日地标",
      "假日玩法",
      "周中焕新"
    ]
  },
  "S06": {
    "name": "迷雾剧场",
    "title": "MISTY THEATRE",
    "slogan": "进入一座被影像与表演改写的剧场。",
    "keywords": [
      "空间影像",
      "现场表演",
      "沉浸探索"
    ]
  },
  "S07": {
    "name": "万博幻城",
    "title": "INS GALA",
    "slogan": "让每一种夜生活，都在这座幻城里登场。",
    "keywords": [
      "年度盛典",
      "多元夜生活",
      "全城跨年"
    ]
  }
};
export const campaignShowcase:Record<CampaignCode,Record<ShowcaseModule,ShowcaseContent>>= {
  "S01": {
    "insland": {
      "imageSrc": "./campaign-modules/2027/S01/insland-v2.webp",
      "keywords": [
        "华埠街景",
        "灯光装置",
        "好运挑战"
      ],
      "description": "以可探索的华埠街区串联全楼动线，让到访变成一场好运任务。"
    },
    "insClubs": {
      "imageSrc": "./campaign-modules/2027/S01/insClubs-v2.webp",
      "keywords": [
        "好运据点",
        "限定玩法",
        "跨店权益"
      ],
      "description": "各门店认领不同好运体验，用互动与权益带动跨店参与。"
    },
    "inssea": {
      "imageSrc": "./campaign-modules/2027/S01/inssea-v2.webp",
      "keywords": [
        "新春微度假",
        "度假餐酒",
        "节庆夜宴"
      ],
      "description": "以度假式餐酒与节庆夜宴，让新春到访从楼内游玩延伸为独立的城市度假体验。"
    },
    "brandPopups": {
      "imageSrc": "./campaign-modules/2027/S01/brandPopups-v2.webp",
      "keywords": [
        "新春文化",
        "城市热点",
        "联名快闪"
      ],
      "description": "结合新春文化与城市话题，推出具有独立传播力的限时快闪。"
    }
  },
  "S02": {
    "insland": {
      "imageSrc": "./campaign-modules/2027/S02/insland-v2.webp",
      "keywords": [
        "主题市集",
        "艺术花园",
        "周期更新"
      ],
      "description": "用可更换的市集内容与艺术场景，制造持续回访的理由。"
    },
    "insClubs": {
      "imageSrc": "./campaign-modules/2027/S02/insClubs-v2.webp",
      "keywords": [
        "门店主理",
        "特色摊位",
        "到店权益"
      ],
      "description": "让门店化身市集主理人，以限定体验引导用户回店。"
    },
    "inssea": {
      "imageSrc": "./campaign-modules/2027/S02/inssea-v2.webp",
      "keywords": [
        "春日草坪",
        "度假野餐",
        "日落餐酒"
      ],
      "description": "以草坪、日落与度假餐酒组合春日微度假产品，形成可停留半日的独立目的地。"
    },
    "brandPopups": {
      "imageSrc": "./campaign-modules/2027/S02/brandPopups-v2.webp",
      "keywords": [
        "花鸟文化",
        "城市漫游",
        "限时市集"
      ],
      "description": "围绕上海在地花鸟文化与春季热点，策划可独立出圈的城市市集。"
    }
  },
  "S03": {
    "insland": {
      "imageSrc": "./campaign-modules/2027/S03/insland-v2.webp",
      "keywords": [
        "实体关卡",
        "互动装置",
        "玩家任务"
      ],
      "description": "将楼内动线变成可挑战的游戏关卡，让用户从观看变成玩家。"
    },
    "insClubs": {
      "imageSrc": "./campaign-modules/2027/S03/insClubs-v2.webp",
      "keywords": [
        "门店关卡",
        "联动积分",
        "任务兑换"
      ],
      "description": "各门店提供专属挑战与奖励，引导玩家跨店探索。"
    },
    "inssea": {
      "imageSrc": "./campaign-modules/2027/S03/inssea-v2.webp",
      "keywords": [
        "草坪游戏",
        "度假挑战",
        "池畔餐酒"
      ],
      "description": "将草坪与泳池周边设计为轻度假游戏场景，让玩乐体验自然衔接餐酒消费。"
    },
    "brandPopups": {
      "imageSrc": "./campaign-modules/2027/S03/brandPopups-v2.webp",
      "keywords": [
        "电玩文化",
        "热点赛事",
        "游戏联名"
      ],
      "description": "结合城市电玩与游戏热点，策划可外溢传播的限时活动。"
    }
  },
  "S04": {
    "insland": {
      "imageSrc": "./campaign-modules/2027/S04/insland-v2.webp",
      "keywords": [
        "池畔场景",
        "音乐灯光",
        "夏夜互动"
      ],
      "description": "以水感光影和音乐，营造可参与的夏夜泳池体验。"
    },
    "insClubs": {
      "imageSrc": "./campaign-modules/2027/S04/insClubs-v2.webp",
      "keywords": [
        "门店派对",
        "夏季限定",
        "夜间接力"
      ],
      "description": "以门店主题派对接力，将公共空间热度转化为夜间消费。"
    },
    "inssea": {
      "imageSrc": "./campaign-modules/2027/S04/inssea-v2.webp",
      "keywords": [
        "真实泳池",
        "日落派对",
        "夜间餐酒"
      ],
      "description": "以实际泳池、草坪和餐酒空间构成夏日度假派对，从日落延续至夜晚。"
    },
    "brandPopups": {
      "imageSrc": "./campaign-modules/2027/S04/brandPopups-v2.webp",
      "keywords": [
        "DJ 大赛",
        "潮流品牌",
        "城市事件"
      ],
      "description": "结合夏季 DJ 大赛与品牌合作，制造面向音乐圈层的专项事件。"
    }
  },
  "S05": {
    "insland": {
      "imageSrc": "./campaign-modules/2027/S05/insland-v2.webp",
      "keywords": [
        "秋日场景",
        "假日动线",
        "节庆焕新"
      ],
      "description": "把秋景转成可逛可拍的城市度假路线，并随节日持续更新。"
    },
    "insClubs": {
      "imageSrc": "./campaign-modules/2027/S05/insClubs-v2.webp",
      "keywords": [
        "主题酒店",
        "假日护照",
        "跨店体验"
      ],
      "description": "让各门店呈现不同度假风格，以假日玩法推动跨店到访。"
    },
    "inssea": {
      "imageSrc": "./campaign-modules/2027/S05/inssea-v2.webp",
      "keywords": [
        "秋日草坪",
        "露天餐酒",
        "度假慢生活"
      ],
      "description": "把秋日草坪与露天餐酒经营成城市半日度假场景，形成区别于楼内的停留体验。"
    },
    "brandPopups": {
      "imageSrc": "./campaign-modules/2027/S05/brandPopups-v2.webp",
      "keywords": [
        "秋季艺术",
        "城市旅行",
        "限时展览"
      ],
      "description": "结合秋季艺术与旅行热点，推出短期展览及品牌共创。"
    }
  },
  "S06": {
    "insland": {
      "imageSrc": "./campaign-modules/2027/S06/insland-v2.webp",
      "keywords": [
        "空间影像",
        "剧情线索",
        "沉浸演艺"
      ],
      "description": "让影像与演出推动场景变化，使观众成为故事参与者。"
    },
    "insClubs": {
      "imageSrc": "./campaign-modules/2027/S06/insClubs-v2.webp",
      "keywords": [
        "门店剧场",
        "角色互动",
        "夜游串联"
      ],
      "description": "各门店化身不同剧情分场，连接成一条可体验的夜间线路。"
    },
    "inssea": {
      "imageSrc": "./campaign-modules/2027/S06/inssea-v2.webp",
      "keywords": [
        "草坪夜宴",
        "户外演艺",
        "演出联动"
      ],
      "description": "以度假夜宴与草坪轻演艺形成主题夜场，承接大型演出前后的停留和餐酒体验。"
    },
    "brandPopups": {
      "imageSrc": "./campaign-modules/2027/S06/brandPopups-v2.webp",
      "keywords": [
        "城市戏剧",
        "独立影像",
        "限时展演"
      ],
      "description": "围绕城市戏剧与影像热点，策划短期实验演出和跨界合作。"
    }
  },
  "S07": {
    "insland": {
      "imageSrc": "./campaign-modules/2027/S07/insland-v2.webp",
      "keywords": [
        "幻城主场",
        "年度高光",
        "跨年节点"
      ],
      "description": "以年度高光和跨年节点，打造持续发生的城市夜生活主场。"
    },
    "insClubs": {
      "imageSrc": "./campaign-modules/2027/S07/insClubs-v2.webp",
      "keywords": [
        "盛典分场",
        "音乐联动",
        "全楼接力"
      ],
      "description": "各门店呈现不同夜生活内容，形成盛典期间的跨店体验。"
    },
    "inssea": {
      "imageSrc": "./campaign-modules/2027/S07/inssea-v2.webp",
      "keywords": [
        "冬季微度假",
        "节庆夜宴",
        "跨年仪式"
      ],
      "description": "以季节适配的度假餐酒、夜宴与跨年仪式，打造有别于楼内盛典的夜间目的地。"
    },
    "brandPopups": {
      "imageSrc": "./campaign-modules/2027/S07/brandPopups-v2.webp",
      "keywords": [
        "时尚艺术",
        "城市夜游",
        "年末事件"
      ],
      "description": "结合年末时尚与城市夜间热点，策划独立的品牌盛典快闪。"
    }
  }
};
