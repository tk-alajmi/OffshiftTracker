'use strict';
const plans={
 A:[
 ['leg-press','Leg press','8–12','Keep your low back against the pad. Lower only as far as it stays there.'],
 ['chest-press','Machine chest press','8–12','Set seat so handles are around mid-chest. Keep feet planted.'],
 ['lat-pulldown','Lat pulldown','8–12','Set the thigh pad snugly. Pull in front toward the upper chest without swinging.'],
 ['leg-curl','Seated leg curl','10–15','Line up your knees with the machine’s pivot. Move slowly.'],
 ['shoulder-press','Seated machine shoulder press','10–12','Start with the lightest setting. Skip this machine if overhead pressing causes pain.']
 ],
 B:[
 ['leg-extension','Leg extension','10–15','Match knees to the pivot, with pad above the ankle. Use a comfortable range.'],
 ['row','Seated machine row','8–12','Use a chest-supported machine if available. Keep your chest still; don’t jerk the handle.'],
 ['chest-press','Machine chest press','8–12','Use the same machine and seat setting as Session A if you can.'],
 ['leg-curl','Seated leg curl','10–15','Line up your knees with the machine’s pivot. Lying machine leg curl is an alternative.'],
 ['calf-press','Machine calf raise','12–15','Move under control without bouncing.']
 ],
 C:[
 ['ab-crunch','Machine ab crunch','10–15','Use a light load and keep 3–4 reps in reserve. Skip if uncomfortable or unavailable.'],
 ['reverse-fly','Reverse pec deck','12–15','Use a light load. Set the handles near shoulder height and move slowly.']
 ]};
