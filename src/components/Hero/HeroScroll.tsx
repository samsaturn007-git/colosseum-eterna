"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { gsap, ScrollTrigger, useGsapRegister } from "@/hooks/useGsap";
import HeroContent from "./HeroContent";

/* ───────── sequence manifest ───────── */
const SEQUENCES = [
  { name: "seq1", frames: 150 },
  { name: "seq2", frames: 150 },
  { name: "seq3", frames: 135 },
  { name: "seq4", frames: 135 },
  { name: "seq5", frames: 135 },
  { name: "seq6", frames: 135 },
  { name: "seq7", frames: 135 },
  { name: "seq8", frames: 135 },
  { name: "seq9", frames: 135 },
  { name: "seq10", frames: 150 },
  { name: "seq11", frames: 150 },
  { name: "seq12", frames: 150 },
  { name: "seq13", frames: 150 },
  { name: "seq14", frames: 135 },
  { name: "seq15", frames: 135 },
  { name: "seq16", frames: 135 },
  { name: "seq17", frames: 135 },
  { name: "seq18", frames: 135 },
  { name: "seq19", frames: 99 },
] as const;

/* pre-compute cumulative offsets */
const OFFSETS: number[] = [];
let _total = 0;
for (const seq of SEQUENCES) {
  OFFSETS.push(_total);
  _total += seq.frames;
}
const TOTAL_FRAMES = _total; // 2 619

/* ~1.5 vh per frame → smooth scroll density */
const SCROLL_VH = Math.round(TOTAL_FRAMES * 1.5); // ≈ 3 929 vh

/* how many sequences to keep decoded around the current one */
const BUFFER = 2; // current ± 2 → max 5 seqs loaded

/* ───────── helpers ───────── */

/** Which sequence index does a global frame belong to? */
function seqForFrame(globalIdx: number): number {
  for (let i = SEQUENCES.length - 1; i >= 0; i--) {
    if (globalIdx >= OFFSETS[i]) return i;
  }
  return 0;
}

/** Build the public path for a frame inside a sequence */
function framePath(seqIdx: number, localIdx: number): string {
  const num = String(localIdx + 1).padStart(3, "0");
  return `/sequences/${SEQUENCES[seqIdx].name}/ezgif-frame-${num}.jpg`;
}

/* ═══════════════════════════════════════════════════════════ */

export default function HeroScroll() {
  useGsapRegister();

  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* sparse array – only populated for loaded sequences */
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const loadedSeqsRef = useRef(new Set<number>());
  const targetFrameRef = useRef(0);
  const lastDrawnRef = useRef(-1);
  const rafRef = useRef(0);

  const [scrollProgress, setScrollProgress] = useState(0);

  /* ── sequence loader / unloader ── */

  const loadSequence = useCallback((seqIdx: number) => {
    if (seqIdx < 0 || seqIdx >= SEQUENCES.length) return;
    if (loadedSeqsRef.current.has(seqIdx)) return;
    loadedSeqsRef.current.add(seqIdx);

    const seq = SEQUENCES[seqIdx];
    const offset = OFFSETS[seqIdx];

    for (let i = 0; i < seq.frames; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = framePath(seqIdx, i);
      imagesRef.current[offset + i] = img;
    }
  }, []);

  const unloadSequence = useCallback((seqIdx: number) => {
    if (!loadedSeqsRef.current.has(seqIdx)) return;
    const seq = SEQUENCES[seqIdx];
    const offset = OFFSETS[seqIdx];

    for (let i = 0; i < seq.frames; i++) {
      const img = imagesRef.current[offset + i];
      if (img) img.src = ""; // abort any pending download
      imagesRef.current[offset + i] = null;
    }
    loadedSeqsRef.current.delete(seqIdx);
  }, []);

  /** Keep current ± BUFFER sequences in memory, evict the rest */
  const syncLoaded = useCallback(
    (currentSeqIdx: number) => {
      const lo = Math.max(0, currentSeqIdx - BUFFER);
      const hi = Math.min(SEQUENCES.length - 1, currentSeqIdx + BUFFER);

      // evict
      Array.from(loadedSeqsRef.current).forEach((idx) => {
        if (idx < lo || idx > hi) unloadSequence(idx);
      });
      // load (prioritise current first, then outward)
      loadSequence(currentSeqIdx);
      for (let d = 1; d <= BUFFER; d++) {
        loadSequence(currentSeqIdx + d);
        loadSequence(currentSeqIdx - d);
      }
    },
    [loadSequence, unloadSequence]
  );

  /* ── canvas draw (cover-fit) ── */

  const drawImage = useCallback((img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const { width: rw, height: rh } = canvas.getBoundingClientRect();
    const cw = rw * dpr;
    const ch = rh * dpr;

    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    const imgR = img.naturalWidth / img.naturalHeight;
    const canR = cw / ch;
    let sx = 0,
      sy = 0,
      sw = img.naturalWidth,
      sh = img.naturalHeight;

    if (imgR > canR) {
      sw = sh * canR;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = sw / canR;
      sy = (img.naturalHeight - sh) / 2;
    }

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
  }, []);

  /* ── 60 fps render loop ── */

  useEffect(() => {
    const tick = () => {
      const target = targetFrameRef.current;
      if (target !== lastDrawnRef.current) {
        // try exact frame first
        let img = imagesRef.current[target];
        if (img && img.complete && img.naturalWidth > 0) {
          drawImage(img);
          lastDrawnRef.current = target;
        } else {
          // fallback: nearest loaded frame (search backward then forward)
          for (let d = 1; d < 60; d++) {
            const back = imagesRef.current[target - d];
            if (back && back.complete && back.naturalWidth > 0) {
              drawImage(back);
              break;
            }
            const fwd = imagesRef.current[target + d];
            if (fwd && fwd.complete && fwd.naturalWidth > 0) {
              drawImage(fwd);
              break;
            }
          }
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [drawImage]);

  /* ── initial load (seq 0 + 1) ── */

  useEffect(() => {
    loadSequence(SEQUENCES.length - 1);
    loadSequence(SEQUENCES.length - 2);
  }, [loadSequence]);

  /* ── resize → redraw ── */

  useEffect(() => {
    const onResize = () => {
      lastDrawnRef.current = -1; // force redraw next tick
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* ── scroll trigger ── */

  useEffect(() => {
    if (!sectionRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        setScrollProgress(p);

        const idx = Math.max(
          0,
          TOTAL_FRAMES - 1 - Math.floor(p * TOTAL_FRAMES)
        );
        targetFrameRef.current = idx;

        // keep the right sequences in memory
        syncLoaded(seqForFrame(idx));
      },
    });

    return () => trigger.kill();
  }, [syncLoaded]);

  /* ── render ── */

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full"
      style={{ height: `${SCROLL_VH}vh` }}
      aria-label="Hero — COLOSSEUM ETERNA"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* sequence canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ display: "block" }}
        />

        {/* gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-eterna-deep/30 via-transparent to-eterna-deep/80 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(10,26,20,0.6)_100%)] pointer-events-none" />

        {/* hero text – fades out within first ~5 % of scroll */}
        <div
          className="absolute inset-0 z-10"
          style={{ opacity: Math.max(0, 1 - scrollProgress * 20) }}
        >
          <HeroContent />
        </div>

        {/* scroll progress energy line */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] overflow-hidden z-20">
          <div
            className="h-full bg-gradient-to-r from-eterna-cyan via-eterna-emerald to-eterna-gold"
            style={{
              width: `${scrollProgress * 100}%`,
              boxShadow: "0 0 20px rgba(0,229,200,0.5)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
