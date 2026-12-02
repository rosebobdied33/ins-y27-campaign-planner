# INS Y27 四大业务灵感库交付与核验

核验日期：2026-12-02。28份独立内容；34张本地案例资料图，80个图位（S04各2张，其余各3张）；未生成AI案例图。

## 修改范围

- 新增 app/campaign-inspiration-data.json：28份内容、状态、来源与落地启发。
- 新增 app/campaign-inspiration.ts：统一类型与查询。
- 新增 app/inspiration-board.tsx：原位翻转、背面阅读、返回与键盘操作。
- 修改 app/campaign-opening.tsx：单卡翻转接入；业务层切主题保持层级；拖动与点击分离；修复切层焦点。
- 修改 app/styles.css：主题色磨砂背面、内部滚动、响应式与减少动画。
- 延续前一轮任务 app/campaign-gallery.tsx 与对应CSS：Workshop右侧紧凑排版、KV水平翻转。
- public/inspiration-references/：34张压缩WebP，约2.9 MiB。
- tests/inspiration.test.ts：内容覆盖与状态边界回归。
- docs/INS_Y27_INSPIRATION_IMAGE_SOURCES.json：图片出处与权利清单。

主KV、业务正面图片、Campaign名称日期与文案源未修改；未新增路由、弹窗、数据库或后台。

## 28份完成情况

|Campaign|业务|标题|参考图数|
|---|---|---|---|
|S01|insland|一幢可以寻好运的唐人街|3|
|S01|insClubs|把好运带进每一家店|3|
|S01|inssea|灯下的一晚城市假期|3|
|S01|brandPopups|让一盏灯成为一次合作|3|
|S02|insland|把花鸟市场搬进城市日常|3|
|S02|insClubs|门店长出一份春日菜单|3|
|S02|inssea|春日草坪上的一张桌|3|
|S02|brandPopups|花与青年艺术共同开场|3|
|S03|insland|把整幢楼变成现实副本|3|
|S03|insClubs|每家门店都是一个副本|3|
|S03|inssea|户外组队的一局游戏|3|
|S03|brandPopups|先厘清IP，再谈联名|3|
|S04|insland|从蓝白日光走向夏夜|2|
|S04|insClubs|一份酒单接力一个夜晚|2|
|S04|inssea|Poolside不是大型舞台|2|
|S04|brandPopups|把夏日物件变成体验|2|
|S05|insland|从公园走进枫林假日|3|
|S05|insClubs|一本假日Passport|3|
|S05|inssea|一块草坪的秋日假期|3|
|S05|brandPopups|Runway Club A/W研究室|3|
|S06|insland|线索藏在空间里|3|
|S06|insClubs|每家门店上演一个分场|3|
|S06|inssea|户外也可以轻声叙事|3|
|S06|brandPopups|先找到作者，再讨论艺术合作|3|
|S07|insland|让整幢楼进入GALA时刻|3|
|S07|insClubs|今晚每一家店都是分场|3|
|S07|inssea|一晚暖Lounge的城市假期|3|
|S07|brandPopups|盛典合作从一件作品开始|3|

## 真实案例图片清单

以下保留来源追溯；页面内不提供外跳链接。照片、官方活动海报与作品资料分别按原文说明，不将海报当现场摄影。所有资料的商业使用权未核实，仅限内部策划参考。

