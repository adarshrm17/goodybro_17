import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import D3Graph from '../components/D3Graph';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const GraphPage = () => {
  const [selectedNode, setSelectedNode] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a14] text-white flex flex-col relative overflow-hidden">
      {/* Unified Header */}
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Unified Sidebar */}
        <Sidebar activeTab="graph" />

        {/* Main Content - D3 Graph */}
        <main className="flex-1 relative bg-[#0a0a14]">
          <D3Graph onNodeClick={(node) => setSelectedNode(node)} />

          {/* Info Card Popup */}
          <AnimatePresence>
            {selectedNode && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 20 }}
                className="absolute top-6 right-6 w-80 bg-[#131326]/90 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl z-30"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-xl font-bold shadow-lg shadow-accent/50">
                    {selectedNode.id.charAt(0)}
                  </div>
                  <button 
                    onClick={() => setSelectedNode(null)}
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-1">{selectedNode.name}</h3>
                <p className="text-sm text-gray-300 mb-4">{selectedNode.bio}</p>
                
                {selectedNode.group !== 0 && (
                  <>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="bg-white/5 border border-white/5 px-2 py-1 rounded text-xs text-gray-300">
                        <span className="text-accent font-bold">{selectedNode.mutual}</span> Mutual Friends
                      </span>
                    </div>

                    <div className="mb-6">
                      <p className="text-xs text-gray-400 mb-2 uppercase tracking-wider font-semibold">Interests</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedNode.interests.map(interest => (
                          <span key={interest} className="text-xs bg-white/5 border border-white/10 px-2 py-1 rounded text-gray-300">
                            #{interest}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 mt-auto">
                      {selectedNode.group === 2 ? (
                        <button className="flex-1 bg-accent hover:bg-accent/90 text-white py-2 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-accent/30 cursor-pointer">
                          Add Friend
                        </button>
                      ) : (
                        <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-blue-500/30 cursor-pointer">
                          Message
                        </button>
                      )}
                      <button 
                        onClick={() => setSelectedNode(null)}
                        className="flex-1 bg-[#1a1a2e] border border-white/5 hover:bg-[#222240] text-white py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer"
                      >
                        Close
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default GraphPage;
