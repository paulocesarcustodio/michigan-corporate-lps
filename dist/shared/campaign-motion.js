import { useSyncExternalStore } from 'react';
const preference = '(prefers-reduced-motion: reduce)';
function subscribe(callback) {
    const media = window.matchMedia(preference);
    media.addEventListener('change', callback);
    return () => media.removeEventListener('change', callback);
}
const reduced = () => window.matchMedia(preference).matches;
const serverReduced = () => true;
export const campaignEase = [.22, 1, .36, 1];
export function useCampaignReducedMotion() {
    return useSyncExternalStore(subscribe, reduced, serverReduced);
}
