import assert from 'node:assert/strict';
import test from 'node:test';
import {coverageDays,monthBounds,monthlyTotal,weekdayPlanSchema,quarterlyWeekdayTotals} from '../lib/weekday';

test('weekday costs roll up once by month without generating projects',()=>{
  const plan={monthly:Array.from({length:12},(_,i)=>(i+1)*100),min:0,max:10000};
  const quarters=quarterlyWeekdayTotals(plan);
  assert.deepEqual(quarters,[600,1500,2400,3300]);
  assert.equal(quarters.reduce((a,b)=>a+b,0),monthlyTotal(plan));
  assert.deepEqual(quarterlyWeekdayTotals(null),[0,0,0,0]);
});

test('monthly coverage merges overlaps and clips to the reporting period',()=>{
  const dates=[{start:'2027-01-30',end:'2027-02-03'},{start:'2027-02-02',end:'2027-02-05'}];
  assert.equal(coverageDays(dates,...monthBounds(0)),2);
  assert.equal(coverageDays(dates,...monthBounds(1)),5);
  assert.equal(coverageDays(dates),7);
});

test('weekday allocations require twelve integer amounts and an ordered target range',()=>{
  const plan={monthly:Array<number>(12).fill(1700),min:18000,max:25000};
  assert.equal(monthlyTotal(weekdayPlanSchema.parse(plan)),20400);
  assert.equal(weekdayPlanSchema.safeParse({...plan,monthly:[0]}).success,false);
  assert.equal(weekdayPlanSchema.safeParse({...plan,min:26000}).success,false);
});
