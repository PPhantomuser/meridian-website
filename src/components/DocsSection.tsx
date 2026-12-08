import { motion } from "motion/react";
import { Book, Code2, Cpu, ArrowRight, Shield, Terminal, PenTool } from "lucide-react";
import { Link } from "react-router-dom";

const MotionLink = motion.create(Link);

export function DocsSection() {
  const cards = [
    {
      title: "The Meridian Book",
      desc: "Learn the language from scratch.",
      icon: <Book className="w-5 h-5 text-[#DEDBC8]" />,
      href: "/docs/meridian_bible"
    },
    {
      title: "Standard Library API",
      desc: "Deep dive into core functions.",
      icon: <Code2 className="w-5 h-5 text-[#DEDBC8]" />,
      href: "/docs/meridian-master-package"
    },
    {
      title: "Compiler Architecture",
      desc: "Understand Cranelift and the AST.",
      icon: <Cpu className="w-5 h-5 text-[#DEDBC8]" />,
      href: "/docs/compiler-architecture"
    },
    {
      title: "Capability Security Guide",
      desc: "Learn how to use execution flags (--allow-net, --allow-fs) to sandbox your scripts securely.",
      icon: <Shield className="w-5 h-5 text-[#DEDBC8]" />,
      href: "/docs/language-vision"
    },
    {
      title: "CLI & Toolchain Reference",
      desc: "Master the meridian command line, built-in formatter, debugger (DAP), and native testing framework.",
      icon: <Terminal className="w-5 h-5 text-[#DEDBC8]" />,
      href: "/docs/tooling-and-lsp-roadmap"
    },
    {
      title: "Style Guide & Idioms",
      desc: "Best practices for writing clean, idiomatic, and highly performant Meridian code.",
      icon: <PenTool className="w-5 h-5 text-[#DEDBC8]" />,
      href: "/docs/coding-standards"
    }
  ];

  return (
    <section id="docs" className="px-4 py-16 md:px-6 md:py-24 w-full relative">
      <div className="absolute inset-0 bg-noise opacity-[0.1] pointer-events-none" />
      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        <div className="text-center flex flex-col items-center">
          <div className="flex items-center gap-4 mb-6">
            <img src="/meridian-logo.svg" alt="Meridian Logo" className="w-10 h-10 md:w-12 md:h-12 object-contain" />
            <h2 className="text-[#E1E0CC] text-3xl md:text-5xl font-medium tracking-tight">Comprehensive Documentation.</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <MotionLink 
              to={card.href}
              key={i}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#101010]/80 backdrop-blur-xl border border-white/5 rounded-[2rem] p-8 flex flex-col h-full hover:bg-[#141414] hover:border-white/10 transition-all duration-300 relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#DEDBC8]/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-10 h-10 bg-[#222] rounded-lg border border-white/10 flex items-center justify-center mb-8">
                {card.icon}
              </div>
              <h3 className="text-[#E1E0CC] font-medium text-xl mb-4">{card.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-12 flex-grow">{card.desc}</p>
              
              <div className="flex items-center gap-2 text-[#DEDBC8] font-medium text-xs uppercase tracking-widest mt-auto group-hover:text-white transition-colors">
                Read the Docs <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
              </div>
            </MotionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
