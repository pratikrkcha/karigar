"use client";

import { useCallback, useEffect, useRef } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import type { SampledBackdrop } from "@/lib/frames";
import {
  createEdgeStripCache,
  drawSeamlessFrame,
  sampleBackdropFromImage,
  type EdgeStripCache,
} from "@/lib/canvasRenderer";
import { createFramePreloader, type FramePreloader } from "@/lib/framePreloader";
import { HeritageNavigation } from "@/components/HeritageNavigation";
import { HeroBrandOverlay } from "@/components/HeroBrandOverlay";

interface KarigarScrollCanvasProps {
  frames: string[];
  sampledBackdrop: SampledBackdrop;
}

export function KarigarScrollCanvas({
  frames,
  sampledBackdrop,
}: KarigarScrollCanvasProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const decodedFramesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(frames.length).fill(null)
  );
  const targetFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const lastViewportRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });
  const rafIdRef = useRef<number | null>(null);
  const preloaderRef = useRef<FramePreloader | null>(null);
  const edgeCacheRef = useRef<EdgeStripCache | null>(null);
  const activeBackdropRef = useRef<SampledBackdrop>(sampledBackdrop);
  const hasSampledFirstFrameRef = useRef<boolean>(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const findBestReadyFrame = useCallback((desiredIdx: number): number => {
    const store = decodedFramesRef.current;
    const total = store.length;
    if (total === 0) return -1;
    if (store[desiredIdx]) return desiredIdx;

    for (let delta = 1; delta < total; delta++) {
      const prev = desiredIdx - delta;
      if (prev >= 0 && store[prev]) return prev;
      const next = desiredIdx + delta;
      if (next < total && store[next]) return next;
    }

    return -1;
  }, []);

  const renderFrame = useCallback(() => {
    rafIdRef.current = null;

    const canvas = canvasRef.current;
    const stickyEl = stickyRef.current;
    if (!canvas || !stickyEl) return;

    const rect = stickyEl.getBoundingClientRect();
    const cssWidth = rect.width;
    const cssHeight = rect.height;
    if (cssWidth <= 0 || cssHeight <= 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetPixelW = Math.round(cssWidth * dpr);
    const targetPixelH = Math.round(cssHeight * dpr);

    const prev = lastViewportRef.current;
    const sizeChanged =
      prev.width !== targetPixelW || prev.height !== targetPixelH || prev.dpr !== dpr;

    if (sizeChanged) {
      canvas.width = targetPixelW;
      canvas.height = targetPixelH;
      lastViewportRef.current = {
        width: targetPixelW,
        height: targetPixelH,
        dpr,
      };
    }

    const desiredIdx = targetFrameRef.current;
    const readyIdx = findBestReadyFrame(desiredIdx);
    if (readyIdx === -1) return;

    if (!sizeChanged && readyIdx === lastDrawnFrameRef.current) {
      return;
    }

    const img = decodedFramesRef.current[readyIdx];
    if (!img) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    if (!edgeCacheRef.current) {
      edgeCacheRef.current = createEdgeStripCache();
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawSeamlessFrame(
      ctx,
      img,
      cssWidth,
      cssHeight,
      activeBackdropRef.current,
      edgeCacheRef.current
    );

    lastDrawnFrameRef.current = readyIdx;
  }, [findBestReadyFrame]);

  const scheduleRender = useCallback(() => {
    if (rafIdRef.current !== null) return;
    rafIdRef.current = window.requestAnimationFrame(renderFrame);
  }, [renderFrame]);

  const progressToFrameIndex = useCallback(
    (progress: number): number => {
      if (frames.length <= 1) return 0;
      const clamped = Math.min(1, Math.max(0, progress));
      return Math.min(frames.length - 1, Math.round(clamped * (frames.length - 1)));
    },
    [frames.length]
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIdx = progressToFrameIndex(latest);
    if (nextIdx !== targetFrameRef.current) {
      targetFrameRef.current = nextIdx;
      preloaderRef.current?.boostAround(nextIdx);
      scheduleRender();
    }
  });

  useEffect(() => {
    decodedFramesRef.current = new Array(frames.length).fill(null);
    lastDrawnFrameRef.current = -1;
    hasSampledFirstFrameRef.current = false;

    const initialIdx = progressToFrameIndex(scrollYProgress.get());
    targetFrameRef.current = initialIdx;

    const preloader = createFramePreloader(frames, (loadedIdx, img) => {
      decodedFramesRef.current[loadedIdx] = img;

      if (loadedIdx === 0 && !hasSampledFirstFrameRef.current) {
        hasSampledFirstFrameRef.current = true;
        if (!edgeCacheRef.current) {
          edgeCacheRef.current = createEdgeStripCache();
        }
        activeBackdropRef.current = sampleBackdropFromImage(
          img,
          edgeCacheRef.current,
          sampledBackdrop
        );
      }

      const desired = targetFrameRef.current;
      const currentDrawn = lastDrawnFrameRef.current;

      const shouldRedraw =
        currentDrawn === -1 ||
        loadedIdx === desired ||
        Math.abs(loadedIdx - desired) < Math.abs(currentDrawn - desired);

      if (shouldRedraw) {
        scheduleRender();
      }
    });

    preloaderRef.current = preloader;
    if (initialIdx > 0) {
      preloader.boostAround(initialIdx);
    }

    const stickyEl = stickyRef.current;
    const resizeObserver =
      stickyEl && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            scheduleRender();
          })
        : null;

    if (stickyEl && resizeObserver) {
      resizeObserver.observe(stickyEl);
    }

    const handleResize = () => scheduleRender();
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      preloader.destroy();
      preloaderRef.current = null;
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleResize);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [frames, progressToFrameIndex, sampledBackdrop, scheduleRender, scrollYProgress]);

  return (
    <section
      id="hero-story"
      ref={containerRef}
      aria-label="Karigar craftsmanship story"
      className="relative h-[400vh] w-full"
      style={{
        backgroundColor: sampledBackdrop.base,
        backgroundImage: `linear-gradient(135deg, ${sampledBackdrop.topLeft} 0%, ${sampledBackdrop.base} 52%, ${sampledBackdrop.bottomRight} 100%)`,
      }}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden supports-[height:100dvh]:h-[100dvh]"
      >
        <canvas
          ref={canvasRef}
          aria-label="Silver needle weaving crimson threads into embroidered Indian textile"
          className="block h-full w-full"
        />

        <HeritageNavigation />
        <HeroBrandOverlay scrollYProgress={scrollYProgress} />
      </div>
    </section>
  );
}
