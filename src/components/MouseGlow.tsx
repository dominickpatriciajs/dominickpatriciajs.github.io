"use client";

import { useState, useEffect } from "react";

export default function MouseGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return (
    <>
      <div className="grid-bg" />
      <div className="glow" style={{ left: pos.x - 300, top: pos.y - 300 }} />
    </>
  );
}
