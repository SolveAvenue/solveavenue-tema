// Un poco mejor. Los textos están en es.js y en.js; aquí solo hay lógica.
{
const PUBLIC_URL = 'https://claude.ai/artifact/JHUpas9yc1zBDMve2WVbod'; // dirección que llevan los enlaces de las tarjetas
const $ = id => document.getElementById(id);
const t = () => window.T[L];
const pick = (a, n) => a[n % a.length];
const wait = ms => new Promise(r => setTimeout(r, ms));
const rnd = n => Math.floor(Math.random() * n);

// Un camino por estado de ánimo. Con el enfado se respira antes de escribir.
const PATHS = [
  ['desahogo','respirar','elogio','pesa','tarjeta'],
  ['respirar','ordenar','elogio','pesa','tarjeta'],
  ['desahogo','decirlo','elogio','pesa','tarjeta'],
  ['voz','elogio','respirar','pesa','tarjeta'],
  ['aqui','paso','elogio','pesa','tarjeta'],
  ['respirar','desahogo','elogio','pesa','tarjeta'],
  ['frasco','elogio','tarjeta']];
// Herramientas: color del azulejo, icono y qué proponer después.
const TOOLS = {
  desahogo:['#ff9f86','M8 12h38v26H24l-9 8v-8H8zM17 21h20M17 29h13',['respirar','decirlo','elogios']],
  carta:['#ffd166','M7 14h40v27H7zM7 15l20 16 20-16',['respirar','decirlo','frasco']],
  decirlo:['#a9dcc3','M6 10h27v18H17l-6 6v-6H6zM38 20h10v17h-5v6l-6-6H24v-4',['tarjetas','desahogo','respirar']],
  respirar:['#9fd8de','M6 20h25a6 6 0 1 0-6-6M6 28h35a6 6 0 1 1-6 6M6 36h17a5 5 0 1 1-5 5',['aqui','desahogo','elogios']],
  elogios:['#ffb3a0','M27 45S8 33 8 20a9 9 0 0 1 19-4 9 9 0 0 1 19 4c0 13-19 25-19 25z',['tarjetas','frasco','voz']],
  ordenar:['#ffe2ab','M9 11h14v14H9zM9 31h14v14H9zM31 15h14M31 22h9M31 35h14M31 42h9M12 18l3 3 5-6',['paso','respirar','desahogo']],
  voz:['#cfe8a9','M10 22v10h8l11 9V13l-11 9zM36 20q6 7 0 14M42 14q11 13 0 26',['elogios','carta','respirar']],
  aqui:['#9fd8de','M27 48S11 33 11 21a16 16 0 0 1 32 0c0 12-16 27-16 27zM27 27a6 6 0 1 0 0-12 6 6 0 0 0 0 12z',['respirar','paso','ordenar']],
  paso:['#ffd166','M7 45h11V34h11V23h11V12h8',['frasco','elogios','aqui']],
  frasco:['#cfe8a9','M16 8h22v7H16zM17 15q-7 4-7 11v15q0 6 6 6h22q6 0 6-6V26q0-7-7-11M27 39s-7-4-7-9a3.500 3.500 0 0 1 7-1 3.500 3.500 0 0 1 7 1c0 5-7 9-7 9z',['elogios','tarjetas','paso']],
  burbujas:['#ffb3a0','M20 34a13 13 0 1 0 0-26 13 13 0 0 0 0 26zM39 45a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM14 17q2-4 6-4',['respirar','desahogo','paso']],
  tarjetas:['#a9dcc3','M9 9h36v36H9zM27 38s-10-6-10-13a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 7-10 13-10 13z',['elogios','decirlo','frasco']]
};
const TINT = {desahogo:1,carta:1,decirlo:3,respirar:2,elogios:4,ordenar:2,voz:1,aqui:2,paso:3,frasco:4,burbujas:1,tarjetas:5};
// Frases que muestran los teléfonos de ayuda antes de seguir. Se comprueba solo en el navegador.
const RISK = /suicid|matarme|quitarme la vida|(quiero|querr[ií]a|ganas de|prefer[ií]r[ií]a) (morir|desaparecer)|no quiero (seguir )?vivi|hacerme da[ñn]o|cortarme|autolesi|acabar con todo|kill(ing)? myself|end (it all|my life)|want to die|wanna die|don.?t want to (live|be here|be alive)|hurt(ing)? myself|cut(ting)? myself|self.?harm|better off (dead|without me)/i;
const PAL = [['#7fcbd6','#ffe2ab','#16302f'],['#ff9a76','#ffe0a3','#2b1008'],['#bfe3a0','#fff3c4','#16302f'],['#1d3b42','#3f6a6e','#ffffff'],['#ffb8b0','#ffe9dc','#3a1418'],['#2f8f9d','#a9dcd6','#ffffff']];

const EMB = /^(es|en)$/.test(window.name) ? window.name : ''; // idioma que pide la página que lo incrusta
let L = EMB || ((navigator.language || 'es').startsWith('es') ? 'es' : 'en');
if (EMB) { $('lang').hidden = true; document.documentElement.classList.add('emb'); }
const FRESH = {view:'inicio', path:null, i:0, mood:null, w:6, w2:6, ans:[null,null,null], name:'', v:0, occ:0, card:0, pal:0, prop:0, forW:0, pat:0, min:1, way:0, dur:0, top:0};
let S = {...FRESH};
let priv = {};          // lo que se escribe: solo en memoria, nunca se guarda
let run = 0, audio = null, idle = 0;

// Memoria del dispositivo: días de visita, frasco y elogios guardados.
const KEY = 'un-poco-mejor';
const disk = () => { try { return {days:[], jar:[], favs:[], ...JSON.parse(localStorage.getItem(KEY) || '{}')}; } catch { return {days:[], jar:[], favs:[]}; } };
const keep = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} };
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dayN = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

