{
    const C = [
        { k: 'Clareza', h: 'Ser entendido é o começo. E depois?', f: 'Você priorizou tornar a proposta compreensível. Mas uma mensagem clara ainda pode não responder à preocupação de quem precisa decidir.', r: 'O público entendeu a ideia? Percebeu o valor? Ou ficou sem resposta para uma objeção importante?' },
        { k: 'Confiança', h: 'Segurança ajuda. O argumento acompanha?', f: 'Você priorizou a forma como o líder se posiciona. Mas uma apresentação segura ainda precisa de uma mensagem clara e de argumentos relevantes para o público.', r: 'O líder demonstrou insegurança? Ou apresentou com firmeza uma proposta que não se conectou às prioridades da reunião?' },
        { k: 'Convencimento', h: 'Conquistar adesão começa antes do pedido.', f: 'Você priorizou a influência sobre a decisão. Mas, para conquistar adesão, é preciso que a proposta seja compreendida e que a mensagem transmita segurança.', r: 'Faltaram argumentos? A proposta estava clara? O líder conseguiu ouvir e responder às preocupações de quem decide?' }
    ];
    const P = [[130, 40], [40, 204], [220, 204]];
    const $ = id => document.getElementById(id);
    const views = ['start', 'result', 'program'];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(v) {
        views.forEach(x => $(x).classList.toggle('on', x === v));
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        if (v !== 'program') {
            const vd = $('video');
            if (vd && !vd.paused)
                vd.pause();
        }
    }
    function drawTri(el, sel) {
        const base = `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="rgba(201,163,92,.08)" stroke="rgba(226,196,131,.45)" stroke-width="3"/>`;
        el.innerHTML = base + P.map((p, i) => {
            const on = i === sel, any = sel < 0;
            const fill = on ? '#C9A35C' : '#13204A', stroke = on ? '#E2C483' : (any ? 'rgba(226,196,131,.8)' : 'rgba(233,236,244,.35)');
            const r = on ? 36 : 30;
            return `<g class="node" data-c="${i}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${C[i].k}"><title>${C[i].k}</title>
  <circle class="ring" cx="${p[0]}" cy="${p[1]}" r="${r}"/>
  <circle class="dot" cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
  <text class="cl" x="${p[0]}" y="${p[1] + 11}" text-anchor="middle" style="font-size:${on ? 34 : 30}px;fill:${on ? '#141A2E' : (any ? '#E2C483' : '#AEB7CC')}">C</text></g>`;
        }).join('');
    }
    function pick(i, stay) {
        const c = C[i];
        $('selected').textContent = 'Você escolheu ' + c.k;
        $('headline').textContent = c.h;
        $('feedback').textContent = c.f;
        $('reflection').textContent = c.r;
        drawTri($('tri'), i);
        const col = document.querySelector('#result .body');
        col.classList.remove('flash');
        void col.offsetWidth;
        col.classList.add('flash');
        if (stay)
            return;
        show('result');
    }
    drawTri($('tri0'), -1);
    drawTri($('tri2'), -1);
    ['tri0', 'tri', 'tri2'].forEach(id => {
        const el = $(id), stay = id === 'tri';
        el.addEventListener('click', e => { const n = e.target.closest('.node'); if (n)
            pick(+n.dataset.c, stay); });
        el.addEventListener('keydown', e => { const n = e.target.closest('.node'); if (n && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            pick(+n.dataset.c, stay);
        } });
    });
    document.querySelectorAll('.opt').forEach(b => {
        const i = +b.dataset.c;
        ['mouseenter', 'focus'].forEach(e => b.addEventListener(e, () => drawTri($('tri0'), i)));
        ['mouseleave', 'blur'].forEach(e => b.addEventListener(e, () => drawTri($('tri0'), -1)));
    });
    document.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => pick(+b.dataset.c)));
    $('again').addEventListener('click', () => show('start'));
    $('discover').addEventListener('click', () => show('program'));
    $('back').addEventListener('click', () => show('result'));
    $('home').addEventListener('click', e => { e.preventDefault(); show('start'); });
    const msg = 'Olá, Fernanda! Vim pela página sobre liderança e comunicação e quero saber mais sobre o treinamento com o Giovanni Begossi para os líderes da minha empresa.';
    $('wa').href = 'https://wa.me/5519991209914?text=' + encodeURIComponent(msg);
    const v = $('video'), box = $('vid');
    const fail = () => box.classList.add('err');
    const srcs = v.querySelectorAll('source');
    srcs[srcs.length - 1].addEventListener('error', fail);
}
