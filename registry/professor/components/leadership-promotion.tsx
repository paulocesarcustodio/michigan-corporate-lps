'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import LeadershipWorker from './leadership-promotion.worker?worker';
import type { createLeadershipPromotionScene } from './leadership-promotion-scene';
import type { LeadershipWorkerMessage, LeadershipWorkerResponse } from './leadership-promotion.worker';

export function LeadershipPromotion() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const nearby = useInView(root, { once: true, margin: '300px' });
  const reducedMotion = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!nearby || !stage.current) return;
    setReady(false);
    let cancelled = false;
    const host = stage.current;
    let canvas = document.createElement('canvas');
    host.appendChild(canvas);
    let worker: Worker | undefined;
    let scene: ReturnType<typeof createLeadershipPromotionScene> | undefined;
    let inView = false;
    let fallbackStarted = false;
    let width = host.clientWidth;
    let height = host.clientHeight;

    const send = (message: LeadershipWorkerMessage) => worker?.postMessage(message);
    const syncActivity = () => {
      const active = inView && !document.hidden;
      scene?.setActive(active);
      send({ type: 'activity', active });
    };
    const resizeObserver = new ResizeObserver(([entry]) => {
      const nextWidth = Math.round(entry.contentRect.width);
      const nextHeight = Math.round(entry.contentRect.height);
      if (!nextWidth || !nextHeight || (nextWidth === width && nextHeight === height)) return;
      width = nextWidth;
      height = nextHeight;
      scene?.resize(width, height);
      send({ type: 'resize', width, height });
    });
    resizeObserver.observe(host);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncActivity();
    });
    visibilityObserver.observe(host);
    document.addEventListener('visibilitychange', syncActivity);

    async function startFallback() {
      if (cancelled || fallbackStarted) return;
      fallbackStarted = true;
      worker?.terminate();
      worker = undefined;
      // A transferred canvas cannot be reused by a main-thread renderer.
      canvas.remove();
      canvas = document.createElement('canvas');
      host.appendChild(canvas);
      try {
        const { createLeadershipPromotionScene } = await import('./leadership-promotion-scene');
        if (cancelled) return;
        scene = createLeadershipPromotionScene({
          canvas, width, height,
          pixelRatio: window.devicePixelRatio,
          reducedMotion: Boolean(reducedMotion),
          onPhase: (phase) => { host.dataset.phase = phase; },
        });
        syncActivity();
        await scene.ready;
        if (!cancelled) {
          host.dataset.renderer = 'main';
          setReady(true);
        }
      } catch {
        scene?.dispose();
        if (!cancelled) setReady(false);
      }
    }

    if (typeof Worker !== 'undefined' && 'transferControlToOffscreen' in canvas) {
      try {
        worker = new LeadershipWorker();
        worker.onmessage = ({ data }: MessageEvent<LeadershipWorkerResponse>) => {
          if (cancelled || fallbackStarted) return;
          if (data.type === 'ready') {
            host.dataset.renderer = 'worker';
            setReady(true);
          } else if (data.type === 'phase') {
            host.dataset.phase = data.phase;
          } else {
            if (import.meta.env.DEV) console.warn('Chess worker unavailable:', data.message);
            void startFallback();
          }
        };
        worker.onerror = (event) => {
          if (import.meta.env.DEV) console.warn('Chess worker unavailable:', event.message);
          void startFallback();
        };
        const offscreen = canvas.transferControlToOffscreen();
        worker.postMessage({
          type: 'init', canvas: offscreen, width, height,
          pixelRatio: window.devicePixelRatio,
          reducedMotion: Boolean(reducedMotion),
        } satisfies LeadershipWorkerMessage, [offscreen]);
      } catch (error) {
        if (import.meta.env.DEV) console.warn('Chess worker setup unavailable:', String(error));
        void startFallback();
      }
    } else {
      void startFallback();
    }

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', syncActivity);
      worker?.terminate();
      scene?.dispose();
      canvas.remove();
      delete host.dataset.renderer;
      delete host.dataset.phase;
    };
  }, [nearby, reducedMotion]);

  return (
    <div className="audience-promotion" ref={root}>
      <div
        className="audience-promotion-stage"
        ref={stage}
        style={{ opacity: ready ? 1 : 0 }}
      />
      {!ready && (
        <div className="audience-promotion-fallback" aria-hidden="true">
          <span>♟</span>
          <span>→</span>
          <span>♛</span>
        </div>
      )}
      <span className="audience-visual-caption">DO POTENCIAL À LIDERANÇA</span>
    </div>
  );
}
