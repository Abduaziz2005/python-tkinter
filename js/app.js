// ============================================================
// APP.JS — Asosiy navigatsiya, progress, sayt mantigi
// ============================================================
'use strict';

// ── Barcha darslarni birlashtirish ──────────────────────────
const ALL_LESSONS = [
  ...(window.LESSONS_1_10  || []),
  ...(window.LESSONS_11_20 || []),
  ...(window.LESSONS_21_30 || []),
  ...(window.LESSONS_31_40 || []),
  ...(window.LESSONS_41_50 || []),
  ...(window.LESSONS_51_60 || []),
  ...(window.LESSONS_61_70 || []),
  ...(window.LESSONS_71_80 || []),
  ...(window.LESSONS_81_90 || []),
];

const TOTAL = ALL_LESSONS.length + (window.PROJECTS?.length || 0);

// ── State ────────────────────────────────────────────────────
let state = {
  currentId:   1,
  currentType: 'lesson',   // 'lesson' | 'project'
  view:        'lessons',  // 'lessons'|'projects'|'playground'|'cheatsheet'
  done:        new Set(),
  search:      '',
};

// ── localStorage ─────────────────────────────────────────────
function saveState() {
  try {
    localStorage.setItem('tkinter_done',  JSON.stringify([...state.done]));
    localStorage.setItem('tkinter_cur',   String(state.currentId));
    localStorage.setItem('tkinter_type',  state.currentType);
    localStorage.setItem('tkinter_theme', document.documentElement.getAttribute('data-theme') || 'dark');
  } catch(e) {}
}

function loadState() {
  try {
    const done = JSON.parse(localStorage.getItem('tkinter_done') || '[]');
    state.done = new Set(done.map(Number));
    const cur  = localStorage.getItem('tkinter_cur');
    if (cur) state.currentId = parseInt(cur) || 1;
    const type = localStorage.getItem('tkinter_type');
    if (type) state.currentType = type;
    const theme = localStorage.getItem('tkinter_theme');
    if (theme) document.documentElement.setAttribute('data-theme', theme);
    updateThemeBtn();
  } catch(e) {}
}

