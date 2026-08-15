const DB_NAME = "WorkoutGuideDB";
const DB_VERSION = 1;
const STORE = "state";

const equipmentOptions = [
  "Squat Rack","Adjustable Bench","Barbell","Dumbbells","EZ Bar","Pull-up Bar",
  "High Cable","Low Cable","Resistance Bands","Leg Extension","Leg Curl","Treadmill"
];

const exerciseLibrary = [
  {name:"Barbell Bench Press",workout:"A",primary:"Chest",secondary:["Triceps","Shoulders"],equipment:["Squat Rack","Adjustable Bench","Barbell"],type:"compound",reps:[6,10],maxKey:"Barbell Bench Press"},
  {name:"Incline Dumbbell Press",workout:"A",primary:"Chest",secondary:["Triceps","Shoulders"],equipment:["Adjustable Bench","Dumbbells"],type:"compound",reps:[8,12]},
  {name:"Standing Barbell Overhead Press",workout:"A",primary:"Shoulders",secondary:["Triceps"],equipment:["Squat Rack","Barbell"],type:"compound",reps:[6,10],maxKey:"Standing Barbell Overhead Press"},
  {name:"Seated Dumbbell Shoulder Press",workout:"A",primary:"Shoulders",secondary:["Triceps"],equipment:["Adjustable Bench","Dumbbells"],type:"compound",reps:[8,12]},
  {name:"Dumbbell Lateral Raise",workout:"A",primary:"Shoulders",secondary:[],equipment:["Dumbbells"],type:"accessory",reps:[10,15]},
  {name:"Cable Triceps Pressdown",workout:"A",primary:"Triceps",secondary:[],equipment:["High Cable"],type:"accessory",reps:[10,15]},
  {name:"Overhead Cable Triceps Extension",workout:"A",primary:"Triceps",secondary:[],equipment:["High Cable"],type:"accessory",reps:[10,15]},
  {name:"Push-ups",workout:"A",primary:"Chest",secondary:["Triceps","Shoulders"],equipment:[],type:"accessory",reps:[10,20]},

  {name:"Back Squat",workout:"B",primary:"Quads",secondary:["Glutes","Hamstrings"],equipment:["Squat Rack","Barbell"],type:"compound",reps:[5,8],maxKey:"Back Squat"},
  {name:"Romanian Deadlift",workout:"B",primary:"Hamstrings",secondary:["Glutes"],equipment:["Barbell"],type:"compound",reps:[6,10],maxKey:"Romanian Deadlift"},
  {name:"Dumbbell Reverse Lunge",workout:"B",primary:"Quads",secondary:["Glutes"],equipment:["Dumbbells"],type:"compound",reps:[8,12]},
  {name:"Bulgarian Split Squat",workout:"B",primary:"Quads",secondary:["Glutes"],equipment:["Adjustable Bench","Dumbbells"],type:"compound",reps:[8,12]},
  {name:"Leg Extension",workout:"B",primary:"Quads",secondary:[],equipment:["Leg Extension"],type:"accessory",reps:[10,15]},
  {name:"Leg Curl",workout:"B",primary:"Hamstrings",secondary:[],equipment:["Leg Curl"],type:"accessory",reps:[10,15]},
  {name:"Standing Calf Raise",workout:"B",primary:"Calves",secondary:[],equipment:["Dumbbells"],type:"accessory",reps:[12,20]},
  {name:"Plank",workout:"B",primary:"Core",secondary:[],equipment:[],type:"accessory",reps:[30,60],repUnit:"sec"},

  {name:"Pull-ups",workout:"C",primary:"Back",secondary:["Biceps"],equipment:["Pull-up Bar"],type:"compound",reps:[5,10]},
  {name:"Lat Pulldown",workout:"C",primary:"Back",secondary:["Biceps"],equipment:["High Cable"],type:"compound",reps:[8,12]},
  {name:"Seated Cable Row",workout:"C",primary:"Back",secondary:["Biceps"],equipment:["Low Cable"],type:"compound",reps:[8,12]},
  {name:"One-arm Dumbbell Row",workout:"C",primary:"Back",secondary:["Biceps"],equipment:["Dumbbells","Adjustable Bench"],type:"compound",reps:[8,12]},
  {name:"Band Face Pull",workout:"C",primary:"Shoulders",secondary:["Back"],equipment:["Resistance Bands"],type:"accessory",reps:[12,20]},
  {name:"EZ-Bar Curl",workout:"C",primary:"Biceps",secondary:[],equipment:["EZ Bar"],type:"accessory",reps:[8,12]},
  {name:"Dumbbell Hammer Curl",workout:"C",primary:"Biceps",secondary:[],equipment:["Dumbbells"],type:"accessory",reps:[10,15]},

  {name:"Front Squat",workout:"D",primary:"Quads",secondary:["Glutes","Core"],equipment:["Squat Rack","Barbell"],type:"compound",reps:[6,10]},
  {name:"Goblet Squat",workout:"D",primary:"Quads",secondary:["Glutes","Core"],equipment:["Dumbbells"],type:"compound",reps:[8,12]},
  {name:"Dumbbell Bench Press",workout:"D",primary:"Chest",secondary:["Triceps","Shoulders"],equipment:["Adjustable Bench","Dumbbells"],type:"compound",reps:[8,12]},
  {name:"Barbell Row",workout:"D",primary:"Back",secondary:["Biceps"],equipment:["Barbell"],type:"compound",reps:[6,10],maxKey:"Barbell Row"},
  {name:"Romanian Deadlift",workout:"D",primary:"Hamstrings",secondary:["Glutes"],equipment:["Barbell"],type:"compound",reps:[6,10],maxKey:"Romanian Deadlift"},
  {name:"Cable Row",workout:"D",primary:"Back",secondary:["Biceps"],equipment:["Low Cable"],type:"compound",reps:[8,12]},
  {name:"Dumbbell Shoulder Press",workout:"D",primary:"Shoulders",secondary:["Triceps"],equipment:["Dumbbells"],type:"accessory",reps:[8,12]},
  {name:"EZ-Bar Curl",workout:"D",primary:"Biceps",secondary:[],equipment:["EZ Bar"],type:"accessory",reps:[8,12]},
  {name:"Cable Triceps Pressdown",workout:"D",primary:"Triceps",secondary:[],equipment:["High Cable"],type:"accessory",reps:[10,15]},
  {name:"Plank",workout:"D",primary:"Core",secondary:[],equipment:[],type:"accessory",reps:[30,60],repUnit:"sec"},
  {name:"Incline Treadmill Walk",workout:"D",primary:"Cardio",secondary:[],equipment:["Treadmill"],type:"cardio",reps:[10,15],repUnit:"min"}
];

