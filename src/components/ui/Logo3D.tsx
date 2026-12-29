"use client";

// Animated 3D-style ALBRACHAR logo (the uploaded AB monogram).
// Pure CSS 3D: stacked extruded layers in preserve-3d space, gentle
// float/sway, pointer tilt on hover, optional scroll-linked rotation,
// orbiting flat-colour rings on larger sizes. No gradients, no extra
// dependencies, and fully still under prefers-reduced-motion.
import { useEffect, useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface Logo3DProps {
  /** Rendered width/height in px (square mark). */
  size?: number;
  /**
   * light: navy/blue mark for light backgrounds (uploaded PNG).
   * dark: white/blue mark for dark backgrounds (monogram SVG twin).
   * plate: exact uploaded PNG on a white app-icon plate, for dark sections.
   */
  variant?: "light" | "dark" | "plate";
  /** Orbiting rings + amber node (best at size >= 72). */
  rings?: boolean;
  /** Idle float/sway animation. */
  float?: boolean;
  /** Pointer-move 3D tilt on hover. */
  interactive?: boolean;
  /** Rotate gently as the element travels through the viewport. */
  scrollLinked?: boolean;
  priority?: boolean;
  decorative?: boolean;
  className?: string;
}

const LAYERS = 7;

export function Logo3D({
  size = 160,
  variant = "light",
  rings = size >= 72,
  float = true,
  interactive = true,
  scrollLinked = false,
  priority = false,
  decorative = false,
  className,
}: Logo3DProps) {
  const prefersReduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  const src =
    variant === "dark"
      ? "/brand/albrachar-monogram-dark.svg"
      : "/brand/albrachar-app-icon-512.png";
  const depthStep = Math.max(1, size / 72);
  const animate = float && !prefersReduced;

  const applyTilt = () => {
    const el = tiltRef.current;
    if (!el) return;
    const { x, y } = hoverRef.current;
    el.style.transform =
      `rotateX(${(-y * 14).toFixed(2)}deg) ` +
      `rotateY(${(x * 16 + scrollRef.current).toFixed(2)}deg)`;
  };

  useEffect(() => {
    if (!scrollLinked || prefersReduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const root = rootRef.current;
        if (!root) return;
        const rect = root.getBoundingClientRect();
        const progress =
          (window.innerHeight - rect.top) /
          (window.innerHeight + rect.height);
        const clamped = Math.min(1, Math.max(0, progress));
        scrollRef.current = (clamped - 0.5) * 36; // -18deg .. +18deg
        applyTilt();
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [scrollLinked, prefersReduced]);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    hoverRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
    applyTilt();
  };

  const onPointerLeave = () => {
    hoverRef.current = { x: 0, y: 0 };
    applyTilt();
  };

  return (
    <div
      ref={rootRef}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "ALBRACHAR logo"}
      aria-hidden={decorative || undefined}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn("relative shrink-0 select-none", className)}
      style={{
        width: size,
        height: size,
        maxWidth: "100%",
        perspective: Math.max(420, size * 5),
      }}
    >
      {/* Orbiting rings behind the mark */}
      {rings && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className={animate ? "logo3d-ring" : undefined}
            style={{
              position: "absolute",
              inset: "-9%",
              borderRadius: "50%",
              border: "1.5px solid rgba(0,212,200,0.55)",
              transform: "rotateX(72deg)",
              transformStyle: "preserve-3d",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: "-4px",
                left: "50%",
                width: 8,
                height: 8,
                marginLeft: -4,
                borderRadius: "50%",
                background: "#F5B700",
              }}
            />
          </div>
          <div
            className={animate ? "logo3d-ring-rev" : undefined}
            style={{
              position: "absolute",
              inset: "2%",
              borderRadius: "50%",
              border: "1px dashed rgba(37,99,235,0.45)",
              transform: "rotateX(68deg) rotateY(18deg)",
            }}
          />
        </div>
      )}

      {/* Float + sway wrapper */}
      <div
        className={cn("absolute inset-0", animate && "logo3d-float")}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Hover / scroll tilt */}
        <div
          ref={tiltRef}
          className="absolute inset-0"
          style={{
            transformStyle: "preserve-3d",
            transition: "transform 160ms ease-out",
            willChange: "transform",
          }}
        >
          {/* White app-icon plate (dark sections) */}
          {variant === "plate" &&
            [2, 1, 0].map((i) => (
              <div
                key={`plate-${i}`}
                aria-hidden="true"
                className="absolute inset-0 rounded-[24%] border-2 border-[#0A194E]"
                style={{
                  background: i === 0 ? "#FFFFFF" : i === 1 ? "#DBEAFE" : "#BFDBFE",
                  transform: `translateZ(${(-depthStep * (LAYERS + i)).toFixed(1)}px)`,
                  boxShadow:
                    i === 0
                      ? "10px 14px 28px rgba(6,13,30,0.35)"
                      : undefined,
                }}
              />
            ))}

          {/* Extruded logo layers, back to front */}
          {Array.from({ length: LAYERS }, (_, i) => {
            const isFront = i === LAYERS - 1;
            const z = (i - (LAYERS - 1)) * depthStep;
            const shade = 0.45 + (i / (LAYERS - 1)) * 0.55;
            return (
              <div
                key={i}
                aria-hidden="true"
                className={cn(
                  "absolute",
                  variant === "plate" ? "inset-[11%]" : "inset-0"
                )}
                style={{
                  transform: `translateZ(${z.toFixed(1)}px)`,
                  filter: isFront
                    ? "drop-shadow(6px 10px 14px rgba(10,25,78,0.30))"
                    : `brightness(${shade.toFixed(2)})`,
                }}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes={`${size}px`}
                  priority={priority && isFront}
                  draggable={false}
                  className="object-contain"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Ground shadow, synced with the float */}
      {rings && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-1/2 rounded-[50%] bg-[#060D1E]",
            animate && "logo3d-shadow"
          )}
          style={{
            bottom: "-7%",
            width: "68%",
            height: "7%",
            opacity: 0.22,
            filter: "blur(10px)",
            transform: "translateX(-50%)",
          }}
        />
      )}
    </div>
  );
}
