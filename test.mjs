import test from 'node:test';
import assert from 'node:assert/strict';
import app from './docs/app.js';
test('macro targets sum to 2350',()=>assert.equal(app.macro(150,70,280),2350));
test('valid dates include leap day but not impossible dates',()=>{assert(app.validDate('2024-02-29'));assert(!app.validDate('2026-02-29'));});
test('backup checks exercise, set, dates and numerics',()=>{
 const b={version:1,work:[{id:'s',date:'2026-12-05',kind:'A',entries:[{key:'leg-press',sets:[{load:50,reps:10}]}]}],food:[{date:'2026-12-05',weight:89}]};
 assert.equal(app.clean(b).work[0].entries[0].sets[0].load,50);
 assert.throws(()=>app.clean({...b,food:[{date:'2026-12-05',weight:'89'}]}));
 assert.throws(()=>app.clean({...b,work:[{...b.work[0],kind:'X'}]}));
});
test('check-ins upsert and averages are bounded to seven days',()=>{
 const base={version:1,work:[],food:[{date:'2026-12-01',weight:90},{date:'2026-11-27',weight:100}]};
 const patch={version:1,work:[],food:[{date:'2026-12-01',weight:89},{date:'2026-12-05',weight:88}]};
 assert.deepEqual(app.weekAverage(app.merge(base,patch).food,'2026-12-05'),{mean:88.5,count:2});
});

test('light session does not advance A/B order',()=>{assert.equal(app.nextFull([{kind:'C',date:'2026-12-13'},{kind:'B',date:'2026-12-12'}]),'A');assert.equal(app.nextFull([{kind:'C',date:'2026-12-13'},{kind:'A',date:'2026-12-12'}]),'B');});
