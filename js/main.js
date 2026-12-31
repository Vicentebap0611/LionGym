{
const C = window.LION, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wa = t => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;
const hr = n => Math.floor(n) + 'h' + (n % 1 ? String(Math.round(n % 1 * 60)).padStart(2, '0') : '');

/* Planos (dados em config.js) */
$('#plans').innerHTML = C.planos.map(p => `<article class="plan${p.destaque ? ' hot' : ''}">
  <h3><small>Plano</small>${p.nome}</h3>
  <div class="opts">${p.opcoes.map(o => `<div><h4>${o.tipo}</h4>
    <p class="price">${o.preco ? `<span>${o.vezes ? o.vezes + ' de ' : ''}R$</span><b>${o.preco}</b>` : '<span>Sob consulta</span>'}</p>
    <ul>${o.notas.map(n => `<li>${n}</li>`).join('')}</ul>
    <a class="btn" data-wa="Olá! Quero o plano ${o.tipo.toLowerCase()} ${p.nome}.">Quero o ${o.tipo.toLowerCase()}</a></div>`).join('')}</div></article>`).join('');
if (C.taxaAdesao) $('#fee').innerHTML = `Taxa de adesão <b>R$ ${C.taxaAdesao}</b>`;

/* Grade de aulas (dados em config.js) */
$('#grid').innerHTML = `<thead><tr><td></td>${['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'].map(d => `<th scope="col"><abbr title="${d}">${d.slice(0, 3)}</abbr><span>${d}</span></th>`).join('')}</tr></thead><tbody>${C.grade.map(([h, ...x]) => `<tr><th scope="row">${h}</th>${x.map(a => a ? `<td class="${a.toLowerCase()}">${a}</td>` : '<td class="none"><i>Sem aula</i></td>').join('')}</tr>`).join('')}</tbody>`;

/* Links de WhatsApp */
$$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

/* Horário ao vivo, sempre no fuso de Porto Alegre */
const now = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour + p.minute / 60 };
};
const day = (n, add = 0) => {
  const t = new Date(Date.UTC(n.y, n.m - 1, n.d + add)), k = t.toISOString().slice(0, 10);
  return { dow: t.getUTCDay(), key: k, special: k in C.excecoes, h: k in C.excecoes ? C.excecoes[k] : C.horarios[t.getUTCDay()] };
};
const status = () => {
  const n = now(), a = day(n), b = day(n, 1), el = $('#status');
  const amanha = Array.isArray(b.h) ? `, abre amanhã às ${hr(b.h[0])}` : ', confirme o horário de amanhã';
  let on = false, t;
  if (a.h === null) t = 'Horário especial hoje, confirme no WhatsApp';
  else if (a.h === 'fechado') t = 'Fechada hoje' + amanha;
  else if (n.h < a.h[0]) t = `Fechada agora, abre às ${hr(a.h[0])}`;
  else if (n.h < a.h[1]) { on = true; t = `Aberta agora, até as ${hr(a.h[1])}`; }
  else t = 'Fechada agora' + amanha;
  el.textContent = t; el.classList.toggle('on', on); el.classList.toggle('off', !on);
  $$('#hours div').forEach(d => d.classList.toggle('today', !a.special && d.dataset.d.split(' ').includes(String(a.dow))));
  if (a.special) $('#special').textContent = 'Hoje: ' + (Array.isArray(a.h) ? `horário especial, das ${hr(a.h[0])} às ${hr(a.h[1])}.` : a.h ? 'fechada.' : 'feriado, confirme o horário no WhatsApp.');
};
status(); setInterval(status, 60000);

$('#week').innerHTML = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((n, i) => {
  const [a, b] = C.horarios[(i + 1) % 7], s = 5, r = 18;
  return `<div>${n}<span><b style="left:${(a - s) / r * 100}%;width:${(b - a) / r * 100}%;transition-delay:${i * 70}ms">${hr(a)} às ${hr(b)}</b></span></div>`;
}).join('');