|本地文件|参考说明|年份|来源|
|---|---|---|---|
|./inspiration-references/lantern-0.webp|豫园生肖灯彩｜看中心符号如何成为到访记忆点|2026|https://english.shanghai.gov.cn/en-FestivalsCelebrations/20260123/668a39e793af46899946a24fc1690cda.html|
|./inspiration-references/lantern-3.webp|今潮8弄灯会｜参考商业街区的多层入口与夜间人流|2026|https://english.shanghai.gov.cn/en-FestivalsCelebrations/20260123/668a39e793af46899946a24fc1690cda.html|
|./inspiration-references/lantern-4.webp|南翔古镇灯彩｜参考小尺度店招与节日灯光|2026|https://english.shanghai.gov.cn/en-FestivalsCelebrations/20260123/668a39e793af46899946a24fc1690cda.html|
|./inspiration-references/lantern-2.webp|蟠龙新天地鱼灯｜参考水面、低位光与庭院停留|2026|https://english.shanghai.gov.cn/en-FestivalsCelebrations/20260123/668a39e793af46899946a24fc1690cda.html|
|./inspiration-references/lantern-1.webp|泗泾古镇灯会｜参考灯彩与街巷路径的关系|2026|https://english.shanghai.gov.cn/en-FestivalsCelebrations/20260123/668a39e793af46899946a24fc1690cda.html|
|./inspiration-references/flowers-1.webp|2026花卉节场景｜参考植物与步行尺度的组合|2026|https://www.shanghai.gov.cn/nw31406/20260421/6f0ae0d63964454b8ba2da06ddf85fed.html|
|./inspiration-references/flowers-3.webp|花卉节黄浦片区｜参考植物装置作为街区路标|2026|https://www.shanghai.gov.cn/nw31406/20260421/6f0ae0d63964454b8ba2da06ddf85fed.html|
|./inspiration-references/flowers-6.webp|花卉节徐汇片区｜参考公共花园与城市日常的关系|2026|https://www.shanghai.gov.cn/nw31406/20260421/6f0ae0d63964454b8ba2da06ddf85fed.html|
|./inspiration-references/sivafashion-2.webp|SIVA时尚设计毕业展｜参考物件、颜色与步行界面|2026|https://www.siva.edu.cn/2026/0604/c71a32237/page.htm|
|./inspiration-references/flowers-5.webp|植物园花卉展示｜参考可近看、可学习的园艺陈列|2026|https://www.shanghai.gov.cn/nw31406/20260421/6f0ae0d63964454b8ba2da06ddf85fed.html|
|./inspiration-references/sivafashion-1.webp|SIVA时尚设计毕业展｜参考青年创作与小尺度展示|2026|https://www.siva.edu.cn/2026/0604/c71a32237/page.htm|
|./inspiration-references/sivafashion-3.webp|SIVA时尚设计毕业展｜参考作品组与展签的信息密度|2026|https://www.siva.edu.cn/2026/0604/c71a32237/page.htm|
|./inspiration-references/gaming-5.webp|Joy Universe 3.0城市商业场景｜参考据点式主题入口|2026|https://english.shanghai.gov.cn/en-MajorConsumerEvents/20260702/d4d4d8cb1c9644b2849b5e6bcff46324.html|
|./inspiration-references/gaming-2.webp|BilibiliWorld官方活动海报｜参考社群聚集与活动节奏|2026|https://english.shanghai.gov.cn/en-MajorConsumerEvents/20260702/d4d4d8cb1c9644b2849b5e6bcff46324.html|
|./inspiration-references/siva-2.webp|SIVA数字交互毕业展现场｜参考观众与作品的距离|2026|https://www.siva.edu.cn/2026/0522/c109a32079/page.htm|
|./inspiration-references/gaming-4.webp|豫园游戏联动场景｜参考实体街区与玩家文化的连接|2026|https://english.shanghai.gov.cn/en-MajorConsumerEvents/20260702/d4d4d8cb1c9644b2849b5e6bcff46324.html|
|./inspiration-references/gaming-1.webp|CCG EXPO官方活动资料｜参考玩家身份与入场信息表达|2026|https://english.shanghai.gov.cn/en-MajorConsumerEvents/20260702/d4d4d8cb1c9644b2849b5e6bcff46324.html|
|./inspiration-references/gaming-3.webp|ChinaJoy现场资料｜参考玩家参与与可见的互动反馈|2026|https://english.shanghai.gov.cn/en-MajorConsumerEvents/20260702/d4d4d8cb1c9644b2849b5e6bcff46324.html|
|./inspiration-references/siva-3.webp|SIVA数字交互毕业展现场｜参考任务节点与信息节奏|2026|https://www.siva.edu.cn/2026/0522/c109a32079/page.htm|
|./inspiration-references/siva-5.webp|SIVA毕业作品展示资料｜参考原创游戏与反馈界面|2026|https://www.siva.edu.cn/2026/0522/c109a32079/page.htm|
|./inspiration-references/pool-3.webp|Amara上海官方户外泳池图｜参考池边休闲尺度；不是INS现场|官网未标年份|https://shanghai.amarahotels.com/facilities|
|./inspiration-references/light-0.webp|TOP中央公园光影活动现场｜参考音乐、光影与小型聚集|2026|https://english.shanghai.gov.cn/en-Latest-WhatsNew/20260928/4716d7bd3c2744ae90d43357245fe0aa.html|
|./inspiration-references/autumn-2.webp|辰山自然生活季资料｜参考秋日植物的层次与留白|2026|https://mzj.sh.gov.cn/lnb-xw/20261007/5a3d6a905e8a49dd89045b66d776d995.html|
|./inspiration-references/autumn-3.webp|古猗园秋夜活动资料｜参考树影与小型夜间演艺|2026|https://mzj.sh.gov.cn/lnb-xw/20261007/5a3d6a905e8a49dd89045b66d776d995.html|
|./inspiration-references/fashion-0.webp|上海时装周发布资料｜参考服装轮廓与短走道的观看关系|2026|https://english.shanghai.gov.cn/en-Latest-WhatsNew/20260928/be7cdb49fddb4506b403d743334221ab.html|
|./inspiration-references/sivafashion-6.webp|SIVA时尚作品资料｜参考穿搭轮廓与冷暖对比|2026|https://www.siva.edu.cn/2026/0604/c71a32237/page.htm|
|./inspiration-references/sivafashion-5.webp|SIVA时尚作品资料｜参考身体、面料与主题形象|2026|https://www.siva.edu.cn/2026/0604/c71a32237/page.htm|
|./inspiration-references/siva-6.webp|SIVA数字交互展暗场｜参考低照度中的声光焦点|2026|https://www.siva.edu.cn/2026/0522/c109a32079/page.htm|
|./inspiration-references/siva-4.webp|SIVA数字交互毕业展现场｜参考小型作品的独立陈列|2026|https://www.siva.edu.cn/2026/0522/c109a32079/page.htm|
|./inspiration-references/gala-1.webp|上海新年第一游活动资料｜参考共同时间节点的庆典节奏|2026|https://www.shanghai.gov.cn/nw31406/20260104/3780b20855314e07b3b94277e1ae4a80.html|
|./inspiration-references/lightcity-6.webp|北外滩滨水灯光｜参考城市夜景的远近层次|2026|https://english.shanghai.gov.cn/en-PlanANightOut/20260920/e6fc7d8a9d9e4552a0f96eb7184d59c3.html|
|./inspiration-references/gala-4.webp|上海迎新活动现场｜参考朋友相聚与节庆光线|2026|https://www.shanghai.gov.cn/nw31406/20260104/3780b20855314e07b3b94277e1ae4a80.html|
|./inspiration-references/gala-3.webp|宝山迎新烟花现场｜仅参考盛典情绪，不承诺烟花使用|2026|https://www.shanghai.gov.cn/nw31406/20260104/3780b20855314e07b3b94277e1ae4a80.html|
|./inspiration-references/lightcity-3.webp|静安互动礼盒装置｜参考一件装置如何建立夜间停留点|2026|https://english.shanghai.gov.cn/en-PlanANightOut/20260920/e6fc7d8a9d9e4552a0f96eb7184d59c3.html|

