import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const CONNECTIONS = [
  { id: 1, name: "Sarah Jenkins", role: "2nd Degree", image: "https://i.pravatar.cc/150?u=11" },
  { id: 2, name: "Marcus Voe", role: "Direct Node", image: "https://i.pravatar.cc/150?u=12" },
  { id: 3, name: "Elena Rodriguez", role: "3 Mutual", image: "https://i.pravatar.cc/150?u=13" },
  { id: 4, name: "David Kim", role: "Core Group", image: "https://i.pravatar.cc/150?u=14" }
];

const SUGGESTIONS = [
  { id: 5, name: "Jordan Smith", role: "UX Researcher", match: "84%", image: "https://i.pravatar.cc/150?u=15" },
  { id: 6, name: "Mila Vance", role: "Product Lead", match: "88%", image: "https://i.pravatar.cc/150?u=16" },
  { id: 7, name: "Chris Lo", role: "ML Engineer", match: "72%", image: "https://i.pravatar.cc/150?u=17" }
];

const Profile = () => {
  const [toastMessage, setToastMessage] = useState(null);
  const [user, setUser] = useState(null);
  const [connections, setConnections] = useState(CONNECTIONS);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      const key = `connections_user_${parsedUser.id}`;
      const savedConnections = JSON.parse(localStorage.getItem(key) || '[]');
      setConnections([...CONNECTIONS, ...savedConnections]);
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleAction = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a14] text-white flex flex-col relative overflow-hidden">
      {/* Unified Header */}
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Unified Sidebar */}
        <Sidebar activeTab="profile" />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto"
          >
            {/* Banner Area */}
            <div className="relative rounded-[2rem] overflow-hidden mb-8 h-64 border border-white/5 bg-gradient-to-br from-[#131326] via-purple-900/20 to-[#0a0a14] flex items-end p-6 md:p-8 shadow-lg">
               <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none"></div>
               <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>

               <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between w-full gap-4">
                  <div className="flex items-end gap-6">
                     <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] overflow-hidden border-4 border-[#131326] relative shadow-2xl bg-black/50">
                        {user?.avatar ? (
                          <img 
                            src={user.avatar} 
                            alt="Profile" 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-accent/20 flex items-center justify-center font-bold text-3xl text-white">ME</div>
                        )}
                        <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 rounded-full border-[3px] border-[#131326] shadow-lg"></div>
                     </div>
                     <div className="mb-2">
                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-1">{user?.name || "Loading..."}</h1>
                        <p className="text-gray-300 text-sm md:text-base flex items-center gap-2">
                           <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> 
                           Senior Network Architect
                        </p>
                        <p className="text-gray-500 text-xs mt-1">{user?.email || "loading..."} • {user?.location || "Miami, FL"}</p>
                     </div>
                  </div>

                  <div className="flex gap-3 mb-2">
                     <button onClick={() => handleAction("Initiating GoodyBro network mapping...")} className="bg-accent hover:bg-accent/90 text-white font-semibold py-2.5 px-6 rounded-xl text-sm transition-all shadow-lg shadow-accent/20 cursor-pointer">
                        Sync Node
                     </button>
                     <button onClick={() => handleAction("Profile config exported.")} className="bg-white/5 hover:bg-white/10 text-white border border-white/5 py-2.5 px-4 rounded-xl text-sm transition-colors cursor-pointer">
                        Export Info
                     </button>
                  </div>
               </div>
            </div>

            {/* Profile Grid Detail Info */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               
               {/* Left Column info details */}
               <div className="space-y-8 lg:col-span-1">
                  {/* About Card */}
                  <div className="bg-[#131326] border border-white/5 rounded-[2rem] p-6 shadow-xl relative overflow-hidden">
                     <h3 className="text-lg font-bold text-white mb-4">About</h3>
                     <p className="text-gray-400 text-sm leading-relaxed mb-6">
                        Mapping the future of decentralized social networks. Passionate about graph theory, AI-driven connectivity, and building bridge nodes between diverse creative communities.
                     </p>
                     <div className="space-y-3.5 text-sm text-gray-300">
                        <div className="flex items-center gap-3">
                           <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                           <span>{user?.location || "Miami, FL"}</span>
                        </div>
                        <div className="flex items-center gap-3">
                           <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                           <a href="#link" className="text-accent hover:underline">johndoe.graph</a>
                        </div>
                        <div className="flex items-center gap-3">
                           <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                           <span>Joined Oct 2023</span>
                        </div>
                     </div>
                  </div>

                  {/* Core Interests */}
                  <div className="bg-[#131326] border border-white/5 rounded-[2rem] p-6 shadow-xl">
                     <h3 className="text-lg font-bold text-white mb-4">Core Interests</h3>
                     <div className="flex flex-wrap gap-2">
                        {user?.interests ? (
                          user.interests.map((interest, idx) => (
                            <span key={idx} className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white/5 border border-white/5 text-gray-300 hover:text-white transition-colors cursor-default">
                               {interest}
                            </span>
                          ))
                        ) : (
                          <>
                            <span className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white/5 border border-white/5 text-gray-300">Graph Theory</span>
                            <span className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white/5 border border-white/5 text-gray-300">AI Ethics</span>
                          </>
                        )}
                     </div>
                  </div>
               </div>

               {/* Right Column info details */}
               <div className="space-y-8 lg:col-span-2">
                  
                  {/* Performance Indicators */}
                  <div className="grid grid-cols-3 gap-4">
                     <div className="bg-[#131326] border border-white/5 rounded-[2rem] p-6 text-center shadow-xl hover:border-white/10 transition-colors">
                        <div className="text-3xl font-extrabold text-white mb-1">1.2k</div>
                        <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Connections</div>
                     </div>
                     <div className="bg-[#131326] border border-white/5 rounded-[2rem] p-6 text-center shadow-xl hover:border-white/10 transition-colors">
                        <div className="text-3xl font-extrabold text-white mb-1">482</div>
                        <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Posts</div>
                     </div>
                     <div className="bg-[#131326] border border-white/5 rounded-[2rem] p-6 text-center shadow-xl hover:border-white/10 transition-colors">
                        <div className="text-3xl font-extrabold text-white mb-1">98%</div>
                        <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Reach</div>
                     </div>
                  </div>
                  
                  {/* Active Connections */}
                  <div className="bg-[#131326] border border-white/5 rounded-[2rem] p-6 shadow-xl">
                     <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-white">Active Connections</h3>
                        <button className="text-sm font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer">View All</button>
                     </div>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {connections.map(conn => (
                           <motion.div whileHover={{ y: -4 }} key={conn.id} className="bg-black/30 border border-white/5 rounded-2xl p-4 text-center group cursor-pointer transition-colors hover:border-white/20">
                              <div className="w-16 h-16 mx-auto rounded-xl overflow-hidden mb-3 relative">
                                 <img src={conn.image} alt={conn.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                 <div className="absolute top-1 right-1 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-black/80"></div>
                              </div>
                              <div className="font-bold text-sm text-gray-200 group-hover:text-white transition-colors truncate">{conn.name}</div>
                              <div className="text-xs text-gray-500 mt-1 truncate">{conn.role}</div>
                           </motion.div>
                        ))}
                     </div>
                  </div>

                  {/* Sector Suggestions */}
                  <div className="bg-[#131326] border border-white/5 rounded-[2rem] p-6 shadow-xl">
                     <h3 className="text-lg font-bold text-white mb-6">Suggested Sector Matches</h3>
                     <div className="space-y-4">
                        {SUGGESTIONS.map(sugg => (
                           <div key={sugg.id} className="flex items-center justify-between p-4 bg-black/20 border border-white/5 rounded-2xl hover:border-white/10 transition-colors">
                              <div className="flex items-center gap-4">
                                 <img src={sugg.image} alt={sugg.name} className="w-11 h-11 rounded-xl object-cover" />
                                 <div>
                                    <div className="font-bold text-white text-sm">{sugg.name}</div>
                                    <div className="text-xs text-gray-400">{sugg.role}</div>
                                 </div>
                              </div>
                              <div className="flex items-center gap-3">
                                 <span className="text-xs text-accent font-bold bg-accent/10 px-2.5 py-1 rounded-lg border border-accent/20">{sugg.match} Match</span>
                                 <button onClick={() => handleAction(`Connecting with ${sugg.name}...`)} className="bg-accent hover:bg-accent/90 text-white text-xs font-semibold py-2 px-3 rounded-lg transition-colors cursor-pointer">
                                    Connect
                                 </button>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>

               </div>

            </div>
          </motion.div>
        </main>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-accent text-white px-6 py-3 rounded-full shadow-lg font-semibold z-50 flex items-center gap-3"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;
