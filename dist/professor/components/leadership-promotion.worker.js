import { createLeadershipPromotionScene } from './leadership-promotion-scene.js';
let scene;
const reply = (message) => self.postMessage(message);
self.onmessage = ({ data }) => {
    try {
        if (data.type === 'init') {
            scene = createLeadershipPromotionScene({
                ...data,
                onPhase: (phase) => reply({ type: 'phase', phase }),
            });
            scene.ready.then(() => reply({ type: 'ready' })).catch((error) => {
                scene?.dispose();
                reply({ type: 'error', message: String(error) });
            });
        }
        else if (data.type === 'resize') {
            scene?.resize(data.width, data.height);
        }
        else if (data.type === 'activity') {
            scene?.setActive(data.active);
        }
    }
    catch (error) {
        scene?.dispose();
        reply({ type: 'error', message: String(error) });
    }
};
