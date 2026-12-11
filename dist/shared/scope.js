// Tie native event listeners and animation cleanup to a React effect lifetime.
export function createScope() {
    const controller = new AbortController();
    const callbacks = [];
    return {
        listen(target, event, callback, options = {}) {
            if (target === window && event === 'pagehide') {
                callbacks.push(callback);
                return;
            }
            target.addEventListener(event, callback, { ...options, signal: controller.signal });
        },
        add(callback) { callbacks.push(callback); },
        dispose() {
            controller.abort();
            callbacks.reverse().forEach(callback => callback());
        },
    };
}