// ── Navigatsiya ──────────────────────────────────────────────
function showView(view) {
  state.view = view;
  // Barcha viewlarni yashirish
  ['lessonsView','projectsView','playgroundView','cheatsheetView'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  const hero = document.getElementById('heroSection');

  // Header nav tugmalarini yangilash
  document.querySelectorAll('.hnav-btn').forEach(b => b.classList.remove('active'));
  const navMap = { lessons:'lessons', projects:'projects', playground:'playground', cheatsheet:'cheatsheet' };
  const navIdx = { lessons:0, projects:1, playground:2, cheatsheet:3 };
  const btns = document.querySelectorAll('.hnav-btn');
  if (btns[navIdx[view]]) btns[navIdx[view]].classList.add('active');

  if (view === 'lessons') {
    const lv = document.getElementById('lessonsView');
    if (lv) lv.style.display = 'grid';
    if (hero) hero.style.display = 'block';
    renderCurrentLesson();
    updateSidebar();
  } else if (view === 'projects') {
    if (hero) hero.style.display = 'none';
    const pv = document.getElementById('projectsView');
    if (pv) pv.style.display = 'block';
    renderProjects();
  } else if (view === 'playground') {
    if (hero) hero.style.display = 'none';
    const pgv = document.getElementById('playgroundView');
    if (pgv) pgv.style.display = 'block';
  } else if (view === 'cheatsheet') {
    if (hero) hero.style.display = 'none';
    const csv = document.getElementById('cheatsheetView');
    if (csv) csv.style.display = 'block';
    renderCheatsheet();
  }
  saveState();
}


// ── Sidebar qurish ───────────────────────────────────────────
function updateSidebar() {
  const nav = document.getElementById('sidebarNav');
  if (!nav) return;

  // Seksiyalarni guruhlash
  const sections = {};
  ALL_LESSONS.forEach(l => {
    const s = l.section || 'Umumiy';
    if (!sections[s]) sections[s] = [];
    sections[s].push(l);
  });

  let html = '';
  Object.entries(sections).forEach(([sec, lessons]) => {
    html += `<li><div class="sb-section">${sec}</div></li>`;
    lessons.forEach(l => {
      const isDone = state.done.has(l.id);
      const isActive = state.currentType === 'lesson' && state.currentId === l.id;
      const matchSearch = !state.search ||
        l.title.toLowerCase().includes(state.search.toLowerCase()) ||
        (l.tags||[]).some(t => t.toLowerCase().includes(state.search.toLowerCase()));
      if (!matchSearch) return;
      html += `
        <li>
          <button class="sb-btn ${isActive?'active':''} ${isDone?'done':''}"
                  onclick="gotoLesson(${l.id})" title="${escApp(l.title)}">
            <span class="sb-num">${l.id}</span>
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escApp(l.title)}</span>
            ${isDone ? '<span class="sb-check">✓</span>' : ''}
          </button>
        </li>`;
    });
  });

  // Loyihalar sektsiyasi
  if (window.PROJECTS?.length) {
    html += `<li><div class="sb-section">Loyihalar</div></li>`;
    window.PROJECTS.forEach(p => {
      const isActive = state.currentType === 'project' && state.currentId === p.id;
      html += `
        <li>
          <button class="sb-proj-btn ${isActive?'active':''}"
                  onclick="gotoProject(${p.id})" title="${escApp(p.title)}">
            <span class="sb-proj-icon">${p.icon||'🏗️'}</span>
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escApp(p.title)}</span>
          </button>
        </li>`;
    });
  }

  nav.innerHTML = html;
  updateProgress();
}

// ── Progress ─────────────────────────────────────────────────
function updateProgress() {
  const done = state.done.size;
  const total = ALL_LESSONS.length;
  const pct = total ? Math.round(done / total * 100) : 0;

  const fill = document.getElementById('sbFill');
  const doneEl = document.getElementById('sbDoneCount');
  const pctEl = document.getElementById('sbPct');
  const badge = document.getElementById('headerProgress');

  if (fill) fill.style.width = pct + '%';
  if (doneEl) doneEl.textContent = `${done} tugatildi`;
  if (pctEl) pctEl.textContent = pct + '%';
  if (badge) badge.textContent = `${done} / ${total}`;
}

// ── Darsga o'tish ────────────────────────────────────────────
function gotoLesson(id) {
  state.currentId   = id;
  state.currentType = 'lesson';
  if (state.view !== 'lessons') showView('lessons');
  else { renderCurrentLesson(); updateSidebar(); }

  // Sidebar da active elementni scroll qilish
  setTimeout(() => {
    const activeBtn = document.querySelector('.sb-btn.active');
    if (activeBtn) activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);
  saveState();
}

function gotoProject(id) {
  state.currentId   = id;
  state.currentType = 'project';
  if (state.view !== 'lessons') showView('lessons');
  else { renderCurrentLesson(); updateSidebar(); }
  saveState();
}

function prevLesson() {
  if (state.currentType === 'lesson') {
    const idx = ALL_LESSONS.findIndex(l => l.id === state.currentId);
    if (idx > 0) gotoLesson(ALL_LESSONS[idx - 1].id);
  }
}

function nextLesson() {
  if (state.currentType === 'lesson') {
    const idx = ALL_LESSONS.findIndex(l => l.id === state.currentId);
    if (idx >= 0 && idx < ALL_LESSONS.length - 1) gotoLesson(ALL_LESSONS[idx + 1].id);
  }
}

function markDone(id) {
  if (state.done.has(id)) {
    state.done.delete(id);
  } else {
    state.done.add(id);
  }
  updateProgress();
  updateSidebar();
  renderNavRow();
  saveState();
  if (!state.done.has(id)) return;
  // Avtomatik keyingi darsga
  setTimeout(() => {
    const idx = ALL_LESSONS.findIndex(l => l.id === id);
    if (idx >= 0 && idx < ALL_LESSONS.length - 1) {
      gotoLesson(ALL_LESSONS[idx + 1].id);
    }
  }, 600);
}


// ── Dars renderlanishi ───────────────────────────────────────
function renderCurrentLesson() {
  const content = document.getElementById('lessonContent');
  if (!content) return;

  if (state.currentType === 'project') {
    const proj = (window.PROJECTS || []).find(p => p.id === state.currentId);
    if (proj) { content.innerHTML = renderProject(proj); return; }
  }

  const lesson = ALL_LESSONS.find(l => l.id === state.currentId);
  if (!lesson) {
    content.innerHTML = renderHome();
    return;
  }
  content.innerHTML = renderLesson(lesson);

  // Inline editor ni ishga tushirish
  setTimeout(() => {
    if (typeof edInit === 'function') {
      edInit(`ed_${lesson.id}`);
    }
  }, 50);
}

// ── Dars HTML ────────────────────────────────────────────────
function renderLesson(l) {
  const isDone   = state.done.has(l.id);
  const idx      = ALL_LESSONS.findIndex(x => x.id === l.id);
  const hasPrev  = idx > 0;
  const hasNext  = idx < ALL_LESSONS.length - 1;

  return `
<!-- HEADER -->
<div class="lesson-hdr">
  <div class="ln-badge">${String(l.id).padStart(2,'0')}</div>
  <div class="ln-info">
    <h2>${escApp(l.title)}</h2>
    <p>${escApp(l.desc)}</p>
    <div class="ln-tags">
      ${(l.tags||[]).map((t,i)=>`<span class="ln-tag ${['tag-blue','tag-purple','tag-green','tag-orange'][i%4]}">${escApp(t)}</span>`).join('')}
    </div>
  </div>
</div>

<!-- KOD BLOKI -->
<div class="sec-lbl">Kod namunasi</div>
${buildCodeBlock(l)}

<!-- QATOR IZOHLARI -->
${l.lines?.length ? `
<div class="sec-lbl">Qator bo'yicha tushuntirish</div>
<table class="ltbl">
  <thead><tr><th>Qator</th><th>Izoh</th></tr></thead>
  <tbody>${l.lines.map(ln=>`
    <tr>
      <td>${escApp(ln.num)}</td>
      <td>${ln.exp}</td>
    </tr>`).join('')}
  </tbody>
</table>` : ''}

<!-- NATIJA -->
${l.natija ? `
<div class="sec-lbl">Dastur natijasi</div>
<div class="rbox">
  <div class="rhead">Natija</div>
  <div class="rbody">${escApp(l.natija)}</div>
</div>` : ''}

<!-- MASLAHATLAR -->
${l.tips?.length ? `
<div class="sec-lbl">Muhim maslahatlar</div>
${l.tips.map(tip=>`
<div class="tip-box tip-${tip.type||'blue'}">
  <div class="tip-icon">${tip.icon||'💡'}</div>
  <div class="tip-body">${tip.text}</div>
</div>`).join('')}` : ''}

<!-- INTERAKTIV EDITOR -->
<div class="sec-lbl">Kodingizni sinab ko'ring</div>
${typeof buildInlineEditor === 'function' ? buildInlineEditor(l.id, l.plain||'') : ''}

<!-- TOPSHIRIQLAR -->
${l.topshiriq?.length ? `
<div class="sec-lbl">Mustahkamlash topshiriqlari</div>
<div class="taskbox">
  <h4>📝 Topshiriqlar</h4>
  <ol>${l.topshiriq.map(t=>`<li>${t}</li>`).join('')}</ol>
</div>` : ''}

<!-- NAV ROW -->
<div class="nav-row" id="navRow_${l.id}">
  <button class="nav-prev" onclick="prevLesson()" ${hasPrev?'':'disabled'}>
    ← ${hasPrev ? escApp(ALL_LESSONS[idx-1].title) : 'Birinchi dars'}
  </button>
  <button class="mark-btn ${isDone?'done':''}" onclick="markDone(${l.id})">
    ${isDone ? '✅ Tugatildi' : '✓ Tugatdim'}
  </button>
  <button class="nav-next" onclick="nextLesson()" ${hasNext?'':'disabled'}>
    ${hasNext ? escApp(ALL_LESSONS[idx+1].title) : 'Oxirgi dars'} →
  </button>
</div>`;
}

function renderNavRow() {
  const lesson = ALL_LESSONS.find(l => l.id === state.currentId);
  if (!lesson) return;
  const navRow = document.getElementById(`navRow_${lesson.id}`);
  if (!navRow) return;
  const isDone = state.done.has(lesson.id);
  const btn = navRow.querySelector('.mark-btn');
  if (btn) {
    btn.className = 'mark-btn' + (isDone?' done':'');
    btn.textContent = isDone ? '✅ Tugatildi' : '✓ Tugatdim';
  }
}


// ── Kod bloki qurish ─────────────────────────────────────────
function buildCodeBlock(l) {
  const codeLines = l.code || [];
  const edId = `cb_${l.id}`;

  const tableRows = codeLines.map(row => `
    <tr>
      <td class="cln">${row.n}</td>
      <td class="cc">${row.t}</td>
    </tr>`).join('');

  return `
<div class="cblock">
  <div class="cbar">
    <div class="cdots">
      <div class="cd cd-r"></div>
      <div class="cd cd-y"></div>
      <div class="cd cd-g"></div>
    </div>
    <span class="clang">Python · Tkinter</span>
    <button class="cbtn" id="${edId}_cpybtn" onclick="copyCode('${edId}','${escApp(l.plain||'')}')">
      📋 Nusxa
    </button>
  </div>
  <div class="code-body">
    <table class="ct"><tbody>${tableRows}</tbody></table>
  </div>
</div>`;
}

function copyCode(edId, plain) {
  // plain base64 encoded holda saqlash kerak emas — to'g'ridan attr-da
  // Darsdan plain kodni topamiz
  const lesson = ALL_LESSONS.find(l => `cb_${l.id}` === edId);
  const code = lesson?.plain || plain;
  navigator.clipboard.writeText(code).then(() => {
    const btn = document.getElementById(edId + '_cpybtn');
    if (btn) { btn.textContent = '✅ Nusxa'; btn.classList.add('ok'); }
    setTimeout(() => {
      if (btn) { btn.textContent = '📋 Nusxa'; btn.classList.remove('ok'); }
    }, 1800);
  }).catch(() => {
    if (typeof showToast === 'function') showToast('📋 Nusxa olindi!');
  });
}


// ── Loyiha renderlanishi ─────────────────────────────────────
function renderProject(p) {
  const diffColor = { 'Oson':'tag-green','O\'rta':'tag-orange','Qiyin':'tag-purple' };
  return `
<div class="lesson-hdr">
  <div class="ln-badge proj">${p.icon||'🏗️'}</div>
  <div class="ln-info">
    <h2>${escApp(p.title)}</h2>
    <p>${escApp(p.desc)}</p>
    <div class="ln-tags">
      <span class="ln-tag ${diffColor[p.difficulty]||'tag-blue'}">${escApp(p.difficulty)}</span>
      <span class="ln-tag tag-blue">⏱ ${escApp(p.time)}</span>
      ${(p.topics||[]).map(t=>`<span class="ln-tag tag-purple">${escApp(t)}</span>`).join('')}
    </div>
  </div>
</div>

<div class="sec-lbl">Loyiha bosqichlari</div>
<div class="taskbox">
  <h4>🗂️ Qadamlar</h4>
  <ol>${(p.steps||[]).map(s=>`<li>${escApp(s)}</li>`).join('')}</ol>
</div>

<div class="sec-lbl">To'liq loyiha kodi</div>
<div class="cblock">
  <div class="cbar">
    <div class="cdots">
      <div class="cd cd-r"></div><div class="cd cd-y"></div><div class="cd cd-g"></div>
    </div>
    <span class="clang">Python · ${escApp(p.title)}</span>
    <button class="cbtn" onclick="copyProjectCode(${p.id})">📋 Nusxa</button>
  </div>
  <div class="code-body">
    <table class="ct"><tbody>
      ${(p.plain||'').split('\n').map((line,i)=>`
        <tr>
          <td class="cln">${i+1}</td>
          <td class="cc">${typeof highlightPython==='function'
            ? highlightPython(line)
            : escApp(line)}</td>
        </tr>`).join('')}
    </tbody></table>
  </div>
</div>

<!-- Interaktiv editor -->
<div class="sec-lbl">Kodni sinab ko'ring</div>
${typeof buildInlineEditor==='function'
  ? buildInlineEditor('proj_'+p.id, p.plain||'')
  : ''}

<div class="nav-row">
  <button class="nav-prev" onclick="showView('projects')">← Barcha loyihalar</button>
  <button class="mark-btn" onclick="copyProjectCode(${p.id})">📋 Kodni nusxalash</button>
  <div></div>
</div>`;
}

function copyProjectCode(id) {
  const p = (window.PROJECTS||[]).find(x=>x.id===id);
  if (!p) return;
  navigator.clipboard.writeText(p.plain||'').then(()=>{
    if (typeof showToast==='function') showToast('📋 Loyiha kodi nusxalandi!');
  });
}

// ── Loyihalar grid ───────────────────────────────────────────
function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid || !window.PROJECTS?.length) return;
  const diffColor = { 'Oson':'#3fb950','O\'rta':'#f0883e','Qiyin':'#bc8cff' };
  grid.innerHTML = window.PROJECTS.map(p => `
    <div class="ov-card" onclick="gotoProject(${p.id}); showView('lessons')">
      <div class="ov-icon">${p.icon||'🏗️'}</div>
      <h3>${escApp(p.title)}</h3>
      <p>${escApp(p.desc)}</p>
      <div style="display:flex;gap:.5rem;margin-top:.6rem;flex-wrap:wrap">
        <span style="font-size:.72rem;padding:.2rem .6rem;border-radius:4px;
          background:rgba(88,166,255,.12);color:var(--accent)">
          ⏱ ${escApp(p.time)}
        </span>
        <span style="font-size:.72rem;padding:.2rem .6rem;border-radius:4px;
          background:${diffColor[p.difficulty]||'#58a6ff'}22;
          color:${diffColor[p.difficulty]||'#58a6ff'}">
          ${escApp(p.difficulty)}
        </span>
      </div>
      <div class="ov-count">${(p.topics||[]).join(' · ')}</div>
    </div>`).join('');
}


