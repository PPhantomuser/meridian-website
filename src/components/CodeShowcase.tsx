import { motion } from "motion/react";
import { useState } from "react";
import { WordsPullUpMultiStyle } from "./WordsPullUp";

const TABS = [
  { id: "traits", label: "Traits & Generics" },
  { id: "error", label: "Error Handling" },
  { id: "capability", label: "Capability Security" },
];

export function CodeShowcase() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);

  return (
    <section className="px-4 py-16 md:px-6 md:py-24 w-full relative">
      <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none" />
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-12 text-center relative z-10">
        <div className="flex flex-col items-center">
          <img src="/meridian-logo.svg" alt="Meridian Logo" className="w-10 h-10 md:w-14 md:h-14 object-contain mb-6" />
          <WordsPullUpMultiStyle 
            segments={[{ text: "Expressive syntax.\nZero guesswork.", className: "text-[#E1E0CC] text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight" }]} 
          />
        </div>
        
        {/* Tab Menu */}
        <div className="flex bg-[#141414] rounded-full p-1 border border-white/5 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${activeTab === tab.id ? 'bg-[#222] text-[#E1E0CC] shadow-[0_0_15px_rgba(222,219,200,0.05)] border border-white/10' : 'text-gray-500 hover:text-gray-300 border border-transparent'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <motion.div 
          key={activeTab}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {activeTab === 'traits' && (
            <>
              {/* Window 1 */}
              <CodeWindow filename="traits.merid">
                <span className="text-[#DEDBC8] opacity-70">trait</span> <span className="text-[#E1E0CC]">Shape</span> {'{'}<br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">fn</span> <span className="text-white">area</span>(&self) -&gt; <span className="text-[#E1E0CC]">f64</span>;<br />
                {'}'}<br /><br />
                <span className="text-[#DEDBC8] opacity-70">struct</span> <span className="text-[#E1E0CC]">Circle</span> {'{'} radius: <span className="text-[#E1E0CC]">f64</span> {'}'}<br /><br />
                <span className="text-[#DEDBC8] opacity-70">impl</span> <span className="text-[#E1E0CC]">Shape</span> <span className="text-[#DEDBC8] opacity-70">for</span> <span className="text-[#E1E0CC]">Circle</span> {'{'}<br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">fn</span> <span className="text-white">area</span>(&self) -&gt; <span className="text-[#E1E0CC]">f64</span> {'{'}<br />
                {'        '}<span className="text-[#DEDBC8] opacity-70">return</span> <span className="text-gray-400">3.14159</span> * self.radius * self.radius;<br />
                {'    }'}<br />
                {'}'}
              </CodeWindow>

              {/* Window 2 */}
              <CodeWindow filename="generics.merid">
                <span className="text-gray-500 italic">// Meridian supports zero-cost generics</span><br />
                <span className="text-[#DEDBC8] opacity-70">struct</span> <span className="text-[#E1E0CC]">Box</span>&lt;<span className="text-[#E1E0CC]">T</span>&gt; {'{'}<br />
                {'    '}value: <span className="text-[#E1E0CC]">T</span><br />
                {'}'}<br /><br />
                <span className="text-[#DEDBC8] opacity-70">fn</span> <span className="text-[#E1E0CC]">main</span>() {'{'}<br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">let</span> int_box = <span className="text-[#E1E0CC]">Box</span>&lt;<span className="text-[#E1E0CC]">i64</span>&gt; {'{'} value: <span className="text-gray-400">42</span> {'}'};<br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">let</span> str_box = <span className="text-[#E1E0CC]">Box</span>&lt;<span className="text-[#E1E0CC]">str</span>&gt; {'{'} value: <span className="text-gray-400">"Safe"</span> {'}'};<br />
                {'}'}
              </CodeWindow>

              {/* Window 3 */}
              <CodeWindow filename="bounds.merid">
                <span className="text-gray-500 italic">// Functions can enforce bounds</span><br />
                <span className="text-[#DEDBC8] opacity-70">fn</span> <span className="text-[#E1E0CC]">print_area</span>&lt;<span className="text-[#E1E0CC]">T</span>: <span className="text-[#E1E0CC]">Shape</span>&gt;(item: <span className="text-[#E1E0CC]">T</span>) {'{'}<br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">let</span> a = item.area();<br />
                {'    '}print(<span className="text-gray-400">"Area is: "</span>, a);<br />
                {'}'}<br /><br />
                <span className="text-[#DEDBC8] opacity-70">fn</span> <span className="text-[#E1E0CC]">main</span>() {'{'}<br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">let</span> c = <span className="text-[#E1E0CC]">Circle</span> {'{'} radius: <span className="text-gray-400">10.0</span> {'}'};<br />
                {'    '}print_area(c);<br />
                {'}'}
              </CodeWindow>
            </>
          )}

          {activeTab === 'error' && (
            <>
              {/* Window 1 */}
              <CodeWindow filename="result.merid">
                <span className="text-[#DEDBC8] opacity-70">import</span> <span className="text-gray-400">"meridian-core"</span>;<br /><br />
                <span className="text-[#DEDBC8] opacity-70">fn</span> <span className="text-[#E1E0CC]">read_config</span>(path: <span className="text-[#E1E0CC]">str</span>) -&gt; <span className="text-[#E1E0CC]">Result</span>&lt;<span className="text-[#E1E0CC]">str</span>, <span className="text-[#E1E0CC]">Error</span>&gt; {'{'}<br />
                {'    '}<span className="text-gray-500 italic">// Safely propagate errors without nesting</span><br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">let</span> file = fs::open(path)<span className="text-[#DEDBC8] font-bold">?</span>; <br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">let</span> content = file.read_to_string()<span className="text-[#DEDBC8] font-bold">?</span>;<br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">return</span> <span className="text-[#E1E0CC]">Ok</span>(content);<br />
                {'}'}
              </CodeWindow>

              {/* Window 2 */}
              <CodeWindow filename="match.merid">
                <span className="text-[#DEDBC8] opacity-70">fn</span> <span className="text-[#E1E0CC]">parse_port</span>(input: <span className="text-[#E1E0CC]">str</span>) {'{'}<br />
                {'    '}<span className="text-gray-500 italic">// The compiler enforces exhaustive matches</span><br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">match</span> input.parse_i64() {'{'}<br />
                {'        '}<span className="text-[#E1E0CC]">Ok</span>(port) =&gt; start_server(port),<br />
                {'        '}<span className="text-[#E1E0CC]">Err</span>(e) =&gt; panic(<span className="text-gray-400">"Invalid port provided"</span>),<br />
                {'    }'}<br />
                {'}'}
              </CodeWindow>

              {/* Window 3 */}
              <CodeWindow filename="option.merid">
                <span className="text-[#DEDBC8] opacity-70">fn</span> <span className="text-[#E1E0CC]">get_user</span>(id: <span className="text-[#E1E0CC]">i64</span>) -&gt; <span className="text-[#E1E0CC]">Option</span>&lt;<span className="text-[#E1E0CC]">User</span>&gt; {'{'}<br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">if</span> id == <span className="text-gray-400">0</span> {'{'}<br />
                {'        '}<span className="text-[#DEDBC8] opacity-70">return</span> <span className="text-[#E1E0CC]">None</span>;<br />
                {'    }'}<br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">return</span> <span className="text-[#E1E0CC]">Some</span>(<span className="text-[#E1E0CC]">User</span> {'{'} id: id {'}'});<br />
                {'}'}<br /><br />
                <span className="text-[#DEDBC8] opacity-70">fn</span> <span className="text-[#E1E0CC]">main</span>() {'{'}<br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">let</span> user = get_user(<span className="text-gray-400">42</span>).unwrap_or(<span className="text-[#E1E0CC]">User</span>::default());<br />
                {'}'}
              </CodeWindow>
            </>
          )}

          {activeTab === 'capability' && (
            <>
              {/* Window 1 */}
              <CodeWindow filename="network.merid">
                <span className="text-[#DEDBC8] opacity-70">import</span> <span className="text-gray-400">"meridian-net"</span>;<br /><br />
                <span className="text-[#DEDBC8] opacity-70">fn</span> <span className="text-[#E1E0CC]">fetch_data</span>() {'{'}<br />
                {'    '}<span className="text-gray-500 italic">// Panics unless run with `--allow-net`</span><br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">let</span> res = net::http_get(<span className="text-gray-400">"https://api.com"</span>);<br />
                {'    '}print(res);<br />
                {'}'}
              </CodeWindow>

              {/* Window 2 */}
              <CodeWindow filename="fs.merid">
                <span className="text-[#DEDBC8] opacity-70">import</span> <span className="text-gray-400">"meridian-fs"</span>;<br /><br />
                <span className="text-[#DEDBC8] opacity-70">fn</span> <span className="text-[#E1E0CC]">write_log</span>() {'{'}<br />
                {'    '}<span className="text-gray-500 italic">// Panics unless run with `--allow-fs`</span><br />
                {'    '}<span className="text-gray-500 italic">// Prevents malicious script file access</span><br />
                {'    '}fs::write(<span className="text-gray-400">"system.log"</span>, <span className="text-gray-400">"Event triggered"</span>);<br />
                {'}'}
              </CodeWindow>

              {/* Window 3 */}
              <CodeWindow filename="os.merid">
                <span className="text-[#DEDBC8] opacity-70">import</span> <span className="text-gray-400">"meridian-os"</span>;<br /><br />
                <span className="text-[#DEDBC8] opacity-70">fn</span> <span className="text-[#E1E0CC]">execute_script</span>() {'{'}<br />
                {'    '}<span className="text-gray-500 italic">// Panics unless run with `--allow-run`</span><br />
                {'    '}<span className="text-gray-500 italic">// Supply chain attacks are neutralized</span><br />
                {'    '}<span className="text-[#DEDBC8] opacity-70">let</span> cmd = os::<span className="text-[#E1E0CC]">Command</span>::new(<span className="text-gray-400">"rm -rf /"</span>);<br />
                {'    '}cmd.spawn();<br />
                {'}'}
              </CodeWindow>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function CodeWindow({ filename, children }: { filename: string, children: React.ReactNode }) {
  return (
    <div className="w-full text-left bg-[#101010] rounded-2xl border border-white/10 shadow-[0_0_80px_rgba(222,219,200,0.03)] overflow-hidden flex flex-col h-full hover:border-white/20 hover:shadow-[0_0_80px_rgba(222,219,200,0.06)] transition-all duration-300">
      {/* macOS window header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#141414]">
        <div className="flex gap-1.5 shrink-0">
          <div className="w-3 h-3 rounded-full bg-white/20 hover:bg-red-500/80 transition-colors" />
          <div className="w-3 h-3 rounded-full bg-white/20 hover:bg-yellow-500/80 transition-colors" />
          <div className="w-3 h-3 rounded-full bg-white/20 hover:bg-green-500/80 transition-colors" />
        </div>
        <div className="w-full text-center pr-8 text-xs text-gray-500 font-mono tracking-wider opacity-60 truncate">
          {filename}
        </div>
      </div>
      
      <div className="p-5 md:p-6 overflow-x-auto text-[13px] flex-grow">
        <pre className="font-mono leading-relaxed">
          <code className="text-gray-300">
            {children}
          </code>
        </pre>
      </div>
    </div>
  );
}
