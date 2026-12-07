import { motion } from "motion/react";
import { Blocks, Bot, ArrowUpRight, Sparkles } from "lucide-react";

export function ExtensionsSection() {
  const items = [
    {
      title: "VS Code Marketplace",
      badge: "v0.2.1 • Official",
      desc: "Syntax highlighting for .mer/.mr, 10+ code snippets, f-string interpolation, and Meridian DAP debug integration.",
      cta: "Open VS Code Marketplace",
      href: "https://marketplace.visualstudio.com/items?itemName=RAJATBHURE.meridian-lang",
      icon: <Blocks className="w-5 h-5 text-[#DEDBC8]" />,
    },
    {
      title: "Open VSX Registry",
      badge: "Cursor • Antigravity • VSCodium",
      desc: "Vendor-neutral extension package for VS Code-compatible editors including Antigravity, Cursor, and VSCodium.",
      cta: "Open in Open VSX",
      href: "https://open-vsx.org/extension/RAJATBHURE/meridian-lang",
      icon: <Sparkles className="w-5 h-5 text-[#DEDBC8]" />,
    },
    {
      title: "AI Agent Skill (SKILL.md)",
      badge: "Claude • Gemini • Codex • Antigravity",
      desc: "Equip coding agents with strict Int/Number rules, capability flags, --ai-diagnostics, and Phase 10–15 stdlib APIs.",
      cta: "View / Download SKILL.md",
      href: "/skill/SKILL.md",
      icon: <Bot className="w-5 h-5 text-[#DEDBC8]" />,
    },
  ];

  return (
    <section id="extensions" className="px-4 py-16 md:px-6 md:py-24 w-full relative">
      <div className="absolute inset-0 bg-noise opacity-[0.06] pointer-events-none" />
      <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
        <div className="text-center flex flex-col items-center gap-4">
          <div className="flex items-center gap-4">
            <img src="/meridian-logo.svg" alt="Meridian Logo" className="w-10 h-10 md:w-12 md:h-12 object-contain" />
            <h2 className="text-[#E1E0CC] text-3xl md:text-5xl font-medium tracking-tight">
              Editor Extensions &amp; AI Skill.
            </h2>
          </div>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl">
            Install Meridian directly in VS Code, Cursor, Antigravity, or VSCodium, and give your AI coding agents native compiler awareness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#101010]/80 backdrop-blur-xl border border-white/5 rounded-[2rem] p-8 flex flex-col h-full hover:bg-[#141414] hover:border-white/15 transition-all duration-300 relative overflow-hidden group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 bg-[#222] rounded-lg border border-white/10 flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="text-[11px] font-mono text-[#DEDBC8]/70 bg-white/5 border border-white/10 rounded-full px-3 py-1">
                  {item.badge}
                </span>
              </div>
              <h3 className="text-[#E1E0CC] font-medium text-xl mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow">{item.desc}</p>
              <div className="flex items-center gap-2 text-[#DEDBC8] font-medium text-xs uppercase tracking-widest mt-auto group-hover:text-white transition-colors">
                {item.cta}
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
