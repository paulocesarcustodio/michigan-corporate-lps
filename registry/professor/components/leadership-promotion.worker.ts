import { createLeadershipPromotionScene } from './leadership-promotion-scene';

export type LeadershipWorkerMessage =
  | { type: 'init'; canvas: OffscreenCanvas; width: number; height: number; pixelRatio: number; reducedMotion: boolean }
  | { type: 'resize'; width: number; height: number }
  | { type: 'activity'; active: boolean };

export type LeadershipWorkerResponse =
  | { type: 'ready' }
  | { type: 'phase'; phase: string }
  | { type: 'error'; message: string };

let scene: ReturnType<typeof createLeadershipPromotionScene> | undefined;
const reply = (message: LeadershipWorkerResponse) => self.postMessage(message);

self.onmessage = ({ data }: MessageEvent<LeadershipWorkerMessage>) => {
  try {
    if (data.type === 'init') {
      scene = createLeadershipPromotionScene({
        ...data,
        onPhase: (phase) => reply({ type: 'phase', phase }),
      });
      scene.ready.then(() => reply({ type: 'ready' })).catch((error: unknown) => {
        scene?.dispose();
        reply({ type: 'error', message: String(error) });
      });
    } else if (data.type === 'resize') {
      scene?.resize(data.width, data.height);
    } else if (data.type === 'activity') {
      scene?.setActive(data.active);
    }
  } catch (error) {
    scene?.dispose();
    reply({ type: 'error', message: String(error) });
  }
};
