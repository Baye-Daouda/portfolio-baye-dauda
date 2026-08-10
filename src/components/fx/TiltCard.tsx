"use client";

import { useCallback, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export function TiltCard({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const target = useRef({ rx: 0, ry: 0 });
  const current = useRef({ rx: 0, ry: 0 });
  const active = useRef(false);

  const tick = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    current.current.rx += (target.current.rx - current.current.rx) * 0.14;
    current.current.ry += (target.current.ry - current.current.ry) * 0.14;

    const { rx, ry } = current.current;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    el.style.setProperty("--tilt-x", `${(ry + 10) / 20}`);
    el.style.setProperty("--tilt-y", `${(rx + 8) / 16}`);

    if (
      active.current ||
      Math.abs(rx - target.current.rx) > 0.02 ||
      Math.abs(ry - target.current.ry) > 0.02
    ) {
      raf.current = requestAnimationFrame(tick);
    }
  }, []);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    target.current.ry = (px - 0.5) * 12;
    target.current.rx = (0.5 - py) * 9;
    active.current = true;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(tick);
  };

  const onLeave = () => {
    target.current = { rx: 0, ry: 0 };
    active.current = false;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(tick);
  };

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`.trim()}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="tilt-card__shine" aria-hidden />
      {children}
    </div>
  );
}