const oneRepMaxExercises = [
  "Barbell Bench Press","Back Squat","Standing Barbell Overhead Press",
  "Romanian Deadlift","Barbell Row"
];

const workoutMeta = {
  A:{name:"Push",focus:"Chest · Shoulders · Triceps"},
  B:{name:"Lower",focus:"Quads · Hamstrings · Glutes · Core"},
  C:{name:"Pull",focus:"Back · Rear Shoulders · Biceps"},
  D:{name:"Full Body",focus:"Balanced training · Catch-up volume"}
};

const defaultState = {
  nextWorkout:"A",
  duration:45,
  goal:"general",
  goalWeight:195,
  equipment:Object.fromEntries(equipmentOptions.map(e=>[e,true])),
  oneRepMaxes:{},
  keepAwake:true,
  compoundRest:90,
  accessoryRest:60,
  history:[],
  weights:[],
  currentWorkout:null
};

let db, state, deferredPrompt=null;
let wakeLock=null;
let restInterval=null;
let restEndsAt=null;
let restContext="";

function openDB(){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open(DB_NAME,DB_VERSION);
    req.onupgradeneeded=e=>{
      const d=e.target.result;
      if(!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE);
    };
    req.onsuccess=e=>{db=e.target.result;resolve(db)};
    req.onerror=e=>reject(e.target.error);
  });
}
function idbGet(key){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,"readonly");
    const req=tx.objectStore(STORE).get(key);
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
}
function idbSet(key,val){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,"readwrite");
    tx.objectStore(STORE).put(val,key);
    tx.oncomplete=resolve;
    tx.onerror=()=>reject(tx.error);
  });
}
async function save(){await idbSet("appState",state)}

