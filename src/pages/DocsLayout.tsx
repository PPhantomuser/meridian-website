import { Link, NavLink, Outlet } from "react-router-dom";
import { Book, Code2, Cpu, Shield, Terminal, PenTool, ArrowLeft } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function DocsLayout() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (mainRef.current) {
        const { scrollTop, scrollHeight, clientHeight } = mainRef.current;
        const windowHeight = scrollHeight - clientHeight;
        const progress = windowHeight > 0 ? (scrollTop / windowHeight) * 100 : 0;
        setScrollProgress(progress);
      }
    };

    const mainEl = mainRef.current;
    if (mainEl) {
      mainEl.addEventListener('scroll', handleScroll);
      // Run once on load to set initial state
      handleScroll();
    }
    return () => {
      if (mainEl) mainEl.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navItems = [
    { id: "meridian_bible", title: "The Meridian Book", icon: <Book className="w-4 h-4" /> },
    { id: "meridian-master-package", title: "Standard Library API", icon: <Code2 className="w-4 h-4" /> },
    { id: "compiler-architecture", title: "Compiler Architecture", icon: <Cpu className="w-4 h-4" /> },
    { id: "language-vision", title: "Capability Security Guide", icon: <Shield className="w-4 h-4" /> },
    { id: "tooling-and-lsp-roadmap", title: "CLI & Toolchain Reference", icon: <Terminal className="w-4 h-4" /> },
    { id: "coding-standards", title: "Style Guide & Idioms", icon: <PenTool className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-black min-h-screen md:h-screen font-sans text-[#E1E0CC] flex flex-col md:flex-row overflow-x-hidden md:overflow-hidden">
      {/* Sidebar */}
      <aside className="w-full md:w-64 lg:w-80 bg-[#111] border-r border-white/5 flex flex-col shrink-0 md:h-full md:overflow-y-auto">
        <div className="p-6 border-b border-white/5 flex items-center justify-between sticky top-0 bg-[#111]/90 backdrop-blur z-10">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ArrowLeft className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-400">Back to Home</span>
          </Link>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <img src="/meridian-logo.svg" alt="Meridian Logo" className="w-8 h-8 object-contain" />
            <h1 className="text-xl font-bold tracking-tight">Meridian Docs</h1>
          </div>
          <nav className="flex flex-col gap-2">
            {navItems.map(item => (
              <NavLink 
                key={item.id} 
                to={`/docs/${item.id}`}
                className={({ isActive }) => 
                  `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-colors ${
                    isActive 
                      ? 'bg-white/10 text-white font-medium shadow-[0_0_15px_rgba(255,255,255,0.05)] border border-white/10' 
                      : 'hover:bg-white/5 text-gray-400 hover:text-[#E1E0CC]'
                  }`
                }
              >
                {item.icon}
                {item.title}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <main ref={mainRef} className="flex-grow min-w-0 bg-[#0a0a0a] md:h-full md:overflow-y-auto relative">
        <div 
          className="sticky top-0 left-0 h-1 bg-gradient-to-r from-[#DEDBC8] to-white transition-all duration-150 z-50 rounded-r-full shadow-[0_0_10px_rgba(222,219,200,0.5)]" 
          style={{ width: `${scrollProgress}%` }} 
        />
        <div className="max-w-7xl mx-auto p-6 md:p-12 lg:p-16 w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
