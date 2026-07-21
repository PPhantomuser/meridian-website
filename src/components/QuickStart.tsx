import { motion } from "motion/react";
import { Copy, Terminal } from "lucide-react";
import { useState } from "react";

export function QuickStart() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("curl --proto '=https' --tlsv1.2 -sSf https://meridian-lang.vercel.app/install.sh | sh");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="px-4 py-16 md:px-6 md:py-24 w-full relative">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-12 text-center relative z-10">
        <div className="flex items-center justify-center gap-4">
          <img src="/meridian-logo.svg" alt="Meridian Logo" className="w-10 h-10 md:w-12 md:h-12 object-contain" />
          <h2 className="text-[#E1E0CC] text-3xl md:text-5xl font-medium tracking-tight">Get up and running in seconds.</h2>
        </div>
        
        <div className="w-full max-w-3xl flex flex-col gap-6">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="w-full text-left bg-black rounded-2xl border border-white/10 shadow-[0_0_80px_rgba(222,219,200,0.03)] overflow-hidden relative group"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#111]">
              <Terminal className="w-4 h-4 text-gray-500" />
              <div className="text-xs text-gray-500 font-mono tracking-wider opacity-60">terminal</div>
            </div>
            <div className="p-6 md:p-8 flex justify-between items-center gap-4">
              <code className="text-[#DEDBC8] font-mono text-xs md:text-sm overflow-x-auto whitespace-nowrap">
                <span className="text-gray-500 mr-4">$</span>
                curl --proto '=https' --tlsv1.2 -sSf https://meridian-lang.vercel.app/install.sh | sh
              </code>
              <button onClick={handleCopy} className="text-gray-500 hover:text-[#E1E0CC] transition-colors shrink-0">
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-full bg-[#101010]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center relative overflow-hidden"
          >
             <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />
             <code className="text-[#E1E0CC] font-mono text-sm">
                <span className="text-gray-500 mr-3">$</span>meridian run hello.mer
             </code>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
