/* ==========================================================================
   app.js — Lógica de la Guía de Ciudadanía USA
   Vanilla JS, sin dependencias externas.
   ========================================================================== */
(function(){
"use strict";

// ---------------------------------------------------------------------
// Almacenamiento local
// ---------------------------------------------------------------------
const LS = {
  state:   "csg_state_v1",
  stats:   "csg_stats_v1",
  missed:  "csg_missed_v1",
  history: "csg_history_v1"
};

function load(key, fallback){
  try{
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  }catch(e){ return fallback; }
}
function save(key, val){
  try{ localStorage.setItem(key, JSON.stringify(val)); }catch(e){/* storage full/unavailable */}
}

let selectedState = load(LS.state, "CA");
let stats   = load(LS.stats, {});     // { [qid]: { seen, correct } }
let missed  = load(LS.missed, []);    // [qid, ...]
let history = load(LS.history, []);   // [{date, mode, label, correct, total, passed}]

// ---------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------
function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}
function sample(arr, n){ return shuffle(arr).slice(0, n); }
function letters(i){ return ["A","B","C","D","E"][i] || String(i+1); }
function toast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(()=>t.classList.remove("show"), 2200);
}
function byId(id){ return QUESTIONS.find(q=>q.id===id); }

// ---------------------------------------------------------------------
// Resolver preguntas dinámicas (dependen del estado / cargos actuales)
// ---------------------------------------------------------------------
function stateObj(){ return STATES[selectedState] || STATES["CA"]; }

function resolveQuestion(q){
  if(!q.dynamic){
    return { text:q.q, correct:q.correct, distractors:q.distractors, es:q.es, infoOnly:false };
  }
  const st = stateObj();
  switch(q.dynamic){
    case "president":
      return { text:q.q, correct:NATIONAL.president,
        distractors:["Joe Biden","Barack Obama","George W. Bush"], es:q.es, infoOnly:false };
    case "vp":
      return { text:q.q, correct:NATIONAL.vp,
        distractors:["Kamala Harris","Mike Pence","Joe Biden"], es:q.es, infoOnly:false };
    case "speaker":
      return { text:q.q, correct:NATIONAL.speaker,
        distractors:["Nancy Pelosi","Kevin McCarthy","Paul Ryan"], es:q.es, infoOnly:false };
    case "chiefJustice":
      return { text:q.q, correct:NATIONAL.chiefJustice,
        distractors:["Sonia Sotomayor","Brett Kavanaugh","Elena Kagan"], es:q.es, infoOnly:false };
    case "presidentParty":
      return { text:q.q, correct:NATIONAL.presidentParty,
        distractors: NATIONAL.presidentParty==="Republican"
          ? ["Democratic","Independent","Libertarian"]
          : ["Republican","Independent","Libertarian"],
        es:q.es, infoOnly:false };
    case "senator": {
      if(!st.senators || st.senators.length===0){
        return { text:q.q, infoOnly:true,
          answerText:`${st.name}: ${st.note || "este territorio no elige Senadores de EE. UU. con voto."}`,
          es:q.es };
      }
      const correct = st.senators[Math.floor(Math.random()*st.senators.length)];
      const otherNames = Object.values(STATES)
        .filter(s=>s.name!==st.name)
        .flatMap(s=>s.senators||[]);
      return { text:q.q, correct, distractors: sample(otherNames,3), es:q.es, infoOnly:false };
    }
    case "governor": {
      if(!st.governor){
        return { text:q.q, infoOnly:true,
          answerText:`${st.name}: ${st.note || "no tiene Gobernador."}`,
          es:q.es };
      }
      const otherGovs = Object.values(STATES).filter(s=>s.governor && s.name!==st.name).map(s=>s.governor);
      return { text:q.q, correct:st.governor, distractors: sample(otherGovs,3), es:q.es, infoOnly:false };
    }
    case "capital": {
      if(!st.capital){
        return { text:q.q, infoOnly:true,
          answerText:`${st.name}: ${st.note || "no tiene una capital estatal propia."}`,
          es:q.es };
      }
      const otherCaps = Object.values(STATES).filter(s=>s.capital && s.name!==st.name).map(s=>s.capital);
      return { text:q.q, correct:st.capital, distractors: sample(otherCaps,3), es:q.es, infoOnly:false };
    }
    default:
      return { text:q.q, correct:"—", distractors:["—","—","—"], es:q.es, infoOnly:false };
  }
}

