import { motion } from "motion/react";

const OVERALL_BARS = [
  { name: "C (clang -O3)", value: 23.6, label: "23.6×", highlight: false },
  { name: "Rust (rustc -O)", value: 22.7, label: "22.7×", highlight: false },
  { name: "Meridian 0.2.2", value: 14.8, label: "14.8×", highlight: true },
  { name: "Node.js (V8)", value: 6.5, label: "6.5×", highlight: false },
  { name: "Python 3.12", value: 1.0, label: "1.0×", highlight: false },
];

const MINI_CHARTS = [
  {
    title: "Recursive Compute",
    subtitle: "fib(38) — ms (lower is better)",
    bars: [
      { name: "C", val: "111", pct: 35, mer: false },
      { name: "Rust", val: "113", pct: 36, mer: false },
      { name: "Meridian", val: "196", pct: 54, mer: true },
      { name: "Node", val: "292", pct: 70, mer: false },
      { name: "Python", val: "3533", pct: 100, mer: false },
    ],
  },
  {
    title: "10M f64 Loop",
    subtitle: "Leibniz Pi — ms (lower is better)",
    bars: [
      { name: "Rust", val: "22.3", pct: 25, mer: false },
      { name: "C", val: "23.4", pct: 26, mer: false },
      { name: "Node", val: "40.6", pct: 45, mer: false },
      { name: "Meridian", val: "45.2", pct: 49, mer: true },
      { name: "Python", val: "386.4", pct: 100, mer: false },
    ],
  },
  {
    title: "Prime Sieve ≤ 100k",
    subtitle: "Integer Loop — ms (lower is better)",
    bars: [
      { name: "C", val: "12.4", pct: 24, mer: false },
      { name: "Rust", val: "13.5", pct: 26, mer: false },
      { name: "Meridian", val: "15.7", pct: 30, mer: true },
      { name: "Node", val: "34.6", pct: 56, mer: false },
      { name: "Python", val: "110.1", pct: 100, mer: false },
    ],
  },
];

const ADVANTAGE_CHARTS = [
  {
    title: "Compile Speed (4.6× Faster Than Rust)",
    subtitle: "Standalone AOT build — ms (lower is better)",
    bars: [
      { name: "Meridian", val: "117.3 ms", pct: 22, mer: true },
      { name: "C (-O3)", val: "101.7 ms", pct: 19, mer: false },
      { name: "Rust (-O)", val: "537.4 ms", pct: 100, mer: false },
    ],
  },
  {
    title: "AI Error Diagnostics (8.5× Fewer Tokens)",
    subtitle: "Type error JSON — bytes (lower is better)",
    bars: [
      { name: "Meridian", val: "268 B", pct: 15, mer: true },
      { name: "Rust JSON", val: "2,285 B", pct: 100, mer: false },
    ],
  },
];

const TABLE_ROWS = [
  { metric: "fib(38) (39,088,169)", mer: "196.3 ms", c: "111.3 ms", rs: "113.3 ms", node: "291.8 ms", py: "3,533.3 ms" },
  { metric: "10M IEEE-754 f64 Loop", mer: "45.2 ms", c: "23.4 ms", rs: "22.3 ms", node: "40.6 ms", py: "386.4 ms" },
  { metric: "Primes ≤ 100,000 (9,592)", mer: "15.74 ms", c: "12.42 ms", rs: "13.53 ms", node: "34.61 ms", py: "110.10 ms" },
  { metric: "Text + JSON (50k iters)", mer: "0.04s (564 B)", c: "—", rs: "0.00s (644 B+)", node: "—", py: "0.09s (383 B)" },
  { metric: "Compile Time (standalone)", mer: "117.3 ms", c: "101.7 ms", rs: "537.4 ms", node: "—", py: "—" },
  { metric: "AI Error JSON Size", mer: "268 B", c: "—", rs: "2,285 B", node: "—", py: "Runtime only" },
  { metric: "fib Source Size", mer: "145 B", c: "146 B", rs: "146 B", node: "96 B", py: "137 B" },
  { metric: "Toolchain Footprint", mer: "2.78 MB", c: "~100+ MB", rs: "Multi-GB", node: "~120 MB", py: "~100 MB+" },
  { metric: "Safety & Sandbox", mer: "Static + Sandbox", c: "Manual / None", rs: "Static / None", node: "Dynamic / None", py: "Dynamic / None" },
];

