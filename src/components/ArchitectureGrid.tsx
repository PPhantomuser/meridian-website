import { motion } from "motion/react";
import { ArrowRight, Cpu, Shield, Book, Code2, Package, Settings } from "lucide-react";
import { WordsPullUpMultiStyle } from "./WordsPullUp";
import { Link } from "react-router-dom";

export function ArchitectureGrid() {
  const headerSegments = [
    { text: "The Meridian Architecture.\n", className: "text-[#E1E0CC]" }
  ];

  const cards = [
    {
      title: "Cranelift AOT Backend",
      desc: "Compile directly to highly optimized machine code. Zero VM overhead.",
      icon: <Cpu className="w-6 h-6 text-[#E1E0CC]" />,
      colSpan: "md:col-span-4",
      large: true
    },
    {
      title: "Language Guide",
      desc: "Master the syntax, zero-cost generics, and trait bounds.",
      icon: <Book className="w-5 h-5 text-[#E1E0CC]" />,
      colSpan: "md:col-span-2",
      link: "Read the Book",
      href: "/docs/meridian_bible"
    },
    {
      title: "API Reference",
      desc: "Deep dive into the standard library, including meridian-core and math.",
      icon: <Code2 className="w-5 h-5 text-[#E1E0CC]" />,
      colSpan: "md:col-span-2",
      link: "View API",
      href: "/docs/meridian-master-package"
    },
    {
      title: "Capability Sandboxing",
      desc: "Secure by default. Network and File I/O are blocked unless explicitly allowed via execution flags.",
      icon: <Shield className="w-6 h-6 text-[#E1E0CC]" />,
      colSpan: "md:col-span-4",
      large: true
    },
    {
      title: "The Registry",
      desc: "Decentralized local package management built natively into the compiler.",
      icon: <Package className="w-5 h-5 text-[#E1E0CC]" />,
      colSpan: "md:col-span-3",
    },
    {
      title: "Compiler Internals",
      desc: "Explore the AST, parser, and how we leverage Cranelift.",
      icon: <Settings className="w-5 h-5 text-[#E1E0CC]" />,
      colSpan: "md:col-span-3",
      link: "Under the Hood",
      href: "/docs/compiler-architecture"
    }
  ];

  return (
    <section className="px-4 py-16 md:px-6 md:py-24 w-full relative">
      <div className="flex-grow w-full max-w-7xl mx-auto flex flex-col gap-4 relative z-10">
        <div className="mb-12 text-center flex flex-col items-center">
          <img src="/meridian-logo.svg" alt="Meridian Logo" className="w-10 h-10 md:w-14 md:h-14 object-contain mb-6" />
          <WordsPullUpMultiStyle 
            segments={headerSegments} 
            className="text-3xl md:text-5xl font-medium max-w-4xl mx-auto tracking-tight mb-6"
          />
          <p className="text-gray-400 text-sm md:text-base max-w-lg mx-auto">From raw compilation speed to comprehensive documentation, everything is built-in.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-[#101010] rounded-3xl overflow-hidden border border-white/5 flex flex-col p-8 md:p-10 ${card.colSpan} hover:bg-[#141414] hover:border-white/10 transition-all duration-300 group`}
            >
              <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none" />
              <div className="flex items-start gap-4 mb-6 relative z-10">
                <div className="w-12 h-12 bg-[#222] rounded-xl border border-white/10 flex items-center justify-center shrink-0">
                  {card.icon}
                </div>
                <div className="pt-2">
                   <h3 className={`${card.large ? 'text-2xl md:text-3xl' : 'text-xl'} font-medium text-[#E1E0CC] tracking-tight`}>{card.title}</h3>
                </div>
              </div>
              
              <p className={`text-gray-400 ${card.large ? 'text-base md:text-lg' : 'text-sm'} leading-relaxed flex-grow relative z-10`}>
                {card.desc}
              </p>

              {card.link && card.href && (
                <div className="mt-8 relative z-10">
                  <Link to={card.href} className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#DEDBC8] font-medium transition-colors hover:text-white">
                    {card.link}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                  </Link>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
