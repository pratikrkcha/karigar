export interface FramePreloader {
  boostAround: (targetIndex: number) => void;
  destroy: () => void;
}

const MAX_CONCURRENCY = 6;

function buildInitialPriorityQueue(total: number): number[] {
  if (total <= 1) {
    return [];
  }

  const queued = new Set<number>([0]);
  const order: number[] = [];

  const pushIfNew = (idx: number) => {
    if (idx >= 0 && idx < total && !queued.has(idx)) {
      queued.add(idx);
      order.push(idx);
    }
  };

  // Tier 1: Immediate opening frames + final frame + coarse keyframes for fast scrubbers
  for (let i = 1; i <= Math.min(12, total - 1); i++) {
    pushIfNew(i);
  }
  pushIfNew(total - 1);

  const coarseStep = Math.max(1, Math.floor(total / 16));
  for (let i = coarseStep; i < total; i += coarseStep) {
    pushIfNew(i);
  }

  // Tier 2: Mid-density stride
  for (let i = 4; i < total; i += 4) {
    pushIfNew(i);
  }

  // Tier 3: Every remaining frame in chronological order
  for (let i = 1; i < total; i++) {
    pushIfNew(i);
  }

  return order;
}

function loadAndDecodeFrame(
  url: string,
  highPriority: boolean
): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    if ("fetchPriority" in img) {
      (img as HTMLImageElement & { fetchPriority: string }).fetchPriority =
        highPriority ? "high" : "auto";
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (typeof img.decode === "function") {
        img
          .decode()
          .then(() => resolve(img))
          .catch(() => {
            if (img.complete && img.naturalWidth > 0) {
              resolve(img);
            } else {
              reject(new Error(`Failed to decode frame: ${url}`));
            }
          });
      } else {
        resolve(img);
      }
    };

    img.onload = finish;
    img.onerror = () => {
      if (!settled) {
        settled = true;
        reject(new Error(`Failed to load frame: ${url}`));
      }
    };
    img.src = url;

    if (img.complete && img.naturalWidth > 0) {
      finish();
    }
  });
}

/**
 * Progressively loads and decodes all frames without blocking initial paint.
 * Frame 0 is prioritized first; remaining frames load concurrently in waves,
 * dynamically reprioritizing around the user's current scroll position.
 */
export function createFramePreloader(
  urls: string[],
  onFrameReady: (index: number, img: HTMLImageElement) => void
): FramePreloader {
  const total = urls.length;
  let destroyed = false;
  let activeCount = 0;

  const loaded = new Array<HTMLImageElement | null>(total).fill(null);
  const inFlight = new Set<number>();
  const retried = new Set<number>();
  let queue = buildInitialPriorityQueue(total);

  const pump = () => {
    if (destroyed) return;

    while (activeCount < MAX_CONCURRENCY && queue.length > 0) {
      const nextIdx = queue.shift()!;
      if (loaded[nextIdx] || inFlight.has(nextIdx)) {
        continue;
      }

      inFlight.add(nextIdx);
      activeCount++;

      loadAndDecodeFrame(urls[nextIdx], false)
        .then((img) => {
          inFlight.delete(nextIdx);
          activeCount--;
          if (destroyed) return;
          loaded[nextIdx] = img;
          onFrameReady(nextIdx, img);
          pump();
        })
        .catch(() => {
          inFlight.delete(nextIdx);
          activeCount--;
          if (destroyed) return;
          if (!retried.has(nextIdx)) {
            retried.add(nextIdx);
            queue.push(nextIdx);
          }
          pump();
        });
    }
  };

  if (total > 0) {
    inFlight.add(0);
    loadAndDecodeFrame(urls[0], true)
      .then((img) => {
        inFlight.delete(0);
        if (destroyed) return;
        loaded[0] = img;
        onFrameReady(0, img);
        pump();
      })
      .catch(() => {
        inFlight.delete(0);
        if (!destroyed) {
          pump();
        }
      });
  }

  return {
    boostAround(targetIndex: number) {
      if (destroyed || total === 0) return;

      // Ensure nearby already-loaded frames stay decoded in GPU/RAM cache
      const warmStart = Math.max(0, targetIndex - 6);
      const warmEnd = Math.min(total - 1, targetIndex + 6);
      const urgent: number[] = [];

      for (let offset = 0; offset <= 8; offset++) {
        const candidates =
          offset === 0 ? [targetIndex] : [targetIndex + offset, targetIndex - offset];
        for (const idx of candidates) {
          if (idx < 0 || idx >= total) continue;
          const existing = loaded[idx];
          if (existing && idx >= warmStart && idx <= warmEnd) {
            existing.decode?.().catch(() => {});
          } else if (!existing && !inFlight.has(idx)) {
            urgent.push(idx);
          }
        }
      }

      if (urgent.length > 0) {
        const urgentSet = new Set(urgent);
        queue = [...urgent, ...queue.filter((idx) => !urgentSet.has(idx))];
        pump();
      }
    },
    destroy() {
      destroyed = true;
      queue = [];
    },
  };
}
