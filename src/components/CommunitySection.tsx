import { motion } from "motion/react";
import { Github, MessageSquare } from "lucide-react";

export function CommunitySection() {
  return (
    <section id="community" className="px-4 py-16 md:px-6 md:py-32 w-full relative">
      <div className="max-w-6xl mx-auto flex flex-col gap-16 relative z-10">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <img src="/meridian-logo.svg" alt="Meridian Logo" className="w-10 h-10 md:w-12 md:h-12 object-contain" />
            <h2 className="text-[#E1E0CC] text-3xl md:text-5xl font-medium tracking-tight">Built in the open. Backed by the community.</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* GitHub */}
          <motion.div 
            id="github"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-[#101010] border border-white/5 rounded-[2rem] p-10 md:p-14 flex flex-col items-start h-full"
          >
            <Github className="w-12 h-12 text-[#E1E0CC] mb-8" strokeWidth={1.5} />
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-10 flex-grow">
              Meridian is 100% open-source. Contribute to the compiler, standard library, or tooling on GitHub.
            </p>
            <a href="https://github.com/PPhantomuser/meridian-lang" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full md:w-auto px-8 py-3.5 rounded-full bg-black border border-white/10 hover:border-white/20 text-[#DEDBC8] text-sm font-medium transition-all hover:bg-white/5 shadow-[0_0_30px_rgba(222,219,200,0.05)]">
              View Source on GitHub
            </a>
          </motion.div>

          {/* Discord */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#181818] border border-white/5 rounded-[2rem] p-10 md:p-14 flex flex-col items-start h-full"
          >
            <MessageSquare className="w-12 h-12 text-[#E1E0CC] mb-8" strokeWidth={1.5} />
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-10 flex-grow">
              Join the conversation. Discuss language design, RFCs, and get help from the core team.
            </p>
            <button className="flex items-center justify-center w-full md:w-auto px-8 py-3.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 text-[#DEDBC8] text-sm font-medium transition-all hover:bg-white/10">
              Join the Discord
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
