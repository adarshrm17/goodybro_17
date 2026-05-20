import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { addNotification } from '../utils/notifications';

const DEFAULT_FRIENDS = [
  { id: 101, name: 'Sarah Jenkins', role: '2nd Degree Network', avatar: 'https://i.pravatar.cc/150?u=11' },
  { id: 102, name: 'Marcus Voe', role: 'Direct Node', avatar: 'https://i.pravatar.cc/150?u=12' },
  { id: 103, name: 'Elena Rodriguez', role: '3 Mutual Node Clusters', avatar: 'https://i.pravatar.cc/150?u=13' },
  { id: 104, name: 'David Kim', role: 'Core Group Member', avatar: 'https://i.pravatar.cc/150?u=14' }
];

const Friends = () => {
  const [toastMessage, setToastMessage] = useState(null);
  const [friendsList, setFriendsList] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState(null);
  
  // Interactive Chat State
  const [activeChat, setActiveChat] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [typedMessage, setTypedMessage] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      
      const key = `connections_user_${parsedUser.id}`;
      const savedConnections = JSON.parse(localStorage.getItem(key) || '[]');
      
      const allConnections = [...DEFAULT_FRIENDS];
      savedConnections.forEach(c => {
        if (!allConnections.some(existing => existing.name === c.name)) {
          allConnections.push({
            id: c.id || Date.now(),
            name: c.name,
            role: c.role || 'Direct Node',
            avatar: c.image || 'https://i.pravatar.cc/150?u=99'
          });
        }
      });
      setFriendsList(allConnections);
    }
  }, []);

  // Scroll to bottom of chat when new message arrives
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  const handleRemoveFriend = (friendId, friendName) => {
    if (!user) return;
    
    const updated = friendsList.filter(f => f.id !== friendId);
    setFriendsList(updated);
    
    const key = `connections_user_${user.id}`;
    const savedConnections = JSON.parse(localStorage.getItem(key) || '[]');
    const newSaved = savedConnections.filter(c => c.id !== friendId && c.name !== friendName);
    localStorage.setItem(key, JSON.stringify(newSaved));
    
    addNotification(user.id, `Removed ${friendName} from connections.`);
    setToastMessage(`Removed ${friendName} from connections.`);
    setTimeout(() => setToastMessage(null), 3000);
    
    if (activeChat?.id === friendId) {
      setActiveChat(null);
    }
  };

  const handleOpenChat = (friend) => {
    setActiveChat(friend);
    // Initialize mock messages for this connection
    setChatMessages([
      { id: 1, sender: 'them', text: `Hey ${user?.name || 'there'}! Glad we connected on GoodyBro.` },
      { id: 2, sender: 'them', text: 'How are things going on your node cluster?' }
    ]);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!typedMessage.trim() || !activeChat) return;

    const newMsg = {
      id: Date.now(),
      sender: 'me',
      text: typedMessage
    };
    setChatMessages(prev => [...prev, newMsg]);
    setTypedMessage('');

    // Mock reply after 1.2 seconds
    setTimeout(() => {
      const responses = [
        `That sounds really interesting! Let's set up a Sync Node call sometime.`,
        `Nice! I'm currently looking into some new D3 visualization tools myself.`,
        `Awesome. Let's touch base next week to discuss this further.`,
        `Got it! I will review the graph node coordinates today.`
      ];
      const randomReply = responses[Math.floor(Math.random() * responses.length)];
      
      setChatMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'them',
        text: randomReply
      }]);
    }, 1200);
  };

  const filteredFriends = friendsList.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0a0a14] text-white flex flex-col relative overflow-hidden">
      {/* Unified Header */}
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Unified Sidebar */}
        <Sidebar activeTab="friends" />

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-4xl font-extrabold tracking-tight text-white mb-1">Your Friends</h1>
                <p className="text-gray-400 text-sm mt-1">Manage your active network connections.</p>
              </div>

              {/* Search input */}
              <div className="relative w-full md:w-80">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <svg className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
                <input
                  type="text"
                  placeholder="Search friends..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#131326] border border-white/5 rounded-xl py-2.5 pl-9 pr-4 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-accent/40"
                />
              </div>
            </div>

            {/* Static Card Grid (without jumping layout animations) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredFriends.map((friend, idx) => (
                <div
                  key={`${friend.id}-${idx}`}
                  className="bg-[#131326] border border-white/5 rounded-[2rem] p-5 flex flex-col items-center text-center relative hover:border-white/10 transition-all group"
                >
                  <div className="w-20 h-20 rounded-2xl overflow-hidden mb-4 relative border border-white/5">
                    <img src={friend.avatar} alt={friend.name} className="w-full h-full object-cover" />
                    <div className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#131326] shadow-md"></div>
                  </div>

                  <h3 className="font-bold text-white text-base truncate w-full px-1">{friend.name}</h3>
                  <p className="text-gray-400 text-xs mt-1 mb-5">{friend.role}</p>

                  <div className="w-full flex gap-2 mt-auto">
                    <button 
                      onClick={() => handleOpenChat(friend)} 
                      className="flex-1 bg-accent hover:bg-accent/90 text-white py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Message
                    </button>
                    <button 
                      onClick={() => handleRemoveFriend(friend.id, friend.name)} 
                      className="px-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 py-2 rounded-xl text-xs font-semibold transition-colors border border-red-500/10 cursor-pointer"
                      title="Remove Friend"
                    >
                      Disconnect
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredFriends.length === 0 && (
              <div className="text-center py-20 bg-[#131326] border border-white/5 rounded-[2rem]">
                <svg className="w-12 h-12 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <h3 className="font-bold text-white mb-1">No connections found</h3>
                <p className="text-xs text-gray-500">Try searching for another user or connect with matches in Discovery Hub.</p>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Floating Chat Drawer Window */}
      <AnimatePresence>
        {activeChat && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-80 h-96 bg-[#131326] border border-white/10 rounded-3xl shadow-2xl flex flex-col z-[9999] overflow-hidden"
          >
            {/* Chat Header */}
            <div className="bg-[#181830] px-4 py-3 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-2.5">
                <div className="relative w-8 h-8 rounded-xl overflow-hidden border border-white/10">
                  <img src={activeChat.avatar} alt={activeChat.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">{activeChat.name}</h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    <span className="text-[9px] text-gray-400 font-medium">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setActiveChat(null)}
                className="text-gray-400 hover:text-white p-1 hover:bg-white/5 rounded-lg transition cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0d0d1a]">
              {chatMessages.map(msg => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                    msg.sender === 'me' 
                      ? 'bg-accent text-white rounded-tr-none' 
                      : 'bg-white/5 text-gray-200 rounded-tl-none border border-white/5'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Message Footer form */}
            <form 
              onSubmit={handleSendMessage}
              className="p-3 bg-[#131326] border-t border-white/5 flex gap-2"
            >
              <input
                type="text"
                placeholder="Type a message..."
                value={typedMessage}
                onChange={(e) => setTypedMessage(e.target.value)}
                className="flex-1 bg-black/20 border border-white/5 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-accent"
              />
              <button 
                type="submit" 
                className="bg-accent hover:bg-accent/90 text-white p-2 rounded-xl transition cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-accent text-white px-6 py-3 rounded-full shadow-2xl font-semibold z-50 flex items-center gap-3"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Friends;
