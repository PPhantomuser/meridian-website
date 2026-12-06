"use client";
import { useState } from "react";
import { WordsPullUpMultiStyle } from "./WordsPullUp";
import { ArrowRight, Github, Twitter, MessageSquare } from "lucide-react";

export function Footer() {
  const [os, setOs] = useState("macOS");

  const getDownloadUrl = () => {
    if (os === "Windows") return "https://github.com/PPhantomuser/meridian-lang/releases/latest/download/meridian-windows-x86_64.exe";
    if (os === "Linux") return "https://github.com/PPhantomuser/meridian-lang/releases/latest/download/meridian-linux-x86_64";
    return "https://github.com/PPhantomuser/meridian-lang/releases/latest/download/meridian-mac-arm64";
  };
  return (
    <footer className="w-full relative bg-black pt-32 pb-8 px-4 md:px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24 md:mb-32 flex flex-col items-center">
          <WordsPullUpMultiStyle 
            segments={[{ text: "Build the future.\nDownload Meridian.", className: "text-[#E1E0CC] text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight" }]} 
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
                <select className="appearance-none bg-[#141414] border border-white/10 hover:border-white/20 text-[#DEDBC8] rounded-full px-5 py-3 pr-10 outline-none font-medium text-sm transition-colors cursor-pointer w-full sm:w-auto shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                  <option>v0.2.0 (Stable)</option>
                  <option>Nightly</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-[10px]">▼</div>
              </div>
              
              <a href={getDownloadUrl()} className="group flex items-center justify-between sm:justify-center gap-2 bg-[#DEDBC8] text-black rounded-full pl-4 pr-1.5 py-1.5 hover:gap-3 transition-all duration-300 ease-out w-full sm:w-auto">
                <span className="text-sm font-semibold tracking-wide whitespace-nowrap">Download v0.2.0</span>
                <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center text-white transition-transform duration-300 ease-out group-hover:scale-110 shrink-0">
                  <ArrowRight className="text-white w-3.5 h-3.5" strokeWidth={2.5} />
                </div>
              </a>
            </div>
            
            <p className="text-gray-500 font-mono text-[10px] sm:text-xs mt-3 tracking-wide text-center">
              Release Date: July 2026 &bull; License: MIT &bull; Size: ~14MB &bull; SHA-256: a1b2c3d4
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