const guides={"leg-press":["Put feet about shoulder-width on the plate. Adjust the seat so you can bend your knees without your hips rolling off the pad.","Press through your whole foot. Keep knees in line with your toes and finish just short of locking them. Lower until just before your low back starts to lift."],"chest-press":["Set the seat so handles line up with mid-chest. Plant your feet and keep your back on the pad.","Press forward with wrists straight and elbows slightly below shoulder height. Return slowly without letting elbows drift far behind your body."],"lat-pulldown":["Set the thigh pad snugly over your legs and plant your feet. Hold the bar just wider than your shoulders.","Lean back slightly and drive elbows down, bringing the bar toward your upper chest. Let it rise slowly. Don’t swing or pull behind your neck."],"leg-curl":["Align the side of your knee with the hinge. Put the roller just above the heel and secure the thigh pad.","Curl the roller down and back without lifting your hips. Return slowly without letting the stack slam."],"lateral-raise":["Adjust the seat so the elbow pads meet your outer upper arms just above the elbows, with feet flat.","Lead with your elbows and lift out to the sides to no higher than shoulder level. Keep shoulders down and don’t lean back."],"leg-extension":["Line up your knees with the hinge and set the front roller just above your ankles. Keep your back against the pad.","Straighten the knees smoothly in a comfortable range. Pause briefly, then lower slowly. Don’t kick or swing."],"row":["Set the seat so the handles are around lower-chest height. If there’s a chest pad, adjust it so you can reach without rounding your back.","Pull your elbows back toward your ribs. Keep your chest still and wrists straight. Let your arms reach forward slowly without rocking."],"incline-press":["Set the seat so handles start near upper-chest height. Keep head and back on the angled pad and feet flat.","Press up and forward with wrists straight and elbows below your shoulders. Bring handles back slowly without arching your lower back."],"calf-press":["On a seated calf raise, put the balls of your feet on the edge of the step and set the thigh pad snugly above your knees.","Lower heels gently, then raise them by pushing through the balls of your feet. Keep knees still and don’t bounce."],"ab-crunch":["On a seated crunch machine, adjust the seat and chest or shoulder pad as shown on its placard. Keep both feet supported.","Exhale and bring your ribs toward your pelvis through a small range. Don’t yank with your arms or pull your neck forward."],"reverse-fly":["Face the pec deck’s chest pad. Set the seat so handles are near shoulder height and keep a small bend in your elbows.","Open your arms out to the sides without shrugging or arching. Stop around shoulder line and return slowly."],"cardio":["Clip on the treadmill safety tether if provided. Begin at an easy pace before stepping up the speed; a bike or elliptical is fine too.","Walk 15–25 minutes at a pace where you can speak in full sentences. Stay upright with relaxed shoulders."]};
const photos={"leg-press":["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Young_man_using_a_leg_press_machine_at_the_gym.jpg/500px-Young_man_using_a_leg_press_machine_at_the_gym.jpg","https://commons.wikimedia.org/wiki/File:Young_man_using_a_leg_press_machine_at_the_gym.jpg","Nenad Stojkovic · CC BY 2.0","Leg press in use","by/2.0"],"chest-press":["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Girl_doing_chest_press_machine_exercise.jpg/960px-Girl_doing_chest_press_machine_exercise.jpg","https://commons.wikimedia.org/wiki/File:Girl_doing_chest_press_machine_exercise.jpg","Tyler Read / PTPioneer · CC BY 2.0","Seated chest press in use","by/2.0"],"lat-pulldown":["https://cdn.ncbi.nlm.nih.gov/pmc/blobs/751b/10970847/2b8d818ef98b/jcm-13-01712-g004.jpg","https://pmc.ncbi.nlm.nih.gov/articles/PMC10970847/","Kaczmarczyk et al., fig. 4(d) · CC BY 4.0","Lat pulldown is panel d","by/4.0"],"leg-curl":["https://cdn.ncbi.nlm.nih.gov/pmc/blobs/751b/10970847/2b8d818ef98b/jcm-13-01712-g004.jpg","https://pmc.ncbi.nlm.nih.gov/articles/PMC10970847/","Kaczmarczyk et al., fig. 4(b) · CC BY 4.0","Seated leg curl is panel b","by/4.0"],"leg-extension":["https://cdn.ncbi.nlm.nih.gov/pmc/blobs/751b/10970847/2b8d818ef98b/jcm-13-01712-g004.jpg","https://pmc.ncbi.nlm.nih.gov/articles/PMC10970847/","Kaczmarczyk et al., fig. 4(a) · CC BY 4.0","Leg extension is panel a","by/4.0"],"row":["https://upload.wikimedia.org/wikipedia/commons/0/0a/Woman_using_a_seated_cable_row_machine_at_the_gym.jpg","https://commons.wikimedia.org/wiki/File:Woman_using_a_seated_cable_row_machine_at_the_gym.jpg","Miguel Angel Omaña Rojas · CC0","Seated cable row variation","publicdomain/zero/1.0"],"incline-press":["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Chest_Incline.jpg/500px-Chest_Incline.jpg","https://commons.wikimedia.org/wiki/File:Chest_Incline.jpg","Aliva Sahoo · CC BY-SA 4.0","Incline chest press equipment","by-sa/4.0"],"calf-press":["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Seated_calf_machine.jpg/500px-Seated_calf_machine.jpg","https://commons.wikimedia.org/wiki/File:Seated_calf_machine.jpg","Teemeah · CC BY-SA 4.0","Seated calf raise equipment","by-sa/4.0"],"ab-crunch":["https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/M%C3%A1quina_de_entrenamiento_%28Abdominales%29_-_A740088.jpg/250px-M%C3%A1quina_de_entrenamiento_%28Abdominales%29_-_A740088.jpg","https://commons.wikimedia.org/wiki/File:M%C3%A1quina_de_entrenamiento_(Abdominales)_-_A740088.jpg","Rjcastillo · CC BY 4.0","Abdominal training equipment (example model)","by/4.0"],"reverse-fly":["https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Pec_deck_Fly.jpg/500px-Pec_deck_Fly.jpg","https://commons.wikimedia.org/wiki/File:Pec_deck_Fly.jpg","Aliva Sahoo · CC BY-SA 4.0","Pec deck equipment; check for reverse mode","by-sa/4.0"],"lateral-raise":[null,"https://www.titaniumstrength.com/productpdf/download/file/id/784/name/Selectorised_Standing_Lateral_Raise.pdf/","Titanium Strength · manufacturer photos","See the manufacturer’s machine photos",""],"cardio":["https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Young_man_running_on_treadmill_during_sports_training_in_a_gym.jpg/960px-Young_man_running_on_treadmill_during_sports_training_in_a_gym.jpg","https://commons.wikimedia.org/wiki/File:Young_man_running_on_treadmill_during_sports_training_in_a_gym.jpg","Nenad Stojkovic · CC BY 2.0","Treadmill in use; your session is a walk","by/2.0"]};
const firstLoad=k=>k==='C'?'Start at the lightest setting. Keep 3–4 clean reps in reserve throughout the session.':'Start at the lightest setting (or empty sled on a plate-loaded machine). Try 8 controlled practice reps. If that felt very easy, rest and move up one small step. Use a load that lets you finish your target reps with 2–3 clean reps left.';
function loadAdvice(k,reps,sets){
 if(!sets?.length)return firstLoad(k);
 const [low,high]=reps.split('–').map(Number);
 const base=sets.at(-1).load+' kg';
 if(sets.some(s=>s.reps<low))return 'Last set was '+base+'. If you stopped because the load was too hard, go one small step lighter. If you stopped for another reason, retry only if your form feels solid.';
 if(k!=='C'&&sets.length===2&&sets.every(s=>s.reps>=high&&s.load===sets[0].load))return 'Last set was '+base+'. If both sets felt controlled and you had at least two good reps left, try one small step up next time. Otherwise repeat the same load.';
 return 'Repeat '+base+' on the same machine if your last sets felt controlled. If you were grinding, drop one small step. On a different machine, start at the lightest setting again.';
}
function recommend(planned,work,today){
 if(!planned)return null;
 const dateBack=n=>{const d=new Date(today+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-n);return d.toISOString().slice(0,10);};
 const recent=work.filter(w=>w.date>=dateBack(6)&&w.date<today).sort((a,b)=>b.date.localeCompare(a.date));
 const hard=recent.filter(w=>w.kind==='A'||w.kind==='B'), latest=hard[0];
 const lightRecent=recent.some(w=>w.kind==='C'&&w.date>=dateBack(2));
 if(planned==='C')return lightRecent?{session:null,reason:'You already did a light session recently. Rest today.'}:{session:'C',reason:latest?.date===dateBack(1)?'You lifted yesterday, so today is light.':'A lighter day between full-body sessions.'};
 if(latest?.date===dateBack(1)||hard.length>=2){
  const reason=latest?.date===dateBack(1)?'You lifted yesterday.':'You’ve already lifted twice in the last seven days.';
  return lightRecent?{session:null,reason:reason+' Rest today.'}:{session:'C',reason:reason+' Today is light.'};
 }
 const session=latest?(latest.kind==='A'?'B':'A'):planned;
 return {session,reason:latest?'You last did Full Body '+latest.kind+'. Today switches to '+session+'.':'Start with the full-body workout on your plan.'};
}
const sessionName=k=>k==='C'?'Light session C':'Full body '+k;
const nextFull=work=>[...work].filter(w=>w.kind!=='C').sort((a,b)=>b.date.localeCompare(a.date))[0]?.kind==='A'?'B':'A';
const macro=(p,f,c)=>4*p+9*f+4*c;
const iso=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const validDate=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x+'T00:00:00Z').toISOString().slice(0,10)===x;
const val=(x,max,min=0)=>typeof x==='number'&&Number.isFinite(x)&&x>=min&&x<=max;
const num=x=>x===''?null:Number(x);
const validSet=s=>s&&val(s.load,1000)&&val(s.reps,100,1)&&Number.isInteger(s.reps);
const oldExercises={A:{'lateral-raise':'Machine lateral raise'},B:{'incline-press':'Incline machine chest press'},C:{}};
const bookletPages={'leg-press':'32, 66','chest-press':'5, 47','lat-pulldown':'7, 46','leg-curl':'32, 66','shoulder-press':'9, 46','leg-extension':'32, 66',row:'7, 47','calf-press':'32, 66','ab-crunch':'28','reverse-fly':'9, 47',cardio:'16, 28'};
guides['shoulder-press']=['Set the seat so the handles start near shoulder height. Plant both feet and keep your hips and back on the pad. Start with wrists straight and elbows slightly forward of your torso.','Press up smoothly without arching your lower back. Lower slowly until the handles return to shoulder height, or stop sooner if that feels more comfortable.'];
photos['shoulder-press']=['https://upload.wikimedia.org/wikipedia/commons/1/1f/ShoulderPressMachineExercise.JPG','https://commons.wikimedia.org/wiki/File:ShoulderPressMachineExercise.JPG','George Stepanek · CC BY-SA 3.0','Machine shoulder press: start and finish','by-sa/3.0'];
const nutrition=['cal','protein','fat','carbs','weight'];
const fieldBounds={cal:[9999],protein:[500],fat:[500],carbs:[999],weight:[400,25]};
function clean(o){
 if(!o||o.version!==1||!Array.isArray(o.work)||!Array.isArray(o.food)||o.work.length>10000||o.food.length>10000)throw Error('Invalid backup.');
 const work=o.work.map(x=>{
  if(!x||typeof x.id!=='string'||x.id.length>100||!Object.hasOwn(plans,x.kind)||!validDate(x.date)||!Array.isArray(x.entries)||(!x.entries.length&&x.completed!==true)||x.entries.length>5)throw Error('Invalid workout.');
  return{id:x.id,kind:x.kind,date:x.date,...(x.completed===true?{completed:true}:{}),note:typeof x.note==='string'?x.note.slice(0,400):'',entries:x.entries.map(e=>{
   if(!e||!(plans[x.kind].some(z=>z[0]===e.key)||Object.hasOwn(oldExercises[x.kind],e.key))||!Array.isArray(e.sets)||!e.sets.length||e.sets.length>2||!e.sets.every(validSet))throw Error('Invalid set.');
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
if(typeof module!=='undefined') module.exports={plans,macro,validDate,validSet,clean,merge,weekAverage,nextFull,guides,loadAdvice,recommend};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id), key='offshift-training-v1:'+location.pathname.replace(/index\.html$/,'').replace(/\/$/,'');
 let state={version:1,work:[],food:[]},readable=true;
 try{const old=localStorage.getItem(key);if(old)state=clean(JSON.parse(old));}catch{readable=false;$('workstatus').textContent='Browser data could not be read. New saves will not overwrite it.';}
 function save(next){if(!readable)throw Error('Existing browser data could not be opened. Nothing overwritten.');try{localStorage.setItem(key,JSON.stringify(next));}catch{throw Error('Browser storage is unavailable. Nothing saved.');}state=next;}
 const byDate=(a,b)=>b.date.localeCompare(a.date);
 const name=k=>Object.values(plans).flat().find(e=>e[0]===k)?.[1]??oldExercises.A[k]??oldExercises.B[k]??k;
 
 function el(tag,text){const e=document.createElement(tag);if(text!=null)e.textContent=text;return e;}

 function photo(id,thumbnail=false){
  const entry=photos[id], f=el('figure');
  const [url,source,credit,alt,license]=entry;
  f.className=thumbnail?'thumb':'exercise-photo';
  const link=el('a',url?'Photo source':alt);link.href=source;link.target='_blank';link.rel='noopener noreferrer';
  if(url){
   const img=el('img');img.alt=alt;img.src=url;img.loading=thumbnail?'eager':'lazy';img.decoding='async';img.referrerPolicy='no-referrer';
   img.className=id==='lat-pulldown'||id==='leg-curl'||id==='leg-extension'?'reference-plate':'';
   img.addEventListener('error',()=>{img.hidden=true;f.classList.add('photo-unavailable');});
   f.append(img);
  }
  if(!thumbnail){
   const caption=el('figcaption',alt+' · '+credit+' · ');caption.append(link);
   if(license){const l=el('a',' · License');l.href='https://creativecommons.org/'+(license.startsWith('publicdomain')?'':'licenses/')+license+'/';l.target='_blank';l.rel='noopener noreferrer';caption.append(l);}
   if(id==='chest-press'){const site=el('a',' · PTPioneer');site.href='https://www.ptpioneer.com/';site.target='_blank';site.rel='noopener noreferrer';caption.append(site);}
   f.append(caption);
  }
  return f;
 }
 function labeled(parent,key,value){const p=el('p');p.append(el('strong',key+' '),document.createTextNode(value));parent.append(p);}
 function coachCard(f,id,title){
   f.append(photo(id));
   labeled(f,'Set up:',guides[id][0]);labeled(f,'Do the rep:',guides[id][1]);
   if(bookletPages[id]){const ref=el('p','Fit Pace booklet · PDF pages '+bookletPages[id]);ref.className='hint';f.append(ref);}
 }
 let recoveryOnly=false;
 function draw(){
  const k=$('workout').value;
  const cards=(recoveryOnly?[]:plans[k]).map(([id,title,reps,cue])=>{
   const f=el('fieldset');f.append(el('legend',title+' · 2 × '+reps));coachCard(f,id,title);const hint=el('p',cue);hint.className='hint';f.append(hint);
   const last=[...state.work].sort(byDate).flatMap(w=>w.entries.filter(e=>e.key===id).map(e=>[w.date,e.sets]))[0];
   if(last){const p=el('p','Last: '+last[1].map(s=>s.load+' kg × '+s.reps).join(' / ')+' ('+last[0]+')');p.className='hint';f.append(p);}
   labeled(f,'Recommended load:',loadAdvice(k,reps,last?.[1]));
   const inputDetails=el('details');inputDetails.append(el('summary','Log weights and reps (optional)'));
   for(let i=1;i<=2;i++){
    const row=el('div');row.className='setrow';row.append(el('span','Set '+i));
    for(const [suffix,label,min,max,step] of [['kg','Load (kg)',0,1000,.25],['reps','Reps',1,100,1]]){
     const l=el('label',label), input=el('input');input.type='number';input.min=min;input.max=max;input.step=step;input.id=id+'-'+i+'-'+suffix;input.inputMode=suffix==='kg'?'decimal':'numeric';input.placeholder=i===1&&last?String(suffix==='kg'?last[1][0].load:last[1][0].reps):'–';input.setAttribute('aria-label',title+', set '+i+', '+label);l.append(input);row.append(l);
    } inputDetails.append(row);
   }f.append(inputDetails);return f;
  });
  if(k==='C'){
   const cardio=el('fieldset');cardio.append(el('legend',recoveryOnly?'Easy walk or bike · 10–20 min':'Easy cardio · 15–25 min'));if(recoveryOnly){cardio.append(photo('cardio'));labeled(cardio,'Keep it easy:','Walk or pedal at a pace where you can speak in full sentences. Skip it if you’re too tired.');}else coachCard(cardio,'cardio','Treadmill walk');cards.unshift(cardio);
  }
  $('exs').replaceChildren(...cards);
 }
 const scheduleKey=key+':schedule';
 const SA='Asia/Riyadh';
 const saDate=()=>{const pa=new Intl.DateTimeFormat('en-CA',{timeZone:SA,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const o=Object.fromEntries(pa.map(p=>[p.type,p.value]));return o.year+'-'+o.month+'-'+o.day;};
 const addDay=(date,n)=>{const d=new Date(date+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
 const scheduleDays=str=>{
  const [version,date,shifts,workouts]=String(str).split('.');
  if(version!=='v1'||!validDate(date)||!/^[ONDR]{1,120}$/.test(shifts??'')||!/^[-ABC]{1,120}$/.test(workouts??'')||shifts.length!==workouts.length) return [];
  if([...workouts].some((x,i)=>x!=='-'&&shifts[i]!=='O'))return [];
  return [...shifts].map((shift,i)=>({date:addDay(date,i),shift,session:workouts[i]}));
 };
 const publishedRoster="v1.2026-12-03.OOOONNNNOOOONNNNOOOONNNNOOOOD.---A-----BCA-----BCA-----BCA-";
 let roster=scheduleDays(publishedRoster);
 try{
   const params=new URLSearchParams(location.hash.slice(1)), setup=params.get('setup'), supplied=params.get('welcome');
   if(setup||supplied)historyReplace();
   const welcomeKey=key+':welcome';
   const validWelcome=x=>typeof x==='string'&&x.length<=48&&/^[\p{L}\p{M} .'-]+$/u.test(x);
   let greeting='';
   if(validWelcome(supplied)){greeting=supplied.trim();try{localStorage.setItem(welcomeKey,greeting);}catch{}}
   else {try{greeting=localStorage.getItem(welcomeKey)||'';}catch{}}
   if(validWelcome(greeting))$('home-title').textContent='Welcome, '+greeting+'.';
   if(setup){
    if(scheduleDays(setup).length){
     roster=scheduleDays(setup);
     try{localStorage.setItem(scheduleKey,setup);}catch{}
    }
   }else {const saved=scheduleDays(localStorage.getItem(scheduleKey)??'');if(saved.length&&saved.at(-1).date>roster.at(-1).date)roster=saved;}
 }catch{}
 function historyReplace(){globalThis.history.replaceState(null,'',location.pathname+location.search);}
 const pretty=date=>new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'}).format(new Date(date+'T00:00:00Z'));
 const shifts={O:'Off',N:'Night shift · 7 p.m.–7 a.m.',D:'Day shift · 7 a.m.–7 p.m.',R:'Shift'};
 const decisionsKey=scheduleKey+':decisions';
 let choices={};
 try{choices=JSON.parse(localStorage.getItem(decisionsKey)||'{}')||{};}catch{}
 const named=(d)=>sessionName(d.session)+' · '+pretty(d.date)+', 5 p.m. Saudi time';
 const isRecovery=d=>d.shift==='O'&&roster.find(p=>p.date===addDay(d.date,-1))?.shift==='N';
 function effective(){
  const today=saDate(), taken=new Set(), out=[];
  const scheduled=roster.filter(d=>d.session!=='-');
  const completions=[...state.work].filter(w=>roster.some(d=>d.date===w.date)).sort((a,b)=>a.date.localeCompare(b.date));
  for(const original of scheduled){
   const hit=completions.find(w=>w.kind===original.session&&w.date>=addDay(original.date,-4)&&!taken.has(w.date));
   if(hit){taken.add(hit.date);continue;}
   const day=roster.find(d=>d.date>=today&&d.date>=original.date&&d.shift==='O'&&!isRecovery(d)&&choices[d.date]!=='no'&&!taken.has(d.date)&&!completions.some(w=>w.date===d.date));
   if(day){taken.add(day.date);out.push({...day,session:original.session,original:original.date});}
  }
  return out.sort((a,b)=>a.date.localeCompare(b.date));
 }
 function saveChoice(date,answer){
   choices={...choices,[date]:answer};try{localStorage.setItem(decisionsKey,JSON.stringify(choices));}catch{}
 }
 function btn(title,fn){const b=el('button',title);b.type='button';b.addEventListener('click',fn);return b;}
 function schedule(){
  const list=$('schedule-list');list.replaceChildren();
  if(!roster.length){list.append(el('p','No roster is available for these dates.'));return;}
  const today=saDate(), upcoming=roster.filter(d=>d.date>=today), basePlan=effective();
  const plan=basePlan.flatMap(d=>{if(d.date!==today)return [d];const pick=recommend(d.session,state.work,today);return pick?.session?[{...d,session:pick.session}]:[];}), next=plan[0];
  if(!upcoming.length){list.append(el('p','This roster has ended. Use the next roster to plan more sessions.'));return;}
  if(next){
   const callout=el('div');callout.className='next-plan';
   callout.append(el('p','NEXT WORKOUT'),el('h3',named(next)));
   if(next.original<next.date)callout.append(el('p','Moved from '+pretty(next.original)+' to an eligible day off.'));
   const actions=el('div');actions.className='buttons';
   const yes=btn(choices[next.date]==='yes'?'✓ Confirmed':'Yes, I’ll train',()=>{saveChoice(next.date,'yes');schedule();});yes.className='primary';
   const no=btn('Not this day',()=>{saveChoice(next.date,'no');schedule();});
   actions.append(yes,no);callout.append(actions);list.append(callout);
  }else list.append(el('p','No workouts fit the remaining days on this roster.'));
  const skipped=upcoming.filter(d=>choices[d.date]==='no');
  if(skipped.length){const last=skipped.at(-1);list.append(btn('Undo skip for '+pretty(last.date),()=>{saveChoice(last.date,'');schedule();}));}
  const agenda=el('details');agenda.open=true;agenda.append(el('summary','Upcoming days'));
  for(const d of upcoming){
   const line=el('div');line.className='schedule-row';
   const assigned=plan.find(p=>p.date===d.date);
   const off=isRecovery(d)?'Off after 7 a.m. · recover first':shifts[d.shift];
   line.append(el('strong',pretty(d.date)+(d.date===today?' · Today':'')),el('span',assigned?off+' · '+sessionName(assigned.session)+', 5 p.m.':off+(choices[d.date]==='no'?' · Gym deferred':'')));agenda.append(line);
  }list.append(agenda);
 }
 const sectionKeys=['home','schedule','train','food','history'];
 function show(which){
   for(const k of sectionKeys)$(k).hidden=k!==which;
   for(const b of document.querySelectorAll('nav button')){if(b.dataset.panel===which)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');}
   if(which==='schedule')schedule();
   if(which==='history')history();
   if(which==='food'){if($('fooddate').value!==saDate())$('fooddate').value=saDate();setFoodMode(false);loadFood();}
   if(which==='train')startTraining();
   document.body.classList.toggle('on-home',which==='home');window.scrollTo(0,0);
 }
 function lineup(kind,label,easy=false){
  const p=$('training-plan');p.hidden=!kind;
  $('training-lineup').replaceChildren();
  if(!kind)return;
  $('training-label').textContent=label;
  $('training-session').textContent=easy?'Easy recovery session':sessionName(kind);
  if(easy){$('training-lineup').append(el('li','Easy walk or bike · 10–20 min'));return;}
  if(kind==='C')$('training-lineup').append(el('li','Easy cardio · 15–25 min'));
  for(const [,exercise,reps] of plans[kind]){
   const li=el('li');li.append(el('span',exercise),el('strong','2 × '+reps));$('training-lineup').append(li);
  }
 }
 function startTraining(){
  const day=saDate(), shift=roster.find(x=>x.date===day), plan=effective(), info=$('training-today');
  const planned=plan.find(x=>x.date===day), nextDay=plan.find(x=>x.date>day);
  const previously=state.work.some(w=>w.date===day);
  if(previously){
   $('workform').hidden=true;
   $('training-heading').textContent='Workout complete';
   info.textContent='Today’s workout is logged. Your next recommendation reflects what you trained.';
   lineup(nextDay?.session,nextDay?'NEXT · '+pretty(nextDay.date)+' · 5 P.M. SAUDI TIME':'');
   return;
  }
  const candidate=planned?.session??nextDay?.session??nextFull(state.work);
  const decision=recommend(candidate,state.work,day);
  const afterNights=!!shift&&isRecovery(shift);
  recoveryOnly=afterNights||!decision?.session;
  const session=recoveryOnly?'C':decision.session;
  $('workform').hidden=false;
  $('training-heading').textContent='Today’s workout';
  $('workdate').value=day;$('workout').value=session;
  lineup(session,pretty(day)+(planned?' · TRAIN TODAY':' · FLEX SESSION'),recoveryOnly);
  const note=afterNights?'Sleep first after nights. If you still feel like moving, keep it easy today.':recoveryOnly?'You’ve trained recently. If you want to move today, keep it easy.':decision.reason;
  info.textContent=note+(shift&&shift.shift!=='O'?' Fit it around your shift, when you’re off the clock and rested.':'');
  draw();
 }
 const targets={cal:2350,protein:150,carbs:280,fat:70};
 const badges={cal:'🔥 Calories',protein:'💪 Protein',carbs:'🍚 Carbs',fat:'🥑 Fat'};
 function remaining(){
  const data=state.food.find(x=>x.date===$('fooddate').value);
  $('remaining').replaceChildren(...Object.entries(targets).map(([k,total])=>{
   const used=data?.[k]??0,d=el('div');const unit=k==='cal'?' kcal':' g';
   d.append(el('span',k==='cal'?'🔥 Calories left today':badges[k]),el('strong',Math.max(0,total-used).toLocaleString()+unit),el('small',used>total?(used-total).toLocaleString()+unit+' over target':used.toLocaleString()+unit+' logged of '+total.toLocaleString()));return d;
  }));
 }
 function addFood(previous,meal){
   const out={date:meal.date}; for(const k of nutrition){
    const amount=meal[k]; const before=previous?.[k];
    out[k]=k==='weight'?amount??before??null:amount==null?before??null:(before??0)+amount;
   }return out;
 }
 const setEstimate=()=>{
   const [p,f,c]=['protein','fat','carbs'].map(k=>num($(k).value));
   $('estimate').textContent=[p,f,c].every(x=>x!==null)?'Estimated from macros: '+macro(p,f,c).toLocaleString()+' kcal. You can override it with the package label.':'';
 };
 function loadFood(){for(const k of nutrition)$(k).value='';setEstimate();remaining();}
 function setFoodMode(edit){$('food-heading').textContent=edit?'Correct today’s totals':'Add a meal';const b=$('food-save');b.value=edit?'replace':'';b.textContent=edit?'Update totals':'Save meal';$('food-more').open=edit;}
 function history(){
  const avg=weekAverage(state.food);
  $('stats').replaceChildren(...[['Workouts',state.work.length],['Check-ins',state.food.length],['7-day avg weight',avg?avg.mean.toFixed(1)+' kg':'No entries'],['Weigh-ins this week',avg?.count??0]].map(([label,v])=>{let d=el('div');d.append(el('b',v),el('span',label));return d;}));
  const wo=$('worklogs'),fo=$('foodlogs');wo.replaceChildren();fo.replaceChildren();
  if(!state.work.length)wo.append(el('p','No workouts logged yet.'));
  for(const x of [...state.work].sort(byDate)){const d=el('details');d.append(el('summary',x.date+' · '+sessionName(x.kind)));if(!x.entries.length)d.append(el('p','Workout finished; no weights or reps recorded.'));for(const e of x.entries)d.append(el('p',name(e.key)+': '+e.sets.map(s=>s.load+' kg × '+s.reps).join(' / ')));if(x.note)d.append(el('p',x.note));wo.append(d);}
  if(!state.food.length)fo.append(el('p','No check-ins logged yet.'));
  for(const x of [...state.food].sort(byDate)){const d=el('div');d.className='log';const units={cal:' kcal',protein:' g protein',fat:' g fat',carbs:' g carbs',weight:' kg'};d.append(el('b',x.date+' · '),el('span',nutrition.filter(k=>x[k]!=null).map(k=>x[k]+units[k]).join(' · ')));fo.append(d);}
 }
 $('workdate').value=$('fooddate').value=saDate();
 loadFood();history();
 let observedDay=saDate();
 function syncNewDay(){
  const day=saDate();if(day===observedDay)return;observedDay=day;
  $('fooddate').value=day;loadFood();$('foodstatus').textContent='';
  if(!$('schedule').hidden)schedule();
  if(!$('train').hidden)startTraining();
 }
 window.addEventListener('focus',syncNewDay);
 document.addEventListener('visibilitychange',syncNewDay);
 window.setInterval(syncNewDay,1000);
 $('correct-today').addEventListener('click',()=>{show('food');setFoodMode(true);const used=state.food.find(x=>x.date===$('fooddate').value);for(const k of nutrition)$(k).value=used?.[k]??'';});
 $('fooddate').addEventListener('change',loadFood);
 ['protein','fat','carbs'].forEach(k=>$(k).addEventListener('input',setEstimate));
 document.querySelectorAll('[data-panel]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.panel)));
 $('workform').addEventListener('submit',event=>{
  event.preventDefault();const status=$('workstatus');try{
   const kind=$('workout').value,date=$('workdate').value,entries=[];
   for(const [k,title] of plans[kind]){
    let sets=[];for(let i=1;i<=2;i++){const load=num($(k+'-'+i+'-kg').value),reps=num($(k+'-'+i+'-reps').value);if(load===null&&reps===null)continue;if(!validSet({load,reps}))throw Error('Enter both load and reps for '+title+', set '+i+'.');sets.push({load,reps});}if(sets.length)entries.push({key:k,sets});
   }
   if(!validDate(date)||!Object.hasOwn(plans,kind))throw Error('No scheduled workout to finish.');
   const id=globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36).slice(2);
   save({...state,work:[{id,kind,date,completed:true,note:$('note').value,entries},...state.work]});$('note').value='';history();startTraining();status.textContent='Saved '+sessionName(kind)+' for '+date+'.';
  }catch(e){status.textContent=e.message;}
 });
 $('foodform').addEventListener('submit',event=>{
  event.preventDefault();const status=$('foodstatus');try{
   if($('fooddate').value!==saDate()){syncNewDay();throw Error('A new day started. Re-enter your meal to log it today.');}
   let x={date:$('fooddate').value};for(const k of nutrition)x[k]=num($(k).value);
   if(x.cal===null&&['protein','fat','carbs'].every(k=>x[k]!==null))x.cal=macro(x.protein,x.fat,x.carbs);
   if(!validDate(x.date)||!nutrition.some(k=>x[k]!==null))throw Error('Add a date and at least one number.');
   const previous=state.food.find(r=>r.date===x.date);const corrected={...x};for(const k of nutrition)if(x[k]===null)corrected[k]=previous?.[k]??null;const combined=event.submitter?.value==='replace'?corrected:addFood(previous,x);save(merge(state,clean({version:1,work:[],food:[combined]})));loadFood();history();status.textContent=event.submitter?.value==='replace'?'Daily totals updated.':'Meal saved.';if(event.submitter?.value==='replace')setFoodMode(false);
  }catch(e){status.textContent=e.message;}
 });
 $('export').addEventListener('click',()=>{
   const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));const a=el('a');a.href=url;a.download='offshift-backup-'+iso()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);$('backupstatus').textContent='Backup exported.';
 });
 $('import').addEventListener('change',async event=>{
  const f=event.target.files[0];if(!f)return;try{if(f.size>4000000)throw Error('Backup exceeds 4 MB.');const loaded=clean(JSON.parse(await f.text()));save(merge(state,loaded));loadFood();history();$('backupstatus').textContent='Imported '+loaded.work.length+' workouts and '+loaded.food.length+' check-ins.';}catch(e){$('backupstatus').textContent='Import failed: '+e.message;}event.target.value='';
 });
}
