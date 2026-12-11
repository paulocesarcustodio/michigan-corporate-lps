import { PDFDocument, PDFString, clip, endPath, popGraphicsState, pushGraphicsState, rectangle, rgb } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import logoPaths from './michigan-logo-paths.js';
import { FORMAT_NAMES, PREMISES, formatCount, formatCurrency, formatPercentage, formatRoi } from './calculator.js';
const W = 595.28;
const H = 841.89;
const M = 40;
const C = {
    navy: '#0A142E', blue: '#162C65', paper: '#F4F0E7', white: '#FBF9F4',
    gold: '#C2A56C', paleGold: '#DCC79A', muted: '#5C6280', mist: '#B3BBD3', line: '#DED9CD',
    green: '#69D7A5', unused: '#648DF2', red: '#ED7E87', inkGreen: '#1F654C', inkRed: '#A7404D',
};
const categories = [
    { key: 'converted', label: 'Virou uso do inglês no trabalho', color: C.green },
    { key: 'unused', label: 'Concluído, sem aplicação', color: C.unused },
    { key: 'dropout', label: 'Perdido com evasão', color: C.red },
];
const percentage = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 });
const share = (amount, investment) => investment > 0 ? amount / investment : 0;
const color = hex => rgb(...hex.replace('#', '').match(/../g).map(n => parseInt(n, 16) / 255));
const clean = value => String(value).replaceAll('\u00a0', ' ').replaceAll('\u202f', ' ').replace(/[\u2010-\u2015]/g, '-');
async function fetchAsset(path) {
    const response = await fetch(path);
    if (!response.ok)
        throw new Error(`Não foi possível carregar ${path}`);
    return new Uint8Array(await response.arrayBuffer());
}
// The same document generator runs in the browser and in the PDF visual checks.
// All values come from the calculator snapshot; no screenshot or duplicate model.
export async function createSimulationPdf(simulation, { loadAsset = fetchAsset, createdAt = new Date() } = {}) {
    const pdf = await PDFDocument.create();
    pdf.registerFontkit(fontkit);
    const assets = await Promise.all([
        loadAsset('https://materiais.michiganidiomas.com.br/assets/pdf/source-sans-3-regular.ttf'),
        loadAsset('https://materiais.michiganidiomas.com.br/assets/pdf/source-sans-3-semibold.ttf'),
        loadAsset('https://materiais.michiganidiomas.com.br/assets/pdf/source-sans-3-bold.ttf'),
    ]);
    const [regular, semibold, bold] = await Promise.all(assets.map(bytes => pdf.embedFont(bytes, { subset: true })));
    pdf.setTitle('Resumo da simulação de idiomas | Michigan Corporate');
    pdf.setAuthor('Michigan Corporate');
    pdf.setSubject('Investimento em idiomas, desperdício e oportunidades de aplicação no trabalho');
    pdf.setLanguage('pt-BR');
    pdf.setCreationDate(createdAt);
    pdf.setModificationDate(createdAt);
    const date = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeZone: 'America/Sao_Paulo' }).format(createdAt);
    const { people, cost, format, current, personalized, recoverable, additionalPeople } = simulation;
    const contentWidth = W - M * 2;
    function rect(page, x, top, width, height, fill, opacity = 1) {
        page.drawRectangle({ x, y: H - top - height, width, height, color: color(fill), opacity });
    }
    // Vector threads echo the hero's translucent veil and stay sharp in print.
    function veil(page, x, top, width, height, strength = 1) {
        page.pushOperators(pushGraphicsState(), rectangle(x, H - top - height, width, height), clip(), endPath());
        for (let i = 0; i < 38; i += 1) {
            const t = i / 37;
            const path = `M ${-.08 * width} ${(0.06 + t * .19) * height}
        C ${.25 * width} ${(0.21 + t * .09) * height},
          ${.57 * width} ${(0.28 + t * .07) * height},
          ${1.08 * width} ${(0.72 + t * .42) * height}`;
            page.drawSvgPath(path.replace(/\s+/g, ' '), {
                x, y: H - top, borderWidth: .4,
                borderColor: color(i % 3 === 0 ? C.gold : '#7785A7'),
                borderOpacity: (.12 + .15 * Math.sin(Math.PI * t)) * strength,
            });
        }
        page.pushOperators(popGraphicsState());
    }
    function line(page, x, top, width, stroke = C.line) {
        page.drawLine({ start: { x, y: H - top }, end: { x: x + width, y: H - top }, thickness: .65, color: color(stroke) });
    }
    function text(page, value, x, top, { size = 11, font = regular, fill = C.navy, maxWidth, align = 'left' } = {}) {
        const valueText = clean(value);
        const fitted = maxWidth ? Math.min(size, size * maxWidth / Math.max(1, font.widthOfTextAtSize(valueText, size))) : size;
        const width = font.widthOfTextAtSize(valueText, fitted);
        const offset = align === 'right' ? width : align === 'center' ? width / 2 : 0;
        page.drawText(valueText, { x: x - offset, y: H - top - fitted, size: fitted, font, color: color(fill) });
    }
    function paragraph(page, value, x, top, width, { size = 11, font = regular, fill = C.navy, leading = size * 1.35 } = {}) {
        const lines = [];
        for (const part of clean(value).split('\n')) {
            let row = '';
            for (const word of part.split(' ')) {
                const next = row ? `${row} ${word}` : word;
                if (row && font.widthOfTextAtSize(next, size) > width) {
                    lines.push(row);
                    row = word;
                }
                else
                    row = next;
            }
            lines.push(row);
        }
        lines.forEach((row, i) => text(page, row, x, top + i * leading, { size, font, fill }));
        return lines.length * leading;
    }
    function logo(page, x, top, width = 135) {
        const scale = width / 145;
        for (const path of logoPaths) {
            page.drawSvgPath(path.d, { x: x + path.x * scale, y: H - top - path.y * scale, scale, color: color(path.red ? '#D21217' : '#FFFFFF') });
        }
    }
    function link(page, url, x, top, width, height) {
        const annotation = pdf.context.register(pdf.context.obj({
            Type: 'Annot', Subtype: 'Link', Rect: [x, H - top - height, x + width, H - top], Border: [0, 0, 0],
            A: { Type: 'Action', S: 'URI', URI: PDFString.of(url) },
        }));
        page.node.addAnnot(annotation);
    }
    function footer(page, number) {
        line(page, M, 802, contentWidth);
        text(page, 'MICHIGAN CORPORATE  /  RESUMO DA SIMULAÇÃO', M, 811, { size: 8, font: semibold, fill: C.muted });
        text(page, `${number} / 2`, W - M, 811, { size: 8, fill: C.muted, align: 'right' });
    }
    function bar(page, scenario, x, top, width, height = 15) {
        rect(page, x, top, width, height, C.line);
        let offset = 0;
        for (const category of categories) {
            const segment = width * share(scenario[category.key], scenario.investment);
            if (segment > 0)
                rect(page, x + offset, top, segment, height, category.color);
            offset += segment;
        }
    }
    // Page 1: a visual executive summary with the same indicators as the interface.
    const cover = pdf.addPage([W, H]);
    rect(cover, 0, 0, W, H, C.paper);
    rect(cover, 0, 0, W, 318, C.navy);
    veil(cover, 0, 0, W, 318);
    logo(cover, M, 29);
    text(cover, `SIMULAÇÃO  /  ${date}`, W - M, 36, { size: 9, fill: C.mist, align: 'right' });
    text(cover, 'INVESTIMENTO EM IDIOMAS', M, 88, { size: 9, font: semibold, fill: C.paleGold });
    paragraph(cover, 'Mais resultado.\nMenos desperdício.', M, 108, 365, { size: 31, font: bold, fill: C.white, leading: 32 });
    text(cover, 'BUDGET QUE PODE SER RECUPERADO', M, 200, { size: 9, font: semibold, fill: C.mist });
    text(cover, formatCurrency(recoverable), M, 214, { size: 41, font: semibold, fill: C.paleGold, maxWidth: 430 });
    paragraph(cover, 'por ano, ao reduzir evasão e ampliar o uso do inglês no trabalho.', M, 266, 340, { size: 11, fill: C.white });
    text(cover, 'Seu cenário, em números', M, 341, { size: 19, font: semibold });
    const inputs = [
        ['COLABORADORES', formatCount(people)],
        ['INVESTIMENTO POR PESSOA / ANO', formatCurrency(cost)],
        ['FORMATO ATUAL', FORMAT_NAMES[format]],
    ];
    inputs.forEach(([label, value], i) => {
        const x = M + i * 178;
        text(cover, label, x, 377, { size: 7.8, font: semibold, fill: C.muted, maxWidth: 162 });
        text(cover, value, x, 391, { size: i === 0 ? 20 : 16, font: semibold, maxWidth: 157 });
    });
    text(cover, `Investimento anual total: ${formatCurrency(current.investment)}`, M, 426, { size: 10, fill: C.muted });
    const left = M, columnA = 306, columnB = 473;
    rect(cover, 393, 452, 162, 218, '#E9E4D8');
    rect(cover, 393, 452, 162, 2, C.gold);
    text(cover, 'INDICADOR', left, 465, { size: 8, fill: C.muted, font: semibold });
    text(cover, 'Modelo atual', columnA, 461, { size: 12, font: semibold, align: 'center' });
    text(cover, 'Personalizado', columnB, 461, { size: 12, font: bold, align: 'center' });
    line(cover, left, 485, contentWidth);
    const rows = [
        { label: 'Desperdício', y: 494, a: formatPercentage(share(current.waste, current.investment)), b: formatPercentage(share(personalized.waste, personalized.investment)), subA: formatCurrency(current.waste), subB: formatCurrency(personalized.waste), fill: C.inkRed },
        { label: 'Usam inglês no trabalho', y: 546, a: `${formatCount(current.effectivePeople)} de ${formatCount(people)}`, b: `${formatCount(personalized.effectivePeople)} de ${formatCount(people)}` },
        { label: 'Custo por quem aplica', y: 588, a: formatCurrency(current.costPerEffectivePerson), b: formatCurrency(personalized.costPerEffectivePerson) },
        { label: 'ROI estimado', y: 630, a: formatRoi(current.roi), b: formatRoi(personalized.roi), roi: true },
    ];
    rows.forEach((row, i) => {
        text(cover, row.label, left, row.y + 2, { size: 10.5, font: semibold });
        text(cover, row.a, columnA, row.y, { size: row.roi ? 21 : 16, font: semibold, align: 'center', maxWidth: 150, fill: row.fill || (row.roi ? C.inkRed : C.navy) });
        text(cover, row.b, columnB, row.y, { size: row.roi ? 21 : 16, font: bold, align: 'center', maxWidth: 150, fill: row.fill || (row.roi ? C.inkGreen : C.navy) });
        if (row.subA) {
            text(cover, row.subA, columnA, row.y + 21, { size: 9.5, align: 'center', fill: C.muted });
            text(cover, row.subB, columnB, row.y + 21, { size: 9.5, align: 'center', fill: C.muted });
        }
        if (i < rows.length - 1)
            line(cover, left, rows[i + 1].y - 8, contentWidth);
    });
    rect(cover, M, 692, contentWidth, 65, '#E4EBE4');
    rect(cover, M, 692, 3, 65, C.inkGreen);
    text(cover, `${formatCount(additionalPeople)} ${Math.round(additionalPeople) === 1 ? 'pessoa' : 'pessoas'} a mais`, M + 15, 703, { size: 21, font: semibold, fill: C.inkGreen });
    text(cover, `${Math.round(additionalPeople) === 1 ? 'passa' : 'passam'} a aplicar o inglês no trabalho neste cenário.`, M + 15, 732, { size: 11, fill: C.inkGreen });
    text(cover, 'Estimativa com médias de mercado e premissas do Michigan Corporate. Não é garantia de resultado.', M, 778, { size: 8.4, fill: C.muted, maxWidth: contentWidth });
    footer(cover, 1);
    // Page 2: proportional bars, monetary detail and the assumptions behind them.
    const details = pdf.addPage([W, H]);
    rect(details, 0, 0, W, H, C.paper);
    rect(details, 0, 0, W, 86, C.navy);
    veil(details, 0, 0, W, 86, .65);
    logo(details, M, 27, 125);
    text(details, 'A LEITURA POR TRÁS DOS NÚMEROS', W - M, 35, { size: 9, fill: C.paleGold, font: semibold, align: 'right' });
    paragraph(details, 'Onde o investimento\nse transforma em resultado.', M, 111, contentWidth, { size: 25, font: semibold, leading: 28 });
    text(details, `Mesmo investimento nos dois cenários: ${formatCurrency(current.investment)} por ano.`, M, 181, { size: 10.5, fill: C.muted });
    text(details, 'Modelo atual', M, 214, { size: 12, font: semibold });
    text(details, `${percentage.format(share(current.converted, current.investment))} aplicado no trabalho`, W - M, 215, { size: 10, fill: C.inkGreen, align: 'right' });
    bar(details, current, M, 238, contentWidth);
    text(details, 'Programa personalizado', M, 270, { size: 12, font: semibold });
    text(details, `${percentage.format(share(personalized.converted, personalized.investment))} aplicado no trabalho`, W - M, 271, { size: 10, fill: C.inkGreen, align: 'right' });
    bar(details, personalized, M, 294, contentWidth);
    text(details, 'DESTINO DO INVESTIMENTO', M, 341, { size: 8.5, font: semibold, fill: C.muted });
    text(details, 'MODELO ATUAL', 353, 341, { size: 8.5, font: semibold, fill: C.muted, align: 'right' });
    text(details, 'PERSONALIZADO', W - M, 341, { size: 8.5, font: semibold, fill: C.muted, align: 'right' });
    categories.forEach((category, i) => {
        const top = 369 + i * 43;
        rect(details, M, top + 4, 7, 7, category.color);
        paragraph(details, category.label, M + 16, top, 175, { size: 10.5, leading: 12 });
        text(details, formatCurrency(current[category.key]), 353, top - 2, { size: 12, font: semibold, align: 'right', maxWidth: 124 });
        text(details, formatCurrency(personalized[category.key]), W - M, top - 2, { size: 12, font: semibold, align: 'right', maxWidth: 145 });
        text(details, percentage.format(share(current[category.key], current.investment)), 353, top + 14, { size: 9, fill: C.muted, align: 'right' });
        text(details, percentage.format(share(personalized[category.key], personalized.investment)), W - M, top + 14, { size: 9, fill: C.muted, align: 'right' });
        line(details, M, top + 33, contentWidth);
    });
    text(details, 'Premissas desta simulação', M, 515, { size: 18, font: semibold });
    const assumptionRows = [
        ['Conclusão do programa', `${formatPercentage(PREMISES.completion[format])} no atual / ${formatPercentage(PREMISES.personalizedCompletion)} no personalizado`],
        ['Aplicação entre quem conclui', `${formatPercentage(PREMISES.currentApplication)} no atual / ${formatPercentage(PREMISES.personalizedApplication)} no personalizado`],
        ['Valor gerado por quem aplica', `${PREMISES.valuePerPerson} × o investimento anual por pessoa`],
    ];
    assumptionRows.forEach(([label, value], i) => {
        const top = 546 + i * 21;
        text(details, label, M, top, { size: 10, fill: C.muted });
        text(details, value, W - M, top, { size: 10, font: semibold, align: 'right' });
    });
    paragraph(details, 'Desperdício = evasão + conclusão sem aplicação. Budget recuperável = diferença de desperdício entre os cenários. ROI = (valor gerado - investimento) / investimento.', M, 617, contentWidth, { size: 9, fill: C.muted, leading: 12 });
    rect(details, M, 667, contentWidth, 96, C.navy);
    veil(details, M, 667, contentWidth, 96, .5);
    text(details, 'Transforme a simulação', M + 17, 680, { size: 20, font: semibold, fill: C.white });
    text(details, 'em um plano para sua equipe.', M + 17, 705, { size: 18, fill: C.paleGold });
    text(details, 'Valide as taxas do seu programa com o Michigan Corporate.', M + 17, 740, { size: 9, fill: C.mist });
    rect(details, 385, 687, 152, 32, C.paleGold);
    text(details, 'Falar com um especialista', 461, 696, { size: 10, font: semibold, align: 'center' });
    link(details, 'https://www.michiganidiomas.com.br/para-sua-empresa', 385, 687, 152, 32);
    text(details, 'michiganidiomas.com.br', 461, 727, { size: 8.5, fill: C.mist, align: 'center' });
    link(details, 'https://www.michiganidiomas.com.br/', 385, 724, 152, 16);
    text(details, 'Premissas: Michigan Corporate. Referência de conclusão: Talaera (2026), Roll out language training.', M, 779, { size: 8, fill: C.muted, maxWidth: contentWidth });
    link(details, 'https://talaera.com/corporate-training/roll-out-language-training/', M, 777, contentWidth, 15);
    footer(details, 2);
    return pdf.save();
}
export async function downloadSimulationPdf(simulation) {
    const bytes = await createSimulationPdf(simulation);
    const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'resumo-michigan.pdf';
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
