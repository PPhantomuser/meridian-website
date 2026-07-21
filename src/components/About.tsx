import { WordsPullUpMultiStyle } from "./WordsPullUp";
import { ScrollRevealText } from "./ScrollRevealText";

export function About() {
  const headingSegments = [
    { text: "The future of programming and coding. ", className: "font-normal font-sans" },
    { text: "Built for pure vision. ", className: "italic font-serif text-[1.15em] leading-[0.9] -tracking-[0.02em]" },
    { text: "Powered by native performance.", className: "font-normal font-sans" }
  ];

  return (
    <section className="px-4 py-2 md:px-6 md:py-3 w-full">
      <div className="w-full bg-[#0a0a0a] rounded-3xl border border-white/5 p-8 md:px-12 md:py-16 relative overflow-hidden flex flex-col justify-center items-start text-left">
        <div className="absolute left-0 top-0 w-full h-full bg-noise opacity-[0.03] pointer-events-none"></div>
        <div className="max-w-4xl z-10">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#DEDBC8] block mb-4 opacity-60">
            Language Design
          </span>
          
          <div className="flex items-center gap-4 mb-8">
            <img src="/meridian-logo.svg" alt="Meridian Logo" className="w-10 h-10 md:w-12 md:h-12 object-contain" />
            <WordsPullUpMultiStyle 
              segments={headingSegments} 
              className="text-3xl md:text-4xl lg:text-5xl max-w-4xl leading-[1.1] tracking-tight text-[#E1E0CC] justify-start"
            />
          </div>

          <ScrollRevealText 
            text="Meridian bridges the gap between lightweight scripting and systems-level safety. With zero-cost abstractions, exhaustive pattern matching, and a compiler that never crashes on valid input, you can write small programs and actually trust them."
            className="text-gray-400 text-sm md:text-base max-w-2xl leading-relaxed"
          />
        </div>
      </div>
    </section>
  );
}
