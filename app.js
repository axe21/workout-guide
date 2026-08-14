
const DB_NAME = "WorkoutGuideDB";
const DB_VERSION = 1;
const STORE = "state";

const equipmentOptions = [
  "Squat Rack","Adjustable Bench","Barbell","Dumbbells","EZ Bar","Pull-up Bar",
  "High Cable","Low Cable","Resistance Bands","Leg Extension","Leg Curl","Treadmill"
];

const exerciseLibrary = [
  {name:"Barbell Bench Press",workout:"A",primary:"Chest",secondary:["Triceps","Shoulders"],equipment:["Squat Rack","Adjustable Bench","Barbell"],type:"compound",reps:[6,10]},
  {name:"Incline Dumbbell Press",workout:"A",primary:"Chest",secondary:["Triceps","Shoulders"],equipment:["Adjustable Bench","Dumbbells"],type:"compound",reps:[8,12]},
  {name:"Standing Barbell Overhead Press",workout:"A",primary:"Shoulders",secondary:["Triceps"],equipment:["Squat Rack","Barbell"],type:"compound",reps:[6,10]},
  {name:"Seated Dumbbell Shoulder Press",workout:"A",primary:"Shoulders",secondary:["Triceps"],equipment:["Adjustable Bench","Dumbbells"],type:"compound",reps:[8,12]},
  {name:"Dumbbell Lateral Raise",workout:"A",primary:"Shoulders",secondary:[],equipment:["Dumbbells"],type:"accessory",reps:[10,15]},
  {name:"Cable Triceps Pressdown",workout:"A",primary:"Triceps",secondary:[],equipment:["High Cable"],type:"accessory",reps:[10,15]},
  {name:"Overhead Cable Triceps Extension",workout:"A",primary:"Triceps",secondary:[],equipment:["High Cable"],type:"accessory",reps:[10,15]},
  {name:"Push-ups",workout:"A",primary:"Chest",secondary:["Triceps","Shoulders"],equipment:[],type:"accessory",reps:[10,20]},

  {name:"Back Squat",workout:"B",primary:"Quads",secondary:["Glutes","Hamstrings"],equipment:["Squat Rack","Barbell"],type:"compound",reps:[5,8]},
  {name:"Romanian Deadlift",workout:"B",primary:"Hamstrings",secondary:["Glutes"],equipment:["Barbell"],type:"compound",reps:[6,10]},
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
  {name:"Barbell Row",workout:"D",primary:"Back",secondary:["Biceps"],equipment:["Barbell"],type:"compound",reps:[6,10]},
  {name:"Romanian Deadlift",workout:"D",primary:"Hamstrings",secondary:["Glutes"],equipment:["Barbell"],type:"compound",reps:[6,10]},
  {name:"Cable Row",workout:"D",primary:"Back",secondary:["Biceps"],equipment:["Low Cable"],type:"compound",reps:[8,12]},
  {name:"Dumbbell Shoulder Press",workout:"D",primary:"Shoulders",secondary:["Triceps"],equipment:["Dumbbells"],type:"accessory",reps:[8,12]},
  {name:"EZ-Bar Curl",workout:"D",primary:"Biceps",secondary:[],equipment:["EZ Bar"],type:"accessory",reps:[8,12]},
  {name:"Cable Triceps Pressdown",workout:"D",primary:"Triceps",secondary:[],equipment:["High Cable"],type:"accessory",reps:[10,15]},
  {name:"Plank",workout:"D",primary:"Core",secondary:[],equipment:[],type:"accessory",reps:[30,60],repUnit:"sec"},
  {name:"Incline Treadmill Walk",workout:"D",primary:"Cardio",secondary:[],equipment:["Treadmill"],type:"cardio",reps:[10,15],repUnit:"min"}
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
  history:[],
  weights:[],
  currentWorkout:null
};

let db, state, deferredPrompt = null;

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
async function save(){ await idbSet("appState",state); }

function available(ex){
  return (ex.equipment||[]).every(eq=>state.equipment[eq] !== false);
}

function targetExerciseCount(minutes){
  return minutes===30?4:minutes===60?7:6;
}

