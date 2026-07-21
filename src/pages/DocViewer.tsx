import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const flattenNodeText = (node: any): string => {
  if (!node) return "";
  if (node.type === "text") return node.value;
  if (node.children) return node.children.map(flattenNodeText).join("");
  return "";
};

const extractHeadings = (markdown: string) => {
  const headingRegex = /^(#{1,3})\s+(.+)$/gm;
  const headings = [];
  let match;
  while ((match = headingRegex.exec(markdown)) !== null) {
    // Remove markdown links or bold syntax for the ID and text
    const rawText = match[2];
    const cleanText = rawText.replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1').replace(/[*_`]/g, '');
    headings.push({
      level: match[1].length,
      text: cleanText,
      id: cleanText.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    });
  }
  return headings;
};

export function DocViewer() {
  const { docId } = useParams<{ docId: string }>();
  const [content, setContent] = useState<string>("Loading...");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!docId) return;
    
    setContent("Loading...");
    setError(null);
    
    fetch(`/docs/${docId}.md`)
      .then(res => {
        if (!res.ok) {
          throw new Error("Failed to load documentation");
        }
        return res.text();
      })
      .then(text => setContent(text))
      .catch(err => {
        console.error(err);
        setError("Documentation not found. Please try another page.");
      });
  }, [docId]);

  if (error) {
    return (
      <div className="py-20 text-center text-gray-400">
        <p className="text-xl">{error}</p>
      </div>
    );
  }

  const headings = content === "Loading..." ? [] : extractHeadings(content);

  const scrollToHeading = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      // Update URL hash without causing a page jump
      window.history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <div className="flex flex-col xl:flex-row gap-12 lg:gap-20 relative pb-32 items-start">
      <div className="flex-1 text-gray-300 leading-relaxed max-w-[800px] min-w-0 w-full">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({node, children, ...props}) => {
              const id = flattenNodeText(node).toLowerCase().replace(/[^a-z0-9]+/g, '-');
              return <h1 id={id} className="text-4xl font-bold text-white mt-10 mb-6 tracking-tight border-b border-white/10 pb-4" {...props}>{children}</h1>;
            },
            h2: ({node, children, ...props}) => {
              const id = flattenNodeText(node).toLowerCase().replace(/[^a-z0-9]+/g, '-');
              return <h2 id={id} className="text-3xl font-semibold text-white mt-12 mb-4 tracking-tight scroll-mt-20" {...props}>{children}</h2>;
            },
            h3: ({node, children, ...props}) => {
              const id = flattenNodeText(node).toLowerCase().replace(/[^a-z0-9]+/g, '-');
              return <h3 id={id} className="text-2xl font-medium text-white mt-8 mb-4 tracking-tight scroll-mt-20" {...props}>{children}</h3>;
            },
            p: ({node, ...props}) => <p className="mb-6 text-gray-400 text-lg leading-relaxed" {...props} />,
            a: ({node, ...props}) => <a className="text-[#DEDBC8] hover:text-white underline decoration-white/20 underline-offset-4 transition-colors" {...props} />,
            ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-6 text-gray-400 space-y-2 text-lg" {...props} />,
            ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-6 text-gray-400 space-y-2 text-lg" {...props} />,
            li: ({node, ...props}) => <li className="" {...props} />,
            blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-[#DEDBC8] pl-6 py-1 my-6 italic text-gray-500 bg-white/5 rounded-r-xl" {...props} />,
            table: ({node, ...props}) => (
              <div className="overflow-x-auto w-full my-8 border border-white/10 rounded-xl">
                <table className="w-full text-left border-collapse min-w-full" {...props} />
              </div>
            ),
            th: ({node, ...props}) => <th className="border-b border-white/10 p-4 font-medium text-[#E1E0CC] bg-[#111] whitespace-nowrap" {...props} />,
            td: ({node, ...props}) => <td className="border-b border-white/5 p-4 text-gray-400 text-sm" {...props} />,
            code: ({node, inline, className, children, ...props}: any) => {
              const match = /language-(\w+)/.exec(className || '');
              return !inline && match ? (
                <div className="rounded-xl overflow-hidden border border-white/10 my-8 shadow-2xl">
                  <div className="bg-[#141414] px-4 py-2 text-xs font-mono text-gray-500 border-b border-white/5 uppercase tracking-wider">{match[1]}</div>
                  <SyntaxHighlighter
                    style={vscDarkPlus}
                    language={match[1]}
                    PreTag="div"
                    customStyle={{ margin: 0, padding: '1.5rem', background: '#0a0a0a', fontSize: '0.875rem' }}
                    {...props}
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                </div>
              ) : (
                <code className="bg-white/10 text-[#DEDBC8] px-1.5 py-0.5 rounded-md font-mono text-sm border border-white/5" {...props}>
                  {children}
                </code>
              );
            }
          }}
        >
          {content}
        </ReactMarkdown>
      </div>

      {headings.length > 0 && (
        <aside className="hidden xl:block w-64 shrink-0 relative">
          <div className="sticky top-12 max-h-[calc(100vh-120px)] overflow-y-auto pl-4 border-l border-white/5">
            <h4 className="text-[#E1E0CC] font-bold mb-6 uppercase tracking-widest text-xs">On this page</h4>
            <ul className="space-y-3 text-sm">
              {headings.map((h, i) => (
                <li key={i} style={{ paddingLeft: `${(h.level - 1) * 0.75}rem` }}>
                  <a 
                    href={`#${h.id}`} 
                    onClick={(e) => scrollToHeading(e, h.id)}
                    className="text-gray-500 hover:text-[#DEDBC8] transition-colors block leading-snug"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}
    </div>
  );
}
