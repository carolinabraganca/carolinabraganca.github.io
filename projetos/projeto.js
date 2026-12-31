montarMenu([[idioma('Todos os projetos', 'All projects'), '../index.html#projetos'], ...PROJETOS.map((p) => [p.nome, `${p.pagina}.html`]), [idioma('Contato', 'Contact'), '../index.html#contato']]);
document.querySelector('.volta .s').outerHTML = icone('direita');
document.querySelectorAll('.s').forEach((e) => { e.outerHTML = icone('seta'); });
document.querySelector('.ir').innerHTML = icone('direita');
$('redes').innerHTML = CONTATO.map(([i, n, u]) => `<a href="${u}"${fora(u)} aria-label="${n}">${icone(i)}</a>`).join('');
surgir();

// Demonstração: digita, clica e mostra o resultado sozinha. Só anda enquanto está na tela.
// Sem JavaScript ou com movimento reduzido, as telas aparecem prontas, uma embaixo da outra.
const demo = document.querySelector('.demo');
if (demo && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const todos = (s, em = demo) => [...em.querySelectorAll(s)];
  const telas = todos('[data-tela]'), etapas = todos('.etapas li'), entrada = demo.querySelector('.entrada p');
  const controle = document.querySelector('.controle');
  let visivel = false, pausada = false, fim = false;
  const espera = async (ms) => { for (let t = 0; t < ms;) { await new Promise((r) => setTimeout(r, 30)); if (visivel && !pausada) t += 30; } };
  const digita = async (el, texto) => { for (let i = 2; i < texto.length; i += 2) { el.textContent = texto.slice(0, i); await espera(30); } el.textContent = texto; };
  const mostra = (n) => { telas.forEach((t, i) => t.classList.toggle('on', i === n)); etapas.forEach((e, i) => i === n ? e.setAttribute('aria-current', 'step') : e.removeAttribute('aria-current')); };
  const clica = async (b) => { b.classList.add('mira'); await espera(900); b.classList.add('clique'); await espera(350); b.classList.remove('mira', 'clique'); };
  demo.classList.add('roda'); controle.hidden = false;

  const campos = todos('.campo p').map((el) => [el, el.textContent]);
  async function formulario() {
    campos.forEach(([el]) => { el.textContent = ''; });
    mostra(0); await espera(700);
    for (const [el, texto] of campos) { el.parentNode.classList.add('foco'); await digita(el, texto); await espera(350); el.parentNode.classList.remove('foco'); }
    await clica(telas[0].querySelector('.falso'));
    mostra(1); await espera(2200); mostra(2);
  }
  async function chat() {
    todos('.fala, .comentario').forEach((f) => f.classList.remove('on'));
    for (const [n, tela] of telas.entries()) {
      mostra(n); tela.scrollTop = 0; await espera(500);
      for (const f of tela.children) {
        if (f.matches('.eu')) { await digita(entrada, f.textContent); await clica(demo.querySelector('.entrada .falso')); entrada.textContent = ''; }
        else if (f !== tela.firstElementChild) { tela.classList.add('pensa'); await espera(1000); tela.classList.remove('pensa'); }
        f.classList.add('on');
        // resposta maior que a janela começa do topo dela, para dar para ler
        tela.scrollTop = Math.min(tela.scrollHeight, f.offsetTop - 16);
        if (!f.matches('.eu')) await espera(1000 + f.textContent.length * 18);
      }
    }
  }
  async function roda() { fim = false; controle.textContent = idioma('Pausar', 'Pause'); await (entrada ? chat() : formulario()); fim = true; controle.textContent = idioma('Ver de novo', 'Watch again'); }
  controle.onclick = () => { if (fim) return roda(); pausada = !pausada; controle.textContent = pausada ? idioma('Continuar', 'Resume') : idioma('Pausar', 'Pause'); };
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }, { rootMargin: '-25% 0px' }).observe(demo);
  roda();
}
