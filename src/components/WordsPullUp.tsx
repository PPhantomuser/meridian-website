import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { cn } from "../lib/utils";

export function WordsPullUp({
  text,
  className,
  showAsterisk,
  style
}: {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: React.CSSProperties;
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });
  const words = text.split(" ");

  return (
    <div ref={containerRef} className={cn("inline-flex flex-wrap", className)} style={style}>
      {words.map((word, i) => {
        const isLastWord = i === words.length - 1;
        return (
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{
              delay: i * 0.08,
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block whitespace-nowrap relative mr-[0.25em] last:mr-0"
          >
            {word}
            {isLastWord && showAsterisk && word.endsWith("a") && (
              <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">
                *
              </span>
            )}
          </motion.span>
        );
      })}
    </div>
  );
}

export function WordsPullUpMultiStyle({
  segments,
  className,
}: {
  segments: { text: string; className?: string }[];
  className?: string;
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });
  
  const wordsWithClass: { word: string; className?: string; wordIndex: number; isBreak?: boolean }[] = [];
  let globalWordIndex = 0;
  
  segments.forEach((segment) => {
    const lines = segment.text.split("\n");
    lines.forEach((line, lineIndex) => {
      const words = line.split(" ");
      words.forEach((word) => {
        if (word) {
          wordsWithClass.push({
            word,
            className: segment.className,
            wordIndex: globalWordIndex,
          });
          globalWordIndex++;
        }
      });
      if (lineIndex < lines.length - 1) {
        wordsWithClass.push({ word: "", isBreak: true, wordIndex: globalWordIndex });
      }
    });
  });

  return (
    <div ref={containerRef} className={cn("flex flex-wrap justify-center", className)}>
      {wordsWithClass.map((item, i) => {
        if (item.isBreak) return <div key={i} className="basis-full h-0" />;
        return (
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{
              delay: item.wordIndex * 0.08,
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn("inline-block whitespace-nowrap mr-[0.25em]", item.className)}
          >
            {item.word}
          </motion.span>
        );
      })}
    </div>
  );
}
