"use client";

import { motion, useSpring } from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";

export default function CursorFollower() {
  const { x, y } = useMousePosition();
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-[100] mix-blend-difference"
      style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
    >
      <div className="w-full h-full rounded-full bg-white opacity-70" />
    </motion.div>
  );
}
