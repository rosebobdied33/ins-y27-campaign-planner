import test from 'node:test';
import assert from 'node:assert/strict';
import {assembleAtlas,quarterItems,quarterGroups,quarterJump,quarterKey,filterAtlas,type AtlasReport} from '../app/atlas-data';

const report:AtlasReport={quarters:[],nodes:{},images:{},events:[
 {id:'a',q:2,lane:'C',audiences:['C','B'],title:'City',short:'City',when:'Q2',partner:'Example',start:6,end:6,art:'a',why:'',action:'',value:'',source:'示意'},
 {id:'b',q:1,lane:'lab',audiences:['B','C'],title:'Lab',short:'Lab',when:'2027',partner:'',start:1,end:12,art:'b',why:'',action:'',value:'',source:'示意'}
]};
test('one record per project, spanning quarters and year end without renaming the approved edition',()=>{
 const items=assembleAtlas(report,[{tier:'S',code:'S07',name:'Archived title',start:'2027-11-26',end:'2028-01-17',status:'规划中'}]);
 assert.equal(items.filter(i=>i.lane==='S').length,7);
 assert.equal(items.filter(i=>i.lane==='store').length,7);
 assert.equal(items.find(i=>i.id==='S07')?.title,'万博幻城');
 assert.equal(items.find(i=>i.id==='S07')?.end,13);
 assert.equal(quarterItems(items,1).find(i=>i.id==='S02')?.q,2);
 assert.ok(quarterItems(items,3).some(i=>i.id==='S03'));
 assert.ok(quarterItems(items,4).some(i=>i.id==='b'));
 assert.deepEqual(filterAtlas(items,'B').map(i=>i.id).sort(),['a','b']);
 assert.equal(items.filter(i=>i.lane==='A').length,0);
});
test('only actual A projects become nodes; no report includes private finance or notes',()=>{
 const project={tier:'A' as const,code:'A20',name:'Festival',start:'2027-09-15',end:'2027-10-01',status:'规划中',notes:'PRIVATE',budget:918234};
 const rows=assembleAtlas(report,[project]);
 const nodes=rows.filter(r=>r.lane==='A');
 assert.equal(nodes.length,1);
 assert.ok(quarterItems(nodes,4).length);
 assert.doesNotMatch(JSON.stringify(rows),/PRIVATE|918234/);
 assert.equal(nodes[0].title,'Festival');
});

test('project order follows the annual lanes without duplicating multi-audience activities',()=>{
 const items=assembleAtlas(report,[{tier:'A',code:'A03',name:'Festival',start:'2027-05-01',end:'2027-05-02',status:'规划中'}]);
 const groups=quarterGroups(items,2);
 assert.deepEqual(groups.map(g=>g.lane),['S','A','C','store','lab']);
 const ids=groups.flatMap(g=>g.items.map(i=>i.id));
 assert.equal(ids.length,new Set(ids).size);
 assert.deepEqual(quarterGroups(filterAtlas(items,'B'),2).map(g=>g.lane),['C','lab']);
});
test('quarter switch keeps the current lane, prioritizes the new quarter and respects an empty filter',()=>{
 const items=assembleAtlas(report,[]);
 const store=items.find(i=>i.id==='store-S02')!;
 assert.equal(quarterJump(items,3,store)?.id,'store-S04');
 assert.equal(quarterJump(items,4,items.find(i=>i.id==='S05')!)?.id,'S06');
 assert.equal(quarterJump(filterAtlas(items,'G'),4,store),undefined);
 assert.equal(quarterJump(items,3,items.find(i=>i.lane==='lab')!)?.lane,'lab');
});

test('only unmodified quarter keys navigate during a presentation',()=>{
 const press={key:'2',altKey:false,ctrlKey:false,metaKey:false,shiftKey:false,isComposing:false,repeat:false};
 for(const q of [1,2,3,4])assert.equal(quarterKey({...press,key:String(q)}),q);
 for(const key of ['0','5','F1','Enter'])assert.equal(quarterKey({...press,key}),0);
 for(const flag of ['metaKey','ctrlKey','shiftKey','altKey','repeat','isComposing'])assert.equal(quarterKey({...press,[flag]:true}),0);
});
