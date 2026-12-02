import data from './campaign-inspiration-data.json';
import type {CampaignCode,ShowcaseModule} from './campaign-showcase';

export type ResourceStatus='已公布'|'周期性资源'|'洽谈中'|'待接洽'|'灵感方向';
export type InspirationBoard={
  campaignId:CampaignCode;businessId:ShowcaseModule;title:string;subtitle:string;
  seasonalAngle:string;keywords:string[];themeInspiration:string;
  seasonalSignals:{name:string;description:string;status:ResourceStatus;source:string;year:string}[];
  resources:{name:string;category:string;status:ResourceStatus;potentialValue:string;source:string}[];
  visualReferences:{image:string;caption:string;sourceName:string;creator:string;year:string;sourceUrl:string;rightsStatus:string}[];
  activationIdeas:{space:string;experience:string;commerce:string;content:string};sourceNotes:string[];
};
export const inspirationBoards=data as InspirationBoard[];
export function getInspirationBoard(campaign:CampaignCode,business:ShowcaseModule){
  return inspirationBoards.find(board=>board.campaignId===campaign&&board.businessId===business)!;
}
