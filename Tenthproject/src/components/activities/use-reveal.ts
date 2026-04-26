"use client";

import { useEffect, useRef, useState } from "react";

export function useReveal<T extends HTMLElement>(options?: { threshold?: number }) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  const threshold = options?.threshold ?? 0.12;

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) setVisible(true);
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, visible]);

  return { ref, visible };
}
