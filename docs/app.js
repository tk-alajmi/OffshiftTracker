'use strict';
const plans={
 A:[
 ['leg-press','Leg press','8–12','Keep your low back against the pad. Lower only as far as it stays there.'],
 ['chest-press','Machine chest press','8–12','Set seat so handles are around mid-chest. Keep feet planted.'],
 ['lat-pulldown','Lat pulldown','8–12','Set the thigh pad snugly. Pull in front toward the upper chest without swinging.'],
 ['leg-curl','Seated leg curl','10–15','Line up your knees with the machine’s pivot. Move slowly.'],
 ['lateral-raise','Machine lateral raise','12–15','Keep your shoulders relaxed. Use machine shoulder press at a light weight if unavailable.']
 ],
 B:[
 ['leg-extension','Leg extension','10–15','Match knees to the pivot, with pad above the ankle. Use a comfortable range.'],
 ['row','Seated machine row','8–12','Use a chest-supported machine if available. Keep your chest still; don’t jerk the handle.'],
 ['incline-press','Incline machine chest press','8–12','Keep your back supported. If there’s no incline machine, use the seated chest press.'],
 ['leg-curl','Seated leg curl','10–15','Line up your knees with the machine’s pivot. Lying machine leg curl is an alternative.'],
 ['calf-press','Machine calf raise','12–15','Move under control without bouncing.']
 ],
 C:[
 ['ab-crunch','Machine ab crunch','10–15','Use a light load and keep 3–4 reps in reserve. Skip if uncomfortable or unavailable.'],
 ['reverse-fly','Reverse pec deck','12–15','Use a light load. Set the handles near shoulder height and move slowly.']
 ]};
