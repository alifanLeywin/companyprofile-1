"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const topPanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);
  const noiseRef = useRef<HTMLCanvasElement>(null);
  const seamLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    /* ── Noise texture on canvas ─────────────────────────────── */
    const canvas = noiseRef.current!;
    const ctx2d = canvas.getContext("2d")!;
    canvas.width = 256;
    canvas.height = 256;
    const imageData = ctx2d.createImageData(256, 256);
    for (let i = 0; i < imageData.data.length; i += 4) {
      const v = Math.random() * 255;
      imageData.data[i] = v;
      imageData.data[i + 1] = v;
      imageData.data[i + 2] = v;
      imageData.data[i + 3] = 18; // very subtle alpha
    }
    ctx2d.putImageData(imageData, 0, 0);

    /* ── GSAP context ────────────────────────────────────────── */
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete });

      // Pause for a moment to let user appreciate the aesthetic
      tl.to({}, { duration: 1.5 });

      // Fade out the center seam line just as doors open
      tl.to(seamLineRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      });

      // Panels split apart
      tl.to(
        topPanelRef.current,
        { yPercent: -100, duration: 1.1, ease: "expo.inOut" },
        "<" // Starts at the same time as the seam line fades
      );
      tl.to(
        bottomPanelRef.current,
        { yPercent: 100, duration: 1.1, ease: "expo.inOut" },
        "<"
      );

      tl.set(containerRef.current, { display: "none" });
    });

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <>
      {/* ── Scoped styles ──────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        .ldr-noise {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.55;
          mix-blend-mode: overlay;
          pointer-events: none;
        }

        .ldr-ornament {
          font-family: 'DM Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.18em;
          color: #4a4843;
        }
      `}</style>

      {/* ── Container ───────────────────────────────────────────── */}
      <div
        ref={containerRef}
        className="fixed inset-0 z-[9999] overflow-hidden pointer-events-none"
      >
        {/* Top panel */}
        <div
          ref={topPanelRef}
          className="absolute top-0 left-0 w-full h-[51%] overflow-hidden"
          style={{ background: "#0a0907", willChange: "transform" }}
        >
          {/* Noise */}
          <canvas ref={noiseRef} className="ldr-noise" />

          {/* Top-left ornament */}
          <div className="absolute top-8 left-8 ldr-ornament">
            ©&nbsp;2025
          </div>

          {/* Top-right ornament */}
          <div className="absolute top-8 right-8 ldr-ornament">
            EST.&nbsp;MMXXV
          </div>
        </div>

        {/* Bottom panel */}
        <div
          ref={bottomPanelRef}
          className="absolute bottom-0 left-0 w-full h-[51%] overflow-hidden"
          style={{ background: "#0a0907", willChange: "transform" }}
        >
          {/* Noise (reuses same canvas pattern via CSS bg — just a div) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
              backgroundSize: "200px 200px",
              opacity: 0.5,
              mixBlendMode: "overlay",
            }}
          />

          {/* Bottom-left */}
          <div className="absolute bottom-8 left-8 ldr-ornament">
            PORTFOLIO&nbsp;/&nbsp;CREATIVE
          </div>

          {/* Bottom-right */}
          <div className="absolute bottom-8 right-8 ldr-ornament">
            V&nbsp;3.0
          </div>
        </div>

        {/* ── Center seam line ──────────────────────────────────── */}
        <div
          ref={seamLineRef}
          className="absolute top-1/2 left-0 w-full"
          style={{
            height: "1px",
            transform: "translateY(-50%)",
            background:
              "linear-gradient(90deg, transparent 0%, rgba(240,237,230,0.25) 20%, rgba(240,237,230,0.25) 80%, transparent 100%)",
            zIndex: 10,
          }}
        />
      </div>
    </>
  );
}