## 资源状态与待核实

- SIVA：用户提供信息为洽谈中／规划中，公开毕业展不能证明INS合作落地。
- Minecraft：与腾讯分开；网易／Mojang当前地区授权链及具体商业使用许可待核验。腾讯游戏、Speedo与AlphaTheta均未写成已达成合作。
- 喜羊羊与灰太狼：授权待接洽，无角色图片使用。
- 国家艺术基金：2027年度青年项目指南已公布，但申报已于2026-06-15截止；个人申请资格、新年度窗口另核，非INS商业活动当然可申请。
- Runway Club A/W：INS自有策划方向，非上海时装周官方合作。SS2027历史发布季发生在2026秋季。
- 2027花卉、游戏、演艺、光影节与跨年活动日期、参展及合作条件多数待公布或待核验；所有2026案例均注明历史依据。
- 宝丰花鸟市场：名称沿用用户线索，营业状态、地址与商户待实地调研。
- 官网案例图不代表案例方与INS合作；部分图片未单列摄影者，保留发布机构与原文，具体作者与商业授权待逐项补齐。
- INSSEA池畔、户外演出与烟花仅为参考方向；不把酒店住客设施说成开放派对资源，不承诺场地许可。

## QA

- 23/23 Node测试通过；包含28组合、真实静态图片、来源字段、未确认合作及S07旧语义检查。
- 1440px桌面、390px手机：分别逐一翻阅28背面，5个内容分区、80图位加载、内部横向溢出、返回、Enter、切主题重置翻面、ESC通过。
- 二级页左右键、桌面拖动、手机触摸、底部直接选S01–S07：保持业务层通过；回概览后切主题保持概览。
- 截图人工核对：移除背面继承的文字阴影，保持主题色磨砂底、普通UI字体、无嵌套卡片与外部跳转。
- 生产构建使用现有webpack/WASM路径；macOS原生SWC签名警告仍存在，未安装新依赖。
- 项目没有配置单独lint脚本，未声称lint通过。

## 预览

- review/inspiration-1440-top.png
- review/inspiration-1440-references.png
- review/inspiration-390-top.png
- review/inspiration-390-references.png
- review/workshop-compact-1440.png
- review/workshop-compact-390.png

## 可视化与滑动修正

- 翻面后在原模块网格中展开宽幅阅读区；其余三张保留，向下滚动可见。返回恢复四张排列。未新增弹窗、路由或图片Lightbox。
- 背面继承Campaign深色、模块色与半透明磨砂材质，取消暖白背景。
- 桌面连续文字在左、三图组合在右；手机先展示主图，再读热点和资源。图片来源保留。
- 复现触控板横向wheel被内容区直接忽略的问题，修复横向事件路由；竖向保持原生阅读滚动。
- 正常动画下1440、834、390px检查S01–S07触控板横滑、正面拖动／触摸、背面横滑与纵向阅读，始终保持业务层。
- 浏览器真实移动触摸序列验证正反面横滑，不只手动派发DOM Touch事件。
- 23项测试、TypeScript与生产构建通过；桌面与手机逐一核查28张翻面内容、80个图片位。
- 新预览：review/inspiration-redesign-1440.png、review/inspiration-redesign-834.png、review/inspiration-redesign-390.png。
