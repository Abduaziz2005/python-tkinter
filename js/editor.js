// ============================================================
// EDITOR.JS — VS Code uslubida kod redaktori + syntax highlight
// ============================================================

// Python kalit so'zlari
const PY_KEYWORDS = new Set([
  'False','None','True','and','as','assert','async','await',
  'break','class','continue','def','del','elif','else','except',
  'finally','for','from','global','if','import','in','is',
  'lambda','nonlocal','not','or','pass','raise','return',
  'try','while','with','yield'
]);

const PY_BUILTINS = new Set([
  'print','len','range','int','str','float','list','dict','tuple',
  'set','bool','type','isinstance','enumerate','zip','map','filter',
  'sorted','reversed','open','input','format','repr','abs','max',
  'min','sum','round','hasattr','getattr','setattr','vars','dir'
]);

// ── Syntax highlight funksiyasi ──────────────────────────────
function highlightPython(code) {
  const lines = code.split('\n');
  return lines.map(line => highlightLine(line)).join('\n');
}


function highlightLine(line) {
  if (!line.trim()) return '';

  // Izoh — # dan keyin hammasi yashil
  const commentIdx = findCommentStart(line);
  let codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  let commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  let result = '';
  let i = 0;

  while (i < codePart.length) {
    // String: ' yoki " bilan boshlanadi
    if (codePart[i] === '"' || codePart[i] === "'") {
      const q = codePart[i];
      // Triple quote
      if (codePart.startsWith(q+q+q, i)) {
        const end = codePart.indexOf(q+q+q, i+3);
        const s = end >= 0 ? codePart.slice(i, end+3) : codePart.slice(i);
        result += `<span class="st">${escHtml(s)}</span>`;
        i = end >= 0 ? end+3 : codePart.length;
      } else {
        let j = i+1;
        while (j < codePart.length && codePart[j] !== q) {
          if (codePart[j] === '\\') j++;
          j++;
        }
        const s = codePart.slice(i, j+1);
        result += `<span class="st">${escHtml(s)}</span>`;
        i = j+1;
      }
      continue;
    }

    // F-string
    if ((codePart[i] === 'f' || codePart[i] === 'F') &&
        (codePart[i+1] === '"' || codePart[i+1] === "'")) {
      const q = codePart[i+1];
      let j = i+2;
      while (j < codePart.length && codePart[j] !== q) {
        if (codePart[j] === '\\') j++;
        j++;
      }
      const s = codePart.slice(i, j+1);
      result += `<span class="st">${escHtml(s)}</span>`;
      i = j+1;
      continue;
    }

    // Raqam
    if (/[0-9]/.test(codePart[i]) &&
        (i === 0 || /\W/.test(codePart[i-1]))) {
      let j = i;
      while (j < codePart.length && /[0-9._xXbBoO]/.test(codePart[j])) j++;
      result += `<span class="nm">${escHtml(codePart.slice(i,j))}</span>`;
      i = j;
      continue;
    }

    // Identifikator — kalit so'z, builtin yoki funksiya
    if (/[a-zA-Z_]/.test(codePart[i])) {
      let j = i;
      while (j < codePart.length && /\w/.test(codePart[j])) j++;
      const word = codePart.slice(i, j);

      // Funksiya chaqiruvi — keyin ( bor
      const nextNonSpace = codePart.slice(j).trimStart();
      const isFuncCall = nextNonSpace.startsWith('(');

      if (PY_KEYWORDS.has(word)) {
        result += `<span class="kw">${word}</span>`;
      } else if (PY_BUILTINS.has(word)) {
        result += `<span class="bi">${word}</span>`;
      } else if (isFuncCall) {
        result += `<span class="fn">${word}</span>`;
      } else if (/^[A-Z]/.test(word)) {
        result += `<span class="tp">${word}</span>`;
      } else {
        result += escHtml(word);
      }
      i = j;
      continue;
    }

    // Operator belgilar
    if (/[=+\-*\/<>!&|^~%@]/.test(codePart[i])) {
      result += `<span class="op">${escHtml(codePart[i])}</span>`;
      i++;
      continue;
    }

    result += escHtml(codePart[i]);
    i++;
  }

  if (commentPart) {
    result += `<span class="cm">${escHtml(commentPart)}</span>`;
  }

  return result;
}


function findCommentStart(line) {
  let inStr = null;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inStr) {
      if (c === '\\') { i++; continue; }
      if (c === inStr) inStr = null;
    } else {
      if (c === '"' || c === "'") inStr = c;
      if (c === '#') return i;
    }
  }
  return -1;
}