function weeklySetCounts(){
  const cutoff = Date.now()-7*24*60*60*1000;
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

function weightSuggestion(ex){
  const prev=lastExercisePerformance(ex.name);
  if(!prev) return "Start with a comfortable working weight; leave 2–3 reps in reserve.";
  const done=prev.sets.filter(s=>s.done && Number(s.reps)>0);
  if(!done.length) return "Use your previous working weight.";
  const weights=done.map(s=>Number(s.weight)||0).filter(Boolean);
  const reps=done.map(s=>Number(s.reps)||0);
  if(!weights.length) return `Previous reps: ${reps.join(", ")}.`;
  const same=weights.every(w=>w===weights[0]);
  const maxRep=ex.reps[1], minRep=ex.reps[0];
  if(same && reps.every(r=>r>=maxRep)){
    const inc = weights[0] >= 100 ? 5 : 2.5;
    return `Progression: try ${weights[0]+inc} lb next time.`;
  }
  if(reps.some(r=>r<minRep-1)) return `Stay at or slightly reduce ${weights[0]} lb and rebuild reps.`;
  return `Repeat about ${weights[0]} lb and aim to add reps.`;
}

function makeSetRows(ex, sets){
  const prev=lastExercisePerformance(ex.name);
  const rows=[];
  for(let i=0;i<sets;i++){
    rows.push({
      weight: prev?.sets?.[i]?.weight ?? "",
      reps: prev?.sets?.[i]?.reps ?? "",
      done:false
    });
  }
  return rows;
}

function generateWorkout(type=state.nextWorkout){
  const pool=exerciseLibrary.filter(e=>e.workout===type && available(e));
  const count=targetExerciseCount(state.duration);
  const weekly=weeklySetCounts();

  const scored=pool.map(ex=>{
    let score=0;
    if(ex.type==="compound") score+=8;
    score-= (weekly[ex.primary]||0)*0.25;
    if(lastExercisePerformance(ex.name)) score+=1;
    score+=Math.random()*2;
    return {...ex,score};
  }).sort((a,b)=>b.score-a.score);

  let selected=[];
  const primarySeen=new Set();

  for(const ex of scored){
    if(selected.length>=count) break;
    if(ex.type==="compound" && !primarySeen.has(ex.primary)){
      selected.push(ex); primarySeen.add(ex.primary);
    }
  }
  for(const ex of scored){
    if(selected.length>=count) break;
    if(!selected.find(s=>s.name===ex.name)) selected.push(ex);
  }

  if(type==="D" && state.duration>=45 && available(exerciseLibrary.find(x=>x.name==="Incline Treadmill Walk"))){
    const cardio=exerciseLibrary.find(x=>x.name==="Incline Treadmill Walk");
    if(!selected.find(x=>x.name===cardio.name) && selected.length<count) selected.push(cardio);
  }

  state.currentWorkout={
    id:crypto.randomUUID(),
    type,
    date:new Date().toISOString(),
    duration:state.duration,
    exercises:selected.map((ex,i)=>{
      const sets = ex.type==="compound"?3:(ex.type==="cardio"?1:2);
      return {
        name:ex.name,primary:ex.primary,reps:ex.reps,repUnit:ex.repUnit||"reps",
        sets:makeSetRows(ex,sets)
      };
    })
  };
  renderAll();
  save();
}

function nextType(type){ return ({A:"B",B:"C",C:"D",D:"A"})[type] || "A"; }

function renderToday(){
  const meta=workoutMeta[state.nextWorkout];
  document.getElementById("workoutName").textContent=meta.name;
  document.getElementById("workoutFocus").textContent=meta.focus;
  document.querySelectorAll("[data-minutes]").forEach(b=>b.classList.toggle("selected",Number(b.dataset.minutes)===state.duration));

  const list=document.getElementById("workoutList");
  list.innerHTML="";
  if(!state.currentWorkout){
    list.innerHTML=`<div class="card"><p>Choose a workout length and generate today's session.</p></div>`;
    return;
  }

  state.currentWorkout.exercises.forEach((ex,idx)=>{
    const tpl=document.getElementById("exerciseTemplate").content.cloneNode(true);
    tpl.querySelector(".exercise-number").textContent=`EXERCISE ${idx+1}`;
    tpl.querySelector(".exercise-name").textContent=ex.name;
    tpl.querySelector(".exercise-meta").textContent=`${ex.primary} · ${ex.sets.length} sets · ${ex.reps[0]}–${ex.reps[1]} ${ex.repUnit}`;
    const lib=exerciseLibrary.find(x=>x.name===ex.name);
    tpl.querySelector(".suggestion").textContent=weightSuggestion(lib||ex);
    const sets=tpl.querySelector(".sets");

    ex.sets.forEach((s,si)=>{
      const row=document.createElement("div");
      row.className="set-row";
      const repsLabel = ex.repUnit==="reps" ? "Reps" : ex.repUnit;
      row.innerHTML=`
        <div class="set-label">SET ${si+1}</div>
        <input type="number" step="0.5" placeholder="${ex.repUnit==="reps"?"Weight":"Value"}" value="${s.weight}">
        <input type="number" step="1" placeholder="${repsLabel}" value="${s.reps}">
        <button class="done-btn ${s.done?"done":""}">${s.done?"✓":"○"}</button>`;
      const inputs=row.querySelectorAll("input");
      inputs[0].addEventListener("change",async e=>{s.weight=e.target.value;await save()});
      inputs[1].addEventListener("change",async e=>{s.reps=e.target.value;await save()});
      row.querySelector(".done-btn").addEventListener("click",async e=>{
        s.done=!s.done;
        e.target.classList.toggle("done",s.done);
        e.target.textContent=s.done?"✓":"○";
        inputs.forEach(inp=>inp.classList.toggle("completed",s.done));
        await save();
        checkWorkoutComplete();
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
  const pool=exerciseLibrary.filter(e =>
    e.workout===state.currentWorkout.type &&
    e.primary===current.primary &&
    available(e) &&
    !state.currentWorkout.exercises.some(x=>x.name===e.name)
  );
  if(!pool.length) return alert("No alternate exercise is available for this slot.");
  const ex=pool[Math.floor(Math.random()*pool.length)];
  const sets=ex.type==="compound"?3:(ex.type==="cardio"?1:2);
  state.currentWorkout.exercises[index]={
    name:ex.name,primary:ex.primary,reps:ex.reps,repUnit:ex.repUnit||"reps",
    sets:makeSetRows(ex,sets)
  };
  renderToday(); save();
}

function checkWorkoutComplete(){
  // Keep explicit finish button so accidental taps never auto-save a workout.
}

async function finishWorkout(){
  if(!state.currentWorkout) return;
  const anyDone=state.currentWorkout.exercises.some(e=>e.sets.some(s=>s.done));
  if(!anyDone && !confirm("No sets are marked complete. Save this workout anyway?")) return;

  state.history.push(JSON.parse(JSON.stringify(state.currentWorkout)));
  state.nextWorkout=nextType(state.currentWorkout.type);
  state.currentWorkout=null;
  await save();
  renderAll();
  alert("Workout saved. Next session: "+workoutMeta[state.nextWorkout].name);
}

function renderHistory(){
  const el=document.getElementById("historyList");
  el.innerHTML="";
  const items=[...state.history].reverse().slice(0,20);
  if(!items.length){el.innerHTML="<p>No workouts logged yet.</p>";return;}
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
  if(!weights.length){wh.innerHTML="<p>No weight entries yet.</p>";return;}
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
}

function renderAll(){renderToday();renderHistory();renderProgress();renderSettings();}

async function init(){
  await openDB();
  state = await idbGet("appState") || structuredClone(defaultState);
  state.equipment = {...defaultState.equipment,...(state.equipment||{})};
  renderAll();

  document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{
    document.querySelectorAll(".tab,.panel").forEach(x=>x.classList.remove("active"));
    b.classList.add("active");
    document.getElementById(b.dataset.tab).classList.add("active");
  }));

  document.querySelectorAll("[data-minutes]").forEach(b=>b.addEventListener("click",async()=>{
    state.duration=Number(b.dataset.minutes);
    if(state.currentWorkout) state.currentWorkout=null;
    await save();renderAll();
  }));

  document.getElementById("generateBtn").addEventListener("click",()=>generateWorkout());
  document.getElementById("advanceBtn").addEventListener("click",async()=>{
    state.nextWorkout=nextType(state.nextWorkout); state.currentWorkout=null; await save(); renderAll();
  });

  document.getElementById("saveWeightBtn").addEventListener("click",async()=>{
    const v=Number(document.getElementById("weightInput").value);
    if(!v) return;
    state.weights.push({date:new Date().toISOString(),weight:v});
    document.getElementById("weightInput").value="";
    await save();renderAll();
  });

  document.getElementById("goalSelect").addEventListener("change",async e=>{state.goal=e.target.value;await save()});
  document.getElementById("durationSelect").addEventListener("change",async e=>{state.duration=Number(e.target.value);state.currentWorkout=null;await save();renderAll()});
  document.getElementById("goalWeightInput").addEventListener("change",async e=>{state.goalWeight=Number(e.target.value)||195;await save();renderAll()});

  document.getElementById("exportBtn").addEventListener("click",()=>{
    const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download="workout-guide-backup.json";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById("importInput").addEventListener("change",async e=>{
    const file=e.target.files[0]; if(!file) return;
    try{
      const imported=JSON.parse(await file.text());
      state={...structuredClone(defaultState),...imported,equipment:{...defaultState.equipment,...(imported.equipment||{})}};
      await save();renderAll();alert("Backup imported.");
    }catch{alert("Could not import that JSON file.");}
  });

  document.getElementById("resetBtn").addEventListener("click",async()=>{
    if(!confirm("Reset all workout, weight, and settings data?")) return;
    state=structuredClone(defaultState); await save();renderAll();
  });

  window.addEventListener("beforeinstallprompt",e=>{
    e.preventDefault();deferredPrompt=e;
    document.getElementById("installBtn").classList.remove("hidden");
  });
  document.getElementById("installBtn").addEventListener("click",async()=>{
    if(!deferredPrompt) return;
    deferredPrompt.prompt(); await deferredPrompt.userChoice;
    deferredPrompt=null; document.getElementById("installBtn").classList.add("hidden");
  });

  if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
}
init();