// ---------------------------------------------------------------------
// Navegación entre vistas
// ---------------------------------------------------------------------
function showView(view){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
  const target = document.getElementById("view-"+view);
  if(target) target.classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b=>{
    b.classList.toggle("active", b.dataset.view===view);
  });
  document.getElementById("mainNav").classList.remove("nav-open");
  window.scrollTo({top:0, behavior:"instant" in window ? "instant" : "auto"});

  if(view==="study") renderStudy();
  if(view==="category") renderCategoryList();
  if(view==="progress") renderProgress();
  if(view==="settings") renderSettings();
  if(view==="review") renderReviewIntro();
}

document.addEventListener("click", (e)=>{
  const navTarget = e.target.closest("[data-view]");
  if(navTarget){ showView(navTarget.dataset.view); }
});
document.getElementById("menuToggle").addEventListener("click", ()=>{
  const nav = document.getElementById("mainNav");
  const open = nav.classList.toggle("nav-open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", open);
});

// ---------------------------------------------------------------------
// MODO ESTUDIO
// ---------------------------------------------------------------------
function renderStudy(){
  const filter = document.getElementById("studySectionFilter").value;
  const list = document.getElementById("studyList");
  const items = QUESTIONS.filter(q=> filter==="all" || q.section===filter);
  list.innerHTML = items.map(q=>{
    const r = resolveQuestion(q);
    const answerLine = r.infoOnly ? r.answerText : r.correct;
    return `<div class="study-item" data-id="${q.id}">
      <div class="tag">#${q.id} · ${sectionLabel(q.section)} · ${q.subsection}</div>
      <div class="q">${escapeHtml(r.text)}</div>
      <div class="a">
        <div class="answer-en">✅ ${escapeHtml(answerLine)}</div>
        <div class="explain-es">${escapeHtml(r.es)}</div>
      </div>
    </div>`;
  }).join("");
  list.querySelectorAll(".study-item").forEach(el=>{
    el.addEventListener("click", ()=> el.classList.toggle("open"));
  });
}
document.getElementById("studySectionFilter").addEventListener("change", renderStudy);