const btns = (attr, list, on) => list.map((x, i) => `<button data-${attr}="${i}" class="${on===i?'sel':''}" aria-pressed="${on===i}">${x}</button>`).join('');
const onAll = (sel, fn) => $('m').querySelectorAll(sel).forEach(b => b.onclick = () => fn(b));
const mark = (sel, b) => $('m').querySelectorAll(sel).forEach(o => { o.classList.toggle('sel', o===b); o.setAttribute('aria-pressed', o===b); });
const copyTo = async s => { let ok = true; try { await navigator.clipboard.writeText(s); } catch { ok = false; } if ($('note')) $('note').textContent = ok ? t().copied : t().nocopy; };
const guard = (text, then) => { if (!RISK.test(text)) return then(); $('dlg').onclose = () => { $('dlg').onclose = null; then(); }; help(); };

// Pinta una pantalla. "stage" (0-5) decide el cielo, de lluvia a sol.
const show = (stage, html) => {
  run++; clearTimeout(idle);
  if (S.path) stage = Math.max(1, Math.round(1 + S.i / (S.path.length - 1) * 4));
  $('sky').dataset.s = stage;
  $('dots').innerHTML = S.path ? S.path.map((_, i) => `<i class="${i===S.i?'on':''}"></i>`).join('') : '';
  $('m').innerHTML = html;
  if (!document.body.dataset.used) return;
  scrollTo({top:0});
  const h = $('m').querySelector('h1'); if (h) { h.tabIndex = -1; h.focus({preventScroll:true}); }
};
const quiet = () => { if (audio) { audio.ctx.close(); audio = null; } };

// Navegación
const go = id => { if (location.hash.slice(1) === id) render(); else location.hash = id; };
const home = () => { S = {...FRESH, name:S.name, pal:S.pal}; priv = {}; go('inicio'); };
const next = () => {
  if (S.path) { if (S.i < S.path.length - 1) { S.i++; render(); } else home(); return; }
  after();
};
const render = () => {
  quiet(); $('m').className = '';
  const id = S.path ? S.path[S.i] : S.view;
  (VIEWS[id] || VIEWS.inicio)();
  below(S.path ? null : id);
};
const route = () => {
  const h = location.hash.slice(1), c = h.match(/^c-(es|en)-([0-5])-([0-7])-([0-7])-([0-4])$/);
  if (c) {
    L = c[1]; const list = t().cards[+c[3]];
    S = {...FRESH, view:'recibida', pal:+c[2], occ:+c[3], card:+c[4] % list.length, prop:+c[5]}; chrome(); return render();
  }
  if (h === 'recorrido' && S.path) return render();
  S.path = null; S.view = TOOLS[h] ? h : 'inicio'; priv = priv.pass ? {pass:priv.pass} : {}; render();
};
const startPath = mood => { S = {...FRESH, name:S.name, w:S.w, mood, path:PATHS[mood], i:0, occ:mood===2 ? 2 : 0}; priv = {}; go('recorrido'); };

// Botón "saltar" que solo sale dentro de un camino
const skip = () => S.path ? `<button class="txt" id="sk">${t().skip}</button>` : '';
const bindSkip = () => { if ($('sk')) $('sk').onclick = next; };
const scale = (id, label, v) => `<div class="scale"><label for="${id}">${label}</label><output id="${id}o" for="${id}">${v}</output><input type="range" id="${id}" min="0" max="10" value="${v}"><div><span>${t().lo}</span><span>${t().hi}</span></div></div>`;
const bindScale = (id, key) => { $(id).oninput = e => { S[key] = +e.target.value; $(id+'o').textContent = S[key]; }; };

