import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { addNotification } from '../utils/notifications';

const ALL_SUGGESTIONS = [
  {
    id: 1,
    name: 'Sarah Chen',
    bio: 'Generative AI Researcher',
    interests: ['ArtificialIntelligence', 'UIArchitecture'],
    match: 95,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    mutual: 12,
    type: 'circle_progress',
    moreInterestsCount: 6,
    stats: { connections: '1.2k', posts: '482', reach: '98%' }
  },
  {
    id: 2,
    name: 'Marcus Vane',
    bio: 'Interaction Designer',
    interests: ['SpatialComputing', 'Futurism'],
    match: 88,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    quote: 'Exploring the intersection of biological social structures and...',
    location: 'San Francisco, CA',
    type: 'quote_card',
    stats: { connections: '850', posts: '219', reach: '91%' }
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    bio: 'Blockchain Architect',
    interests: ['Web3', 'GraphDB'],
    match: 92,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    clusters: 'Shared 3 Node clusters',
    star: true,
    type: 'star_card',
    stats: { connections: '3.1k', posts: '890', reach: '99%' }
  },
  {
    id: 4,
    name: 'David Park',
    bio: 'Venture Capitalist & Network Analyst',
    interests: ['Fintech', 'Data viz', 'Go'],
    match: 82,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    mutual: 24,
    wide: true,
    type: 'wide_card',
    stats: { connections: '5.2k', posts: '1.4k', reach: '97%' }
  }
];

const FILTERS = ['90%+', 'Shared Interests', 'Mutual Friends', 'Nearby Nodes'];

