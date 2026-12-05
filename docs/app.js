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
const guides={
 "leg-press": [
  "Put feet about shoulder-width on the plate. Adjust the seat so you can bend your knees without your hips rolling off the pad.",
  "Press through your whole foot. Keep knees in line with your toes and finish just short of locking them. Lower until just before your low back starts to lift.",
  "M20 93H163 M42 82L24 49 M42 82H63 M121 91L132 50 M107 68L139 77",
  [
   "M35 54L54 80 79 61 111 70 M44 70L61 76",
   "M35 54L54 80 85 77 119 68 M44 70L61 76"
  ],
  [
   30,
   46
  ]
 ],
 "chest-press": [
  "Set the seat so handles line up with mid-chest. Plant your feet and keep your back on the pad.",
  "Press forward with wrists straight and elbows slightly below shoulder height. Return slowly without letting elbows drift far behind your body.",
  "M24 93H158 M48 36V79H72 M59 79V92 M143 91V38H99 M107 41L110 65",
  [
   "M56 42L57 76 80 77 85 91 M57 49L74 63 91 54",
   "M56 42L57 76 80 77 85 91 M57 49L82 54 113 55"
  ],
  [
   55,
   31
  ]
 ],
 "lat-pulldown": [
  "Set the thigh pad snugly over your legs and plant your feet. Hold the bar just wider than your shoulders.",
  "Lean back slightly and drive elbows down, bringing the bar toward your upper chest. Let it rise slowly. Don’t swing or pull behind your neck.",
  "M20 93H158 M135 93V13H69 M54 79H85 M67 79V92 M75 71H102",
  [
   "M61 40L67 75 87 77 88 92 M61 48L66 33 69 22 M52 22H86 M69 13V22",
   "M61 40L67 75 87 77 88 92 M61 48L69 66 88 49 M78 49H99 M69 13L88 49"
  ],
  [
   59,
   31
  ]
 ],
 "leg-curl": [
  "Align the side of your knee with the hinge. Put the roller just above the heel and secure the thigh pad.",
  "Curl the roller down and back without lifting your hips. Return slowly without letting the stack slam.",
  "M22 93H151 M44 42V75H84 M61 75V92 M85 73L110 74 M90 75L105 88",
  [
   "M52 46L55 72 87 73 119 76 M55 55L72 65 85 65",
   "M52 46L55 72 87 73 74 91 M55 55L72 65 85 65"
  ],
  [
   51,
   35
  ]
 ],
 "lateral-raise": [
  "Adjust the seat so the elbow pads meet your outer upper arms just above the elbows, with feet flat.",
  "Lead with your elbows and lift out to the sides to no higher than shoulder level. Keep shoulders down and don’t lean back.",
  "M31 92H146 M80 74H100 M90 74V91 M39 68H67 M112 68H141",
  [
   "M90 42V75 M90 49L68 50 63 69 M90 49L112 50 117 69 M90 74L74 81 72 91 M90 74L106 81 108 91",
   "M90 42V75 M90 49L65 49 49 53 M90 49L115 49 131 53 M90 74L74 81 72 91 M90 74L106 81 108 91"
  ],
  [
   90,
   32
  ]
 ],
 "leg-extension": [
  "Line up your knees with the hinge and set the front roller just above your ankles. Keep your back against the pad.",
  "Straighten the knees smoothly in a comfortable range. Pause briefly, then lower slowly. Don’t kick or swing.",
  "M22 93H151 M44 42V75H84 M61 75V92 M86 72L105 87 M91 70H106",
  [
   "M52 46L55 72 87 73 86 91 M55 55L72 65 84 64",
   "M52 46L55 72 87 73 117 73 M55 55L72 65 84 64"
  ],
  [
   51,
   35
  ]
 ],
 "row": [
  "Set the seat so the handles are around lower-chest height. If there’s a chest pad, adjust it so you can reach without rounding your back.",
  "Pull your elbows back toward your ribs. Keep your chest still and wrists straight. Let your arms reach forward slowly without rocking.",
  "M26 93H157 M51 78H74 M60 78V91 M76 54H82V91 M143 90V39 M121 54H141",
  [
   "M62 43L58 76 80 77 91 92 M61 53L86 54 110 54",
   "M62 43L58 76 80 77 91 92 M61 53L50 65 76 56"
  ],
  [
   63,
   34
  ]
 ],
 "incline-press": [
  "Set the seat so handles start near upper-chest height. Keep head and back on the angled pad and feet flat.",
  "Press up and forward with wrists straight and elbows below your shoulders. Bring handles back slowly without arching your lower back.",
  "M21 93H157 M38 38L58 79H78 M64 79V92 M146 92V22H121",
  [
   "M45 42L59 76 82 77 89 92 M50 49L65 64 84 55",
   "M45 42L59 76 82 77 89 92 M50 49L79 43 104 30"
  ],
  [
   40,
   33
  ]
 ],
 "calf-press": [
  "On a seated calf raise, put the balls of your feet on the edge of the step and set the thigh pad snugly above your knees.",
  "Lower heels gently, then raise them by pushing through the balls of your feet. Keep knees still and don’t bounce.",
  "M24 93H154 M45 73H72 M58 73V91 M88 90H119 M73 62H103L128 80V92",
  [
   "M58 45L61 71 95 71 92 92 106 86 M60 54L77 61 91 62",
   "M58 45L61 71 95 69 100 81 106 86 M60 54L77 61 91 62"
  ],
  [
   57,
   35
  ]
 ],
 "ab-crunch": [
  "On a seated crunch machine, adjust the seat and chest or shoulder pad as shown on its placard. Keep both feet supported.",
  "Exhale and bring your ribs toward your pelvis through a small range. Don’t yank with your arms or pull your neck forward.",
  "M27 93H151 M48 38V76H80 M57 76V92 M128 92V39 M91 51H129 M84 92H109",
  [
   "M62 42L61 75 84 77 90 92 M63 49L75 55 91 53",
   "M76 50L61 75 84 77 90 92 M72 57L82 66 99 62"
  ],
  [
   [
    62,
    33
   ],
   [
    79,
    42
   ]
  ]
 ],
 "reverse-fly": [
  "Face the pec deck’s chest pad. Set the seat so handles are near shoulder height and keep a small bend in your elbows.",
  "Open your arms out to the sides without shrugging or arching. Stop around shoulder line and return slowly.",
  "M26 92H153 M90 16V33 M82 52H98 M90 56V89 M64 77H116 M90 77V92",
  [
   "M90 44V70 M90 51L73 51 67 34 M90 51L107 51 113 34 M90 70L76 79 77 91 M90 70L104 79 103 91",
   "M90 44V70 M90 51L66 52 44 53 M90 51L114 52 136 53 M90 70L76 79 77 91 M90 70L104 79 103 91"
  ],
  [
   90,
   35
  ]
 ],
 "cardio": [
  "Clip on the treadmill safety tether if provided. Begin at an easy pace before stepping up the speed; a bike or elliptical is fine too.",
  "Walk 15–25 minutes at a pace where you can speak in full sentences. Stay upright with relaxed shoulders.",
  "M20 89H150 M30 84H144 M125 83L141 40H112 M43 90V94 M130 90V94",
  [
   "M75 36L76 60 69 75 50 81 M76 60L92 71 101 82 M75 42L64 55 55 52",
   "M83 36L81 60 93 73 109 82 M81 60L66 75 59 82 M83 42L95 53 105 47"
  ],
  [
   [
    75,
    28
   ],
   [
    83,
    28
   ]
  ]
 ]
};
const firstLoad=k=>k==='C'?'Start at the lightest setting. Keep 3–4 clean reps in reserve throughout the session.':'Start at the lightest setting (or empty sled on a plate-loaded machine). Try 8 controlled practice reps. If that felt very easy, rest and move up one small step. Use a load that lets you finish your target reps with 2–3 clean reps left.';
function loadAdvice(k,reps,sets){
 if(!sets?.length)return firstLoad(k);
 const [low,high]=reps.split('–').map(Number);
 const base=sets.at(-1).load+' kg';
 if(sets.some(s=>s.reps<low))return 'Last set was '+base+'. If you stopped because the load was too hard, go one small step lighter. If you stopped for another reason, retry only if your form feels solid.';
 if(k!=='C'&&sets.length===2&&sets.every(s=>s.reps>=high&&s.load===sets[0].load))return 'Last set was '+base+'. If both sets felt controlled and you had at least two good reps left, try one small step up next time. Otherwise repeat the same load.';
 return 'Repeat '+base+' on the same machine if your last sets felt controlled. If you were grinding, drop one small step. On a different machine, start at the lightest setting again.';
}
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
if(typeof module!=='undefined') module.exports={plans,macro,validDate,validSet,clean,merge,weekAverage,nextFull,guides,loadAdvice};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id), key='offshift-training-v1:'+location.pathname.replace(/index\.html$/,'').replace(/\/$/,'');
 let state={version:1,work:[],food:[]},readable=true;
 try{const old=localStorage.getItem(key);if(old)state=clean(JSON.parse(old));}catch{readable=false;$('workstatus').textContent='Browser data could not be read. New saves will not overwrite it.';}
 function save(next){if(!readable)throw Error('Existing browser data could not be opened. Nothing overwritten.');try{localStorage.setItem(key,JSON.stringify(next));}catch{throw Error('Browser storage is unavailable. Nothing saved.');}state=next;}
 const byDate=(a,b)=>b.date.localeCompare(a.date);
 const name=k=>Object.values(plans).flat().find(e=>e[0]===k)?.[1]??k;
 const next=()=>nextFull(state.work);
 function el(tag,text){const e=document.createElement(tag);if(text!=null)e.textContent=text;return e;}

 function preview(id,title){
  const [, ,machine,poses,heads]=guides[id];
  const ns='http://www.w3.org/2000/svg';
  const svg=(tag,attrs={})=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;};
  const board=svg('svg',{viewBox:'0 0 380 128',width:'100%',role:'img','aria-label':title+': schematic machine and movement, start and working positions'});
  board.append(svg('rect',{width:380,height:128,rx:12,fill:'#e5eadf'}));
  for(let i=0;i<2;i++){
   const p=svg('g',{transform:'translate('+(i?194:5)+' 5)'});
   p.append(svg('rect',{width:181,height:117,rx:9,fill:i?'#123b2e':'#f9fbf4'}));
   p.append(svg('path',{d:machine,fill:'none',stroke:i?'#99b5a8':'#839889','stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round'}));
   const [cx,cy]=Array.isArray(heads[0])?heads[i]:heads;
   const tone=i?'#c7ed65':'#245e49';
   p.append(svg('path',{d:poses[i],fill:'none',stroke:tone,'stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round'}),svg('circle',{cx,cy,r:6,fill:'none',stroke:tone,'stroke-width':3}));
   const label=svg('text',{x:12,y:109,fill:i?'#f1f8ed':'#123b2e','font-size':10,'font-weight':750});
   label.textContent=i?(id==='cardio'?'EASY PACE':'WORKING POSITION'):'START POSITION';p.append(label);board.append(p);
  }
  return board;
 }
 function labeled(parent,key,value){const p=el('p');p.append(el('strong',key+' '),document.createTextNode(value));parent.append(p);}
 function coachCard(f,id,title){
   f.append(preview(id,title));
   labeled(f,'Set up:',guides[id][0]);labeled(f,'Do the rep:',guides[id][1]);
 }
 const firstHeading=$('train').querySelector('h2');
 const trainingForm=$('workform'), logTitle=trainingForm.previousElementSibling;
 const intro=el('p','Choose your session below. Each illustration shows the machine and two positions. Your gym’s model may look different, so check its placard and ask a trainer to confirm the setup on your first visit.');
 logTitle.textContent='Guided machine workout';
 $('train').insertBefore(logTitle,firstHeading);
 $('train').insertBefore(intro,firstHeading);
 $('train').insertBefore(trainingForm,firstHeading);
 const month=el('details');month.append(el('summary','Month-end coaching review'),el('p','In History & backup, open your last two sessions. When we review the plan, tell me the machine, load, reps and whether it felt easy, right or too heavy. We’ll decide what to keep, raise or lower. Don’t push through pain or wait until month-end to lower a load that breaks your form.'));
 $('train').append(month);
 function draw(){
  $('next').textContent='Session '+next();const k=$('workout').value;
  const cards=plans[k].map(([id,title,reps,cue])=>{
   const f=el('fieldset');f.append(el('legend',title+' · 2 × '+reps));coachCard(f,id,title);const hint=el('p',cue);hint.className='hint';f.append(hint);
   const last=[...state.work].sort(byDate).flatMap(w=>w.entries.filter(e=>e.key===id).map(e=>[w.date,e.sets]))[0];
   if(last){const p=el('p','Last: '+last[1].map(s=>s.load+' kg × '+s.reps).join(' / ')+' ('+last[0]+')');p.className='hint';f.append(p);}
   labeled(f,'Recommended load:',loadAdvice(k,reps,last?.[1]));
   for(let i=1;i<=2;i++){
    const row=el('div');row.className='setrow';row.append(el('span','Set '+i));
    for(const [suffix,label,min,max,step] of [['kg','Load (kg)',0,1000,.25],['reps','Reps',1,100,1]]){
     const l=el('label',label), input=el('input');input.type='number';input.min=min;input.max=max;input.step=step;input.id=id+'-'+i+'-'+suffix;input.inputMode=suffix==='kg'?'decimal':'numeric';input.placeholder=i===1&&last?String(suffix==='kg'?last[1][0].load:last[1][0].reps):'–';input.setAttribute('aria-label',title+', set '+i+', '+label);l.append(input);row.append(l);
    } f.append(row);
   }return f;
  });
  if(k==='C'){
   const cardio=el('fieldset');cardio.append(el('legend','Easy cardio · 15–25 min'));coachCard(cardio,'cardio','Treadmill walk');cards.unshift(cardio);
  }
  $('exs').replaceChildren(...cards);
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