function escHtml(s) {
  return String(s)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;');
}

// ── Inline editor (dars ichidagi) ────────────────────────────
function buildInlineEditor(lessonId, initialCode) {
  const id = `ed_${lessonId}`;
  return `
<div class="editor-section" id="${id}">
  <div class="editor-tabs">
    <button class="etab active" onclick="edTab('${id}','edit',this)">✏ Kod yozish</button>
    <button class="etab" onclick="edTab('${id}','result',this)">▶ Natija</button>
  </div>
  <div class="editor-toolbar">
    <div class="e-tools">
      <button class="etool" onclick="edReset('${id}')">↺ Asl kod</button>
      <button class="etool" onclick="edClear('${id}')">✕ Tozala</button>
      <button class="etool" onclick="edCopy('${id}')">📋 Nusxa</button>
    </div>
    <button class="run-btn" onclick="edRun('${id}')">
      <span class="run-icon">▶</span> Ishga tushir
    </button>
  </div>
  <div class="editor-wrap" id="${id}_wrap">
    <div class="line-nums" id="${id}_nums">1</div>
    <textarea class="code-editor" id="${id}_ta"
      spellcheck="false"
      oninput="edUpdate('${id}')"
      onkeydown="edKeydown(event,'${id}')"
      onscroll="edSync('${id}')"
    >${escHtml(initialCode)}</textarea>
  </div>
  <div class="editor-output" id="${id}_out_wrap" style="display:none">
    <div class="output-head">
      <span>⚡ Natija</span>
      <button class="etool" onclick="edClearOut('${id}')">✕</button>
    </div>
    <div class="output-body" id="${id}_out">
      <span class="output-hint">▶ tugmasini bosing...</span>
    </div>
  </div>
</div>`;
}


// ── Editor funksiyalari ──────────────────────────────────────
const _edDefaults = {};

function edInit(id) {
  const ta = document.getElementById(id+'_ta');
  if (!ta) return;
  _edDefaults[id] = ta.value;
  edUpdateNums(id);
}

function edTab(id, tab, btn) {
  const wrap = document.getElementById(id+'_wrap');
  const outWrap = document.getElementById(id+'_out_wrap');
  document.querySelectorAll(`#${id} .etab`).forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  if (tab === 'edit') {
    if(wrap) wrap.style.display = 'flex';
    if(outWrap) outWrap.style.display = 'none';
  } else {
    edRun(id);
  }
}

function edUpdate(id) {
  edUpdateNums(id);
}

function edUpdateNums(id) {
  const ta = document.getElementById(id+'_ta');
  const nums = document.getElementById(id+'_nums');
  if (!ta || !nums) return;
  const lines = ta.value.split('\n').length;
  nums.innerHTML = Array.from({length: lines}, (_,i) => i+1).join('<br>');
}

function edSync(id) {
  const ta = document.getElementById(id+'_ta');
  const nums = document.getElementById(id+'_nums');
  if (ta && nums) nums.scrollTop = ta.scrollTop;
}

function edKeydown(e, id) {
  const ta = document.getElementById(id+'_ta');
  if (!ta) return;
  // Tab → 4 bo'shliq
  if (e.key === 'Tab') {
    e.preventDefault();
    const s = ta.selectionStart, en = ta.selectionEnd;
    ta.value = ta.value.slice(0,s) + '    ' + ta.value.slice(en);
    ta.selectionStart = ta.selectionEnd = s + 4;
    edUpdate(id);
    return;
  }
  // Ctrl+Enter → ishga tushir
  if (e.ctrlKey && e.key === 'Enter') {
    e.preventDefault();
    edRun(id);
  }
}

function edReset(id) {
  const ta = document.getElementById(id+'_ta');
  if (ta && _edDefaults[id] !== undefined) {
    ta.value = _edDefaults[id];
    edUpdate(id);
  }
}

function edClear(id) {
  const ta = document.getElementById(id+'_ta');
  if (ta) { ta.value = ''; edUpdate(id); }
}

function edCopy(id) {
  const ta = document.getElementById(id+'_ta');
  if (!ta) return;
  navigator.clipboard.writeText(ta.value).then(() => {
    showToast('📋 Nusxa olindi!');
  }).catch(() => {
    ta.select(); document.execCommand('copy');
    showToast('📋 Nusxa olindi!');
  });
}

function edClearOut(id) {
  const outWrap = document.getElementById(id+'_out_wrap');
  if(outWrap) outWrap.style.display = 'none';
}

