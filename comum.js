// Peças usadas na página inicial e nas páginas dos projetos
const $ = (id) => document.getElementById(id);
const idioma = (pt, en) => document.documentElement.lang === 'en' ? en : pt;
const rola = (t, h) => `<a class="rola" href="${h}"><span><i data-t="${t}">${t}</i></span></a>`;

// Menu preto do topo: abre, fecha com Esc e ao escolher um item
function montarMenu(itens) {
  $('itens').innerHTML = itens.map((m) => `<li>${rola(...m)}</li>`).join('');
  const abrir = (v) => { $('barra').classList.toggle('aberta', v); $('abre').setAttribute('aria-expanded', v); $('abre').setAttribute('aria-label', v ? idioma('Fechar menu', 'Close menu') : idioma('Abrir menu', 'Open menu')); };
  $('abre').onclick = () => abrir(!$('barra').classList.contains('aberta'));
  $('itens').onclick = (e) => e.target.closest('a') && abrir(false);
  addEventListener('keydown', (e) => e.key === 'Escape' && abrir(false));
}

// Objetos 3D: cópias deslocadas formam a espessura, com brilho roxo e cromado.
const volume = (forma, dx, dy, frente = 'var(--tinta)') => `<defs><linearGradient id="g${dx}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--destaque)"/><stop offset=".3" stop-color="color-mix(in srgb, var(--destaque) 60%, #fff)"/><stop offset=".48" stop-color="#2a2a33"/><stop offset=".62" stop-color="#e8e8ee"/><stop offset=".78" stop-color="#55555f"/><stop offset="1" stop-color="var(--destaque)"/></linearGradient></defs>`
  + Array.from({ length: 9 }, (_, i) => `<path d="${forma}" transform="translate(${dx * (9 - i)} ${dy * (9 - i)})" fill="url(#g${dx})"/>`).join('') + `<path d="${forma}" fill="${frente}" stroke="#5c5c66" stroke-width=".8"/>`;
$('estrela').innerHTML = volume('M48 3C56 3 58 24 65 34S96 45 96 53 75 62 65 72 56 103 48 103 38 82 31 72 0 61 0 53 21 44 31 34 40 3 48 3Z', .9, -.25);
$('raio').innerHTML = volume('M66 3L18 56C15 60 17 64 22 65 31 67 36 71 33 79L22 118C21 123 26 125 30 120L84 56C87 52 85 48 80 47 70 45 65 41 68 33L75 8C76 2 70-1 66 3Z', -1.1, .5);

const FORMAS = ['M66 3L18 56C15 60 17 64 22 65 31 67 36 71 33 79L22 118C21 123 26 125 30 120L84 56C87 52 85 48 80 47 70 45 65 41 68 33L75 8C76 2 70-1 66 3Z', 'M60 8C68 8 70 34 78 44S114 56 114 64 90 74 78 84 68 120 60 120 48 96 40 84 6 72 6 64 30 54 40 44 52 8 60 8Z', 'M12 74h22a5 5 0 0 1 5 5v36H7V79a5 5 0 0 1 5-5zM49 44h22a5 5 0 0 1 5 5v66H44V49a5 5 0 0 1 5-5zM86 12h22a5 5 0 0 1 5 5v98H81V17a5 5 0 0 1 5-5z', 'M56 8Q60 4 64 8L110 56Q114 62 107 63H82V112Q82 118 76 118H44Q38 118 38 112V63H13Q6 62 10 56Z'];
document.querySelectorAll('[data-forma]').forEach((t, i) => t.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 120 124" style="animation-delay:${-i * 1.3}s" aria-hidden="true">${volume(FORMAS[t.dataset.forma], -1.1, .5)}</svg>`));

const ICONES = {
  whats: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><path d="M2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/>',
  painel: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  direita: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  seta: '<path d="M7 17L17 7M8 7h9v9"/>',
};
const icone = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[n]}</svg>`;
const fora = (url) => url.startsWith('http') ? ' target="_blank" rel="noopener"' : '';

// Mostra os elementos .surge quando entram na tela. Sem JS, tudo já aparece.
function surgir() {
  document.documentElement.classList.add('js');
  const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); obs.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.surge').forEach((e) => obs.observe(e));
}

// O site não tem servidor: o formulário abre o WhatsApp com a mensagem pronta para a pessoa enviar.
const textoWhats = ({ nome, empresa, assunto, mensagem }, txt = idioma) =>
  [`${txt('Olá, Carolina! Sou', "Hi Carolina! I'm")} ${nome.trim()}${empresa?.trim() ? `, ${txt('da', 'from')} ${empresa.trim()}` : ''}.`, assunto && `${txt('Assunto', 'Subject')}: ${assunto}`, mensagem.trim()].filter(Boolean).join('\n');
const pt = (a) => a, en = (a, b) => b;
console.assert(textoWhats({ nome: 'Ana', assunto: 'Vaga', mensagem: '' }, pt) === 'Olá, Carolina! Sou Ana.\nAssunto: Vaga');
console.assert(textoWhats({ nome: 'Ana ', empresa: '', mensagem: 'Oi' }, pt) === 'Olá, Carolina! Sou Ana.\nOi');
console.assert(textoWhats({ nome: 'Ana', empresa: 'X', assunto: 'Job', mensagem: 'Hi' }, en) === "Hi Carolina! I'm Ana, from X.\nSubject: Job\nHi");
function formularioWhats(form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const base = CONTATO[0][2].split('?')[0];
    open(`${base}?text=${encodeURIComponent(textoWhats(Object.fromEntries(new FormData(form))))}`, '_blank', 'noopener');
  });
}
