import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { CodeShowcase } from "../components/CodeShowcase";
import { DocsSection } from "../components/DocsSection";
import { Registry } from "../components/Registry";
import { ArchitectureGrid } from "../components/ArchitectureGrid";
import { BenchmarksSection } from "../components/BenchmarksSection";
import { IntegratedToolchain } from "../components/IntegratedToolchain";
import { QuickStart } from "../components/QuickStart";
import { ExtensionsSection } from "../components/ExtensionsSection";
import { CommunitySection } from "../components/CommunitySection";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <div className="bg-black min-h-screen font-sans overflow-x-hidden selection:bg-[#DEDBC8]/30 selection:text-[#E1E0CC]">
      <Hero />
      <About />
      <CodeShowcase />
      <DocsSection />
      <Registry />
      <ArchitectureGrid />
      <BenchmarksSection />
      <IntegratedToolchain />
      <QuickStart />
      <ExtensionsSection />
      <CommunitySection />
      <Footer />
    </div>
  );
}
