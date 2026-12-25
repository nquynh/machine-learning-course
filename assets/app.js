import { STR, UNITS, LESSONS, COLAB, colabUrl, NARRATION } from './data.js';

export const getLang = () => localStorage.getItem('ml-lang') || 'vi';
export function setLang(l) { localStorage.setItem('ml-lang', l); location.reload(); }
export const doneSet = () => new Set(JSON.parse(localStorage.getItem('ml-done') || '[]'));
export function markDone(id) {
  const d = doneSet(); d.add(id); localStorage.setItem('ml-done', JSON.stringify([...d]));
}

export function header(active = '') {
  const lang = getLang(), S = STR[lang];
  const el = document.createElement('header');
  el.className = 'top';
  el.innerHTML = `<div class="top-in">
    <a class="brand" href="index.html"><span class="logo">ML</span>${S.brand}</a>
    <span class="spacer"></span>
    <a href="index.html" style="font-weight:600;color:${active === 'home' ? '#14213d' : '#5b6779'}">${S.course}</a>
    <div class="lang"><button data-l="vi" class="${lang === 'vi' ? 'on' : ''}">VI</button><button data-l="en" class="${lang === 'en' ? 'on' : ''}">EN</button></div>
  </div>`;
  el.querySelectorAll('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));
  return el;
}
export function footer() {
  const S = STR[getLang()];
  const f = document.createElement('footer');
  f.innerHTML = `<div class="wrap">${S.footer} · <a href="https://github.com/nquynh/machine-learning-course">GitHub</a></div>`;
  return f;
}

function renderIndex() {
  const lang = getLang(), S = STR[lang], done = doneSet();
  document.documentElement.lang = lang;
  document.body.prepend(header('home'));
  document.body.append(footer());
  const main = document.querySelector('main');
  const qCount = LESSONS.reduce((n, l) => n + l.quiz.length, 0);
  main.innerHTML = `
    <section class="hero wrap">
      <span class="tag">${S.heroTag}</span>
      <h1>${S.heroTitle}</h1>
      <p class="lead">${S.heroLead}</p>
      <a class="cta" href="lesson.html?id=${LESSONS[0].id}">${S.start} →</a>
      <div class="facts">
        <div><b>${LESSONS.length}</b>${S.lessons}</div>
        <div><b>${UNITS.length}</b>${S.units}</div>
        <div><b>${qCount}</b>${S.quizCount}</div>
      </div>
    </section>
    ${UNITS.map(u => `
      <section class="unit wrap">
        <div class="unit-h"><span class="n">${u.id}</span><h2>${u.title[lang]}</h2><span class="sub">${u.sub[lang]}</span>
          <a class="nb" target="_blank" rel="noopener" href="${colabUrl(COLAB[u.id])}">▶ Colab: ch0${u.id}</a></div>
        <div class="grid">
          ${LESSONS.filter(l => l.unit === u.id).map(l => `
            <a class="lesson" href="lesson.html?id=${l.id}">
              <div class="k">${l.id} · ${l.minutes} ${S.minutes}${done.has(l.id) ? ` · <span class="done">${S.done}</span>` : ''}${NARRATION[l.id] ? ' · 🎬' : ''}</div>
              <h3>${l.title[lang]}</h3>
              <p>${l.goal[lang]}</p>
              <div class="m">${S.openLesson} →</div>
            </a>`).join('')}
        </div>
      </section>`).join('')}`;
}

if (document.body.dataset.page === 'index') renderIndex();