const Suggestions = () => {
  const [activeFilter, setActiveFilter] = useState('90%+');
  const [suggestions, setSuggestions] = useState(ALL_SUGGESTIONS);
  const [user, setUser] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [profileToView, setProfileToView] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleFilter = (filter) => {
    setActiveFilter(filter);
    if (filter === 'Shared Interests') {
      setSuggestions(ALL_SUGGESTIONS);
    } else if (filter === '90%+') {
      setSuggestions(ALL_SUGGESTIONS.filter(user => user.match >= 90 || user.wide));
    } else if (filter === 'Mutual Friends') {
      setSuggestions(ALL_SUGGESTIONS.filter(user => user.mutual >= 15 || user.wide));
    } else if (filter === 'Nearby Nodes') {
      setSuggestions(ALL_SUGGESTIONS.filter(user => user.location || user.wide));
    } else {
      setSuggestions(ALL_SUGGESTIONS);
    }
  };

  const handleRemove = (id) => {
    setSuggestions(suggestions.filter(s => s.id !== id));
  };

  const handleConnect = (suggestedUser) => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const currentUser = JSON.parse(storedUser);
      const key = `connections_user_${currentUser.id}`;
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      if (!existing.some(c => c.name === suggestedUser.name)) {
        const newConn = {
          id: suggestedUser.id,
          name: suggestedUser.name,
          role: suggestedUser.bio || "Node Connection",
          image: suggestedUser.avatar
        };
        localStorage.setItem(key, JSON.stringify([...existing, newConn]));
        
        // Add dynamic notification
        addNotification(currentUser.id, `Friend request sent to ${suggestedUser.name}!`);
      }
    }
    setToastMessage(`Connection request sent to ${suggestedUser.name}!`);
    setTimeout(() => setToastMessage(null), 3000);
    handleRemove(suggestedUser.id);
  };

  return (
    <div className="min-h-screen bg-[#0a0a14] text-white flex flex-col relative overflow-hidden">
      {/* Top Navbar Component */}
      <Header />

      <div className="flex flex-1 overflow-hidden z-10">
        {/* Sidebar Component */}
        <Sidebar activeTab="suggestions" />

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl font-extrabold tracking-tight text-white mb-1">Discovery Hub</h1>
            <p className="text-gray-400 text-sm mt-1 mb-8">Engineered matches based on your unique GoodyBro nodes.</p>
            
            {/* Filter Bar */}
            <div className="flex items-center justify-between gap-3 pb-4 mb-6">
              <div className="flex overflow-x-auto gap-3 scrollbar-hide">
                {FILTERS.map(filter => (
                  <button
                    key={filter}
                    onClick={() => handleFilter(filter)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                      activeFilter === filter 
                        ? 'bg-[#6366f1] text-white shadow-lg shadow-indigo-500/20' 
                        : 'bg-[#131326] border border-white/5 text-gray-400 hover:bg-[#181830] hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              
              <button className="flex items-center gap-1.5 px-4 py-2 bg-[#131326] border border-white/5 rounded-full text-xs font-semibold text-gray-400 hover:text-white transition whitespace-nowrap">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Advanced Filters
              </button>
            </div>

            {/* List of Grid Suggestions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <AnimatePresence>
                {suggestions.filter(user => !user.wide).map(user => (
                  <motion.div
                    key={user.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="bg-[#131326] border border-white/5 rounded-[2rem] p-6 flex flex-col justify-between hover:border-white/10 transition-all relative overflow-hidden group min-h-[360px]"
                  >
                    {/* Top row: Avatar & Match representation */}
                    <div className="flex justify-between items-start">
                      <div className="relative">
                        <img 
                          src={user.avatar} 
                          alt={user.name} 
                          className="w-16 h-16 rounded-2xl border border-white/10 object-cover"
                        />
                        {user.star && (
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#00d2fc] rounded-lg border border-black flex items-center justify-center text-[10px] text-black font-bold shadow-lg">
                            ★
                          </div>
                        )}
                      </div>

                      {user.type === 'circle_progress' ? (
                        <div className="relative w-12 h-12 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90">
                            <circle cx="24" cy="24" r="18" className="stroke-white/5" strokeWidth="2.5" fill="transparent" />
                            <circle cx="24" cy="24" r="18" className="stroke-[#6366f1]" strokeWidth="2.5" fill="transparent" strokeDasharray={2 * Math.PI * 18} strokeDashoffset={2 * Math.PI * 18 * (1 - user.match / 100)} />
                          </svg>
                          <span className="absolute text-[10px] font-bold text-white">{user.match}%</span>
                        </div>
                      ) : (
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${user.star ? 'bg-[#00d2fc]/10 text-[#00d2fc] border border-[#00d2fc]/20' : 'bg-[#6366f1]/10 text-[#a5b4fc] border border-[#6366f1]/20'}`}>
                          {user.match}% Match
                        </span>
                      )}
                    </div>

                    {/* Info content */}
                    <div className="mt-4 flex-1 flex flex-col justify-start">
                      <h3 className="text-lg font-bold text-white leading-snug">{user.name}</h3>
                      <p className="text-gray-400 text-xs mt-0.5">{user.bio}</p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {user.interests.map(interest => (
                          <span key={interest} className="text-[10px] bg-white/[0.03] border border-white/5 px-2 py-0.5 rounded text-gray-300">
                            #{interest}
                          </span>
                        ))}
                        {user.moreInterestsCount && (
                          <span className="text-[10px] text-gray-500 font-semibold px-1 py-0.5">
                            +{user.moreInterestsCount} more
                          </span>
                        )}
                      </div>

                      {/* Bio Quote */}
                      {user.quote && (
                        <p className="text-[11px] italic text-gray-400 bg-black/25 p-3 rounded-2xl mt-3 leading-relaxed border border-white/5">
                          "{user.quote}"
                        </p>
                      )}

                      {/* Overlapping mutual mini profiles */}
                      {user.mutual && (
                        <div className="flex items-center gap-2 mt-4 text-[11px] text-gray-400 bg-white/[0.02] border border-white/5 px-3 py-1.5 rounded-xl w-fit">
                          <div className="flex -space-x-1.5">
                            <img src="https://i.pravatar.cc/50?u=9" className="w-4 h-4 rounded-full border border-black" alt="" />
                            <img src="https://i.pravatar.cc/50?u=10" className="w-4 h-4 rounded-full border border-black" alt="" />
                          </div>
                          <span>{user.mutual} Mutual connections</span>
                        </div>
                      )}

                      {/* Share node clusters */}
                      {user.clusters && (
                        <div className="flex items-center gap-2 mt-4 text-xs text-[#00d2fc] bg-[#00d2fc]/5 border border-[#00d2fc]/10 px-3 py-1.5 rounded-xl w-fit">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                          </svg>
                          {user.clusters}
                        </div>
                      )}

                      {user.location && (
                        <div className="flex items-center gap-1.5 mt-4 text-xs text-gray-500">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {user.location}
                        </div>
                      )}
                    </div>

                    {/* Action button */}
                    <div className="flex gap-2 w-full mt-5">
                      <button 
                        onClick={() => handleConnect(user)}
                        className="flex-1 bg-[#1b1b32] hover:bg-[#222240] text-white py-2.5 rounded-xl text-xs font-semibold border border-white/5 hover:border-white/10 transition-all cursor-pointer"
                      >
                        Connect Hub
                      </button>
                      <button 
                        onClick={() => setProfileToView(user)}
                        className="px-3 bg-white/5 hover:bg-white/10 text-white py-2.5 rounded-xl text-xs font-semibold border border-white/5 transition-all cursor-pointer"
                      >
                        Profile
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Second row: Wide Card & Static Emerging Node Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <AnimatePresence>
                {suggestions.filter(user => user.wide).map(user => (
                  <motion.div 
                    key={user.id} 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="md:col-span-2 bg-[#131326] border border-white/5 rounded-[2rem] p-6 flex gap-6 hover:border-white/10 transition-all relative overflow-hidden min-h-[220px]"
                  >
                    {/* Left Column: Avatar & Match Badge */}
                    <div className="flex flex-col items-center gap-3">
                      <img 
                        src={user.avatar} 
                        alt={user.name} 
                        className="w-20 h-20 rounded-2xl border border-white/10 object-cover"
                      />
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#8b5cf6]/10 text-[#c084fc] border border-[#8b5cf6]/20 whitespace-nowrap">
                        {user.match}% Match
                      </span>
                    </div>

                    {/* Right Column: Details & controls */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-bold text-white leading-snug">{user.name}</h3>
                            <p className="text-gray-400 text-xs mt-0.5">{user.bio}</p>
                          </div>
                          <button className="text-gray-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition cursor-pointer">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                            </svg>
                          </button>
                        </div>

                        {/* Sub-cards */}
                        <div className="grid grid-cols-2 gap-4 mt-4">
                          <div className="bg-black/25 border border-white/5 p-3 rounded-2xl">
                            <p className="text-[9px] uppercase tracking-wider text-gray-500 font-bold mb-2">Interests</p>
                            <div className="flex flex-wrap gap-1">
                              {user.interests.map(interest => (
                                <span key={interest} className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-gray-300">
                                  {interest}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="bg-black/25 border border-white/5 p-3 rounded-2xl flex flex-col justify-center">
                            <p className="text-[9px] uppercase tracking-wider text-gray-500 font-bold mb-1">Social Overlap</p>
                            <div className="flex items-center gap-1.5 text-xs text-white mt-1">
                              <svg className="w-4 h-4 text-[#a5b4fc]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                              </svg>
                              <span className="font-bold">{user.mutual} mutuals</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex gap-3 mt-5">
                        <button 
                          onClick={() => handleConnect(user)}
                          className="flex-1 bg-gradient-to-r from-accent to-[#8b5cf6] hover:opacity-90 text-white py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer text-center"
                        >
                          Connect Now
                        </button>
                        <button 
                          onClick={() => setProfileToView(user)}
                          className="px-6 bg-[#1b1b32] hover:bg-[#222240] text-white py-2.5 rounded-xl text-xs font-semibold border border-white/5 hover:border-white/10 transition-all cursor-pointer"
                        >
                          View Profile
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Scan Network emerging card */}
              <div className="bg-[#131326] border border-white/5 rounded-[2rem] p-6 flex flex-col items-center justify-center text-center hover:border-white/10 transition-all relative overflow-hidden min-h-[220px]">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-4 animate-pulse border border-accent/20">
                  <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-white">New Node Emerging</h3>
                <p className="text-gray-400 text-xs mt-2 mb-5 max-w-[200px]">
                  A high-velocity matching trend is developing in your network.
                </p>
                <button className="bg-[#1b1b32] hover:bg-[#222240] text-white py-2 px-6 rounded-xl text-xs font-semibold border border-white/5 hover:border-white/10 transition-all cursor-pointer">
                  Scan Network
                </button>
              </div>
            </div>

            {/* Bottom Suggestions footer feedback */}
            <div className="flex flex-col items-center justify-center mt-12 mb-8">
              <span className="text-xs text-gray-500 italic flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-ping"></span>
                Crunching fresh algorithmic suggestions...
              </span>
              <button className="mt-4 flex items-center gap-1 px-5 py-2.5 bg-[#131326] border border-white/5 hover:bg-[#181830] text-xs font-semibold rounded-full text-gray-300 transition cursor-pointer">
                Show More Recommendations
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

          </div>
        </main>
      </div>

      {/* Profile Detail Modal */}
      <AnimatePresence>
        {profileToView && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[99999] p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#131326] border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden"
            >
              {/* Background gradient flares */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/25 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>

              {/* Close Button */}
              <button 
                onClick={() => setProfileToView(null)}
                className="absolute top-6 right-6 text-gray-400 hover:text-white bg-white/5 p-2 rounded-full hover:bg-white/10 transition cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Modal Content */}
              <div className="flex flex-col items-center text-center mt-4">
                <img 
                  src={profileToView.avatar} 
                  alt={profileToView.name} 
                  className="w-24 h-24 rounded-3xl object-cover border-2 border-accent shadow-xl mb-4"
                />
                
                <h3 className="text-2xl font-bold text-white mb-1">{profileToView.name}</h3>
                <p className="text-accent text-sm font-medium mb-3">{profileToView.bio}</p>
                
                <div className="flex items-center gap-2 mb-6 text-xs text-gray-400">
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  <span>{profileToView.location || "Silicon Valley, CA"}</span>
                </div>

                {/* Profile Stats */}
                <div className="grid grid-cols-3 gap-6 w-full bg-black/30 border border-white/5 rounded-2xl p-4 mb-6">
                  <div>
                    <div className="text-lg font-bold text-white">{profileToView.stats?.connections || '1.5k'}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Connections</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white">{profileToView.stats?.posts || '320'}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Posts</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white">{profileToView.stats?.reach || '94%'}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Reach</div>
                  </div>
                </div>

                {/* Interests block */}
                <div className="w-full text-left mb-6">
                  <h4 className="text-xs uppercase tracking-wider text-gray-500 font-bold mb-2">Interests</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {profileToView.interests.map(interest => (
                      <span key={interest} className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-xl text-gray-300">
                        #{interest}
                      </span>
                    ))}
                    <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-xl text-gray-300">#GraphTheory</span>
                    <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-xl text-gray-300">#Networking</span>
                  </div>
                </div>

                {/* Action CTA */}
                <div className="flex gap-3 w-full">
                  <button 
                    onClick={() => {
                      handleConnect(profileToView);
                      setProfileToView(null);
                    }}
                    className="flex-1 bg-[#6366f1] hover:bg-[#4f46e5] text-white py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer shadow-lg shadow-indigo-500/20"
                  >
                    Connect Now
                  </button>
                  <button 
                    onClick={() => setProfileToView(null)}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-white py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer border border-white/5"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[9999] bg-green-500 text-white px-6 py-3 rounded-full shadow-2xl font-semibold flex items-center gap-3"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Suggestions;