/* Menu */
const top = $('#top'), burger = $('.burger');
const menu = o => { top.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); document.body.style.overflow = o ? 'hidden' : ''; };
burger.onclick = () => menu(!top.classList.contains('open'));
$$('nav a').forEach(a => a.addEventListener('click', () => menu(false)));
addEventListener('keydown', e => e.key === 'Escape' && menu(false));
matchMedia('(min-width:1081px)').addEventListener('change', () => menu(false));
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('nav a').forEach(a => a.classList.toggle('now', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50%' });
$$('main section[id]').forEach(s => spy.observe(s));

/* Revelações */
const see = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); see.unobserve(e.target); } }), { rootMargin: '0px 0px -8%' });
$$('.rise,.wipe,.week').forEach(e => see.observe(e));

/* Frase que acende palavra por palavra */
const lit = $('.lit');
lit.innerHTML = lit.textContent.split(' ').map((w, i, a) => `<i${i > a.length - 8 ? ' class="k"' : ''}>${w}</i>`).join(' ');
const words = $$('i', lit), lion = $('.hero-lion img'), gaze = $('#gaze'), float = $('.float');
let queued = false;
const scroll = () => {
  queued = false;
  const y = scrollY, H = innerHeight, r = lit.getBoundingClientRect();
  top.classList.toggle('solid', y > 40);
  const hit = s => { const b = $(s).getBoundingClientRect(); return b.top < H - 50 && b.bottom > H - 50; };
  float.classList.toggle('show', y > H * .8 && !hit('.cta') && !hit('.contact') && !hit('footer'));
  float.classList.toggle('dark', hit('.why'));
  const p = calm ? 1 : (H * .88 - r.top) / (r.height + H * .28);
  words.forEach((w, i) => w.classList.toggle('a', i / words.length < p));
  if (!calm) {
    if (y < H) lion.style.translate = `0 ${y * .12}px`;
    const g = gaze.parentElement.getBoundingClientRect();
    if (g.top < H && g.bottom > 0) gaze.style.transform = `translateY(${(g.top / H * -6).toFixed(2)}%)`;
  }
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(scroll); } }, { passive: true });
addEventListener('resize', scroll); scroll();

/* Painéis da estrutura */
const panels = $$('.panel');
const openPanel = p => panels.forEach(x => { x.classList.toggle('on', x === p); x.setAttribute('aria-expanded', x === p); });
panels.forEach(p => { p.addEventListener('click', () => openPanel(p)); p.addEventListener('focus', () => openPanel(p)); p.addEventListener('pointerenter', e => e.pointerType === 'mouse' && openPanel(p)); });

/* Galeria */
const box = $('#box'), shots = $$('#collage img'); let at = 0;
const show = i => { at = (i + shots.length) % shots.length; const im = $('img', box); im.src = shots[at].src; im.alt = shots[at].alt; $('p', box).textContent = shots[at].alt; };
$$('#collage button').forEach((b, i) => { b.setAttribute('aria-label', 'Ampliar: ' + shots[i].alt); b.onclick = () => { show(i); box.showModal(); }; });
$('#prev').onclick = () => show(at - 1); $('#next').onclick = () => show(at + 1); $('#shut').onclick = () => box.close();
box.addEventListener('click', e => e.target === box && box.close());
box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });

/* Visita: monta a mensagem do WhatsApp */
const form = $('#visit'), send = $('#send');
const compose = () => { const f = new FormData(form); send.href = wa(`Olá! Meu nome é ${(f.get('nome') || '').trim()}. Quero visitar a Lion Gym ${f.get('per')}. Tenho interesse em ${f.get('int')}.`); };
form.addEventListener('input', compose); compose();
send.addEventListener('click', e => { if (!$('#nome').value.trim()) { e.preventDefault(); $('#hint').textContent = 'Escreve teu nome para montar a mensagem.'; $('#nome').focus(); } else compose(); });
form.addEventListener('submit', e => { e.preventDefault(); send.click(); });

$('#year').textContent = now().y;
if (C.cnpj) $('#cnpj').textContent = ', CNPJ ' + C.cnpj;
}