const VIEWS = {
inicio() {
  const x = t();
  show(0, `<h1>${x.h0}</h1><p>${x.p0}</p><button class="go" id="vent">${x.ventNow}</button><p class="lbl">${x.orMood}</p><div class="row">${btns('m', x.moods, S.mood)}</div>
  ${S.mood===null ? '' : (S.mood===6 ? '' : scale('w', x.w0, S.w)) + `<p id="path">${x.path} ${PATHS[S.mood].map(p => x.steps[p]).join(', ')}</p><button class="go" id="st">${x.start}</button>`}
  <div class="row"><button class="txt" id="oc">${x.onlyC}</button><button class="txt" id="os">${x.onlyS}</button></div>`);
  onAll('[data-m]', b => { S.mood = +b.dataset.m; $('m').className = 'still'; VIEWS.inicio(); $('st').focus({preventScroll:true}); $('st').scrollIntoView({block:'center'}); });
  if (S.mood !== null) { if ($('w')) bindScale('w','w'); $('st').onclick = () => startPath(S.mood); }
  $('vent').onclick = () => go('desahogo'); $('oc').onclick = () => go('elogios'); $('os').onclick = () => go('tarjetas');
},

desahogo() {
  const x = t();
  show(1, `<h1>${S.path ? x.h1[S.mood] : x.venT}</h1><div id="ask" aria-live="polite"><span>${x.p1}</span></div>
  <textarea class="big" id="tx" maxlength="6000" autocomplete="off" aria-label="${x.venT}" placeholder="${x.ph}"></textarea>
  <div class="q" id="sts"><b>${x.topQ}</b><div class="row tight">${btns('tp', x.topics, S.top)}</div><b>${x.startQ}</b><div class="row tight" id="stl"></div></div>
  <div class="row"><button class="go" id="go">${x.venDone}</button>${S.path ? `<button class="txt" id="sk">${x.nowrite}</button>` : ''}</div>`);
  const tx = $('tx'); tx.value = priv.vent || ''; let n = 0;
  const nudge = () => { if (!$('ask')) return; $('ask').innerHTML = `<span>${n % 2 && S.top ? pick(x.topA[S.top], n++ >> 1) : pick(x.asks, n++)}</span><small>${x.fixed}</small>`; };
  tx.oninput = () => { priv.vent = tx.value; clearTimeout(idle); if (tx.value.trim().length > 15) idle = setTimeout(nudge, 4500); };
  const openers = () => { const l = x.topS[S.top] || x.starts; $('stl').innerHTML = btns('st', l.map(s => s.trim()+'…')); onAll('[data-st]', b => { const s = l[b.dataset.st]; tx.value = (tx.value.trim() ? tx.value.trimEnd()+'\n' : '') + s; priv.vent = tx.value; tx.focus(); tx.setSelectionRange(tx.value.length, tx.value.length); }); };
  onAll('[data-tp]', b => { S.top = +b.dataset.tp; mark('[data-tp]', b); openers(); }); openers();
  bindSkip();
  $('go').onclick = () => { const v = tx.value.trim(); if (!v) return tx.focus(); guard(v, () => fate(v, VIEWS.desahogo)); };
},

carta() {
  const x = t(), who = priv.who;
  if (who === undefined) {
    show(1, `<h1>${x.carH}</h1><div class="row">${btns('c', x.carW)}</div>`);
    return onAll('[data-c]', b => { priv.who = +b.dataset.c; priv.letter = x.carS[priv.who]; VIEWS.carta(); });
  }
  show(1, `<h1>${x.carW[who]}</h1><textarea class="big" id="tx" maxlength="6000" autocomplete="off" aria-label="${x.carT}"></textarea><p id="idea" role="status"></p><div class="row"><button class="go" id="go">${x.carE}</button><button id="id">${x.carI}</button></div>`);
  let k = 0; $('id').onclick = () => $('idea').textContent = pick(x.carA, k++);
  const tx = $('tx'); tx.value = priv.letter; tx.oninput = () => priv.letter = tx.value; tx.focus({preventScroll:true}); tx.setSelectionRange(tx.value.length, tx.value.length);
  $('go').onclick = () => { const v = tx.value.trim(); if (v) guard(v, () => fate(v, VIEWS.carta)); };
},

decirlo() {
  const x = t(), a = priv.dec = priv.dec || [null,null,null];
  show(3, `<h1>${x.decH}</h1>${x.decQ.map((q, i) => `<div class="q" role="group" aria-label="${q}"><b>${q}</b><div class="row tight">${x.decA[i].map((o, j) => `<button data-q="${i}" data-o="${j}" class="${a[i]===j?'sel':''}" aria-pressed="${a[i]===j}">${o}</button>`).join('')}</div></div>`).join('')}<div id="out" class="q" style="width:100%"></div>${skip()}`);
  const fill = () => {
    if (a.includes(null)) return;
    const msg = [x.decM[0][a[0]], x.decM[1][a[1]], a[0]===3 ? x.decPro[a[2]] : x.decM[2][a[2]]].join(' ');
    $('out').innerHTML = `<textarea id="dm" rows="5" aria-label="${x.decE}"></textarea><p>${x.decE}</p><p id="note" role="status"></p><div class="row"><button class="go" id="cp">${x.copyT}</button><button id="nx">${x.next}</button></div><p>${x.decOk}</p>`;
    $('dm').value = msg; $('cp').onclick = () => copyTo($('dm').value); $('nx').onclick = next;
  };
  onAll('[data-q]', b => { a[b.dataset.q] = +b.dataset.o; mark(`[data-q="${b.dataset.q}"]`, b); fill(); });
  fill(); bindSkip();
},

respirar() {
  const x = t();
  // [texto, tamaño del círculo, milisegundos, volumen]
  const P = [[[x.b[0],1.05,3200,.3],[x.b[1],1.25,1300,.36],[x.b[2],.6,5700,.06]],
             [[x.bIn,1.2,4000,.34],[x.hold,1.2,4000,.34],[x.bOut,.6,4000,.06],[x.hold,.6,4000,.06]],
             [[x.bIn,1.2,4000,.32],[x.bOut,.6,6000,.05]],
             [[x.bIn,1.2,4000,.32],[x.hold,1.2,7000,.32],[x.bOut,.6,8000,.05]],
             [[x.bIn,1.2,5000,.32],[x.bOut,.6,5000,.05]]];
  const MIN = [1,3,5,10], four = () => !S.path && S.pat === 3, info = () => { if (S.path) return; $('bp').textContent = x.patD[S.pat]; $('mn').style.display = four() ? 'none' : ''; };
  show(2, `<h1>${S.path ? x.h2 : x.tools.respirar[0]}</h1><p id="bp">${S.path ? x.p2 : ''}</p>${S.path ? '' : `<div class="row tight">${btns('p', x.pats, S.pat)}</div><div class="row tight" id="mn">${btns('n', MIN.map(x.mins), MIN.indexOf(S.min))}</div>`}<div id="orb"><b id="ot" aria-live="polite"></b></div><div class="row"><button class="go" id="go">${x.bstart}</button><button id="sd" aria-pressed="false">${x.sOn}</button><button class="txt" id="end" ${S.path ? '' : 'hidden'}>${x.skip}</button></div>`);
  onAll('[data-p]', b => { S.pat = +b.dataset.p; mark('[data-p]', b); info(); });
  onAll('[data-n]', b => { S.min = MIN[b.dataset.n]; mark('[data-n]', b); });
  info();
  $('end').onclick = next;
  $('sd').onclick = () => { sound(); $('sd').setAttribute('aria-pressed', !!audio); $('sd').textContent = audio ? x.sOff : x.sOn; };
  $('go').onclick = async () => {
    const me = run, seq = P[S.path ? 0 : S.pat], total = four() ? 4 * 19000 : (S.path ? 1 : S.min) * 60000, t0 = performance.now(), orb = $('orb');
    $('go').remove(); $('end').hidden = false; $('m').querySelectorAll('.tight').forEach(e => e.remove());
    const tick = setInterval(() => { if (run !== me) return clearInterval(tick); $('bp').textContent = x.remain(Math.max(0, Math.ceil((total - (performance.now()-t0)) / 1000))); }, 250);
    while (run === me && performance.now() - t0 < total - 2000) for (const [txt, k, ms, vol] of seq) {
      if (run !== me) return;
      $('ot').textContent = txt; orb.style.setProperty('--t', ms+'ms'); orb.style.setProperty('--k', k);
      if (audio) audio.g.gain.linearRampToValueAtTime(vol, audio.ctx.currentTime + ms/1000);
      await wait(ms);
    }
    clearInterval(tick); if (run !== me) return;
    $('ot').textContent = ''; $('bp').textContent = x.ready; $('end').className = 'go'; $('end').textContent = x.next;
  };
},

// Preguntas y elogio a medida, dentro de los caminos
elogio() {
  const x = t();
  show(3, `<h1>${x.h3}</h1><p>${x.p3}</p>${x.q.map((q, i) => `<div class="q" role="group" aria-label="${q}"><b>${q}</b><div class="row tight">${x.a[i].map((o, j) => `<button data-q="${i}" data-o="${j}" class="${S.ans[i]===j?'sel':''}" aria-pressed="${S.ans[i]===j}">${o}</button>`).join('')}</div></div>`).join('')}<input type="text" id="nm" maxlength="24" autocomplete="off" placeholder="${x.name}" aria-label="${x.name}"><p id="note" role="status"></p><button class="go" id="go">${x.make}</button>`);
  $('nm').value = S.name; $('nm').oninput = e => S.name = e.target.value;
  onAll('[data-q]', b => { S.ans[b.dataset.q] = +b.dataset.o; mark(`[data-q="${b.dataset.q}"]`, b); $('note').textContent = ''; });
  $('go').onclick = () => { if (S.ans.includes(null)) return $('note').textContent = x.need; praise(); };
},

pesa() {
  const x = t();
  show(5, `<h1>${x.h5}</h1><p>${x.p5}</p>${scale('w2', x.w0, S.w2)}<button class="go" id="go">${x.done}</button>`);
  bindScale('w2','w2'); $('go').onclick = next;
},

elogios() {
  const x = t(); let line = '';
  show(4, `<h1>${x.tools.elogios[0]}</h1><div class="row tight">${btns('f', x.forW, S.forW)}</div><div class="big-line" id="ln" aria-live="polite"></div><div class="row"><button class="go" id="mo">${x.oneMore}</button><button id="kp">${x.keep}</button><button id="cp">${x.copyB}</button><button id="tc">${x.toCard}</button></div><p id="note" role="status"></p><div id="fv" class="q" style="width:100%"></div>`);
  const another = () => { const l = x.comp[S.forW]; let n; do n = l[rnd(l.length)]; while (n === line); line = n; $('ln').textContent = n; $('note').textContent = ''; };
  const favs = () => {
    const d = disk(); $('fv').innerHTML = d.favs.length ? `<b>${x.favs}</b><ul class="list"></ul>` : '';
    d.favs.forEach((f, i) => { const li = document.createElement('li'), s = document.createElement('span'), b = document.createElement('button'); s.textContent = f; b.textContent = x.del; b.onclick = () => { const e = disk(); e.favs.splice(i, 1); keep(e); favs(); }; li.append(s, b); $('fv').lastChild.append(li); });
  };
  onAll('[data-f]', b => { S.forW = +b.dataset.f; mark('[data-f]', b); another(); });
  $('mo').onclick = another; $('cp').onclick = () => copyTo(line);
  $('kp').onclick = () => { const d = disk(); if (!d.favs.includes(line)) { d.favs.unshift(line); keep(d); } favs(); $('note').textContent = x.kept; };
  $('tc').onclick = () => { priv = {pass:line}; go('tarjetas'); };
  another(); favs();
},

burbujas() {
  const x = t(); let n = x.pops.length;
  show(1, `<h1>${x.popH}</h1><p id="note" role="status">${x.popP(n)}</p><div class="bub">${btns('b', x.pops)}</div><div class="row"><button class="go" id="go">${x.next}</button></div>`);
  onAll('[data-b]', b => { if (b.classList.contains('pop')) return; b.classList.add('pop'); b.disabled = true; blip(); $('note').textContent = x.popP(--n); if (!n) { $('sky').dataset.s = 3; $('go').focus(); } });
  $('go').onclick = next;
},

ordenar() {
  const x = t(), list = priv.sort = priv.sort || [];
  show(2, `<h1>${x.ordH}</h1><p>${x.ordP}</p><form class="add" id="fm"><input type="text" id="it" maxlength="140" autocomplete="off" placeholder="${x.ordPh}" aria-label="${x.ordP}"><button class="go">${x.add}</button></form><ul class="list" id="ls"></ul><p id="note" role="status"></p><div class="row"><button class="go" id="go">${x.next}</button>${skip()}</div>`);
  const draw = () => { $('ls').innerHTML = ''; list.forEach((e, i) => {
    const li = document.createElement('li'), s = document.createElement('span'); s.textContent = e.txt; li.append(s);
    [x.mineT, x.notT].forEach((l, k) => { const b = document.createElement('button'); b.textContent = l; b.className = e.k===k ? 'sel' : ''; b.setAttribute('aria-pressed', e.k===k); b.onclick = () => { e.k = k; draw(); $('ls').children[i].querySelectorAll('button')[k].focus(); }; li.append(b); });
    $('ls').append(li); }); };
  $('fm').onsubmit = e => { e.preventDefault(); const v = $('it').value.trim(); if (!v) return; guard(v, () => { list.unshift({txt:v, k:null}); $('it').value = ''; $('note').textContent = ''; draw(); $('it').focus(); }); };
  $('go').onclick = () => {
    if (!list.length || list.some(e => e.k === null)) return $('note').textContent = x.ordNeed;
    show(3, `<h1>${x.tools.ordenar[1]}</h1><div class="two">${[0,1].map(k => list.some(e => e.k===k) ? `<div class="${k?'off':''}"><h2>${k ? x.notT : x.mineT}</h2><ul id="u${k}"></ul><p>${k ? x.ordN : x.ordM}</p></div>` : '').join('')}</div><button class="go" id="nx">${x.next}</button>`);
    list.forEach(e => { const li = document.createElement('li'); li.textContent = e.txt; $('u'+e.k).append(li); });
    $('nx').onclick = next;
  };
  draw(); bindSkip();
},

voz() {
  const x = t();
  show(1, `<h1>${x.vozH}</h1><p>${x.vozP}</p><textarea id="v1" rows="2" maxlength="400" autocomplete="off" aria-label="${x.vozH}" placeholder="${x.vozPh}"></textarea><h2>${x.voz2}</h2><textarea id="v2" rows="3" maxlength="600" autocomplete="off" aria-label="${x.voz2}" placeholder="${x.voz2Ph}"></textarea><div class="row"><button class="go" id="go">${x.vozGo}</button>${skip()}</div>`);
  $('v1').value = priv.v1 || ''; $('v2').value = priv.v2 || '';
  $('v1').oninput = e => priv.v1 = e.target.value; $('v2').oninput = e => priv.v2 = e.target.value; bindSkip();
  $('go').onclick = () => {
    const a = $('v1').value.trim(), b = $('v2').value.trim(); if (!a) return $('v1').focus(); if (!b) return $('v2').focus();
    guard(a+' '+b, () => { show(4, `<h1 id="yes" style="overflow-wrap:anywhere"></h1><p>${x.voz3}</p><p id="note" role="status"></p><div class="row"><button class="go" id="nx">${x.next}</button><button id="cp">${x.copyB}</button></div>`); $('yes').textContent = b; $('cp').onclick = () => copyTo(b); $('nx').onclick = next; });
  };
},

aqui() {
  // [cuántas, sentido]: la versión entera, o una corta para cuando no hay tiempo
  const x = t(), SEQ = [[[5,0],[4,1],[3,2],[2,3],[1,4]], [[3,0],[2,1],[1,2]]]; let seq = SEQ[0], i = 0;
  const step = () => {
    const [n, k] = seq[i];
    show(2, `<h1>${n} ${n === 1 ? x.aquiO[k] : x.aquiH[k]}</h1><p>${x.aquiP}</p>${i || S.path ? '' : `<div class="row tight">${btns('v', x.aquiV, SEQ.indexOf(seq))}</div>`}<div class="finds">${Array.from({length:n}, (_, j) => `<button data-g="${j}" aria-label="${j+1}" aria-pressed="false"></button>`).join('')}</div><p>${x.aquiX[k]}</p>${skip()}`);
    let left = n; bindSkip();
    onAll('[data-v]', b => { seq = SEQ[b.dataset.v]; step(); });
    onAll('[data-g]', b => { if (b.classList.contains('sel')) return; b.classList.add('sel'); b.setAttribute('aria-pressed', true); if (!--left) { const me = run; setTimeout(() => { if (run !== me) return; if (++i < seq.length) return step(); show(3, `<h1>${x.aquiE}</h1><div class="row"><button class="go" id="nx">${x.next}</button><button id="rp">${x.aquiR}</button></div>`); $('nx').onclick = next; $('rp').onclick = () => { i = 0; step(); }; }, 700); } });
  };
  step();
},

paso() {
  const x = t(); let last = '';
  show(3, `<h1>${x.pasoH}</h1><div class="row">${btns('d', x.dur, S.dur)}</div><div class="big-line" id="ln" aria-live="polite"></div><div class="row"><button class="go" id="nx">${x.did}</button><button id="mo">${x.other3}</button>${skip()}</div>`);
  const another = () => { const l = x.acts[S.dur]; let n; do n = l[rnd(l.length)]; while (n === last); $('ln').textContent = last = n; };
  onAll('[data-d]', b => { S.dur = +b.dataset.d; mark('[data-d]', b); another(); });
  $('mo').onclick = another; $('nx').onclick = next; bindSkip(); another();
},

frasco() {
  const x = t(); let all = false;
  show(4, `<h1>${x.frH}</h1><p>${x.frP}</p><form class="add" id="fm"><input type="text" id="it" maxlength="160" autocomplete="off" placeholder="${x.frPh}" aria-label="${x.frH}"><button class="go">${x.frAdd}</button></form><div id="jr"></div><p class="lbl" id="ct" role="status"></p><div class="big-line" id="ln" style="min-height:0;font-size:24px;overflow-wrap:anywhere" aria-live="polite"></div><div class="row"><button id="on">${x.frOne}</button><button id="al">${x.frAll}</button><button id="nx">${x.next}</button></div><ul class="list" id="ls"></ul>`);
  const draw = () => {
    const j = disk().jar; $('ct').textContent = j.length ? x.frN(j.length) : x.frEmpty; $('on').hidden = $('al').hidden = !j.length;
    const cols = ['#ff7a59','#ffd166','#fff','#5da35f','#ffb3a0'];
    $('jr').innerHTML = `<svg class="jar" viewBox="0 0 170 190" aria-hidden="true"><rect x="42" y="6" width="86" height="22" rx="7" fill="#c9502f"/><path d="M46 32h78q24 12 24 38v92q0 22-22 22H44q-22 0-22-22V70q0-26 24-38z" fill="#fff" fill-opacity=".5" stroke="#fff" stroke-width="5"/>${j.slice(0,30).map((_, i) => `<circle cx="${42+(i%5)*21+(Math.floor(i/5)%2)*6}" cy="${166-Math.floor(i/5)*19}" r="9.500" fill="${cols[(i*3)%5]}"/>`).join('')}</svg>`;
    $('ls').innerHTML = '';
    if (all) j.forEach((e, i) => { const li = document.createElement('li'), s = document.createElement('span'), b = document.createElement('button'); s.textContent = `${e.d} · ${e.t}`; b.textContent = x.del; b.onclick = () => { const d = disk(); d.jar.splice(i, 1); keep(d); draw(); }; li.append(s, b); $('ls').append(li); });
  };
  $('fm').onsubmit = e => { e.preventDefault(); const v = $('it').value.trim(); if (!v) return; const d = disk(); d.jar.unshift({d:dayKey(), t:v}); keep(d); $('it').value = ''; draw(); };
  $('on').onclick = () => { const j = disk().jar; if (j.length) $('ln').textContent = j[rnd(j.length)].t; };
  $('al').onclick = () => { all = !all; draw(); }; $('nx').onclick = next; draw();
},

tarjetas() { cards(false); },
tarjeta() { cards(true); },
recibida() {
  const x = t();
  show(5, `<h1>${x.hR}</h1><img id="im" alt="" style="width:min(300px,70vw);border-radius:22px"><div class="row"><button class="go" id="mi">${x.mine}</button><button id="bk">${x.back}</button></div>`);
  drawCard(); $('mi').onclick = home; $('bk').onclick = () => go('tarjetas');
}
};

