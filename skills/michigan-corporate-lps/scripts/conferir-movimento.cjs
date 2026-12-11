// Use uma Page de teste separada. O observador começa antes da interação do usuário.
async function observar(page, acionar, duracao) {
  const amostra = await page.evaluateHandle(ms => {
    const quadros = [];
    const inicio = performance.now();
    let fim = Infinity;
    const pronto = new Promise(resolve => {
      function quadro(t) {
        const paineis = Array.from(document.querySelectorAll('[data-corporate-stage]'), el => ({
          chave: el.dataset.corporateStage, opacidade: Number(getComputedStyle(el).opacity), inerte: el.inert,
        }));
        quadros.push({ t: Math.round(t - inicio), y: scrollY,
          suave: document.documentElement.classList.contains('lenis-smooth'), paineis });
        if (t >= fim) resolve(quadros);
        else requestAnimationFrame(quadro);
      }
      quadro(inicio);
    });
    return { pronto, terminar: () => { fim = performance.now() + ms; }, cancelar: () => { fim = 0; } };
  }, duracao);
  try {
    await acionar();
    await amostra.evaluate(obj => obj.terminar());
    return await amostra.evaluate(obj => obj.pronto);
  } finally {
    await amostra.evaluate(obj => obj.cancelar()).catch(() => {});
    await amostra.dispose();
  }
}

async function conferirRolagem(page) {
  const estado = await page.evaluate(() => ({
    montado: document.documentElement.classList.contains('lenis'), versao: window.lenisVersion,
    reduzido: matchMedia('(prefers-reduced-motion: reduce)').matches,
    inicio: scrollY, limite: document.scrollingElement.scrollHeight - innerHeight, altura: innerHeight,
  }));
  const problemas = [];
  if (!estado.montado || estado.versao !== '1.3.26') problemas.push('Lenis 1.3.26 ausente na raiz da rota.');
  const espaco = estado.limite - estado.inicio;
  const delta = espaco >= estado.inicio ? Math.min(320, espaco) : -Math.min(320, estado.inicio);
  if (Math.abs(delta) < 32) return { estado, problemas: [...problemas, 'Abra uma etapa com espaço para testar a roda.'] };
  await page.mouse.move(8, Math.round(estado.altura / 2));
  const quadros = await observar(page, () => page.mouse.wheel(0, delta), 1100);
  const avancos = quadros.map(q => (q.y - estado.inicio) * Math.sign(delta));
  const intermediarios = new Set(avancos.filter(v => v > 1 && v < Math.abs(delta) - 1)).size;
  const usouLenis = quadros.some(q => q.suave);
  if (Math.max(...avancos) < Math.abs(delta) * .9) problemas.push('A roda não percorreu a distância no documento.');
  if (!estado.reduzido && (!usouLenis || intermediarios < 2)) problemas.push('A roda não passou por quadros interpolados pelo Lenis.');
  if (estado.reduzido && usouLenis) problemas.push('O Lenis interpolou a roda com movimento reduzido.');
  await page.waitForFunction(() => !document.documentElement.classList.contains('lenis-scrolling'), null, { timeout: 3000 });
  await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), estado.inicio);
  return { estado, intermediarios, usouLenis, problemas };
}

async function conferirTransicao(page, acionar) {
  const reduzido = await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const quadros = await observar(page, acionar, 850);
  const primeiro = quadros[0].paineis[0]?.chave;
  const ultimo = quadros.at(-1).paineis[0]?.chave;
  const visivelmenteAnimado = p => p.opacidade > .015 && p.opacidade < .985;
  const saida = quadros.some(q => q.paineis.some(p => p.chave === primeiro && p.inerte && visivelmenteAnimado(p)));
  const entrada = quadros.some(q => q.paineis.some(p => p.chave === ultimo && !p.inerte && visivelmenteAnimado(p)));
  const problemas = [];
  if (!primeiro || !ultimo || primeiro === ultimo) problemas.push('A ação não trocou o painel visível.');
  if (!reduzido && (!saida || !entrada)) problemas.push('Não foram observadas as duas fases da transição Motion.');
  if (reduzido && (saida || entrada)) problemas.push('A troca animou apesar da preferência por movimento reduzido.');
  if (quadros.some(q => q.paineis.filter(p => !p.inerte).length > 1)) problemas.push('Dois painéis aceitaram interação ao mesmo tempo.');
  return { primeiro, ultimo, reduzido, saida, entrada, problemas };
}
module.exports = { conferirRolagem, conferirTransicao };