// Python kod simulyatsiyasi (brauzerda haqiqiy Python ishlamaydi)
function edRun(id) {
  const ta = document.getElementById(id+'_ta');
  const outEl = document.getElementById(id+'_out');
  const outWrap = document.getElementById(id+'_out_wrap');
  if (!ta || !outEl) return;

  const code = ta.value;
  if (outWrap) outWrap.style.display = 'block';

  // Tab ni result ga o'tkazish
  document.querySelectorAll(`#${id} .etab`).forEach(b=>b.classList.remove('active'));
  const tabs = document.querySelectorAll(`#${id} .etab`);
  if(tabs[1]) tabs[1].classList.add('active');
  const wrap = document.getElementById(id+'_wrap');
  if(wrap) wrap.style.display = 'none';

  const result = simulatePython(code);
  outEl.innerHTML = result.html;
  outEl.className = 'output-body' + (result.isError ? ' output-err' : '');
}

// ── Python simulyatsiya ──────────────────────────────────────
function simulatePython(code) {
  const lines = code.split('\n');
  const output = [];
  let hasError = false;

  // Sintaks tekshiruv
  const syntaxErr = checkSyntax(code);
  if (syntaxErr) {
    return { html: `<span class="output-err">${escHtml(syntaxErr)}</span>`, isError: true };
  }

  // print() larni topib chiqarish
  const printRe = /print\s*\((.+)\)/g;
  let m;
  const fullCode = code;
  while ((m = printRe.exec(fullCode)) !== null) {
    const arg = m[1].trim();
    const val = evalPrintArg(arg, code);
    if (val !== null) output.push(val);
  }

  // Tkinter kod bo'lsa — oyna simulyatsiyasi
  if (code.includes('tk.Tk()') || code.includes('tkinter')) {
    const title = extractTitle(code);
    const geo = extractGeometry(code);
    const widgets = extractWidgets(code);
    const simHtml = buildWindowSim(title, geo, widgets);
    if (output.length > 0) {
      return { html: simHtml + '\n<span style="color:#8b949e">Terminal:\n</span>' + output.map(escHtml).join('\n'), isError: false };
    }
    return { html: simHtml, isError: false };
  }

  if (output.length === 0) {
    return { html: '<span class="output-hint">⚠ Chiqarish yo\'q. print() qo\'shing.</span>', isError: false };
  }
  return { html: output.map(l => escHtml(l)).join('\n'), isError: hasError };
}


