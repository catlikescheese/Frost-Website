import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Search, ExternalLink, AlertTriangle, Cpu, Network, Database, Code2, Layers, Terminal, Globe, Server, Activity } from 'lucide-react';
import { triggerHaptic } from '../utils/haptics';

export const SearchPrototype: React.FC = () => {
  const [isNerdMode, setIsNerdMode] = useState(false);

  const toggleNerdMode = () => {
    triggerHaptic('heavy');
    setIsNerdMode(!isNerdMode);
  };

  return (
    <section id="labs" className="py-24 relative bg-slate-900 border-y border-slate-800">
      {/* Abstract Tech Background - Overflow hidden only on the absolute container to prevent scrollbars from background blobs */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
         <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full mb-4">
              <FlaskConical className="w-4 h-4 text-amber-400" />
              <span className="text-amber-200 text-xs font-bold uppercase tracking-wider">Experimental Prototype</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
              Frost <span className="text-cyan-400">Labs</span>: Search
            </h2>
          </div>

          <button 
            onClick={toggleNerdMode}
            className={`group flex items-center gap-2 px-5 py-2.5 rounded-lg border transition-all text-sm font-bold tracking-wide ${isNerdMode ? 'bg-cyan-600 border-cyan-400 text-white shadow-[0_0_20px_rgba(34,211,238,0.4)]' : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white hover:border-cyan-500/50 hover:bg-slate-700'}`}
          >
            {isNerdMode ? <Terminal className="w-4 h-4" /> : <Code2 className="w-4 h-4 group-hover:text-cyan-400 transition-colors" />}
            {isNerdMode ? 'EXIT NERD MODE' : 'ENTER NERD MODE'}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {!isNerdMode ? (
            /* STANDARD VIEW */
            <motion.div 
              key="standard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div>
                <p className="text-slate-300 text-lg leading-relaxed mb-8">
                  While our main application remains frozen until January 18th, our engineering team has released an early prototype of our search infrastructure.
                  <br /><br />
                  This is <strong>not</strong> the main product. It is a raw, development-build search engine we are testing for latency and accuracy. We need your feedback to refine the core.
                </p>

                <div className="flex flex-col gap-4">
                   <div className="flex items-start gap-3 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                      <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <p className="text-sm text-slate-400">
                        <strong className="text-slate-200">Alpha Warning:</strong> This applet is in early alpha. Expect bugs, UI glitches, and unpolished interactions.
                      </p>
                   </div>
                </div>

                <div className="mt-8">
                  <a 
                    href="https://ai.studio/apps/drive/1JxZNAYaKRge-QTZrTOJpR47hRNOWihDf?fullscreenApplet=true" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={() => triggerHaptic('medium')}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02]"
                  >
                    <Search className="w-5 h-5" />
                    Launch Prototype
                    <ExternalLink className="w-4 h-4 opacity-70" />
                  </a>
                </div>
              </div>

              {/* Visual Feature Grid */}
              <div className="bg-slate-950/80 backdrop-blur-xl p-8 rounded-2xl border border-cyan-500/20 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                  <Cpu className="w-32 h-32 text-cyan-400" />
                </div>

                <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-800 pb-4">System Metrics</h3>
                
                <div className="grid gap-6">
                  <div className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-cyan-950 flex items-center justify-center border border-cyan-500/30">
                        <Database className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <h4 className="text-slate-200 font-medium">Indexing Speed</h4>
                        <p className="text-xs text-slate-500">Real-time Crawl</p>
                      </div>
                    </div>
                    <span className="text-cyan-400 font-mono font-bold">~45ms</span>
                  </div>

                  <div className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-cyan-950 flex items-center justify-center border border-cyan-500/30">
                        <Globe className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <h4 className="text-slate-200 font-medium">Global Nodes</h4>
                        <p className="text-xs text-slate-500">Active Clusters</p>
                      </div>
                    </div>
                    <span className="text-cyan-400 font-mono font-bold">12</span>
                  </div>

                  <div className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-cyan-950 flex items-center justify-center border border-cyan-500/30">
                        <Cpu className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <h4 className="text-slate-200 font-medium">Processing</h4>
                        <p className="text-xs text-slate-500">Neural Weight</p>
                      </div>
                    </div>
                    <span className="text-cyan-400 font-mono font-bold">Light</span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800 text-center">
                   <p className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-2">Status</p>
                   <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20 text-green-400 text-xs font-bold">
                     <span className="relative flex h-2 w-2">
                       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                       <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                     </span>
                     Operational (Alpha)
                   </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* NERD VIEW: Technical Deep Dive */
            <motion.div 
              key="nerd-explanation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-950 border border-slate-800 rounded-2xl p-6 md:p-12 relative overflow-hidden shadow-2xl"
            >
              {/* Decorative Blob */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none"></div>

              <div className="relative z-10">
                <div className="mb-10 border-b border-slate-800 pb-6">
                    <div className="flex items-center gap-3 mb-2">
                        <Code2 className="w-6 h-6 text-cyan-500" />
                        <h3 className="text-2xl md:text-3xl font-display font-bold text-white">Technical Architecture</h3>
                    </div>
                    <p className="text-slate-400">
                        A transparent look at the systems powering the Frost Search Prototype.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Column 1 */}
                    <div className="space-y-10">
                        <section>
                            <h4 className="flex items-center gap-2 text-cyan-400 font-bold text-lg mb-4">
                                <Server className="w-5 h-5" />
                                Microservices Core
                            </h4>
                            <p className="text-slate-300 leading-relaxed mb-4 text-sm">
                                The search engine utilizes an <strong>event-driven microservices architecture</strong>. 
                                We decouple the crawler, indexer, and query parser into distinct, scalable functions to ensure high availability.
                            </p>
                            <ul className="space-y-3 text-sm text-slate-400">
                                <li className="flex items-start gap-3">
                                    <span className="mt-1.5 w-1.5 h-1.5 bg-cyan-500 rounded-full shrink-0"></span>
                                    <span><strong>Frontend:</strong> React 19 + Vite optimized for minimal TTI (Time to Interactive).</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-1.5 w-1.5 h-1.5 bg-cyan-500 rounded-full shrink-0"></span>
                                    <span><strong>Edge Layer:</strong> Static assets cached on global CDN edges to reduce latency to &lt;50ms.</span>
                                </li>
                            </ul>
                        </section>

                         <section>
                            <h4 className="flex items-center gap-2 text-cyan-400 font-bold text-lg mb-4">
                                <Database className="w-5 h-5" />
                                Vector Search (HNSW)
                            </h4>
                            <p className="text-slate-300 leading-relaxed text-sm mb-4">
                                We utilize <strong>HNSW (Hierarchical Navigable Small World)</strong> graphs for our vector index. This allows for approximate nearest neighbor search that is exponentially faster than brute force KNN.
                            </p>
                            <div className="bg-[#0b1221] p-4 rounded-lg border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto shadow-inner">
                                <span className="text-purple-400">const</span> indexConfig = {'{'}
                                <br/>&nbsp;&nbsp;algorithm: <span className="text-green-400">"HNSW"</span>,
                                <br/>&nbsp;&nbsp;metric: <span className="text-green-400">"cosine_similarity"</span>,
                                <br/>&nbsp;&nbsp;efConstruction: <span className="text-amber-400">200</span>,
                                <br/>&nbsp;&nbsp;M: <span className="text-amber-400">16</span>
                                <br/>{'}'};
                            </div>
                        </section>
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-10">
                        <section>
                            <h4 className="flex items-center gap-2 text-cyan-400 font-bold text-lg mb-4">
                                <Network className="w-5 h-5" />
                                The "Frost" Protocol
                            </h4>
                            <p className="text-slate-300 leading-relaxed text-sm mb-4">
                                Our proprietary data synchronization protocol. It handles the eventual consistency challenges of distributed nodes. When a new node joins the cluster, it syncs state via a Merkle Tree diff, minimizing bandwidth.
                            </p>
                            <div className="p-5 bg-cyan-950/10 border border-cyan-900/30 rounded-lg">
                                <h5 className="text-xs font-bold text-cyan-300 uppercase mb-4 tracking-wider">Sync Topology</h5>
                                <div className="flex justify-between items-center text-xs text-slate-500 relative">
                                    <div className="text-center z-10">
                                        <div className="w-10 h-10 rounded bg-slate-800 border border-slate-700 mx-auto mb-2 flex items-center justify-center text-slate-300 font-bold">A</div>
                                        Node EU
                                    </div>
                                    
                                    {/* Connection Line */}
                                    <div className="absolute top-5 left-10 right-10 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>

                                    <div className="text-center z-10">
                                        <div className="w-10 h-10 rounded bg-slate-800 border border-slate-700 mx-auto mb-2 flex items-center justify-center text-slate-300 font-bold">B</div>
                                        Node US
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h4 className="flex items-center gap-2 text-cyan-400 font-bold text-lg mb-4">
                                <Layers className="w-5 h-5" />
                                Semantic Reranking
                            </h4>
                            <p className="text-slate-300 leading-relaxed text-sm">
                                We utilize <strong>Semantic Reranking</strong> to improve query relevance. The raw vector results are passed through a lightweight cross-encoder model to re-order based on contextual intent, ensuring "Apple" refers to technology in a tech context, not fruit.
                            </p>
                        </section>
                    </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};