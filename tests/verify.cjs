const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=__dirname+'/../';
const nodes=new Map();const node=s=>{if(!nodes.has(s))nodes.set(s,{innerHTML:'',value:'',classList:{add(){},remove(){}},setAttribute(){},focus(){},showModal(){},close(){},dataset:{}});return nodes.get(s);};
const saved={};const ctx={console,module:{exports:{}},document:{body:{classList:{add(){},remove(){},toggle(){return true;}}},querySelector:node,querySelectorAll:()=>[]},window:{scrollTo(){},print(){}},localStorage:{getItem:k=>saved[k]||null,setItem:(k,v)=>saved[k]=v},confirm:()=>true,setTimeout,URL,Blob};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(root+'course.js','utf8')+'\n'+fs.readFileSync(root+'app.js','utf8'),ctx);
const run=s=>vm.runInContext(s,ctx);
assert(run("document.querySelector('#main').innerHTML.includes('Count 1–3')"));
run('calc("2");calc("+");calc("3");calc("=");');assert.equal(node('#display').value,'5');
run('calc("C");calc("8");calc("−");calc("3");calc("=");');assert.equal(node('#display').value,'5');
run('calc("C");calc("2");calc("×");calc("3");calc("=");');assert.equal(node('#display').value,'6');
run('calc("C");calc("6");calc("÷");calc("2");calc("=");');assert.equal(node('#display').value,'3');
run('calc("C");calc("1");calc("÷");calc("0");calc("=");');assert.equal(node('#display').value,'Error');
run('answer(dayQs[0],dayQs[0].answer)');assert.equal(run('totals().stars'),1);assert.equal(run('totals().independent'),1);
run('answer(dayQs[0],dayQs[0].answer)');assert.equal(run('totals().stars'),1);
run('state.positions[1]=1;renderLearn();answer(dayQs[1],(dayQs[1].answer+1)%dayQs[1].options.length);answer(dayQs[1],dayQs[1].answer);');assert.equal(run('totals().stars'),2);assert.equal(run('totals().independent'),1);
run("state.positions[1]=2;renderLearn();document.querySelector('#hint').onclick();answer(dayQs[2],dayQs[2].answer)");assert.equal(run('totals().stars'),3);assert.equal(run('totals().independent'),1);
run('state.positions[1]=9;move(1)');assert.equal(run('paused'),true);assert.equal(run('state.positions[1]'),10);
for(const v of ['course','cards','progress','guide','learn']){run(`go('${v}')`);assert(node('#main').innerHTML.length>100);}
for(let d=1;d<=90;d++){const qs=run(`makeDay(${d})`);for(const q of qs.filter(q=>q.domain==='math')){
 const ans=Number(q.options[q.answer][0]);const nums=(q.en.match(/\d+/g)||[]).map(Number);let expected;
 if(q.visual)expected=(q.visual.match(/●/g)||[]).length;
 else if(q.en.startsWith('Choose')||q.en.startsWith('Price label')||q.en.startsWith('The price'))expected=nums[0];
 else if(q.en.startsWith('Same item'))expected=Math.min(...nums);
 else if(q.en.startsWith('One item'))expected=nums[0]+nums[1];
 else if(q.en.startsWith('There are'))expected=nums[0]-nums[1];
 else if(q.en.startsWith('Bill'))expected=nums[1]-nums[0];
 else if(/^\d+ packs\./.test(q.en))expected=nums[0]*nums[1];
 else if(q.en.startsWith('Share'))expected=nums[0]/nums[1];
 else if(q.en.startsWith('Buying cost'))expected=nums[1]-nums[0];
 else if(q.en.startsWith('Supplier price'))expected=nums[0]+nums[1];
 else if(q.en.includes('pens at'))expected=nums[2]-nums[0]*nums[1];
 else if(q.en.startsWith('Sales'))expected=nums[0]-nums[1]-nums[2];
 else throw Error(q.en);
 assert.equal(ans,expected,`Day ${d}: ${q.en}`);
}}
run('save()');assert(JSON.parse(saved['shop-saathi-v1']).records.d1q1.correct);
console.log('PASS: all 4,500 numeric answers independently checked; calculator operations, errors, stars, duplicate reward prevention, supported-answer tracking, breaks, navigation and persistence. Browser layout verification remains outstanding.');

run('state.day=1;state.positions[1]=0;resumeSavedQuestion()');assert.equal(run('state.positions[1]'),3);run('state.positions[1]=4;resumeSavedQuestion()');assert.equal(run('state.positions[1]'),4);console.log('PASS: resume skips completed answers and retains unanswered positions.');
