import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export function IntegratedToolchain() {
  const commands = [
    { cmd: "meridian build", desc: "Blazing fast Cranelift AOT & wasm32 compilation." },
    { cmd: "meridian fmt", desc: "Built-in, zero-config code formatter." },
    { cmd: "meridian test", desc: "Integrated unit testing framework with coverage." },
    { cmd: "meridian dap", desc: "Source-level Debug Adapter Protocol & LSP." },
  ];

  return (
    <section className="px-4 py-16 md:px-6 md:py-32 w-full relative">
      <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Terminal Left */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full text-left bg-black rounded-2xl border border-white/10 shadow-[0_0_80px_rgba(222,219,200,0.03)] overflow-hidden relative"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#111]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-white/20 hover:bg-red-500/80 transition-colors" />
                <div className="w-3 h-3 rounded-full bg-white/20 hover:bg-yellow-500/80 transition-colors" />
                <div className="w-3 h-3 rounded-full bg-white/20 hover:bg-green-500/80 transition-colors" />
              </div>
              <div className="mx-auto pr-8 text-xs text-gray-500 font-mono tracking-wider opacity-60">bash</div>
            </div>
            <div className="p-6 md:p-8 overflow-x-auto text-[13px] md:text-sm">
              <pre className="font-mono leading-loose">
                <code className="text-gray-300">
                  <span className="text-[#DEDBC8]">$</span> meridian build src/main.mer<br/>
                  <span className="text-green-400">✓</span> Compiled in 0.06s<br/><br/>
                  
                  <span className="text-[#DEDBC8]">$</span> meridian test<br/>
                  <span className="text-green-400">✓</span> running 14 tests<br/>
                  <span className="text-gray-500">test utils::math::add ... </span><span className="text-green-400">ok</span><br/>
                  <span className="text-green-400">✓</span> test result: ok. 14 passed; 0 failed;<br/><br/>
                  
                  <span className="text-[#DEDBC8]">$</span> meridian fmt<br/>
                  <span className="text-gray-400">Formatted 12 files in 0.01s</span><span className="w-2 h-4 bg-[#DEDBC8] inline-block animate-pulse align-middle ml-1" />
                </code>
              </pre>
            </div>
          </motion.div>

          {/* Features Right */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-4 mb-6">
              <img src="/meridian-logo.svg" alt="Meridian Logo" className="w-10 h-10 md:w-12 md:h-12 object-contain" />
              <h2 className="text-[#E1E0CC] text-3xl md:text-5xl font-medium tracking-tight">
                One tool to rule them all.
              </h2>
            </div>
            <p className="text-gray-400 text-sm md:text-base mb-12 max-w-lg leading-relaxed">
              Say goodbye to configuration hell. The <code className="text-[#DEDBC8] bg-white/5 px-1.5 py-0.5 rounded border border-white/10 font-mono text-xs">meridian</code> CLI includes everything you need.
            </p>
            
            <div className="flex flex-col gap-8">
              {commands.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#DEDBC8] shrink-0 mt-0.5 opacity-80" strokeWidth={1.5} />
                  <div>
                    <h4 className="text-[#E1E0CC] font-mono text-sm md:text-base mb-1 tracking-tight">{item.cmd}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