// ── Bosh sahifa (home view) ──────────────────────────────────
function renderHome() {
  const sections = {};
  ALL_LESSONS.forEach(l => {
    const s = l.section || 'Umumiy';
    if (!sections[s]) sections[s] = [];
    sections[s].push(l);
  });
  let html = `
    <div style="margin-bottom:1.5rem">
      <h2 style="font-size:1.3rem;font-weight:700;margin-bottom:.4rem">📚 Dars bo'limlari</h2>
      <p style="color:var(--ink2);font-size:.88rem">Boshlash uchun biror darsni tanlang</p>
    </div>
    <div class="overview-grid">`;

  const sectionIcons = {
    'Asoslar':'🧱','Vidjetlar':'🎛️','Layout':'📐','Hodisalar':'⚡',
    'Dialoglar':'💬','TTK':'✨','OOP':'🏗️','Fayl/DB':'💾',
    'Animatsiya':'🎬','Ilg\'or':'🚀'
  };

  Object.entries(sections).forEach(([sec, lessons]) => {
    const done = lessons.filter(l=>state.done.has(l.id)).length;
    const icon = sectionIcons[sec] || '📗';
    html += `
      <div class="ov-card" onclick="gotoLesson(${lessons[0].id})">
        <div class="ov-icon">${icon}</div>
        <h3>${escApp(sec)}</h3>
        <p style="font-size:.8rem;color:var(--ink2)">
          ${lessons.map(l=>escApp(l.title)).slice(0,3).join(', ')}${lessons.length>3?'...':''}
        </p>
        <div style="margin-top:.6rem">
          <div style="height:3px;background:var(--bg4);border-radius:2px;overflow:hidden">
            <div style="height:100%;background:var(--accent);width:${Math.round(done/lessons.length*100)}%;transition:.4s"></div>
          </div>
          <div class="ov-count" style="margin-top:.4rem">${done}/${lessons.length} tugatildi</div>
        </div>
      </div>`;
  });
  html += '</div>';
  return html;
}

