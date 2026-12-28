import { STR, UNITS, LESSONS, COLAB, colabUrl, NARRATION, LESSON_NB } from './data.js';
import { getLang, header, footer, markDone } from './app.js';
import * as kit from './kit.js';

const lang = getLang(), S = STR[lang];
document.documentElement.lang = lang;
const id = new URLSearchParams(location.search).get('id') || LESSONS[0].id;
const idx = Math.max(0, LESSONS.findIndex(l => l.id === id));
const L = LESSONS[idx];
const unit = UNITS.find(u => u.id === L.unit);
const next = LESSONS[idx + 1];
document.title = `${L.title[lang]} · ${S.brand}`;

const main = document.querySelector('main');
main.innerHTML = `
  <div class="wrap">
    <div class="crumb"><a href="index.html">${S.back}</a><span class="sep">·</span>${unit.id}. ${unit.title[lang]}</div>
    <div class="player">
      <section class="card simwrap"><div id="sim"></div></section>
      <aside class="card side">
        <div class="side-h">
          <div class="k" style="font-size:12px;font-weight:700;color:#5b6779">${L.id}</div>
          <h1>${L.title[lang]}</h1>
          <p class="goal">${L.goal[lang]}</p>
          <div class="links">
            <a class="linkbtn" target="_blank" rel="noopener" href="${colabUrl(COLAB[L.unit])}">▶ ${S.colab}</a>
            ${LESSON_NB[L.id] ? `<a class="linkbtn" target="_blank" rel="noopener" href="${colabUrl(LESSON_NB[L.id])}">▶ ${S.lessonNb || 'Colab chuyên sâu'}</a>` : ''}
            ${NARRATION[L.id] ? `<a class="linkbtn" target="_blank" rel="noopener" href="https://github.com/nquynh/machine-learning-course/blob/main/${NARRATION[L.id]}">🎬 ${S.videoScript} · VI/EN</a>` : ''}
          </div>
          <div class="prog"><i id="prog"></i></div>
        </div>
        <div class="step" id="step"></div>
        <div class="side-f">
          <button class="b" id="prev">${S.prev}</button><span class="spacer"></span>
          <button class="b go" id="nextb">${S.next}</button>
        </div>
      </aside>
    </div>
    <section class="card quiz" id="quiz"></section>
  </div>`;
document.body.prepend(header());
document.body.append(footer());

// ── simulation
const simRoot = document.getElementById('sim');
import(`./sims/${L.id.replace('.', '-')}.js`)
  .then(m => m.default(simRoot, { ...kit, L: S, lang }))
  .catch(e => { console.error(e); simRoot.innerHTML = '<p class="sim-note">Simulation failed to load.</p>'; });

// ── step navigation
let cur = 0;
const stepEl = document.getElementById('step'), prog = document.getElementById('prog');
const prevB = document.getElementById('prev'), nextB = document.getElementById('nextb');
function draw() {
  const n = L.steps.length, last = cur >= n;
  stepEl.innerHTML = '';
  if (!last) {
    stepEl.append(
      kit.h('div', { class: 'sn' }, `${S.stepOf} ${cur + 1} ${S.of} ${n}`),
      kit.h('div', { class: 'tx' }, L.steps[cur][lang]));
  } else {
    stepEl.append(
      kit.h('div', { class: 'sn' }, S.keyIdea),
      kit.h('div', { class: 'tx' }, L.key[lang]),
      kit.h('div', { class: 'key' }, `${S.stepOf} ${n} ${S.of} ${n} · ${S.hint} ` + L.steps[n - 1][lang].split('\n')[0]));
    document.getElementById('quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  prog.style.width = `${last ? 100 : cur / n * 100}%`;
  prevB.disabled = cur === 0;
  nextB.textContent = last ? S.toQuiz : S.next;
  nextB.onclick = () => last ? document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' }) : (cur++, draw());
}
prevB.onclick = () => { if (cur > 0) { cur--; draw(); } };
draw();

// ── quiz
const qEl = document.getElementById('quiz');
const picked = new Array(L.quiz.length).fill(-1), locked = new Array(L.quiz.length).fill(false);
let tries = 0;
function drawQuiz() {
  qEl.innerHTML = '';
  qEl.append(kit.h('h2', {}, S.quizTitle), kit.h('p', { class: 'sim-note' }, S.quizSub));
  L.quiz.forEach((q, qi) => {
    const box = kit.h('div', { class: 'q' }, kit.h('p', { class: 'qn' }, `${qi + 1}. ${q.q[lang]}`));
    q.o.forEach((o, oi) => {
      const b = kit.h('button', { class: 'opt' }, o[lang]);
      b.onclick = () => {
        if (locked[qi]) return;
        picked[qi] = oi;
        box.querySelectorAll('.opt').forEach((x, xi) => {
          x.classList.toggle('sel', xi === oi);
          if (oi === q.a) { x.classList.remove('sel'); x.classList.add(xi === oi ? 'right' : 'right'); }
          else if (xi === oi) { x.classList.remove('sel'); x.classList.add('wrong'); }
          if (xi === q.a) x.classList.add('right');
        });
        locked[qi] = true;
        const ok = oi === q.a;
        box.append(kit.h('div', { class: 'exp' }, (ok ? '✓ ' + S.correct : '✗ ' + S.wrong) + ' ' + (q.e ? q.e[lang] : '')));
        check();
      };
      box.append(b);
    });
    qEl.append(box);
  });
  qEl.append(kit.h('div', { class: 'score', id: 'score' }));
}
function check() {
  const n = L.quiz.length, ok = L.quiz.reduce((a, q, i) => a + (picked[i] === q.a ? 1 : 0), 0);
  const el = document.getElementById('score');
  if (locked.every(Boolean)) {
    tries++;
    if (ok === n || tries >= 2) {
      markDone(L.id);
      el.innerHTML = `${S.yourScore}: ${ok}/${n} &nbsp; `;
      el.append(kit.h('a', { class: 'cta', href: next ? `lesson.html?id=${next.id}` : 'index.html', style: 'padding:8px 16px;font-size:14px;margin-left:8px' },
        next ? (next.unit !== L.unit ? S.finish : S.nextLesson) : S.endTitle));
      if (!next) el.append(kit.h('p', { class: 'sim-note', style: 'font-weight:400;margin-top:10px' }, S.endText));
    } else {
      el.textContent = `${S.yourScore}: ${ok}/${n}`;
      const again = kit.h('button', { class: 'b', style: 'margin-left:10px', onclick: () => { picked.fill(-1); locked.fill(false); drawQuiz(); } }, S.again);
      el.append(again);
    }
  } else el.textContent = `${S.yourScore}: ${ok}/${n}`;
}
drawQuiz();