// Qué hacer con lo escrito: borrarlo, copiarlo o contárselo a alguien
const fate = (v, backTo) => {
  const x = t(), n = v.split(/\s+/).length;
  show(2, `<h1>${x.what(n)}</h1><div class="q"><b>${x.wayQ}</b><div class="row">${btns('w', x.ways)}</div></div><div class="row"><button id="cp">${x.keepCopy}</button><button id="te">${x.tellIt}</button><button class="txt" id="ed">${x.edit}</button></div><p id="note" role="status"></p>`);
  onAll('[data-w]', b => { priv = {}; fly(v, +b.dataset.w); });
  $('cp').onclick = () => copyTo(v); $('ed').onclick = backTo;
  $('te').onclick = () => { if (S.path) { if (S.path[S.i+1] !== 'decirlo') S.path = [...S.path.slice(0, S.i+1), 'decirlo', ...S.path.slice(S.i+1)]; priv = {}; next(); } else go('decirlo'); };
};
const fly = (v, way) => {
  show(2, `<div id="fly" class="f${way}" aria-hidden="true"></div><h1 id="bye" style="visibility:hidden">${t().gone}</h1>`);
  const me = run, words = v.split(/\s+/).slice(0, 90);
  words.forEach((w, i) => { const s = document.createElement('span'); s.textContent = w;
    s.style.cssText = `--x:${200+rnd(500)}px;--y:${-120-rnd(320)}px;--r:${rnd(300)-100}deg;animation-delay:${.5+i*Math.min(.09, 3/words.length)}s`; $('fly').append(s, ' '); });
  setTimeout(() => { if (run===me) { $('fly').textContent = ''; $('bye').style.visibility = 'visible'; } }, 6600);
  setTimeout(() => { if (run===me) next(); }, 9000);
};
const praise = () => {
  const x = t();
  show(4, `<div id="letter"><h1></h1><p>${S.mood===6 ? x.m0 : x.m[S.mood]}</p><p>${S.ans.map((a, i) => pick(x.r[i][a], S.v)).join(' ')}</p><p><b>${pick(x.c, S.v)}</b></p></div><p><b>${x.tiny}</b>${S.mood===6 ? x.t0 : x.ti[S.mood]}</p><div class="row"><button class="go" id="go">${x.next}</button><button id="ag">${x.again}</button></div>`);
  $('letter').querySelector('h1').textContent = x.hi2(S.name.trim());
  $('ag').onclick = () => { S.v++; praise(); }; $('go').onclick = () => { S.w2 = S.w; next(); };
};
// Cierre de una herramienta suelta: cómo ha sentado y qué probar después
const after = () => {
  const x = t(), rel = TOOLS[S.view][2];
  show(5, `<h1>${x.after}</h1><div class="row">${btns('a', x.aft)}</div><p id="note" role="status"></p><div class="q"><b>${x.nextT}</b><div class="row">${rel.map(r => `<button data-r="${r}">${x.tools[r][0]}</button>`).join('')}</div></div><button class="txt" id="rs">${x.restart}</button>`);
  onAll('[data-a]', b => { mark('[data-a]', b); $('note').textContent = x.aftR[b.dataset.a]; if (b.dataset.a === '2') { const h = document.createElement('button'); h.className = 'txt'; h.textContent = x.see; h.onclick = help; $('note').append(document.createElement('br'), h); } });
  onAll('[data-r]', b => go(b.dataset.r)); $('rs').onclick = home;
};

