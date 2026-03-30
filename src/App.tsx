import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ExternalLink, Github, Loader2, RefreshCw, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CHANGELOG_URL = 'https://raw.githubusercontent.com/yahao333/CHANGELOG_ClaudeCode_cn/refs/heads/main/CHANGELOG_ClaudeCode_cn.md';
const GITHUB_REPO_URL = 'https://github.com/anthropics/claude-code';

export default function App() {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchChangelog = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(CHANGELOG_URL);
      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.statusText}`);
      }
      const text = await response.text();
      setContent(text);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChangelog();
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] selection:bg-orange-100">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Github className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-lg tracking-tight">Claude Code</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={fetchChangelog}
              disabled={loading}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50"
              title="Refresh"
              id="refresh-button"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <a 
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-black transition-colors"
              id="github-link"
            >
              View Repository <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 gap-4"
              id="loading-state"
            >
              <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
              <p className="text-gray-400 font-medium animate-pulse">Fetching latest updates...</p>
            </motion.div>
          ) : error ? (
            <motion.div 
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-red-50 border border-red-100 p-8 rounded-2xl flex flex-col items-center text-center gap-4"
              id="error-state"
            >
              <AlertCircle className="w-12 h-12 text-red-500" />
              <div>
                <h2 className="text-xl font-bold text-red-900 mb-2">Something went wrong</h2>
                <p className="text-red-700 max-w-md mx-auto">{error}</p>
              </div>
              <button 
                onClick={fetchChangelog}
                className="mt-4 px-6 py-2 bg-red-600 text-white rounded-full font-medium hover:bg-red-700 transition-colors shadow-sm"
                id="retry-button"
              >
                Try Again
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              id="changelog-content"
            >
              <div className="mb-12">
                <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full uppercase tracking-wider mb-4">
                  Changelog
                </span>
                <h2 className="text-5xl font-serif font-black tracking-tight leading-tight mb-4">
                  Evolution of <br/> Claude Code
                </h2>
                <p className="text-xl text-gray-500 max-w-2xl leading-relaxed">
                  A comprehensive record of all notable changes, improvements, and bug fixes in the Claude Code project.
                </p>
              </div>

              <div className="markdown-body">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {content}
                </ReactMarkdown>
              </div>
              
              <footer className="mt-32 pt-12 border-t border-gray-100 text-center text-gray-400 text-sm pb-20">
                <p>Content fetched from official Claude Code repository.</p>
                <p className="mt-2">Built with React & Tailwind CSS</p>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