const sessionName=k=>k==='C'?'Light session C':'Full body '+k;
const nextFull=work=>[...work].filter(w=>w.kind!=='C').sort((a,b)=>b.date.localeCompare(a.date))[0]?.kind==='A'?'B':'A';
const macro=(p,f,c)=>4*p+9*f+4*c;
const iso=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const validDate=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x+'T00:00:00Z').toISOString().slice(0,10)===x;
const val=(x,max,min=0)=>typeof x==='number'&&Number.isFinite(x)&&x>=min&&x<=max;
const num=x=>x===''?null:Number(x);
const validSet=s=>s&&val(s.load,1000)&&val(s.reps,100,1)&&Number.isInteger(s.reps);
const nutrition=['cal','protein','fat','carbs','weight'];
const fieldBounds={cal:[9999],protein:[500],fat:[500],carbs:[999],weight:[400,25]};
function clean(o){
 if(!o||o.version!==1||!Array.isArray(o.work)||!Array.isArray(o.food)||o.work.length>10000||o.food.length>10000)throw Error('Invalid backup.');
 const work=o.work.map(x=>{
  if(!x||typeof x.id!=='string'||x.id.length>100||!Object.hasOwn(plans,x.kind)||!validDate(x.date)||!Array.isArray(x.entries)||!x.entries.length||x.entries.length>5)throw Error('Invalid workout.');
  return{id:x.id,kind:x.kind,date:x.date,note:typeof x.note==='string'?x.note.slice(0,400):'',entries:x.entries.map(e=>{
   if(!e||!plans[x.kind].some(z=>z[0]===e.key)||!Array.isArray(e.sets)||!e.sets.length||e.sets.length>2||!e.sets.every(validSet))throw Error('Invalid set.');
   return{key:e.key,sets:e.sets.map(s=>({load:s.load,reps:s.reps}))};
  })};
 });
 const food=o.food.map(x=>{
  if(!x||!validDate(x.date)||!nutrition.some(k=>x[k]!=null))throw Error('Invalid check-in.');
  let f={date:x.date};for (const k of nutrition){if(x[k]!=null&&!val(x[k],...fieldBounds[k]))throw Error('Invalid check-in.');f[k]=x[k]??null;}return f;
 });
 return {version:1,work,food};
}
function merge(a,b){
 return {version:1,work:[...new Map([...a.work,...b.work].map(x=>[x.id,x])).values()],food:[...new Map([...a.food,...b.food].map(x=>[x.date,x])).values()]};
}
function weekAverage(entries,end=iso()){
 const start=new Date(end+'T00:00:00Z');start.setUTCDate(start.getUTCDate()-6);const since=start.toISOString().slice(0,10);
 const a=entries.filter(x=>x.date>=since&&x.date<=end&&x.weight!=null).map(x=>x.weight);
 return a.length?{mean:a.reduce((s,x)=>s+x,0)/a.length,count:a.length}:null;
}
if(typeof module!=='undefined') module.exports={plans,macro,validDate,validSet,clean,merge,weekAverage,nextFull};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id), key='offshift-training-v1:'+location.pathname.replace(/index\.html$/,'').replace(/\/$/,'');
 let state={version:1,work:[],food:[]},readable=true;
 try{const old=localStorage.getItem(key);if(old)state=clean(JSON.parse(old));}catch{readable=false;$('workstatus').textContent='Browser data could not be read. New saves will not overwrite it.';}
 function save(next){if(!readable)throw Error('Existing browser data could not be opened. Nothing overwritten.');try{localStorage.setItem(key,JSON.stringify(next));}catch{throw Error('Browser storage is unavailable. Nothing saved.');}state=next;}
 const byDate=(a,b)=>b.date.localeCompare(a.date);
 const name=k=>Object.values(plans).flat().find(e=>e[0]===k)?.[1]??k;
 const next=()=>nextFull(state.work);
 function el(tag,text){const e=document.createElement(tag);if(text!=null)e.textContent=text;return e;}
 function draw(){
  $('next').textContent='Session '+next();const k=$('workout').value;
  $('exs').replaceChildren(...plans[k].map(([id,title,reps,cue])=>{
   const f=el('fieldset');f.append(el('legend',title+' · 2 × '+reps));let hint=el('p',cue);hint.className='hint';f.append(hint);
   const last=[...state.work].sort(byDate).flatMap(w=>w.entries.filter(e=>e.key===id).map(e=>[w.date,e.sets]))[0];
   if(last){const p=el('p','Last: '+last[1].map(s=>s.load+' kg × '+s.reps).join(' / ')+' ('+last[0]+')');p.className='hint';f.append(p);}
   for(let i=1;i<=2;i++){
    const row=el('div');row.className='setrow';row.append(el('span','Set '+i));
    for(const [suffix,label,min,max,step] of [['kg','Load (kg)',0,1000,.25],['reps','Reps',1,100,1]]){
     const l=el('label',label), input=el('input');input.type='number';input.min=min;input.max=max;input.step=step;input.id=id+'-'+i+'-'+suffix;input.inputMode=suffix==='kg'?'decimal':'numeric';input.placeholder=i===1&&last?String(suffix==='kg'?last[1][0].load:last[1][0].reps):'–';input.setAttribute('aria-label',title+', set '+i+', '+label);l.append(input);row.append(l);
    } f.append(row);
   }return f;
  }));
 }
 const setEstimate=()=>{
   const [p,f,c]=['protein','fat','carbs'].map(k=>num($(k).value));
   $('estimate').textContent=[p,f,c].every(x=>x!==null)?'Estimated from macros: '+macro(p,f,c).toLocaleString()+' kcal. You can override it with the package label.':'';
 };
 function loadFood(){const d=state.food.find(x=>x.date===$('fooddate').value);for(const k of nutrition)$(k).value=d?.[k]??'';setEstimate();}
 function history(){
  const avg=weekAverage(state.food);
  $('stats').replaceChildren(...[['Workouts',state.work.length],['Check-ins',state.food.length],['7-day avg weight',avg?avg.mean.toFixed(1)+' kg':'No entries'],['Weigh-ins this week',avg?.count??0]].map(([label,v])=>{let d=el('div');d.append(el('b',v),el('span',label));return d;}));
  const wo=$('worklogs'),fo=$('foodlogs');wo.replaceChildren();fo.replaceChildren();
  if(!state.work.length)wo.append(el('p','No workouts logged yet.'));
  for(const x of [...state.work].sort(byDate)){const d=el('details');d.append(el('summary',x.date+' · '+sessionName(x.kind)));for(const e of x.entries)d.append(el('p',name(e.key)+': '+e.sets.map(s=>s.load+' kg × '+s.reps).join(' / ')));if(x.note)d.append(el('p',x.note));wo.append(d);}
  if(!state.food.length)fo.append(el('p','No check-ins logged yet.'));
  for(const x of [...state.food].sort(byDate)){const d=el('div');d.className='log';const units={cal:' kcal',protein:' g protein',fat:' g fat',carbs:' g carbs',weight:' kg'};d.append(el('b',x.date+' · '),el('span',nutrition.filter(k=>x[k]!=null).map(k=>x[k]+units[k]).join(' · ')));fo.append(d);}
 }
 $('workdate').value=$('fooddate').value=iso();
 $('workout').value=next();draw();loadFood();history();
 $('workout').addEventListener('change',()=>{draw();$('workstatus').textContent='';});
 $('fooddate').addEventListener('change',loadFood);
 ['protein','fat','carbs'].forEach(k=>$(k).addEventListener('input',setEstimate));
 document.querySelectorAll('nav button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('nav button').forEach(t=>{if(t===b)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current');$(t.dataset.panel).hidden=t!==b;});if(b.dataset.panel==='history')history();}));
 $('workform').addEventListener('submit',event=>{
  event.preventDefault();const status=$('workstatus');try{
   const kind=$('workout').value,date=$('workdate').value,entries=[];
   for(const [k,title] of plans[kind]){
    let sets=[];for(let i=1;i<=2;i++){const load=num($(k+'-'+i+'-kg').value),reps=num($(k+'-'+i+'-reps').value);if(load===null&&reps===null)continue;if(!validSet({load,reps}))throw Error('Enter both load and reps for '+title+', set '+i+'.');sets.push({load,reps});}if(sets.length)entries.push({key:k,sets});
   }
   if(!validDate(date)||!entries.length)throw Error('Add a date and at least one completed set.');
   const id=globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36).slice(2);
   save({...state,work:[{id,kind,date,note:$('note').value,entries},...state.work]});$('note').value='';$('workout').value=next();draw();history();status.textContent='Saved '+sessionName(kind)+' for '+date+'.';
  }catch(e){status.textContent=e.message;}
 });
 $('foodform').addEventListener('submit',event=>{
  event.preventDefault();const status=$('foodstatus');try{
   let x={date:$('fooddate').value};for(const k of nutrition)x[k]=num($(k).value);
   if(x.cal===null&&['protein','fat','carbs'].every(k=>x[k]!==null))x.cal=macro(x.protein,x.fat,x.carbs);
   if(!validDate(x.date)||!nutrition.some(k=>x[k]!==null))throw Error('Add a date and at least one number.');
   save(merge(state,clean({version:1,work:[],food:[x]})));loadFood();history();status.textContent='Saved check-in for '+x.date+'.';
  }catch(e){status.textContent=e.message;}
 });
 $('export').addEventListener('click',()=>{
   const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));const a=el('a');a.href=url;a.download='offshift-backup-'+iso()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);$('backupstatus').textContent='Backup exported.';
 });
 $('import').addEventListener('change',async event=>{
  const f=event.target.files[0];if(!f)return;try{if(f.size>4000000)throw Error('Backup exceeds 4 MB.');const loaded=clean(JSON.parse(await f.text()));save(merge(state,loaded));draw();loadFood();history();$('backupstatus').textContent='Imported '+loaded.work.length+' workouts and '+loaded.food.length+' check-ins.';}catch(e){$('backupstatus').textContent='Import failed: '+e.message;}event.target.value='';
 });
}
