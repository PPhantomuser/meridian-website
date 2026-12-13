import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { WordsPullUp } from "./WordsPullUp";

function getAutoDownloadUrl(): { url: string; label: string } {
  if (typeof navigator !== "undefined") {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes("win")) {
      return {
        url: "https://github.com/PPhantomuser/meridian-lang/releases/latest/download/meridian-windows-x86_64.exe",
        label: "Windows",
      };
    }
    if (ua.includes("linux")) {
      return {
        url: "https://github.com/PPhantomuser/meridian-lang/releases/latest/download/meridian-linux-x86_64",
        label: "Linux",
      };
    }
  }
  return {
    url: "https://github.com/PPhantomuser/meridian-lang/releases/latest/download/meridian-mac-arm64.pkg",
    label: "macOS",
  };
}

export function Hero() {
  const autoDl = getAutoDownloadUrl();
  const navItems = [
    { label: "Docs", href: "#docs" },
    { label: "Registry", href: "#registry" },
    { label: "Benchmarks", href: "#benchmarks" },
    { label: "Extensions", href: "#extensions" },
    { label: "Community", href: "#community" }
  ];

  return (
    <section className="h-screen pt-4 px-4 pb-2 md:pt-6 md:px-6 md:pb-3 w-full bg-black">
      <div className="relative w-full h-full rounded-3xl overflow-hidden bg-[#111] border border-white/5">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#111] via-[#1a1a1a] to-black" />
        
        {/* Overlays */}
        <div className="absolute inset-0 noise-overlay opacity-[0.25] mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />

        {/* Navbar */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 flex w-full md:w-auto px-4 md:px-0">
          <div className="w-full bg-black/80 backdrop-blur-md rounded-b-3xl px-4 md:px-8 py-2 md:py-3 flex items-center gap-4 sm:gap-6 md:gap-8 border-x border-b border-white/10 whitespace-nowrap overflow-x-auto md:overflow-visible">
            <div className="w-8 h-8 md:w-10 md:h-10 shrink-0">
              <img src="./meridian-logo.svg" alt="Meridian Logo" className="w-full h-full object-contain" />
            </div>
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[9px] sm:text-[11px] font-medium uppercase tracking-[0.15em] text-[#DEDBC8]/80 transition-colors duration-300 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] cursor-pointer shrink-0"
              >
                {item.label}
              </a>
            ))}
            
            <a href={autoDl.url} title={`Download for ${autoDl.label}`} className="hidden sm:flex group items-center gap-2 bg-[#DEDBC8] text-black rounded-full pl-4 pr-1.5 py-1.5 hover:gap-3 transition-all duration-300 ease-out cursor-pointer shrink-0 ml-auto md:ml-0">
              <span className="text-sm font-semibold tracking-wide">Download v0.2.2</span>
              <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center text-white transition-transform duration-300 ease-out group-hover:scale-110">
                <ArrowRight className="text-white w-3.5 h-3.5" strokeWidth={2.5} />
              </div>
            </a>
          </div>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="flex flex-col 2xl:flex-row justify-between items-start 2xl:items-end gap-8 w-full">
            <div className="flex items-center gap-4 md:gap-8">
              <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 xl:w-32 xl:h-32 flex-shrink-0">
                <img src="./meridian-logo.svg" alt="Meridian Logo" className="w-full h-full object-contain" />
              </div>
              <WordsPullUp
                text="Meridian"
                className="text-[4rem] sm:text-6xl md:text-8xl lg:text-[10rem] xl:text-[13rem] font-medium tracking-tighter leading-none"
                style={{ color: "#E1E0CC" }}
              />
            </div>
            <div className="flex flex-col items-start gap-6 mb-2 md:mb-6 lg:mb-10 max-w-md">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm"
              >
                Meridian is a natively compiled, statically typed language built for scripts, CLIs, and small services. Fast Cranelift AOT compilation and built-in capability sandboxing.
              </motion.p>
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => window.location.href = autoDl.url}
                className="group flex items-center gap-2 bg-[#DEDBC8] text-black rounded-full pl-6 pr-1.5 py-1.5 w-fit hover:gap-4 transition-all duration-300 ease-out"
              >
                <span className="text-sm font-semibold">Download v0.2.2 ({autoDl.label})</span>
                <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center text-white transition-transform duration-300 ease-out group-hover:scale-110">
                  <ArrowRight className="text-white w-4 h-4" strokeWidth={2.5} />
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