function sectionLabel(s){
  return { gov:"Gobierno", history:"Historia", civics:"Cívica" }[s] || s;
}
function escapeHtml(str){
  return String(str).replace(/[&<>"']/g, c=>({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}

// ---------------------------------------------------------------------
// MOTOR DE QUIZ (reutilizado por Quiz rápido, Simulacro, Categoría, Repaso)
// ---------------------------------------------------------------------
function buildSession(cfg){
  // cfg: { questions: [Question,...], mode, label, passAt, failAt, maxAsk }
  return {
    mode: cfg.mode,
    label: cfg.label,
    pool: cfg.questions,
    index: 0,
    correct: 0,
    incorrect: 0,
    passAt: cfg.passAt || null,
    failAt: cfg.failAt || null,
    maxAsk: cfg.maxAsk || cfg.questions.length,
    answeredIds: [],
    missedInSession: [],
    container: cfg.container
  };
}

function runSession(session){
  renderQuestion(session);
}

function renderQuestion(session){
  const container = session.container;
  const stopByPass = session.passAt!=null && session.correct>=session.passAt;
  const stopByFail = session.failAt!=null && session.incorrect>=session.failAt;
  const stopByCount = session.index>=session.maxAsk || session.index>=session.pool.length;

  if(stopByPass || stopByFail || stopByCount){
    finishSession(session, stopByPass);
    return;
  }

  const q = session.pool[session.index];
  const r = resolveQuestion(q);

  const total = session.maxAsk;
  const progressPct = Math.round((session.index/total)*100);

  let bodyHtml;
  if(r.infoOnly){
    bodyHtml = `
      <div class="q-card">
        <div class="tag">#${q.id} · ${sectionLabel(q.section)} · ${q.subsection}</div>
        <div class="q-text">${escapeHtml(r.text)}</div>
        <div class="feedback good" style="display:block">
          <div class="result-title">ℹ️ Respuesta según tu estado</div>
          <div class="correct-answer">${escapeHtml(r.answerText)}</div>
          <div class="explain-es">${escapeHtml(r.es)}</div>
        </div>
        <div class="q-actions"><button class="btn btn-primary" id="infoNextBtn">Continuar →</button></div>
      </div>`;
  } else {
    const options = shuffle([{t:r.correct,ok:true}, ...r.distractors.map(d=>({t:d,ok:false}))]);
    bodyHtml = `
      <div class="q-card">
        <div class="tag">#${q.id} · ${sectionLabel(q.section)} · ${q.subsection}</div>
        <div class="q-text">${escapeHtml(r.text)}</div>
        <div class="options">
          ${options.map((o,i)=>`<button class="option-btn" data-correct="${o.ok}" data-i="${i}">
              <span class="opt-letter">${letters(i)}</span><span>${escapeHtml(o.t)}</span>
            </button>`).join("")}
        </div>
        <div class="feedback-slot"></div>
      </div>`;
  }

  container.innerHTML = `
    <div class="quiz-progress">
      <span>${session.label}</span>
      <span>Pregunta ${session.index+1} de ${total} · ✅ ${session.correct} · ❌ ${session.incorrect}</span>
    </div>
    <div class="progress-bar"><div class="progress-bar-fill" style="width:${progressPct}%"></div></div>
    ${bodyHtml}
  `;

  if(r.infoOnly){
    document.getElementById("infoNextBtn").addEventListener("click", ()=>{
      session.index++;
      renderQuestion(session);
    });
    return;
  }

  const optionButtons = container.querySelectorAll(".option-btn");
  optionButtons.forEach(btn=>{
    btn.addEventListener("click", ()=>{
      if(container.dataset.locked==="1") return;
      container.dataset.locked = "1";
      const isCorrect = btn.dataset.correct==="true";

      optionButtons.forEach(b=>{
        b.disabled = true;
        b.classList.add("disabled");
        if(b.dataset.correct==="true") b.classList.add("correct");
        else if(b===btn) b.classList.add("incorrect");
      });

      recordAnswer(q.id, isCorrect);
      if(isCorrect){ session.correct++; }
      else{
        session.incorrect++;
        session.missedInSession.push(q.id);
        addToMissed(q.id);
      }
      if(isCorrect) removeFromMissed(q.id);

      const slot = container.querySelector(".feedback-slot");
      slot.innerHTML = `
        <div class="feedback ${isCorrect?"good":"bad"}">
          <div class="result-title">${isCorrect ? "✅ ¡Correcto!" : "❌ Incorrecto"}</div>
          ${isCorrect ? "" : `<div class="correct-answer">Respuesta correcta: ${escapeHtml(r.correct)}</div>`}
          <div class="explain-es">${escapeHtml(r.es)}</div>
        </div>
        <div class="q-actions"><button class="btn btn-primary" id="nextQBtn">
          ${session.index+1 >= Math.min(session.maxAsk, session.pool.length) ? "Ver resultado →" : "Siguiente →"}
        </button></div>`;
      document.getElementById("nextQBtn").addEventListener("click", ()=>{
        container.dataset.locked = "0";
        session.index++;
        renderQuestion(session);
      });
    });
  });
}

function finishSession(session, passedOverride){
  const total = session.correct + session.incorrect;
  const passed = session.passAt!=null ? (passedOverride!=null?passedOverride:session.correct>=session.passAt) : null;
  const pct = total>0 ? Math.round((session.correct/total)*100) : 0;

  save(LS.stats, stats);
  save(LS.missed, missed);
  history.unshift({
    date: new Date().toISOString(),
    mode: session.mode,
    label: session.label,
    correct: session.correct,
    total: total,
    passed: passed
  });
  history = history.slice(0,50);
  save(LS.history, history);

  session.container.innerHTML = `
    <div class="card result-card">
      <div class="tag">${session.label}</div>
      ${passed===null ? "" : `<h2 class="${passed?"result-pass":"result-fail"}">${passed?"🎉 ¡Aprobado!":"Sigue practicando"}</h2>`}
      <div class="result-score ${passed===false?"result-fail":passed===true?"result-pass":""}">${session.correct} / ${total}</div>
      <p class="muted">${pct}% de respuestas correctas${session.passAt!=null? ` · Necesitabas ${session.passAt} correctas para aprobar` : ""}</p>
      ${session.missedInSession.length ? `<p class="muted">Preguntas para repasar: ${session.missedInSession.map(id=>"#"+id).join(", ")}</p>` : `<p class="muted">¡No fallaste ninguna! 👏</p>`}
      <div class="result-actions">
        <button class="btn btn-primary" data-view="home">Volver al inicio</button>
        <button class="btn btn-secondary" id="retryBtn">Repetir</button>
        <button class="btn btn-ghost" data-view="review">Ir a repasar errores</button>
      </div>
    </div>`;
  document.getElementById("retryBtn").addEventListener("click", session.retry);
}

function recordAnswer(qid, correct){
  const s = stats[qid] || {seen:0, correct:0};
  s.seen++; if(correct) s.correct++;
  stats[qid] = s;
  save(LS.stats, stats);
}
function addToMissed(qid){
  if(!missed.includes(qid)) missed.push(qid);
  save(LS.missed, missed);
}
function removeFromMissed(qid){
  const i = missed.indexOf(qid);
  if(i>=0){ missed.splice(i,1); save(LS.missed, missed); }
}

// ---------------------------------------------------------------------
// QUIZ RÁPIDO
// ---------------------------------------------------------------------
let quizLen = 40;
document.querySelectorAll("#quizLenChoices .chip").forEach(chip=>{
  chip.addEventListener("click", ()=>{
    document.querySelectorAll("#quizLenChoices .chip").forEach(c=>c.classList.remove("active"));
    chip.classList.add("active");
    quizLen = parseInt(chip.dataset.len,10);
  });
});
document.getElementById("startQuizBtn").addEventListener("click", ()=>{
  document.getElementById("quizSetup").classList.add("hidden");
  const playEl = document.getElementById("quizPlay");
  playEl.classList.remove("hidden");
  const pool = sample(QUESTIONS, Math.min(quizLen, QUESTIONS.length));
  const session = buildSession({
    questions: pool, mode:"quiz", label:`Quiz rápido (${pool.length} preguntas)`,
    maxAsk: pool.length, container: playEl,
  });
  session.retry = ()=>{ document.getElementById("quizSetup").classList.remove("hidden"); playEl.classList.add("hidden"); playEl.innerHTML=""; };
  runSession(session);
});

// ---------------------------------------------------------------------
// SIMULACRO DEL EXAMEN REAL
// ---------------------------------------------------------------------
let examMode = "2025";
document.querySelectorAll("#examModeChoices .chip").forEach(chip=>{
  chip.addEventListener("click", ()=>{
    document.querySelectorAll("#examModeChoices .chip").forEach(c=>c.classList.remove("active"));
    chip.classList.add("active");
    examMode = chip.dataset.mode;
  });
});
document.getElementById("startExamBtn").addEventListener("click", ()=>{
  document.getElementById("examSetup").classList.add("hidden");
  const playEl = document.getElementById("examPlay");
  playEl.classList.remove("hidden");
  const is2025 = examMode==="2025";
  const maxAsk = is2025 ? 20 : 10;
  const passAt = is2025 ? 12 : 6;
  const failAt = is2025 ? 9 : 5;
  const pool = sample(QUESTIONS, maxAsk);
  const session = buildSession({
    questions: pool, mode:"exam-"+examMode,
    label: is2025 ? "Simulacro — Formato 2025–2026" : "Simulacro — Formato clásico (65/20)",
    maxAsk, passAt, failAt, container: playEl,
  });
  session.retry = ()=>{ document.getElementById("examSetup").classList.remove("hidden"); playEl.classList.add("hidden"); playEl.innerHTML=""; };
  runSession(session);
});

// ---------------------------------------------------------------------
// POR CATEGORÍA
// ---------------------------------------------------------------------
const CATEGORIES = [
  { key:"gov", label:"Gobierno Americano", desc:"Democracia, sistema de gobierno, derechos y responsabilidades" },
  { key:"history", label:"Historia Americana", desc:"Época colonial, siglo XIX, historia reciente" },
  { key:"civics", label:"Cívica Integrada", desc:"Geografía, símbolos y días festivos" },
];
function renderCategoryList(){
  const list = document.getElementById("categoryList");
  list.innerHTML = CATEGORIES.map(c=>{
    const count = QUESTIONS.filter(q=>q.section===c.key).length;
    return `<div class="category-item" data-cat="${c.key}">
      <div><strong>${c.label}</strong><span>${c.desc} · ${count} preguntas</span></div>
      <span class="go">Practicar →</span>
    </div>`;
  }).join("");
  list.querySelectorAll(".category-item").forEach(el=>{
    el.addEventListener("click", ()=>{
      const key = el.dataset.cat;
      const pool = shuffle(QUESTIONS.filter(q=>q.section===key));
      const catLabel = CATEGORIES.find(c=>c.key===key).label;
      document.querySelector("#view-category .card").classList.add("hidden");
      const playEl = document.getElementById("categoryPlay");
      playEl.classList.remove("hidden");
      const session = buildSession({
        questions: pool, mode:"category-"+key, label:`Categoría: ${catLabel}`,
        maxAsk: pool.length, container: playEl,
      });
      session.retry = ()=>{ document.querySelector("#view-category .card").classList.remove("hidden"); playEl.classList.add("hidden"); playEl.innerHTML=""; };
      runSession(session);
    });
  });
}

// ---------------------------------------------------------------------
// REPASAR ERRORES
// ---------------------------------------------------------------------
function renderReviewIntro(){
  const intro = document.getElementById("reviewIntro");
  if(missed.length===0){
    intro.textContent = "¡No tienes preguntas pendientes de repaso! Sigue practicando en Quiz o Simulacro para que la app detecte tus errores.";
  } else {
    intro.textContent = `Tienes ${missed.length} pregunta(s) marcadas para repasar: ${missed.map(id=>"#"+id).join(", ")}.`;
  }
}
document.getElementById("startReviewBtn").addEventListener("click", ()=>{
  if(missed.length===0){ toast("No hay preguntas para repasar todavía 🎉"); return; }
  const pool = shuffle(missed.map(byId).filter(Boolean));
  document.querySelector("#view-review .card").classList.add("hidden");
  const playEl = document.getElementById("reviewPlay");
  playEl.classList.remove("hidden");
  const session = buildSession({
    questions: pool, mode:"review", label:"Repaso de errores",
    maxAsk: pool.length, container: playEl,
  });
  session.retry = ()=>{ document.querySelector("#view-review .card").classList.remove("hidden"); playEl.classList.add("hidden"); playEl.innerHTML=""; };
  runSession(session);
});
document.getElementById("clearReviewBtn").addEventListener("click", ()=>{
  missed = [];
  save(LS.missed, missed);
  renderReviewIntro();
  toast("Lista de errores vaciada");
});

// ---------------------------------------------------------------------
// PROGRESO
// ---------------------------------------------------------------------
function renderProgress(){
  const ids = Object.keys(stats);
  const totalSeen = ids.reduce((a,id)=>a+stats[id].seen,0);
  const totalCorrect = ids.reduce((a,id)=>a+stats[id].correct,0);
  const overallPct = totalSeen>0 ? Math.round((totalCorrect/totalSeen)*100) : 0;
  const questionsPracticed = ids.length;

  document.getElementById("progressStats").innerHTML = `
    <div class="stat-box"><div class="num">${questionsPracticed}/100</div><div class="lbl">Preguntas practicadas</div></div>
    <div class="stat-box"><div class="num">${overallPct}%</div><div class="lbl">Precisión general</div></div>
    <div class="stat-box"><div class="num">${totalSeen}</div><div class="lbl">Respuestas totales</div></div>
    <div class="stat-box"><div class="num">${missed.length}</div><div class="lbl">Pendientes de repaso</div></div>
  `;

  const byCat = document.getElementById("progressByCategory");
  byCat.innerHTML = CATEGORIES.map(c=>{
    const qs = QUESTIONS.filter(q=>q.section===c.key);
    let seen=0, correct=0;
    qs.forEach(q=>{ const s=stats[q.id]; if(s){ seen+=s.seen; correct+=s.correct; }});
    const pct = seen>0 ? Math.round((correct/seen)*100) : 0;
    return `<div class="bar-row">
      <span class="bar-label">${c.label}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${pct}%"></span></span>
      <span class="bar-pct">${seen>0?pct+"%":"—"}</span>
    </div>`;
  }).join("");

  const histEl = document.getElementById("progressHistory");
  histEl.innerHTML = history.length===0
    ? `<p class="muted">Aún no hay sesiones registradas.</p>`
    : history.slice(0,15).map(h=>{
        const d = new Date(h.date);
        const dateStr = d.toLocaleDateString("es", {day:"2-digit", month:"short", year:"numeric"});
        const passTxt = h.passed===true ? " ✅ Aprobado" : h.passed===false ? " ❌ No aprobado" : "";
        return `<div class="history-row"><span>${dateStr} · ${h.label}</span><span>${h.correct}/${h.total}${passTxt}</span></div>`;
      }).join("");
}
document.getElementById("resetProgressBtn").addEventListener("click", ()=>{
  if(!confirm("¿Borrar todo tu progreso guardado? Esta acción no se puede deshacer.")) return;
  stats = {}; missed = []; history = [];
  save(LS.stats, stats); save(LS.missed, missed); save(LS.history, history);
  renderProgress();
  toast("Progreso borrado");
});

// ---------------------------------------------------------------------
// AJUSTES / ESTADO
// ---------------------------------------------------------------------
function renderSettings(){
  const select = document.getElementById("stateSelect");
  if(select.options.length===0){
    const opts = Object.keys(STATES).sort((a,b)=>STATES[a].name.localeCompare(STATES[b].name));
    select.innerHTML = opts.map(code=>`<option value="${code}">${STATES[code].name}</option>`).join("");
  }
  select.value = selectedState;
  renderStateDetail();
  document.getElementById("dataDate").textContent =
    `Datos de funcionarios verificados por última vez: ${NATIONAL.lastVerified}. Los nombres de Gobernador/Senadores pueden cambiar por elecciones o renuncias — si notas un error, edita assets/states.js.`;
}
function renderStateDetail(){
  const st = stateObj();
  const el = document.getElementById("stateDetail");
  const senRows = st.senators && st.senators.length
    ? st.senators.map(s=>`<dt>Senador/a</dt><dd>${s}</dd>`).join("")
    : `<dt>Senadores</dt><dd>${st.note || "No aplica"}</dd>`;
  el.innerHTML = `<dl>
      <dt>Gobernador/a</dt><dd>${st.governor || (st.note || "No aplica")}</dd>
      ${senRows}
      <dt>Capital</dt><dd>${st.capital || (st.note || "No aplica")}</dd>
    </dl>`;
  document.getElementById("stateBanner").innerHTML =
    `📍 Tu estado actual: <strong>${st.name}</strong> — <button class="btn btn-ghost" style="padding:.25rem .6rem; font-size:.78rem;" data-view="settings">Cambiar</button>`;
}
document.getElementById("stateSelect").addEventListener("change", (e)=>{
  selectedState = e.target.value;
  save(LS.state, selectedState);
  renderStateDetail();
  toast(`Estado actualizado a ${stateObj().name}`);
});

// ---------------------------------------------------------------------
// Inicio
// ---------------------------------------------------------------------
renderStateDetail();
showView("home");

})();