function available(ex){
  return (ex.equipment||[]).every(eq=>state.equipment[eq]!==false);
}
function targetExerciseCount(minutes){
  return minutes===30?4:minutes===60?7:6;
}
function roundToPlateFriendly(n){
  return Math.max(0,Math.round(n/5)*5);
}
function weeklySetCounts(){
  const cutoff=Date.now()-7*24*60*60*1000;
  const counts={};
  for(const w of state.history){
    if(new Date(w.date).getTime()<cutoff) continue;
    for(const ex of w.exercises||[]){
      const completed=(ex.sets||[]).filter(s=>s.done).length;
      const lib=exerciseLibrary.find(x=>x.name===ex.name);
      if(!lib) continue;
      counts[lib.primary]=(counts[lib.primary]||0)+completed;
      (lib.secondary||[]).forEach(m=>counts[m]=(counts[m]||0)+Math.round(completed*.5));
    }
  }
  return counts;
}
function lastExercisePerformance(name){
  for(const w of [...state.history].reverse()){
    const ex=(w.exercises||[]).find(e=>e.name===name);
    if(ex) return ex;
  }
  return null;
}
function suggestedLoadAndReps(ex){
  if((ex.repUnit||"reps")!=="reps"){
    return {weight:"",reps:ex.reps[0]};
  }

  const prev=lastExercisePerformance(ex.name);
  if(prev){
    const done=(prev.sets||[]).filter(s=>s.done && Number(s.reps)>0);
    if(done.length){
      const weighted=done.filter(s=>Number(s.weight)>0);
      const reps=done.map(s=>Number(s.reps));
      const avgReps=Math.round(reps.reduce((a,b)=>a+b,0)/reps.length);
      if(weighted.length){
        const baseWeight=Number(weighted[0].weight);
        const same=weighted.every(s=>Number(s.weight)===baseWeight);
        if(same && reps.every(r=>r>=ex.reps[1])){
          const inc=baseWeight>=100?5:2.5;
          return {weight:baseWeight+inc,reps:ex.reps[0]};
        }
        return {weight:baseWeight,reps:Math.max(ex.reps[0],Math.min(ex.reps[1],avgReps))};
      }
      return {weight:"",reps:Math.max(ex.reps[0],Math.min(ex.reps[1],avgReps))};
    }
  }

  if(ex.maxKey && Number(state.oneRepMaxes?.[ex.maxKey])>0){
    const max=Number(state.oneRepMaxes[ex.maxKey]);
    const target=Math.round((ex.reps[0]+ex.reps[1])/2);
    let pct=.70;
    if(target<=6) pct=.80;
    else if(target<=8) pct=.75;
    else if(target<=10) pct=.70;
    else pct=.65;
    return {weight:roundToPlateFriendly(max*pct),reps:target};
  }

  return {weight:"",reps:Math.round((ex.reps[0]+ex.reps[1])/2)};
}
function weightSuggestion(ex){
  const suggestion=suggestedLoadAndReps(ex);
  const prev=lastExercisePerformance(ex.name);
  if(prev && suggestion.weight) return `Auto-filled from recent performance: ${suggestion.weight} lb × ${suggestion.reps}.`;
  if(ex.maxKey && Number(state.oneRepMaxes?.[ex.maxKey])>0 && suggestion.weight){
    return `Estimated from your ${state.oneRepMaxes[ex.maxKey]} lb 1RM: ${suggestion.weight} lb × ${suggestion.reps}.`;
  }
  if((ex.repUnit||"reps")!=="reps") return `Suggested target: ${suggestion.reps} ${ex.repUnit}.`;
  return `Target reps are prefilled. Enter set 1 weight and it will copy to remaining sets.`;
}
function makeSetRows(ex,sets){
  const sug=suggestedLoadAndReps(ex);
  return Array.from({length:sets},()=>({
    weight:sug.weight,
    reps:sug.reps,
    done:false,
    editedWeight:false,
    editedReps:false,
    autofilled:true
  }));
}
function assignSupersets(exercises){
  exercises.forEach(e=>{e.supersetGroup=null;e.supersetPosition=null});
  const accessories=exercises
    .map((e,i)=>({e,i}))
    .filter(x=>x.e.type==="accessory" && x.e.primary!=="Core");

  let groupIndex=0;
  for(let i=0;i+1<accessories.length;i+=2){
    const a=accessories[i], b=accessories[i+1];
    // Avoid pairing two exercises for the exact same primary muscle when possible.
    if(a.e.primary===b.e.primary && accessories[i+2]){
      const temp=accessories[i+1];
      accessories[i+1]=accessories[i+2];
      accessories[i+2]=temp;
    }
    const first=accessories[i], second=accessories[i+1];
    if(!second) break;
    const letter=String.fromCharCode(65+groupIndex++);
    first.e.supersetGroup=letter; first.e.supersetPosition=1;
    second.e.supersetGroup=letter; second.e.supersetPosition=2;
  }
}
function restSecondsFor(ex){
  if(ex.supersetGroup) return Number(state.accessoryRest)||60;
  if(ex.type==="compound") return Number(state.compoundRest)||90;
  if(ex.primary==="Core") return 45;
  if(ex.type==="accessory") return Number(state.accessoryRest)||60;
  return 0;
}
function generateWorkout(type=state.nextWorkout){
  const pool=exerciseLibrary.filter(e=>e.workout===type && available(e));
  const count=targetExerciseCount(state.duration);
  const weekly=weeklySetCounts();

  const scored=pool.map(ex=>{
    let score=0;
    if(ex.type==="compound") score+=8;
    score-=(weekly[ex.primary]||0)*.25;
    if(lastExercisePerformance(ex.name)) score+=1;
    score+=Math.random()*2;
    return {...ex,score};
  }).sort((a,b)=>b.score-a.score);

  const selected=[];
  const primarySeen=new Set();
  for(const ex of scored){
    if(selected.length>=count) break;
    if(ex.type==="compound"&&!primarySeen.has(ex.primary)){
      selected.push(ex);primarySeen.add(ex.primary);
    }
  }
  for(const ex of scored){
    if(selected.length>=count) break;
    if(!selected.find(s=>s.name===ex.name)) selected.push(ex);
  }

  if(type==="D"&&state.duration>=45){
    const cardio=exerciseLibrary.find(x=>x.name==="Incline Treadmill Walk");
    if(cardio&&available(cardio)&&!selected.find(x=>x.name===cardio.name)&&selected.length<count) selected.push(cardio);
  }

  const workoutExercises=selected.map(ex=>{
    const sets=ex.type==="compound"?3:(ex.type==="cardio"?1:2);
    return {
      name:ex.name,primary:ex.primary,type:ex.type,
      reps:ex.reps,repUnit:ex.repUnit||"reps",
      sets:makeSetRows(ex,sets),
      supersetGroup:null,supersetPosition:null
    };
  });

  assignSupersets(workoutExercises);

  state.currentWorkout={
    id:crypto.randomUUID(),
    type,
    date:new Date().toISOString(),
    duration:state.duration,
    exercises:workoutExercises
  };
  save();
  renderAll();
  requestWorkoutWakeLock();
}
function nextType(type){return ({A:"B",B:"C",C:"D",D:"A"})[type]||"A"}

