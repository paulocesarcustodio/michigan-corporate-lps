// Recebe uma Page do Playwright já aberta no estado que se deseja examinar.
// O catálogo é o JSON exportado por @michigan/corporate-lps/assets.
async function conferirAcabamento(page, { catalogo, secaoAzul = true, escolhas = [], lenisEsperado = true }) {
  const problemas = [];
  const rolagem = await page.evaluate(() => ({
    montado: document.documentElement.classList.contains('lenis'), versao: window.lenisVersion,
  }));
  if (lenisEsperado && (!rolagem.montado || rolagem.versao !== '1.3.26')) problemas.push('Lenis 1.3.26 ausente na raiz da rota.');
  const imagens = new Set(Object.values(catalogo).flat().filter(m => m.kind === 'image').map(m => m.url));
  const porNome = new Set([...imagens].map(url => new URL(url).pathname.split('/').pop()));
  const urls = await page.locator('img, video[poster]').evaluateAll(els => els
    .filter(el => el.getClientRects().length)
    .map(el => el.poster || el.currentSrc || el.src));
  const locais = [];
  for (const valor of new Set(urls.filter(Boolean))) {
    let url = new URL(valor, page.url());
    if (url.pathname.endsWith('/_next/image') && url.searchParams.has('url')) {
      url = new URL(url.searchParams.get('url'), url);
    }
    if (porNome.has(url.pathname.split('/').pop()) && !imagens.has(url.href)) locais.push(url.href);
  }
  if (locais.length) problemas.push('Imagens catalogadas com endereço diferente do publicado.');

  const escolhasMedidas = [];
  for (const controle of escolhas) {
    const medida = await controle.evaluate(el => {
      const r = el.getBoundingClientRect();
      const x = r.x + r.width / 2, y = r.y + r.height / 2;
      const dentro = r.top >= 0 && r.bottom <= innerHeight;
      return { texto: el.innerText.trim(), inicio: r.top, fim: r.bottom, dentro,
        livre: dentro && el.contains(document.elementFromPoint(x, y)) };
    });
    escolhasMedidas.push(medida);
  }
  if (escolhasMedidas.some(m => !m.livre)) problemas.push('Escolha fora da primeira tela ou coberta.');

  const rodape = page.locator('footer:visible').last();
  const anterior = await page.evaluate(() => scrollY);
  let geometria, cores;
  try {
    await rodape.evaluate(el => scrollTo({ top: scrollY + el.getBoundingClientRect().top - innerHeight * .35, behavior: 'instant' }));
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
    geometria = await rodape.evaluate(el => {
      const caixa = seletor => {
        const item = el.querySelector(seletor);
        if (!item) return null;
        const r = item.getBoundingClientRect();
        return { esquerda: r.left, direita: innerWidth - r.right, largura: r.width, altura: r.height };
      };
      return { viewport: innerWidth, juncao: Math.round(el.getBoundingClientRect().top),
        grade: caixa('.michigan-footer-columns'), logo: caixa('.michigan-footer-company img,.michigan-footer-company svg'),
        marcaDagua: caixa('.michigan-footer-watermark'), compartilhado: el.classList.contains('corporate-footer') };
    });
    const { grade, marcaDagua, logo, viewport, juncao } = geometria;
    if (!geometria.compartilhado || !grade || !marcaDagua || !logo) {
      problemas.push('Confira o MichiganFooter renderizado e suas duas marcas.');
    } else {
      if (Math.abs(grade.esquerda - logo.esquerda) > 1 || Math.abs(grade.esquerda - grade.direita) > 1 ||
          Math.abs(marcaDagua.esquerda - grade.esquerda) > 1 || Math.abs(marcaDagua.direita - grade.direita) > 1) {
        problemas.push('A marca institucional ou a marca-d’água saiu da grade do rodapé.');
      }
      if (viewport === 1440 && Math.abs(grade.esquerda - 80) > 1) problemas.push('As campanhas iniciam a grade a 80 px no desktop de 1440 px.');
    }
    if (secaoAzul) {
      const png = await page.screenshot({ scale: 'css' });
      cores = await page.evaluate(async ({ base64, y }) => {
        const bytes = Uint8Array.from(atob(base64), ch => ch.charCodeAt(0));
        const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
        const canvas = document.createElement('canvas');
        canvas.width = bitmap.width; canvas.height = bitmap.height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(bitmap, 0, 0); bitmap.close();
        return [.03, .25, .5, .75, .97].map(fracao => {
          const x = Math.floor(fracao * canvas.width);
          return [-3,-1,0,1,3].map(dy => Array.from(ctx.getImageData(x, y + dy, 1, 1).data.slice(0,3)).join(','));
        });
      }, { base64: png.toString('base64'), y: juncao });
      if (new Set(cores.flat()).size !== 1) problemas.push('Há variação de pixels na junção azul.');
    }
  } finally {
    await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), anterior);
  }
  return { problemas, rolagem, imagensForaDoCatalogo: locais, escolhas: escolhasMedidas, geometria, cores };
}

module.exports = { conferirAcabamento };
