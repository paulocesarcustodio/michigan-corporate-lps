// Same instant as the webinar Hero and EventClock: 10 November, 11:00 Brasília.
export const WEBINAR_EVENT_AT = '2026-11-10T11:00:00-03:00';
export const WEBINAR_EVENT_TIME = Date.parse(WEBINAR_EVENT_AT);
export function remainingTime(target, now = Date.now()) {
    const total = Math.max(0, Math.ceil((target - now) / 1000));
    return {
        days: Math.floor(total / 86400),
        hours: Math.floor(total / 3600) % 24,
        minutes: Math.floor(total / 60) % 60,
        seconds: total % 60,
        started: total === 0,
    };
}
export function webinarState(now = Date.now()) {
    return {
        ...remainingTime(WEBINAR_EVENT_TIME, now),
        promotionActive: now < WEBINAR_EVENT_TIME,
    };
}
// Schedule the event boundary itself, without rounding it into the next second.
// Refresh on pageshow/visibilitychange also handles suspended browser tabs.
export function startEventClock(publish, { now = () => Date.now(), schedule = setTimeout, cancel = clearTimeout } = {}) {
    let timer;
    let stopped = false;
    function refresh() {
        if (stopped)
            return;
        cancel(timer);
        const current = now();
        const state = webinarState(current);
        publish(state);
        if (state.promotionActive) {
            timer = schedule(refresh, Math.min(WEBINAR_EVENT_TIME - current, 1000 - current % 1000));
        }
    }
    refresh();
    return {
        refresh,
        stop() { stopped = true; cancel(timer); },
    };
}
