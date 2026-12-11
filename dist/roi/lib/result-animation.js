import { readValue } from './calculator.js';
export const FLASH_MS = 240;
export const ROLL_MS = 640;
export function stepInput(value, delta, minimum) {
    return String(Math.max(minimum, readValue(value, minimum) + delta));
}
// A digit travels at most one turn, including when a large number is pasted.
export function digitDestination(position, digit, direction) {
    const turn = Math.floor(position / 10) * 10;
    let target = turn + digit;
    if (direction > 0 && target < position)
        target += 10;
    if (direction < 0 && target > position)
        target -= 10;
    if (!direction)
        target += Math.round((position - target) / 10) * 10;
    return target;
}
const differentScenario = (a, b) => Object.keys(a).some(key => !Object.is(a[key], b[key]));
export function changedSurfaces(previous, next) {
    const current = previous.people !== next.people || differentScenario(previous.current, next.current);
    const personalized = previous.people !== next.people || differentScenario(previous.personalized, next.personalized);
    return {
        main: current || previous.recoverable !== next.recoverable || previous.additionalPeople !== next.additionalPeople,
        current, personalized, chart: current || personalized,
    };
}
// One cancellable timeline owns the snapshot used by every number and bar.
export function createResultSequence(publish, schedule = setTimeout, cancel = clearTimeout) {
    let timers = [];
    let revision = 0;
    let requested;
    function clear() {
        revision += 1;
        timers.forEach(cancel);
        timers = [];
    }
    return {
        update(previous, next, reduced, buttonFeedback = false) {
            clear();
            const generation = revision;
            const affected = changedSurfaces(previous, next);
            const inputChanges = changedSurfaces(requested ?? previous, next);
            // A quick + then − still gets fresh feedback, even before the shown value changes.
            for (const surface of Object.keys(affected))
                affected[surface] ||= buttonFeedback || inputChanges[surface];
            requested = next;
            const emit = (simulation, phase) => {
                if (generation === revision)
                    publish({ simulation, phase, revision, affected });
            };
            if (reduced) {
                emit(next, 'idle');
                return;
            }
            emit(previous, 'pulse');
            timers.push(schedule(() => {
                if (generation !== revision)
                    return;
                emit(next, 'rolling');
                timers.push(schedule(() => emit(next, 'idle'), ROLL_MS));
            }, FLASH_MS));
        },
        dispose: clear,
    };
}
