import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "../lib/utils";

export function ScrollRevealText({ text, className }: { text: string; className?: string }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const chars = text.split("");
  const totalChars = chars.length;

  return (
    <p ref={containerRef} className={cn("inline-block", className)}>
      {chars.map((char, i) => {
        const charProgress = i / totalChars;
        const opacity = useTransform(
          scrollYProgress,
          [charProgress - 0.1, charProgress + 0.05],
          [0.2, 1]
        );

        return (
          <motion.span key={i} style={{ opacity }}>
            {char}
          </motion.span>
        );
      })}
    </p>
  );
}
