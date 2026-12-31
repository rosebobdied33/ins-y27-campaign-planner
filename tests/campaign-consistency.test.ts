import assert from 'node:assert/strict';
import {test} from 'node:test';
import {campaignCopy,campaignShowcase,showcaseModules,type CampaignCode} from '../app/campaign-showcase';
import {loginEditions} from '../app/login-editions';
import {crystalThemes} from '../app/crystal-themes';
import {campaignBrief} from '../lib/planning-brief';
import {hasCurrentCampaignArtwork} from '../app/campaign-opening-media';

test('public editions, crystal navigation and overview share the approved campaign copy',()=>{
  const names=[['好事灯场','INS LUCKY TOWN'],['春日市场','SPRING MARKET'],['游戏世界4','GAME WORLD'],['夏夜泳池','SWIMMING POOL'],['枫林假日','ROCKWOOD'],['迷雾剧场','MISTY THEATRE'],['万博幻城','INS GALA']];
  loginEditions[2027].forEach((edition,i)=>{
    assert.deepEqual([edition.name,edition.title],names[i]);
    assert.equal(crystalThemes[i].themeName,edition.name);
    const copy=campaignCopy[edition.code as CampaignCode];
    assert.equal(campaignBrief({id:edition.code})?.positioning,copy.slogan);
    assert.deepEqual(campaignBrief({id:edition.code})?.keywords,copy.keywords);
  });
  assert.deepEqual(showcaseModules.map(x=>x.name),['INSLAND','INS CLUBS','BRAND POP-UPS']);
  assert.doesNotMatch(JSON.stringify(campaignCopy),/周中/);
  assert.ok(campaignCopy.S06.keywords.some(word=>word.includes('万圣')));
});

test('all 21 business modules have three keywords and complete descriptions',()=>{
  for(const campaign of Object.values(campaignShowcase))assert.deepEqual(Object.keys(campaign),showcaseModules.map(module=>module.key));
  for(const campaign of Object.values(campaignShowcase))for(const {key} of showcaseModules){
    assert.equal(campaign[key].keywords.length,3);
    assert.ok(campaign[key].description&&campaign[key].description!=='内容待完善');
    assert.ok(campaign[key].keywords.every(word=>word.trim()&&word!=='待完善'));
  }
  for(const code of ['S03','S04','S07'])assert.equal(hasCurrentCampaignArtwork(code),true);
});
