import { Search, Copy, Check } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

function PackageCard({ title, version, description, cmd }: { title: string, version: string, description: string, cmd: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#101010]/80 backdrop-blur-xl border border-white/5 rounded-[2rem] p-8 flex flex-col h-full hover:bg-[#141414] hover:border-white/10 transition-all duration-300 relative overflow-hidden group">
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />
      <div className="flex items-center gap-3 mb-4 relative z-10">
        <h3 className="text-[#E1E0CC] font-mono text-xl">{title}</h3>
        <span className="text-[#DEDBC8]/60 text-xs px-2 py-0.5 rounded-full border border-white/10 bg-white/5">{version}</span>
      </div>
      <p className="text-gray-400 text-sm leading-relaxed mb-10 flex-grow relative z-10">{description}</p>
      
      <button 
        onClick={handleCopy}
        className="flex items-center justify-between w-full px-4 py-3.5 rounded-xl bg-black border border-white/10 hover:border-white/20 transition-all duration-300 text-left group/btn relative z-10"
      >
        <span className="text-gray-500 font-mono text-xs truncate mr-4 group-hover/btn:text-gray-400 transition-colors">{cmd}</span>
        {copied ? (
          <Check className="w-4 h-4 text-[#DEDBC8] shrink-0" strokeWidth={2.5} />
        ) : (
          <Copy className="w-4 h-4 text-gray-500 shrink-0 group-hover/btn:text-[#DEDBC8] transition-colors" strokeWidth={2} />
        )}
      </button>
    </div>
  );
}

export function Registry() {
  return (
    <section id="registry" className="px-4 py-16 md:px-6 md:py-24 w-full relative">
      <div className="max-w-5xl mx-auto flex flex-col gap-16 relative z-10">
        <div className="text-center flex flex-col items-center">
          <div className="flex items-center gap-4 mb-6">
            <img src="/meridian-logo.svg" alt="Meridian Logo" className="w-10 h-10 md:w-12 md:h-12 object-contain" />
            <h2 className="text-[#E1E0CC] text-3xl md:text-5xl font-medium tracking-tight">The Meridian Package Registry.</h2>
          </div>
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="relative max-w-2xl mx-auto w-full"
        >
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" strokeWidth={2} />
          <input 
            type="text" 
            placeholder="Search for packages..."
            className="w-full bg-[#111] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-[#E1E0CC] placeholder:text-gray-600 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 transition-all font-mono text-sm shadow-xl"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="h-full">
            <PackageCard 
              title="meridian-core" 
              version="v0.2.0" 
              description="The foundational primitives, data structures, and core types." 
              cmd="merid pkg fetch meridian-core" 
            />
          </motion.div>
          <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="h-full">
            <PackageCard 
              title="meridian-math" 
              version="v0.2.0" 
              description="Standard mathematical operations, cryptography helpers, and high-precision utilities." 
              cmd="merid pkg fetch meridian-math" 
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
