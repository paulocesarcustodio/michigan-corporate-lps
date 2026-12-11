// Logic transcribed from the published artifact. See reference/calculator.original.js.
export const PREMISES = Object.freeze({
    completion: Object.freeze({ auto: 0.25, grupo: 0.65 }),
    currentApplication: 0.50,
    personalizedCompletion: 0.80,
    personalizedApplication: 0.90,
    valuePerPerson: 2,
});
export const FORMAT_NAMES = Object.freeze({ auto: 'Autoestudo ou app', grupo: 'Aulas em grupo' });
const currencyFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency', currency: 'BRL', maximumFractionDigits: 0,
});
const countFormatter = new Intl.NumberFormat('pt-BR');
export const formatCurrency = value => currencyFormatter.format(Number.isFinite(value) ? value : 0);
export const formatPercentage = value => Math.round((Number.isFinite(value) ? value : 0) * 100) + '%';
export const formatCount = value => countFormatter.format(Math.round(value));
export const formatRoi = (value, signed = true) => Number.isFinite(value)
    ? (signed && value > 0 ? '+' : '') + Math.round(value * 100) + '%'
    : '—';
// Keep the reference's fallback and fractional input behavior. HTML step is a UI hint.
export function readValue(value, minimum) {
    const parsed = Number.parseFloat(value);
    return Number.isFinite(parsed) ? Math.max(minimum, parsed) : minimum;
}
export function calculateScenario(people, cost, completion, application) {
    const investment = people * cost;
    const effectivePeople = people * completion * application;
    const converted = investment * completion * application;
    const dropout = investment * (1 - completion);
    const unused = investment * completion * (1 - application);
    return {
        investment, effectivePeople, converted, dropout, unused,
        waste: dropout + unused,
        costPerEffectivePerson: effectivePeople > 0 ? investment / effectivePeople : NaN,
        roi: investment > 0
            ? (effectivePeople * cost * PREMISES.valuePerPerson - investment) / investment
            : NaN,
    };
}
export function simulate(peopleInput, costInput, format = 'auto') {
    const people = readValue(peopleInput, 1);
    const cost = readValue(costInput, 0);
    const current = calculateScenario(people, cost, PREMISES.completion[format], PREMISES.currentApplication);
    const personalized = calculateScenario(people, cost, PREMISES.personalizedCompletion, PREMISES.personalizedApplication);
    return {
        people, cost, format, current, personalized,
        recoverable: Math.max(0, current.waste - personalized.waste),
        additionalPeople: Math.max(0, personalized.effectivePeople - current.effectivePeople),
    };
}
export function buildSummary({ people, format, current, personalized, recoverable }) {
    return [
        'Simulação do programa de idiomas: ' + formatCount(people) + ' colaboradores, ' + formatCurrency(current.investment) + ' por ano',
        'Modelo atual (' + FORMAT_NAMES[format] + '): desperdício de ' + formatCurrency(current.waste) + ' (' + formatPercentage(current.waste / current.investment) + '), ≈ ' + formatCount(current.effectivePeople) + ' pessoas usando inglês no trabalho, ROI estimado ' + formatRoi(current.roi, false),
        'Programa personalizado: ≈ ' + formatCount(personalized.effectivePeople) + ' pessoas usando inglês no trabalho, ROI estimado ' + formatRoi(personalized.roi, false),
        'Budget recuperável: ' + formatCurrency(recoverable) + ' por ano',
        'Fonte: Calculadora de desperdício do Michigan Corporate (simulação com médias de mercado).',
    ].join('\n');
}