// Sonido
const Ctx = window.AudioContext || window.webkitAudioContext;
const sound = () => {
  if (audio) return quiet(); if (!Ctx) return;
  const ctx = new Ctx(), buf = ctx.createBuffer(1, ctx.sampleRate*4, ctx.sampleRate), d = buf.getChannelData(0);
  let last = 0; for (let i = 0; i < d.length; i++) { last = (last + .02*(Math.random()*2-1)) / 1.02; d[i] = last*3; }
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = buf; src.loop = true; f.type = 'lowpass'; f.frequency.value = 500; g.gain.value = .12;
  src.connect(f).connect(g).connect(ctx.destination); src.start(); audio = {ctx, g};
};
let popCtx = null;
const blip = () => { if (!Ctx) return; popCtx = popCtx || new Ctx(); const o = popCtx.createOscillator(), g = popCtx.createGain(), n = popCtx.currentTime; o.frequency.setValueAtTime(420+rnd(300), n); o.frequency.exponentialRampToValueAtTime(90, n+.09); g.gain.setValueAtTime(.18, n); g.gain.exponentialRampToValueAtTime(.001, n+.1); o.connect(g).connect(popCtx.destination); o.start(n); o.stop(n+.11); };

// Tarjetas
const line = () => (priv.own || '').trim() || t().cards[S.occ][S.card];
const PROPS = [null,
  g => { g.strokeStyle='#3f7d49'; g.lineWidth=5; g.beginPath(); g.moveTo(74,-2); g.lineTo(98,-46); g.stroke(); g.fillStyle='#fff'; for (let i=0;i<6;i++) { g.beginPath(); g.arc(98+12*Math.cos(i*1.047),-46+12*Math.sin(i*1.047),8,0,7); g.fill(); } g.fillStyle='#ffd166'; g.beginPath(); g.arc(98,-46,8,0,7); g.fill(); },
  g => { g.fillStyle='#e2445c'; g.fill(new Path2D('M88-34S66-50 66-66a11 11 0 0 1 22-4 11 11 0 0 1 22 4c0 16-22 32-22 32z')); },
  g => { g.fillStyle='#2f8f9d'; g.fill(new Path2D('M-22-46L12-104L30-40Q4-56-22-46Z')); g.fillStyle='#ffd166'; g.beginPath(); g.arc(12,-104,9,0,7); g.fill(); },
  g => { g.fillStyle='#ffd166'; g.fill(new Path2D('M88-84l8 17 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2z')); }];