// ── Qidiruv ──────────────────────────────────────────────────
function searchLessons() {
  state.search = document.getElementById('searchInput')?.value?.trim() || '';
  if (state.view === 'lessons') updateSidebar();
}

// ── Cheatsheet ───────────────────────────────────────────────
function renderCheatsheet() {
  const el = document.getElementById('cheatsheetContent');
  if (!el) return;

  const sections = [
    {
      title: '🧱 Asosiy tuzilma',
      items: [
        ['import tkinter as tk', 'Tkinter yuklanishi'],
        ['root = tk.Tk()', 'Asosiy oyna yaratish'],
        ['root.title("Sarlavha")', 'Oyna sarlavhasi'],
        ['root.geometry("WxH")', 'Oyna o\'lchami'],
        ['root.resizable(False, False)', 'O\'lchamni qulflash'],
        ['root.configure(bg="#000")', 'Fon rangi'],
        ['root.mainloop()', 'Asosiy sikl (oxirda)'],
      ]
    },
    {
      title: '🎛️ Asosiy vidjetlar',
      items: [
        ['tk.Label(root, text="...")', 'Matn ko\'rsatish'],
        ['tk.Button(root, text="...", command=f)', 'Bosiladigan tugma'],
        ['tk.Entry(root, width=20)', 'Bir qatorli kiritish'],
        ['tk.Text(root, height=10, width=40)', 'Ko\'p qatorli matn'],
        ['tk.Frame(root)', 'Konteyner/guruh'],
        ['tk.Canvas(root, width=400, height=300)', 'Chizish maydoni'],
        ['tk.Listbox(root, height=5)', 'Ro\'yxat'],
        ['tk.Scrollbar(root)', 'Aylantirish chizig\'i'],
        ['tk.Checkbutton(root, variable=boolvar)', 'Belgilash katakchasi'],
        ['tk.Radiobutton(root, variable=strvar, value="x")', 'Radio tugma'],
        ['tk.Scale(root, from_=0, to=100)', 'Slayder'],
        ['tk.Spinbox(root, from_=0, to=10)', 'Raqam tanlash'],
      ]
    },
    {
      title: '📐 Joylashuv',
      items: [
        ['widget.pack(side="top", fill="x")', 'pack — oddiy joylash'],
        ['widget.pack(expand=True, fill="both")', 'pack — to\'liq kengaytirish'],
        ['widget.grid(row=0, column=0, sticky="ew")', 'grid — qator/ustun'],
        ['widget.grid(columnspan=2)', 'grid — bir necha ustun'],
        ['widget.place(x=100, y=50)', 'place — aniq koordinata'],
        ['root.columnconfigure(0, weight=1)', 'Ustun o\'lchamini moslash'],
        ['padx=10, pady=5', 'Tashqi bo\'shliq'],
        ['ipadx=5, ipady=5', 'Ichki bo\'shliq'],
      ]
    },
    {
      title: '⚡ Hodisalar',
      items: [
        ['widget.bind("<Button-1>", func)', 'Chap klik'],
        ['widget.bind("<Return>", func)', 'Enter tugmasi'],
        ['widget.bind("<Key>", func)', 'Istalgan tugma'],
        ['widget.bind("<Motion>", func)', 'Sichqoncha harakati'],
        ['root.bind("<Control-s>", func)', 'Ctrl+S'],
        ['root.after(1000, func)', '1 soniyadan keyin chaqirish'],
        ['root.protocol("WM_DELETE_WINDOW", func)', 'Oyna yopilayotganda'],
      ]
    },
    {
      title: '📦 O\'zgaruvchilar (Var)',
      items: [
        ['tk.StringVar()', 'Matn o\'zgaruvchisi'],
        ['tk.IntVar()', 'Butun son'],
        ['tk.DoubleVar()', 'Kasr son'],
        ['tk.BooleanVar()', 'True/False'],
        ['var.get()', 'Qiymatni olish'],
        ['var.set("yangi")', 'Qiymatni o\'rnatish'],
        ['var.trace("w", callback)', 'O\'zgarishni kuzatish'],
        ['tk.Label(root, textvariable=var)', 'Avtomatik yangilanadigan label'],
      ]
    },
    {
      title: '💬 Dialoglar',
      items: [
        ['messagebox.showinfo("Sarlavha","Xabar")', 'Ma\'lumot dialogi'],
        ['messagebox.showwarning("Sarlavha","Ogohlantirish")', 'Ogohlantirish'],
        ['messagebox.showerror("Sarlavha","Xato")', 'Xato dialogi'],
        ['messagebox.askquestion("?","Savolmi?")', 'Ha/Yo\'q savol'],
        ['filedialog.askopenfilename()', 'Fayl ochish dialogi'],
        ['filedialog.asksaveasfilename()', 'Fayl saqlash dialogi'],
        ['colorchooser.askcolor()', 'Rang tanlash'],
      ]
    },
  ];

  el.innerHTML = sections.map(sec => `
    <div style="margin-bottom:1.5rem">
      <h3 style="font-size:1rem;font-weight:700;margin-bottom:.75rem">${sec.title}</h3>
      <table class="ltbl">
        <thead><tr><th>Kod</th><th>Tavsif</th></tr></thead>
        <tbody>
          ${sec.items.map(([code, desc]) => `
            <tr>
              <td><code style="font-size:.73rem">${escApp(code)}</code></td>
              <td>${escApp(desc)}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`).join('');
}


// ── Tema almashtirish ─────────────────────────────────────────
function toggleTheme() {
  const html = document.documentElement;
  const cur  = html.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  updateThemeBtn();
  saveState();
}

function updateThemeBtn() {
  const btn = document.getElementById('themeBtn') ||
              document.querySelector('.theme-btn');
  if (!btn) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  btn.textContent = isDark ? '☀️' : '🌙';
  btn.title = isDark ? 'Yorug\' mavzu' : 'Qorong\'i mavzu';
}

// ── Yordamchi funksiya ────────────────────────────────────────
function escApp(str) {
  if (str === undefined || str === null) return '';
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

// ── Klaviatura yorliqlari ─────────────────────────────────────
document.addEventListener('keydown', (e) => {
  // Agar input ichida bo'lsa — o'tkazib yubor
  if (['INPUT','TEXTAREA'].includes(e.target.tagName)) return;

  // ← → o'q tugmalari: prev/next dars
  if (e.key === 'ArrowLeft'  && !e.ctrlKey) { e.preventDefault(); prevLesson(); }
  if (e.key === 'ArrowRight' && !e.ctrlKey) { e.preventDefault(); nextLesson(); }

  // Ctrl+1..4: view almashtirish
  if (e.ctrlKey && e.key === '1') { e.preventDefault(); showView('lessons'); }
  if (e.ctrlKey && e.key === '2') { e.preventDefault(); showView('projects'); }
  if (e.ctrlKey && e.key === '3') { e.preventDefault(); showView('playground'); }
  if (e.ctrlKey && e.key === '4') { e.preventDefault(); showView('cheatsheet'); }

  // Ctrl+K: qidiruv fokus
  if (e.ctrlKey && e.key === 'k') {
    e.preventDefault();
    document.getElementById('searchInput')?.focus();
  }
});

// ── Oyna o'lchami o'zgarganda sidebar ─────────────────────────
window.addEventListener('resize', () => {
  const sidebar = document.getElementById('sidebarEl');
  if (!sidebar) return;
  if (window.innerWidth < 960) {
    sidebar.style.maxHeight = '280px';
  } else {
    sidebar.style.maxHeight = '';
  }
});

// ── ISHGA TUSHIRISH ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadState();

  // Birinchi marta kirish — kichik qo'llanma
  const firstVisit = !localStorage.getItem('tkinter_visited');
  if (firstVisit) {
    localStorage.setItem('tkinter_visited', '1');
    state.currentId = 1;
    state.currentType = 'lesson';
  }

  // View ko'rsatish
  showView('lessons');

  // Theme tugmasini yangilash
  updateThemeBtn();

  // Barcha inline editorlarni init qilish
  ALL_LESSONS.forEach(l => {
    setTimeout(() => {
      if (typeof edInit === 'function') edInit(`ed_${l.id}`);
      if (typeof edInit === 'function') edInit(`proj_${l.id}`);
    }, 200);
  });

  console.log(`🐍 Python Tkinter Kursi yuklandi.`);
  console.log(`📚 Jami: ${ALL_LESSONS.length} dars, ${window.PROJECTS?.length||0} loyiha`);
  console.log(`⌨  Yorliqlar: ← → (dars almashtirish), Ctrl+1-4 (bo'lim), Ctrl+K (qidiruv)`);
});