export function BenchmarksSection() {
  return (
    <section id="benchmarks" className="px-4 py-16 md:px-6 md:py-24 w-full relative">
      <div className="absolute inset-0 bg-noise opacity-[0.06] pointer-events-none" />
      <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col gap-4 max-w-3xl">
          <div className="flex items-center gap-4">
            <img src="/meridian-logo.svg" alt="Meridian Logo" className="w-10 h-10 md:w-12 md:h-12 object-contain" />
            <h2 className="text-[#E1E0CC] text-3xl md:text-5xl font-medium tracking-tight">
              Overall Performance.
            </h2>
          </div>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            Measured on Apple Silicon (median of 3 runs, isolated binaries) comparing Meridian v0.2.2 Cranelift AOT against C (clang -O3), Rust (rustc -O), Node.js (V8), and Python 3.12. Meridian delivers{" "}
            <span className="text-[#E1E0CC]">8.5×–18× faster compute than Python</span>,{" "}
            <span className="text-[#E1E0CC]">4.6× faster standalone compiles than rustc -O</span>, and{" "}
            <span className="text-[#E1E0CC]">8.5× smaller AI error diagnostics</span>.
          </p>
        </div>

        {/* Main Hero Chart + 3 Sub-Charts Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="bg-[#101010]/80 backdrop-blur-xl border border-white/5 rounded-[2rem] p-6 md:p-10 flex flex-col gap-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
            <div>
              <h3 className="text-[#E1E0CC] text-xl md:text-2xl font-medium tracking-tight">
                Compute Speedup Index vs. Python 3.12 (Higher is Better)
              </h3>
              <p className="text-gray-500 text-xs mt-1 font-mono">
                Geometric mean speedup across fib(38), 10M f64 Leibniz Pi, and Primes ≤ 100,000
              </p>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#DEDBC8]/10 border border-[#DEDBC8]/30 text-[#DEDBC8] rounded-full px-3.5 py-1.5 text-xs font-mono w-fit">
              <span className="w-2 h-2 rounded-full bg-[#4ade80]" />
              Meridian 0.2.2 AOT
            </div>
          </div>

          {/* Main Bar Chart */}
          <div className="grid grid-cols-5 gap-3 sm:gap-6 items-end h-56 pt-6 px-2">
            {OVERALL_BARS.map((bar) => {
              const heightPct = Math.max(8, Math.round((bar.value / 24) * 100));
              return (
                <div key={bar.name} className="flex flex-col items-center h-full justify-end gap-3">
                  <span className={`text-xs sm:text-sm font-mono font-semibold ${bar.highlight ? "text-[#4ade80]" : "text-gray-400"}`}>
                    {bar.label}
                  </span>
                  <div className="w-full max-w-[76px] h-40 flex items-end justify-center">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t-xl transition-all duration-500 flex items-start justify-center pt-2.5 ${
                        bar.highlight
                          ? "bg-gradient-to-b from-[#4ade80] to-[#22c55e]/70 shadow-[0_0_25px_rgba(74,222,128,0.22)] border border-[#4ade80]/50"
                          : "bg-white/10 border border-white/10"
                      }`}
                    >
                      {bar.highlight && (
                        <img src="/meridian-logo.svg" alt="Meridian" className="w-5 h-5 object-contain brightness-0" />
                      )}
                    </div>
                  </div>
                  <span className={`text-[10px] sm:text-xs text-center font-medium leading-tight ${bar.highlight ? "text-[#E1E0CC]" : "text-gray-500"}`}>
                    {bar.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 3 Mini Sub-Charts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/5">
            {MINI_CHARTS.map((chart) => (
              <div key={chart.title} className="bg-black/40 border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
                <div>
                  <h4 className="text-[#E1E0CC] font-medium text-base">{chart.title}</h4>
                  <p className="text-gray-500 text-[11px] font-mono">{chart.subtitle}</p>
                </div>
                <div className="grid grid-cols-5 gap-2 items-end h-28 pt-4">
                  {chart.bars.map((b) => (
                    <div key={b.name} className="flex flex-col items-center h-full justify-end gap-1.5">
                      <span className={`text-[10px] font-mono ${b.mer ? "text-[#4ade80] font-semibold" : "text-gray-500"}`}>
                        {b.val}
                      </span>
                      <div className="w-full h-16 flex items-end">
                        <div
                          style={{ height: `${b.pct}%` }}
                          className={`w-full rounded-t-md ${
                            b.mer ? "bg-[#4ade80]" : "bg-white/15"
                          }`}
                        />
                      </div>
                      <span className={`text-[10px] ${b.mer ? "text-[#E1E0CC] font-semibold" : "text-gray-500"}`}>
                        {b.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Where Meridian Outperforms Rust & C (Compile Speed & AI Token Efficiency) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {ADVANTAGE_CHARTS.map((chart) => (
              <div key={chart.title} className="bg-black/40 border border-[#4ade80]/20 rounded-2xl p-5 flex flex-col gap-4">
                <div>
                  <h4 className="text-[#E1E0CC] font-medium text-base">{chart.title}</h4>
                  <p className="text-gray-500 text-[11px] font-mono">{chart.subtitle}</p>
                </div>
                <div className={`grid ${chart.bars.length === 2 ? "grid-cols-2" : "grid-cols-3"} gap-4 items-end h-28 pt-4 max-w-md mx-auto w-full`}>
                  {chart.bars.map((b) => (
                    <div key={b.name} className="flex flex-col items-center h-full justify-end gap-1.5">
                      <span className={`text-[11px] font-mono ${b.mer ? "text-[#4ade80] font-semibold" : "text-gray-400"}`}>
                        {b.val}
                      </span>
                      <div className="w-full max-w-[64px] h-16 flex items-end">
                        <div
                          style={{ height: `${b.pct}%` }}
                          className={`w-full rounded-t-md ${
                            b.mer ? "bg-[#4ade80] shadow-[0_0_16px_rgba(74,222,128,0.25)]" : "bg-white/15"
                          }`}
                        />
                      </div>
                      <span className={`text-[11px] ${b.mer ? "text-[#E1E0CC] font-semibold" : "text-gray-500"}`}>
                        {b.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Table + Pareto Frontier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Highlighted Comparison Table */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-[#101010]/80 backdrop-blur-xl border border-white/5 rounded-[2rem] p-6 md:p-8 overflow-x-auto"
          >
            <h3 className="text-[#E1E0CC] text-lg font-medium mb-4">Detailed Benchmark Matrix</h3>
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-gray-400">
                  <th className="py-3 pr-4 font-medium">Benchmark</th>
                  <th className="py-3 px-3 font-semibold text-[#4ade80] bg-[#4ade80]/10 rounded-t-lg">Meridian 0.2.2</th>
                  <th className="py-3 px-3 font-medium">C (-O3)</th>
                  <th className="py-3 px-3 font-medium">Rust (-O)</th>
                  <th className="py-3 px-3 font-medium">Node V8</th>
                  <th className="py-3 pl-3 font-medium">Python 3.12</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono text-xs">
                {TABLE_ROWS.map((row) => (
                  <tr key={row.metric} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 pr-4 font-sans text-[#E1E0CC] font-medium">{row.metric}</td>
                    <td className="py-3 px-3 text-[#4ade80] font-semibold bg-[#4ade80]/10">{row.mer}</td>
                    <td className="py-3 px-3 text-gray-300">{row.c}</td>
                    <td className="py-3 px-3 text-gray-300">{row.rs}</td>
                    <td className="py-3 px-3 text-gray-400">{row.node}</td>
                    <td className="py-3 pl-3 text-gray-400">{row.py}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-gray-500 text-[11px] font-mono mt-4 leading-relaxed">
              * Measured on Apple Silicon using Apple clang 17.0.0 (-O3), rustc 1.96.1 (-O), Node.js v22.23.2, Python 3.12.3, and Meridian 0.2.2 AOT (Cranelift).
            </p>
          </motion.div>

          {/* Pareto Frontier: Speed vs. AI/Dev Ergonomics */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-5 bg-[#101010]/80 backdrop-blur-xl border border-white/5 rounded-[2rem] p-6 md:p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-[#E1E0CC] text-lg font-medium">Speed vs. AI &amp; Dev Efficiency</h3>
              <p className="text-gray-500 text-xs mt-1">
                Optimal trade-off frontier: near-native speed with minimal boilerplate and 8.5× smaller error JSON.
              </p>
            </div>

            <svg viewBox="0 0 360 230" className="w-full h-56 mt-4">
              {/* Frontier Highlight */}
              <polygon points="150,20 345,20 345,140 210,140" fill="rgba(74, 222, 128, 0.08)" />
              {/* Grid */}
              <line x1="45" y1="20" x2="45" y2="195" stroke="rgba(255,255,255,0.12)" />
              <line x1="45" y1="195" x2="345" y2="195" stroke="rgba(255,255,255,0.12)" />
              <line x1="45" y1="110" x2="345" y2="110" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
              <line x1="195" y1="20" x2="195" y2="195" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />

              {/* Axis Labels */}
              <text x="195" y="218" fill="#9ca3af" fontSize="10" textAnchor="middle">AI &amp; Developer Ergonomics (Higher = Easier / Fewer Tokens) →</text>
              <text x="16" y="110" fill="#9ca3af" fontSize="10" textAnchor="middle" transform="rotate(-90 16 110)">Runtime Speed →</text>

              {/* Points */}
              <circle cx="95" cy="40" r="5" fill="#9ca3af" />
              <text x="105" y="43" fill="#9ca3af" fontSize="10">C (-O3)</text>

              <circle cx="135" cy="44" r="5" fill="#d1d5db" />
              <text x="145" y="47" fill="#d1d5db" fontSize="10">Rust (-O)</text>

              <circle cx="290" cy="54" r="7" fill="#4ade80" />
              <circle cx="290" cy="54" r="12" fill="rgba(74,222,128,0.2)" />
              <text x="278" y="38" fill="#E1E0CC" fontSize="11" fontWeight="bold" textAnchor="middle">Meridian 0.2.2</text>

              <circle cx="235" cy="108" r="5" fill="#9ca3af" />
              <text x="245" y="111" fill="#9ca3af" fontSize="10">Node.js V8</text>

              <circle cx="305" cy="175" r="5" fill="#6b7280" />
              <text x="295" y="165" fill="#9ca3af" fontSize="10" textAnchor="end">Python 3.12</text>
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