const paint = () => {
  const c = document.createElement('canvas'), W = c.width = 1080, H = c.height = 1350, g = c.getContext('2d'), [a, b, ink] = PAL[S.pal], night = S.pal===3;
  const sky = g.createLinearGradient(0,0,0,H); sky.addColorStop(0,a); sky.addColorStop(1,b); g.fillStyle = sky; g.fillRect(0,0,W,H);
  g.fillStyle = night ? '#f6efcf' : '#fff3c4'; g.beginPath(); night ? g.arc(860,190,80,0,7) : g.arc(540,1130,330,0,7); g.fill();
  const shape = (p, col) => { g.fillStyle = col; g.fill(new Path2D(p)); };
  shape('M0 1080Q280 940 560 1050T1080 1020V1350H0Z', night?'#2f565a':'#93c978'); shape('M0 1190Q380 1080 700 1170T1080 1160V1350H0Z', night?'#234448':'#5da35f');
  g.save(); g.translate(540,1050); g.scale(2,2); g.lineCap = 'round';
  for (const [p, col] of [['M-44 14L-92 34L-84 12Z','#c9502f'],['M-54 0a54 51 0 1 0 108 0a54 51 0 1 0-108 0Z','#ff7a59'],['M-22 44Q18 56 42 28Q52 2 34-8Q-6 8-22 44Z','#ffd9b8'],['M-46-4Q-4-12 4 16Q-18 38-48 18Z','#dd5d3b'],['M50-14L74-6L49 4Z','#ffd166']]) shape(p, col);
  g.fillStyle = '#2b1008'; g.beginPath(); g.arc(27,-17,6.5,0,7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(29.5,-19.5,2.2,0,7); g.fill();
  g.strokeStyle = '#5b3a2e'; g.lineWidth = 5; g.beginPath(); g.moveTo(-8,49); g.lineTo(-8,64); g.moveTo(10,49); g.lineTo(10,64); g.stroke();
  if (PROPS[S.prop]) PROPS[S.prop](g); g.restore();
  const wrap = size => { g.font = `600 ${size}px Fredoka, sans-serif`; const out = []; let l = ''; for (const w of line().split(/\s+/)) { if (l && g.measureText(l+' '+w).width > 880) { out.push(l); l = w; } else l = l ? l+' '+w : w; } out.push(l); return out; };
  let size = 88, ls = wrap(size); while ((ls.length*size*1.18 > 560 || ls.some(l => g.measureText(l).width > 960)) && size > 34) ls = wrap(size -= 6);
  g.fillStyle = ink; g.textAlign = 'center'; ls.forEach((l, i) => g.fillText(l, 540, 480-(ls.length-1)*size*.59+i*size*1.18));
  g.font = '600 36px Fredoka, sans-serif'; g.fillStyle = '#fff'; g.fillText(t().brand, 540, 1300);
  return c;
};
const drawCard = () => { const d = () => { if ($('im')) { $('im').src = paint().toDataURL('image/jpeg', .9); $('im').alt = line(); } }; d(); if (document.fonts) document.fonts.load('600 88px Fredoka').then(d).catch(() => {}); };
const link = () => `${PUBLIC_URL || location.href.split('#')[0]}#c-${L}-${S.pal}-${S.occ}-${S.card}-${S.prop}`;
const cards = inPath => {
  const x = t(), weighed = inPath && S.mood !== 6;
  if (priv.pass) { priv.own = priv.pass; delete priv.pass; }
  show(5, `<h1>${inPath ? x.hC : x.hS}</h1>${weighed ? `<p><b>${x.res(S.w, S.w2)}</b>${S.w2>=8 ? ` ${x.hard}` : ''}</p>${S.w2>=8 ? `<button id="hh">${x.see}</button>` : ''}` : ''}
  <div class="end"><img id="im" alt=""><div><span class="lbl">${x.occQ}</span><div class="row tight">${btns('oc', x.occ, S.occ)}</div><button id="o2">${x.other2}</button>
  <label class="lbl" for="ow">${x.own}</label><input type="text" id="ow" maxlength="140" autocomplete="off" style="max-width:none;text-align:left"><span class="lbl">${x.colQ}</span><div class="row tight">${PAL.map((p, i) => `<button class="sw" data-pl="${i}" aria-label="${x.colors[i]}" aria-pressed="${S.pal===i}" style="background:linear-gradient(${p[0]},${p[1]})"></button>`).join('')}</div>
  <span class="lbl">${x.propQ}</span><div class="row tight">${btns('pr', x.props, S.prop)}</div>
  <button class="go" id="cp">${x.copy}</button><div class="row"><button id="sv" hidden>${x.save}</button><button id="ct">${x.copyT}</button></div><p id="note" role="status"></p><button class="txt" id="rs">${x.restart}</button></div></div>`);
  const sync = () => { const own = !!(priv.own || '').trim(); $('cp').hidden = own; $('note').textContent = own ? x.ownN : ''; drawCard(); };
  $('ow').value = priv.own || ''; $('ow').oninput = e => { priv.own = e.target.value; sync(); };
  const clear = () => { priv.own = ''; $('ow').value = ''; };
  onAll('[data-oc]', b => { S.occ = +b.dataset.oc; S.card = 0; clear(); mark('[data-oc]', b); sync(); });
  onAll('[data-pl]', b => { S.pal = +b.dataset.pl; mark('[data-pl]', b); drawCard(); });
  onAll('[data-pr]', b => { S.prop = +b.dataset.pr; mark('[data-pr]', b); drawCard(); });
  $('o2').onclick = () => { S.card = (S.card+1) % x.cards[S.occ].length; clear(); sync(); };
  $('cp').onclick = () => copyTo(x.msg(line(), link())); $('ct').onclick = () => copyTo(line()); $('rs').onclick = home;
  if ($('hh')) $('hh').onclick = help; sync();
  saver().then(save => { if (!save || !$('sv')) return; $('sv').hidden = false; $('sv').onclick = () => paint().toBlob(async b => { try { await save('un-poco-mejor.jpg', b); if ($('note')) $('note').textContent = x.saved; } catch {} }, 'image/jpeg', .92); });
};
const saver = async () => {
  if (window.claude?.use) { const d = await window.claude.use('downloads').catch(() => null); return d && ((filename, data) => d.save({filename, data})); }
  return (n, b) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = n; a.click(); };
};