function checkSyntax(code) {
  // Oddiy sintaks xatolar
  const lines = code.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    // Unclosed string
    const sq = (l.match(/'/g)||[]).length;
    const dq = (l.match(/"/g)||[]).length;
    // (bu soddalashtirilgan)
  }
  return null;
}

function evalPrintArg(arg, fullCode) {
  // f-string oddiy qiymatlar
  arg = arg.trim();
  if ((arg.startsWith('"') && arg.endsWith('"')) ||
      (arg.startsWith("'") && arg.endsWith("'"))) {
    return arg.slice(1,-1);
  }
  if (arg.startsWith('f"') || arg.startsWith("f'")) {
    let s = arg.slice(2,-1);
    s = s.replace(/\{[^}]+\}/g, m => {
      const expr = m.slice(1,-1);
      // Oddiy o'zgaruvchilarni topish
      const varMatch = fullCode.match(new RegExp(`${expr}\\s*=\\s*([\\w"']+)`));
      if (varMatch) return varMatch[1].replace(/['"]/g,'');
      return m;
    });
    return s;
  }
  // Raqam
  if (/^[\d.]+$/.test(arg)) return arg;
  // O'zgaruvchi
  const varMatch = fullCode.match(new RegExp(`\\b${arg}\\s*=\\s*([^\\n]+)`));
  if (varMatch) {
    const val = varMatch[1].trim();
    if ((val.startsWith('"')&&val.endsWith('"'))||(val.startsWith("'")&&val.endsWith("'")))
      return val.slice(1,-1);
    return val;
  }
  return arg;
}

function extractTitle(code) {
  const m = code.match(/\.title\s*\(\s*["']([^"']+)["']\s*\)/);
  return m ? m[1] : 'Mening Dasturim';
}

function extractGeometry(code) {
  const m = code.match(/\.geometry\s*\(\s*["'](\d+)x(\d+)["']\s*\)/);
  return m ? { w: parseInt(m[1]), h: parseInt(m[2]) } : { w: 400, h: 300 };
}

function extractWidgets(code) {
  const widgets = [];
  // Label
  const labelRe = /(?:tk\.)?Label\([^,]+,\s*text\s*=\s*["']([^"']+)["'][^)]*\)/g;
  let m;
  while ((m = labelRe.exec(code)) !== null) widgets.push({type:'label', text: m[1]});
  // Button
  const btnRe = /(?:tk\.)?Button\([^,]+,\s*text\s*=\s*["']([^"']+)["'][^)]*\)/g;
  while ((m = btnRe.exec(code)) !== null) widgets.push({type:'button', text: m[1]});
  // Entry
  const entryRe = /(?:tk\.)?Entry\([^)]*\)/g;
  while ((m = entryRe.exec(code)) !== null) widgets.push({type:'entry'});
  return widgets;
}

function buildWindowSim(title, geo, widgets) {
  const scale = Math.min(1, 500 / Math.max(geo.w, 1));
  const simW = Math.min(geo.w * scale, 500);
  const simH = Math.min(geo.h * scale, 320);
  let widgetHtml = '';
  widgets.forEach(w => {
    if (w.type === 'label') {
      widgetHtml += `<div style="padding:6px 10px;font-size:.82rem;color:#d4d4d4">${escHtml(w.text)}</div>`;
    } else if (w.type === 'button') {
      widgetHtml += `<button style="margin:4px 8px;padding:5px 14px;background:#3a3a3a;color:#d4d4d4;border:1px solid #555;border-radius:3px;font-size:.8rem;cursor:default">${escHtml(w.text)}</button>`;
    } else if (w.type === 'entry') {
      widgetHtml += `<input type="text" style="margin:4px 8px;padding:4px 8px;background:#1e1e1e;color:#d4d4d4;border:1px solid #555;border-radius:2px;font-size:.8rem;outline:none" readonly>`;
    }
  });
  return `<div style="font-family:'JetBrains Mono',monospace;font-size:.7rem;color:#8b949e;margin-bottom:6px">🖥 Tkinter Oyna Simulyatsiyasi:</div>
<div style="width:${simW}px;border:1px solid #555;border-radius:4px;overflow:hidden;background:#2d2d2d;display:inline-block;">
  <div style="background:#3c3c3c;padding:5px 8px;display:flex;align-items:center;gap:5px;border-bottom:1px solid #555">
    <span style="width:10px;height:10px;border-radius:50%;background:#ff5f57;display:inline-block"></span>
    <span style="width:10px;height:10px;border-radius:50%;background:#febc2e;display:inline-block"></span>
    <span style="width:10px;height:10px;border-radius:50%;background:#28c840;display:inline-block"></span>
    <span style="color:#999;font-size:.7rem;margin-left:6px">${escHtml(title)}</span>
  </div>
  <div style="min-height:${simH*0.6}px;padding:12px;display:flex;flex-direction:column;align-items:flex-start">
    ${widgetHtml || '<span style="color:#555;font-size:.75rem;padding:10px">Bo\'sh oyna</span>'}
  </div>
</div>`;
}

// ── Playground (alohida katta editor) ───────────────────────
function pgRun() {
  const code = document.getElementById('pgEditor')?.value || '';
  const out = document.getElementById('pgOutput');
  if (!out) return;
  const result = simulatePython(code);
  out.innerHTML = result.html;
}

function pgClear() {
  const ed = document.getElementById('pgEditor');
  if (ed) { ed.value = ''; ed.focus(); }
  const out = document.getElementById('pgOutput');
  if (out) out.innerHTML = '<span style="color:var(--ink3);font-style:italic">▶ Ishga tushirish uchun yuqoridagi tugmani bosing...</span>';
}

function pgFormat() {
  const ed = document.getElementById('pgEditor');
  if (!ed) return;
  // Oddiy format: bo'sh qatorlarni qisqartirish
  ed.value = ed.value.replace(/\n{3,}/g, '\n\n').trimEnd();
  showToast('✨ Format qo\'llandi');
}

function pgCopy() {
  const ed = document.getElementById('pgEditor');
  if (!ed) return;
  navigator.clipboard.writeText(ed.value).then(() => showToast('📋 Nusxa olindi!'));
}

function showToast(msg) {
  let t = document.getElementById('__toast');
  if (!t) {
    t = document.createElement('div');
    t.id = '__toast';
    t.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%) translateY(10px);background:#21262d;border:1px solid #30363d;border-radius:8px;padding:8px 18px;font-size:.82rem;color:#e6edf3;z-index:9999;opacity:0;transition:.25s;pointer-events:none';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = '1'; t.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => {
    t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(10px)';
  }, 2200);
}
