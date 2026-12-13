"use client";
import { useState } from "react";
import { WordsPullUpMultiStyle } from "./WordsPullUp";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Github, Twitter, MessageSquare, Copy, Check } from "lucide-react";

function detectInitialOS(): string {
  if (typeof navigator !== "undefined") {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes("win")) return "Windows";
    if (ua.includes("linux")) return "Linux";
  }
  return "macOS";
}

export function Footer() {
  const [os, setOs] = useState(detectInitialOS);
  const [version, setVersion] = useState("v0.2.2");
  const [copiedCmd, setCopiedCmd] = useState(false);

  const getDownloadUrl = () => {
    const macFile = version === "v0.2.0" || version === "v0.2.1" ? "meridian-mac-arm64" : "meridian-mac-arm64.pkg";
    const file =
      os === "Windows"
        ? "meridian-windows-x86_64.exe"
        : os === "Linux"
          ? "meridian-linux-x86_64"
          : macFile;
    if (version === "v0.2.0") {
      return `https://github.com/PPhantomuser/meridian-lang/releases/download/v0.2.0/${file}`;
    }
    if (version === "v0.2.1") {
      return `https://github.com/PPhantomuser/meridian-lang/releases/download/v0.2.1/${file}`;
    }
    if (version === "v0.2.2") {
      return `https://github.com/PPhantomuser/meridian-lang/releases/download/v0.2.2/${file}`;
    }
    return `https://github.com/PPhantomuser/meridian-lang/releases/latest/download/${file}`;
  };
  const installCmd =
    os === "Windows"
      ? "irm https://meridian-lang.vercel.app/install.ps1 | iex"
      : "curl --http1.1 -fsSL https://meridian-lang.vercel.app/install.sh | sh";

  const handleCopyCmd = () => {
    navigator.clipboard.writeText(installCmd);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };
  return (
    <footer className="w-full relative bg-black pt-32 pb-8 px-4 md:px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24 md:mb-32 flex flex-col items-center">
          <WordsPullUpMultiStyle 
            segments={[{ text: "Install Meridian.\nStart shipping.", className: "text-[#E1E0CC] text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight" }]} 
          />
          <div className="mt-12 flex flex-col items-center gap-4 w-full max-w-2xl">
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
              <div className="relative w-full sm:w-auto">
                <select 
                  value={os}
                  onChange={(e) => setOs(e.target.value)}
                  className="appearance-none bg-[#141414] border border-white/10 hover:border-white/20 text-[#DEDBC8] rounded-full px-5 py-3 pr-10 outline-none font-medium text-sm transition-colors cursor-pointer w-full sm:w-auto shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                  <option value="macOS">macOS</option>
                  <option value="Linux">Linux</option>
                  <option value="Windows">Windows</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-[10px]">▼</div>
              </div>
              <div className="relative w-full sm:w-auto">
                <select
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  className="appearance-none bg-[#141414] border border-white/10 hover:border-white/20 text-[#DEDBC8] rounded-full px-5 py-3 pr-10 outline-none font-medium text-sm transition-colors cursor-pointer w-full sm:w-auto shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                  <option value="v0.2.2">v0.2.2 (Latest)</option>
                  <option value="v0.2.1">v0.2.1 (Previous)</option>
                  <option value="v0.2.0">v0.2.0 (Legacy)</option>
                  <option value="Nightly">Nightly</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-[10px]">▼</div>
              </div>
              
              <a href={getDownloadUrl()} className="group flex items-center justify-between sm:justify-center gap-2 bg-[#DEDBC8] text-black rounded-full pl-4 pr-1.5 py-1.5 hover:gap-3 transition-all duration-300 ease-out w-full sm:w-auto">
                <span className="text-sm font-semibold tracking-wide whitespace-nowrap">Download {version}</span>
                <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center text-white transition-transform duration-300 ease-out group-hover:scale-110 shrink-0">
                  <ArrowRight className="text-white w-3.5 h-3.5" strokeWidth={2.5} />
                </div>
              </a>
            </div>
            
            <div className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 mt-2 text-left flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] uppercase tracking-wider text-gray-500 mb-1">Quick Installer ({os})</div>
                <code className="text-xs font-mono text-[#DEDBC8] break-all select-all">{installCmd}</code>
              </div>
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={handleCopyCmd}
                aria-label="Copy quick installer command"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all duration-200 shrink-0 cursor-pointer ${
                  copiedCmd
                    ? "bg-[#4ade80]/15 border-[#4ade80]/50 text-[#4ade80]"
                    : "bg-white/5 border-white/10 text-gray-400 hover:text-[#E1E0CC] hover:border-white/25"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copiedCmd ? (
                    <motion.span
                      key="copied"
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.7, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      <span>Copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.7, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="flex items-center gap-1.5"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
            <p className="text-gray-500 font-mono text-[10px] sm:text-xs mt-2 tracking-wide text-center">
              Release Date: {version === "v0.2.0" ? "July 2026" : "December 2026"} &bull; License: MIT &bull; Size: ~14MB &bull; {version}
            </p>
            <p className="text-gray-500 text-[11px] text-center leading-relaxed">
              Rule of thumb: Use the Quick Installer (or binary download) to build <code className="text-[#DEDBC8]">.mer</code> apps. Only run <code className="text-gray-400">git clone</code> in a separate folder if you want to build or modify the Rust compiler from source.
            </p>
          </div>
        </div>

        <div className="relative pt-16 md:pt-20 border-t border-white/10 shadow-[0_-1px_20px_rgba(255,255,255,0.02)] px-4 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-16 md:mb-20">
            {/* Left Column: Branding & Updates */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <div className="flex items-center gap-3 mb-3">
                <img src="/meridian-logo.svg" alt="Meridian Logo" className="w-8 h-8 object-contain" />
                <h3 className="text-3xl font-bold tracking-tight text-white">Meridian</h3>
              </div>
              <p className="text-gray-400 mb-8 text-sm md:text-base">The statically typed language for serious tooling.</p>
              
              <div className="w-full max-w-sm">
                <p className="text-[11px] text-gray-500 mb-3 font-semibold uppercase tracking-widest">Get notified about v1.0 and major compiler updates.</p>
                <div className="flex items-center w-full bg-[#101010] border border-white/10 rounded-full p-1 focus-within:border-white/30 focus-within:ring-1 focus-within:ring-white/20 transition-all shadow-inner">
                  <input type="email" placeholder="Email address" className="bg-transparent border-none outline-none text-[#E1E0CC] px-4 py-2 w-full text-sm placeholder:text-gray-600" />
                  <button className="bg-white text-black px-4 py-2 rounded-full text-xs font-semibold hover:bg-gray-200 transition-colors shrink-0">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Refined Link Grid */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
              <div>
                <h4 className="text-white text-sm font-semibold mb-6">Resources</h4>
                <ul className="space-y-4">
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Documentation</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Tutorials</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Standard Library</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white text-sm font-semibold mb-6">Ecosystem</h4>
                <ul className="space-y-4">
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Registry</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Compiler</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">LSP</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white text-sm font-semibold mb-6">Project</h4>
                <ul className="space-y-4">
                  <li><a href="https://github.com/PPhantomuser/meridian-lang" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm">GitHub</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Governance</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Security</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white text-sm font-semibold mb-6">Community</h4>
                <ul className="space-y-4">
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Discord</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">X (Twitter)</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-gray-600 text-xs font-mono">© 2026 Meridian Foundation.</p>
            <div className="flex items-center gap-5">
              <a href="https://github.com/PPhantomuser/meridian-lang" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">
                <MessageSquare className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