async function requestWorkoutWakeLock(){
  if(!state?.currentWorkout||!state.keepAwake) return updateAwakeStatus();
  if(!("wakeLock" in navigator)) return updateAwakeStatus("unsupported");
  try{
    if(!wakeLock || wakeLock.released){
      wakeLock=await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release",()=>updateAwakeStatus());
    }
  }catch(err){
    console.warn("Wake lock unavailable:",err);
  }
  updateAwakeStatus();
}
async function releaseWakeLock(){
  try{
    if(wakeLock&&!wakeLock.released) await wakeLock.release();
  }catch{}
  wakeLock=null;
  updateAwakeStatus();
}
function updateAwakeStatus(force){
  const el=document.getElementById("awakeStatus");
  if(!el) return;
  el.classList.remove("unsupported");
  if(!state?.currentWorkout){
    el.textContent="";
    return;
  }
  if(!state.keepAwake){
    el.textContent="Screen awake: off";
    el.classList.add("unsupported");
  }else if(force==="unsupported"||!("wakeLock" in navigator)){
    el.textContent="Wake lock unavailable";
    el.classList.add("unsupported");
  }else if(wakeLock&&!wakeLock.released){
    el.textContent="Screen awake ✓";
  }else{
    el.textContent="Screen awake requested";
  }
}
document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState==="visible"&&state?.currentWorkout&&state.keepAwake){
    requestWorkoutWakeLock();
  }
});

