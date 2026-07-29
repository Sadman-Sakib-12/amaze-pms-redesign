"use client";

import { useInView } from "react-intersection-observer";
import { useAnimation } from "framer-motion";
import { useEffect } from "react";

interface UseScrollAnimationReturn {
  ref: (node?: Element | null) => void;
  controls: ReturnType<typeof useAnimation>;
  inView: boolean;
}

export function useScrollAnimation(threshold = 0.15): UseScrollAnimationReturn {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return { ref, controls, inView };
}
