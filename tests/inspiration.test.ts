import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {inspirationBoards,getInspirationBoard} from '../app/campaign-inspiration';
import {showcaseModules} from '../app/campaign-showcase';
import {loginEditions} from '../app/login-editions';

test('all campaign and business pairs resolve to independent sourced inspiration boards',()=>{
  const expected=loginEditions[2027].length*showcaseModules.length;
  assert.equal(inspirationBoards.length,expected);
  assert.equal(new Set(inspirationBoards.map(b=>b.campaignId+'/'+b.businessId)).size,expected);
  assert.equal(new Set(inspirationBoards.map(b=>b.title)).size,expected);
  for(const campaign of loginEditions[2027])for(const module of showcaseModules){
    const board=getInspirationBoard(campaign.code as 'S01',module.key);
    assert.ok(board);assert.ok(board.keywords.length>=3&&board.keywords.length<=5);
    assert.ok(board.seasonalSignals.length>=2);
    assert.ok(board.seasonalSignals.every(signal=>signal.source.startsWith('https://')));
    assert.ok(board.visualReferences.length>=2&&board.visualReferences.length<=4);
    for(const ref of board.visualReferences){
      assert.ok(existsSync('public/'+ref.image.replace(/^\.\//,'')),ref.image);
      assert.ok(ref.sourceUrl.startsWith('https://'));assert.ok(ref.creator&&ref.year&&ref.rightsStatus);
    }
    assert.equal(Object.keys(board.activationIdeas).length,4);
  }
});
test('unconfirmed partnerships and funding remain explicitly qualified',()=>{
  for(const board of inspirationBoards){
    for(const resource of board.resources){
      if(resource.name.includes('Minecraft'))assert.equal(resource.status,'待接洽');
      if(resource.name.includes('国家艺术基金'))assert.match(resource.potentialValue,/已截止/);
      if(resource.name==='Runway Club A/W')assert.equal(resource.status,'灵感方向');
    }
    if(board.campaignId==='S07')assert.doesNotMatch(JSON.stringify(board),/Winter Museum|冬博物馆|奇妙博物馆|都会博物馆|藏品|文物展陈/i);
  }
});