function formatTime(seconds){
  const s=Math.max(0,Math.ceil(seconds));
  return `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
}
function renderRestTimer(){
  const box=document.getElementById("restTimer");
  const time=document.getElementById("restTime");
  const hint=document.getElementById("restHint");
  if(!box||!restEndsAt){
    box?.classList.add("hidden");
    document.body.classList.remove("timer-active");
    return;
  }
  const remaining=Math.max(0,Math.ceil((restEndsAt-Date.now())/1000));
  box.classList.remove("hidden");
  document.body.classList.add("timer-active");
  time.textContent=formatTime(remaining);
  hint.textContent=restContext;
  if(remaining<=0) finishRestTimer();
}
function startRestTimer(seconds,context=""){
  if(!seconds) return;
  clearInterval(restInterval);
  restEndsAt=Date.now()+seconds*1000;
  restContext=context;
  renderRestTimer();
  restInterval=setInterval(renderRestTimer,250);
}
function adjustRest(delta){
  if(!restEndsAt) return;
  restEndsAt=Math.max(Date.now(),restEndsAt+delta*1000);
  renderRestTimer();
}
function finishRestTimer(){
  clearInterval(restInterval);
  restInterval=null;
  if(restEndsAt){
    try{
      if("vibrate" in navigator) navigator.vibrate([180,90,180]);
      const AudioCtx=window.AudioContext||window.webkitAudioContext;
      if(AudioCtx){
        const ctx=new AudioCtx();
        const osc=ctx.createOscillator();
        const gain=ctx.createGain();
        gain.gain.value=.05;
        osc.connect(gain);gain.connect(ctx.destination);
        osc.frequency.value=660;
        osc.start();osc.stop(ctx.currentTime+.18);
      }
    }catch{}
  }
  restEndsAt=null;
  renderRestTimer();
}
function skipRest(){
  clearInterval(restInterval);
  restInterval=null;
  restEndsAt=null;
  renderRestTimer();
}
function nextSupersetExercise(ex){
  if(!ex.supersetGroup||!state.currentWorkout) return null;
  return state.currentWorkout.exercises.find(x=>x.supersetGroup===ex.supersetGroup&&x.supersetPosition===2);
}
function handleCompletedSet(ex){
  if(!ex) return;
  if(ex.supersetGroup&&ex.supersetPosition===1){
    const partner=nextSupersetExercise(ex);
    skipRest();
    const box=document.getElementById("restTimer");
    if(box){
      box.classList.remove("hidden");
      document.body.classList.add("timer-active");
      document.getElementById("restTime").textContent="NEXT";
      document.getElementById("restHint").textContent=`Superset ${ex.supersetGroup}: ${partner?.name||"next exercise"}`;
      setTimeout(()=>{if(!restEndsAt){box.classList.add("hidden");document.body.classList.remove("timer-active")}},2200);
    }
    return;
  }
  const seconds=restSecondsFor(ex);
  if(seconds) startRestTimer(seconds,ex.supersetGroup?`Superset ${ex.supersetGroup} complete`:`After ${ex.name}`);
}

function renderToday(){
  const meta=workoutMeta[state.nextWorkout];
  document.getElementById("workoutName").textContent=meta.name;
  document.getElementById("workoutFocus").textContent=meta.focus;
  document.querySelectorAll("[data-minutes]").forEach(b=>b.classList.toggle("selected",Number(b.dataset.minutes)===state.duration));

  const status=document.getElementById("workoutStatus");
  status.classList.toggle("hidden",!state.currentWorkout);
  if(state.currentWorkout){
    const groups=[...new Set(state.currentWorkout.exercises.map(e=>e.supersetGroup).filter(Boolean))];
    document.getElementById("supersetStatus").textContent=groups.length?`${groups.length} superset${groups.length>1?"s":""}`:"";
  }
  updateAwakeStatus();

  const list=document.getElementById("workoutList");
  list.innerHTML="";
  if(!state.currentWorkout){
    list.innerHTML=`<div class="card"><p>Choose a workout length and generate today's session.</p></div>`;
    return;
  }

  state.currentWorkout.exercises.forEach((ex,idx)=>{
    const tpl=document.getElementById("exerciseTemplate").content.cloneNode(true);
    const article=tpl.querySelector(".exercise");
    const ss=ex.supersetGroup?`SUPERSET ${ex.supersetGroup}${ex.supersetPosition===1?"1":"2"}`:`EXERCISE ${idx+1}`;
    tpl.querySelector(".exercise-number").textContent=ss;
    tpl.querySelector(".exercise-name").textContent=ex.name;
    tpl.querySelector(".exercise-meta").textContent=`${ex.primary} · ${ex.sets.length} sets · ${ex.reps[0]}–${ex.reps[1]} ${ex.repUnit}`;
    if(ex.supersetGroup){
      article.classList.add("superset-card");
      const badge=document.createElement("div");
      badge.className="superset-badge";
      badge.textContent=`${ex.supersetGroup}${ex.supersetPosition}`;
      tpl.querySelector(".exercise-meta").after(badge);
      const inst=document.createElement("div");
      inst.className="superset-instruction";
      inst.textContent=ex.supersetPosition===1
        ? "Complete this set, then move directly to the paired exercise."
        : `Rest ${state.accessoryRest} sec after completing this set.`;
      badge.after(inst);
    }

    const lib=exerciseLibrary.find(x=>x.name===ex.name);
    tpl.querySelector(".suggestion").textContent=weightSuggestion(lib||ex);
    const sets=tpl.querySelector(".sets");

    ex.sets.forEach((s,si)=>{
      if(s.editedWeight===undefined) s.editedWeight=false;
      if(s.editedReps===undefined) s.editedReps=false;
      const row=document.createElement("div");
      row.className="set-row";
      const repsLabel=ex.repUnit==="reps"?"Reps":ex.repUnit;
      row.innerHTML=`
        <div class="set-label">SET ${si+1}</div>
        <input type="number" inputmode="decimal" step="0.5" placeholder="${ex.repUnit==="reps"?"Weight":"Value"}" value="${s.weight??""}" class="${s.autofilled?"autofilled":""}">
        <input type="number" inputmode="numeric" step="1" placeholder="${repsLabel}" value="${s.reps??""}" class="${s.autofilled?"autofilled":""}">
        <button class="done-btn ${s.done?"done":""}">${s.done?"✓":"○"}</button>`;
      const inputs=row.querySelectorAll("input");

      inputs[0].addEventListener("change",async e=>{
        const old=s.weight;
        s.weight=e.target.value;
        s.editedWeight=true;s.autofilled=false;
        if(si===0){
          ex.sets.slice(1).forEach(other=>{
            if(!other.done&&!other.editedWeight) other.weight=e.target.value;
          });
          renderToday();
        }
        await save();
      });
      inputs[1].addEventListener("change",async e=>{
        s.reps=e.target.value;
        s.editedReps=true;s.autofilled=false;
        if(si===0){
          ex.sets.slice(1).forEach(other=>{
            if(!other.done&&!other.editedReps) other.reps=e.target.value;
          });
          renderToday();
        }
        await save();
      });
      row.querySelector(".done-btn").addEventListener("click",async e=>{
        s.done=!s.done;
        e.target.classList.toggle("done",s.done);
        e.target.textContent=s.done?"✓":"○";
        inputs.forEach(inp=>inp.classList.toggle("completed",s.done));
        await save();
        if(s.done) handleCompletedSet(ex);
      });
      if(s.done) inputs.forEach(inp=>inp.classList.add("completed"));
      sets.appendChild(row);
    });

    tpl.querySelector(".swap-btn").addEventListener("click",()=>swapExercise(idx));
    list.appendChild(tpl);
  });

  const finish=document.createElement("button");
  finish.className="primary";
  finish.style.width="100%";
  finish.style.marginBottom="12px";
  finish.textContent="Finish Workout";
  finish.addEventListener("click",finishWorkout);
  list.appendChild(finish);
}
function swapExercise(index){
  const current=state.currentWorkout.exercises[index];
  const pool=exerciseLibrary.filter(e=>
    e.workout===state.currentWorkout.type&&
    e.primary===current.primary&&available(e)&&
    !state.currentWorkout.exercises.some(x=>x.name===e.name)
  );
  if(!pool.length) return alert("No alternate exercise is available for this slot.");
  const ex=pool[Math.floor(Math.random()*pool.length)];
  const sets=ex.type==="compound"?3:(ex.type==="cardio"?1:2);
  state.currentWorkout.exercises[index]={
    name:ex.name,primary:ex.primary,type:ex.type,reps:ex.reps,repUnit:ex.repUnit||"reps",
    sets:makeSetRows(ex,sets),supersetGroup:null,supersetPosition:null
  };
  assignSupersets(state.currentWorkout.exercises);
  renderToday();save();
}
async function finishWorkout(){
  if(!state.currentWorkout) return;
  const anyDone=state.currentWorkout.exercises.some(e=>e.sets.some(s=>s.done));
  if(!anyDone&&!confirm("No sets are marked complete. Save this workout anyway?")) return;
  state.history.push(JSON.parse(JSON.stringify(state.currentWorkout)));
  state.nextWorkout=nextType(state.currentWorkout.type);
  state.currentWorkout=null;
  skipRest();
  await releaseWakeLock();
  await save();
  renderAll();
  alert("Workout saved. Next session: "+workoutMeta[state.nextWorkout].name);
}
function renderHistory(){
  const el=document.getElementById("historyList");
  el.innerHTML="";
  const items=[...state.history].reverse().slice(0,20);
  if(!items.length){el.innerHTML="<p>No workouts logged yet.</p>";return}
  items.forEach(w=>{
    const div=document.createElement("div");
    div.className="history-item";
    const completeSets=w.exercises.reduce((n,e)=>n+e.sets.filter(s=>s.done).length,0);
    div.innerHTML=`<strong>${workoutMeta[w.type]?.name||w.type}</strong>
      <div class="history-meta">${new Date(w.date).toLocaleDateString()} · ${w.duration} min · ${completeSets} completed sets</div>
      <div class="history-meta">${w.exercises.map(e=>e.name).join(" · ")}</div>`;
    el.appendChild(div);
  });
}
function renderProgress(){
  const counts=weeklySetCounts();
  const targets={
    Chest:[8,12],Back:[10,14],Shoulders:[8,12],Biceps:[6,8],Triceps:[6,8],
    Quads:[8,12],Hamstrings:[8,10],Glutes:[6,10],Calves:[4,8],Core:[4,8]
  };
  const el=document.getElementById("muscleStatus");
  el.innerHTML=`<div class="status-row header"><div>Muscle</div><div>Sets</div><div>Target</div><div>Status</div></div>`;
  Object.entries(targets).forEach(([m,t])=>{
    const c=counts[m]||0;
    const status=c<t[0]?"Due":(c<=t[1]?"Good":"High");
    const cls=status==="Good"?"ok":(status==="Due"?"due":"");
    el.innerHTML+=`<div class="status-row"><div>${m}</div><div>${c}</div><div>${t[0]}–${t[1]}</div><div class="badge ${cls}">${status}</div></div>`;
  });

  const wh=document.getElementById("weightHistory");
  wh.innerHTML="";
  const weights=[...state.weights].reverse().slice(0,12);
  if(!weights.length){wh.innerHTML="<p>No weight entries yet.</p>";return}
  weights.forEach(x=>{
    const d=document.createElement("div");
    d.className="history-item";
    const delta=(Number(x.weight)-Number(state.goalWeight)).toFixed(1);
    d.innerHTML=`<strong>${x.weight} lb</strong><div class="history-meta">${new Date(x.date).toLocaleDateString()} · ${delta>0?"+":""}${delta} from goal</div>`;
    wh.appendChild(d);
  });
}
function renderSettings(){
  document.getElementById("goalSelect").value=state.goal;
  document.getElementById("durationSelect").value=String(state.duration);
  document.getElementById("goalWeightInput").value=state.goalWeight;
  document.getElementById("keepAwakeInput").checked=state.keepAwake!==false;
  document.getElementById("compoundRestSelect").value=String(state.compoundRest||90);
  document.getElementById("accessoryRestSelect").value=String(state.accessoryRest||60);

  const list=document.getElementById("equipmentList");
  list.innerHTML="";
  equipmentOptions.forEach(eq=>{
    const label=document.createElement("label");
    label.className="check-item";
    label.innerHTML=`<input type="checkbox" ${state.equipment[eq]!==false?"checked":""}> <span>${eq}</span>`;
    label.querySelector("input").addEventListener("change",async e=>{
      state.equipment[eq]=e.target.checked;await save();
    });
    list.appendChild(label);
  });

  const maxes=document.getElementById("maxesList");
  maxes.innerHTML="";
  oneRepMaxExercises.forEach(name=>{
    const item=document.createElement("div");
    item.className="max-item";
    item.innerHTML=`<label>${name}<input type="number" inputmode="decimal" step="5" placeholder="Optional lb" value="${state.oneRepMaxes?.[name]||""}"></label>`;
    item.querySelector("input").addEventListener("change",async e=>{
      const v=Number(e.target.value);
      if(v>0) state.oneRepMaxes[name]=v;
      else delete state.oneRepMaxes[name];
      await save();
    });
    maxes.appendChild(item);
  });
}
function renderAll(){renderToday();renderHistory();renderProgress();renderSettings()}

