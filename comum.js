// Peças usadas na página inicial e nas páginas dos projetos
const $ = (id) => document.getElementById(id);
const rola = (t, h) => `<a class="rola" href="${h}"><span><i data-t="${t}">${t}</i></span></a>`;

// Menu preto do topo: abre, fecha com Esc e ao escolher um item
function montarMenu(itens) {
  $('itens').innerHTML = itens.map((m) => `<li>${rola(...m)}</li>`).join('');
  const abrir = (v) => { $('barra').classList.toggle('aberta', v); $('abre').setAttribute('aria-expanded', v); $('abre').setAttribute('aria-label', v ? 'Fechar menu' : 'Abrir menu'); };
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
