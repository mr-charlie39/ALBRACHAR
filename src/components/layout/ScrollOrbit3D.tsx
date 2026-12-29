"use client";

// Subtle scroll-linked 3D backdrop for ALBRACHAR.
// Flat colours only (no gradients), pointer-events none, aria-hidden,
// respects prefers-reduced-motion. Zero dependencies.
import { useEffect, useRef } from "react";
import Image from "next/image";

export function ScrollOrbit3D() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const p = max > 0 ? scrollY / max : 0; // 0..1 page progress
        el.style.transform =
          `translate3d(${p * 6 - 3}vw, ${p * -8}vh, 0) ` +
          `rotateX(${62 - p * 24}deg) rotateZ(${p * 160}deg)`;
        el.style.opacity = String(0.14 - Math.abs(p - 0.5) * 0.06);
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const ring = (size: number, color: string, tilt: string) => (
    <div aria-hidden style={{
      position: "absolute", inset: 0, margin: "auto",
      width: size, height: size, borderRadius: "50%",
      border: `1.5px solid ${color}`, transform: tilt,
      transformStyle: "preserve-3d",
    }} />
  );
  const node = (x: string, y: string, color: string) => (
    <span aria-hidden style={{
      position: "absolute", left: x, top: y, width: 10, height: 10,
      borderRadius: "50%", background: color,
    }} />
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div ref={ref} style={{
        position: "absolute", right: "-12vmin", top: "18vh",
        width: "64vmin", height: "64vmin", opacity: 0.12,
        transformStyle: "preserve-3d", willChange: "transform, opacity",
      }}>
        {ring(520, "#0A24B5", "rotateX(0deg)")}
        {ring(400, "#00D4C8", "rotateY(68deg)")}
        {ring(280, "#F5B700", "rotateX(64deg) rotateY(24deg)")}
        {/* ALBRACHAR AB monogram at the centre of the orbit */}
        <Image
          src="/brand/albrachar-monogram-light.svg"
          alt=""
          width={240}
          height={240}
          style={{
            position: "absolute", inset: 0, margin: "auto",
            width: "34%", height: "34%",
          }}
        />
        {node("8%", "46%", "#00D4C8")}
        {node("88%", "30%", "#F5B700")}
        {node("62%", "90%", "#0A24B5")}
      </div>
    </div>
  );
}