async function init(){
  await openDB();
  const existing=await idbGet("appState");
  state={
    ...structuredClone(defaultState),
    ...(existing||{}),
    equipment:{...defaultState.equipment,...(existing?.equipment||{})},
    oneRepMaxes:{...(existing?.oneRepMaxes||{})}
  };

  // Normalize any in-progress workout created by V1.1.
  if(state.currentWorkout){
    state.currentWorkout.exercises.forEach(ex=>{
      const lib=exerciseLibrary.find(x=>x.name===ex.name);
      ex.type=ex.type||lib?.type||"accessory";
      ex.supersetGroup=ex.supersetGroup??null;
      ex.supersetPosition=ex.supersetPosition??null;
      (ex.sets||[]).forEach(s=>{
        if(s.editedWeight===undefined) s.editedWeight=false;
        if(s.editedReps===undefined) s.editedReps=false;
      });
    });
    if(!state.currentWorkout.exercises.some(e=>e.supersetGroup)) assignSupersets(state.currentWorkout.exercises);
  }

  renderAll();

  document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{
    document.querySelectorAll(".tab,.panel").forEach(x=>x.classList.remove("active"));
    b.classList.add("active");
    document.getElementById(b.dataset.tab).classList.add("active");
  }));

  document.querySelectorAll("[data-minutes]").forEach(b=>b.addEventListener("click",async()=>{
    state.duration=Number(b.dataset.minutes);
    if(state.currentWorkout){
      if(!confirm("Changing workout length will clear the currently generated workout. Continue?")) return;
      state.currentWorkout=null;skipRest();await releaseWakeLock();
    }
    await save();renderAll();
  }));

  document.getElementById("generateBtn").addEventListener("click",()=>{
    if(state.currentWorkout&&!confirm("Generate a new workout and replace the current one?")) return;
    generateWorkout();
  });
  document.getElementById("advanceBtn").addEventListener("click",async()=>{
    if(state.currentWorkout&&!confirm("Skip this workout and clear the generated session?")) return;
    state.nextWorkout=nextType(state.nextWorkout);
    state.currentWorkout=null;skipRest();await releaseWakeLock();await save();renderAll();
  });

  document.getElementById("saveWeightBtn").addEventListener("click",async()=>{
    const v=Number(document.getElementById("weightInput").value);
    if(!v) return;
    state.weights.push({date:new Date().toISOString(),weight:v});
    document.getElementById("weightInput").value="";
    await save();renderAll();
  });

  document.getElementById("goalSelect").addEventListener("change",async e=>{state.goal=e.target.value;await save()});
  document.getElementById("durationSelect").addEventListener("change",async e=>{
    state.duration=Number(e.target.value);
    if(state.currentWorkout){state.currentWorkout=null;skipRest();await releaseWakeLock()}
    await save();renderAll();
  });
  document.getElementById("goalWeightInput").addEventListener("change",async e=>{state.goalWeight=Number(e.target.value)||195;await save();renderAll()});
  document.getElementById("keepAwakeInput").addEventListener("change",async e=>{
    state.keepAwake=e.target.checked;await save();
    if(state.keepAwake) requestWorkoutWakeLock(); else releaseWakeLock();
    renderToday();
  });
  document.getElementById("compoundRestSelect").addEventListener("change",async e=>{state.compoundRest=Number(e.target.value);await save()});
  document.getElementById("accessoryRestSelect").addEventListener("change",async e=>{state.accessoryRest=Number(e.target.value);await save();renderToday()});

  document.getElementById("minusRestBtn").addEventListener("click",()=>adjustRest(-15));
  document.getElementById("plusRestBtn").addEventListener("click",()=>adjustRest(15));
  document.getElementById("skipRestBtn").addEventListener("click",skipRest);

  document.getElementById("exportBtn").addEventListener("click",()=>{
    const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download="workout-guide-backup.json";
    a.click();
    URL.revokeObjectURL(a.href);
  });
  document.getElementById("importInput").addEventListener("change",async e=>{
    const file=e.target.files[0];if(!file)return;
    try{
      const imported=JSON.parse(await file.text());
      state={
        ...structuredClone(defaultState),...imported,
        equipment:{...defaultState.equipment,...(imported.equipment||{})},
        oneRepMaxes:{...(imported.oneRepMaxes||{})}
      };
      await save();renderAll();alert("Backup imported.");
    }catch{alert("Could not import that JSON file.")}
  });
  document.getElementById("resetBtn").addEventListener("click",async()=>{
    if(!confirm("Reset all workout, weight, and settings data?"))return;
    skipRest();await releaseWakeLock();
    state=structuredClone(defaultState);await save();renderAll();
  });

  window.addEventListener("beforeinstallprompt",e=>{
    e.preventDefault();deferredPrompt=e;
    document.getElementById("installBtn").classList.remove("hidden");
  });
  document.getElementById("installBtn").addEventListener("click",async()=>{
    if(!deferredPrompt)return;
    deferredPrompt.prompt();await deferredPrompt.userChoice;
    deferredPrompt=null;document.getElementById("installBtn").classList.add("hidden");
  });

  if("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
  if(state.currentWorkout) requestWorkoutWakeLock();
}
init();
