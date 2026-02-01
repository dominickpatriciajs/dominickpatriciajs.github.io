"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  id: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export default function AnimatedSection({ id, children, className = "", style }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`section-enter ${visible ? "section-visible" : ""} ${className}`}
      style={{ padding: "120px 48px", maxWidth: "1200px", margin: "0 auto", ...style }}
    >
      {children}
    </section>
  );
}