const help = () => {
  const x = t();
  $('dlg').innerHTML = `<h2 id="dlgT">${x.dT}</h2><p style="margin-top:12px">${x.dP}</p><ul>${x.dL.map(([a, b]) => `<li><b>${a}</b><br>${b}</li>`).join('')}</ul><p style="margin-bottom:18px"><a href="https://findahelpline.com/${L==='es'?'es':''}" target="_blank" rel="noopener">${x.dA}</a></p><button id="dc">${x.dC}</button>`;
  $('dc').onclick = () => $('dlg').close(); if (!$('dlg').open) $('dlg').showModal();
};

// Zona inferior: lo de hoy, para qué sirve la herramienta y la estantería. En un camino se simplifica.
const below = id => {
  const x = t(), n = dayN(), day = pick(x.day, n), date = new Date().toLocaleDateString(L, {weekday:'long', day:'numeric', month:'long'}), done = disk().dare === dayKey();
  $('more').innerHTML = (id==='inicio' ? `<div class="day"><div><span class="lbl">${x.today}, ${date}</span><h2>${day}</h2><div class="row"><button id="ds">${x.daySend}</button></div></div><div><p>${pick(x.dare, n)}</p><div class="row"><button id="dd" ${done?'disabled':''}>${done ? x.dayOk : x.dayDone}</button></div><p style="margin-top:14px">${x.meadow(disk().days.length || 1)}</p></div></div>` : '')
  + (TOOLS[id] ? `<div class="about"><h2>${x.how}</h2><p>${x.tools[id][2]}</p></div>` : '')
  + (id ? `<div><h2>${x.shelf}</h2><p>${x.shelfP}</p><div class="shelf">${Object.entries(TOOLS).filter(([k]) => k!==id).map(([k, [col, d]]) => `<a href="#${k}"><span class="ic" style="background:${col}"><svg viewBox="0 0 54 54" aria-hidden="true"><path d="${d}"/></svg></span><span><b>${x.tools[k][0]}</b><span>${x.tools[k][1]}</span></span></a>`).join('')}</div></div>` : '')
  + (id==='inicio' ? `<div id="why">${x.why.map(([h, p, s, u]) => `<div><h2>${h}</h2><p>${p}</p><p><a href="${u}" target="_blank" rel="noopener">${s}</a></p></div>`).join('')}</div>` : '') + `<footer>${x.legal}</footer>`;
  if ($('ds')) $('ds').onclick = () => { priv = {pass:day}; go('tarjetas'); };
  if ($('dd')) $('dd').onclick = () => { const d = disk(); d.dare = dayKey(); keep(d); $('dd').textContent = x.dayOk; $('dd').disabled = true; };
};
const flowers = n => {
  const cols = ['#ff9f86','#ffd166','#fff','#ffb3a0'];
  $('flowers').innerHTML = Array.from({length:Math.min(n, 40)}, (_, i) => { const px = 720 - (i*61 % 360), k = px/620, y = k<=1 ? (1-k)**2*262 + 2*k*(1-k)*215 + k*k*250 : 250; return `<g transform="translate(${px} ${y+6})"><path d="M0 0v-17" stroke="#5da35f" stroke-width="3"/><circle cy="-20" r="6.500" fill="${cols[i%4]}"/><circle cy="-20" r="2.500" fill="#c9502f"/></g>`; }).join('');
};
const chrome = () => { const x = t(); document.documentElement.lang = L; $('brand').textContent = x.brand; $('help').textContent = x.help; $('lang').textContent = x.other; };

$('brand').onclick = home; $('help').onclick = help;
$('lang').onclick = () => { L = L==='es' ? 'en' : 'es'; chrome(); render(); };
addEventListener('click', () => document.body.dataset.used = 1, true);
addEventListener('hashchange', route);
$('rain').innerHTML = Array.from({length:46}, (_, i) => `<i style="left:${i*37%104}%;animation-duration:${1.1+(i*7%10)/12}s;animation-delay:-${(i*13%20)/10}s"></i>`).join('');
const boot = d => {
  if (d?.S) { L = d.L; S = d.S; }
  const k = disk(); if (!k.days.includes(dayKey())) { k.days.push(dayKey()); keep(k); } flowers(k.days.length || 1);
  chrome(); route();
};
window.claude?.hot?.snapshot?.(() => ({S, L})); // sin nada de lo escrito
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot();
}
