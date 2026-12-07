"use client";

import { useEffect, useState } from "react";

interface Petal {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

export function SakuraCursor() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFinePointer || prefersReduced || window.innerWidth < 1024) return;

    let lastTime = 0;
    let counter = 0;

    function onMove(e: MouseEvent) {
      const now = Date.now();
      if (now - lastTime < 120) return;
      lastTime = now;

      counter += 1;
      const id = counter;
      const newPetal: Petal = {
        id,
        x: e.clientX,
        y: e.clientY,
        rotation: Math.random() * 60 - 30,
        scale: 0.7 + Math.random() * 0.45,
      };

      setPetals((prev) => [...prev.slice(-6), newPetal]);
      setTimeout(() => {
        setPetals((prev) => prev.filter((p) => p.id !== id));
      }, 950);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (petals.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="absolute block h-2.5 w-3.5 rounded-full bg-sakura/75 transition-all duration-700 ease-out"
          style={{
            left: petal.x,
            top: petal.y,
            transform: `translate(-50%, -50%) rotate(${petal.rotation}deg) scale(${petal.scale})`,
            borderRadius: "80% 10% 80% 10%",
            opacity: 0.65,
          }}
        />
      ))}
    </div>
  );
}
