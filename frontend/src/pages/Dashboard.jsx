import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { addNotification } from '../utils/notifications';

const SUGGESTED_FRIENDS = [
  { id: 1, name: 'Elena Rostova', mutual: 12, interests: ['AI', 'Cybernetics', 'Art'], avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: 2, name: 'Marcus Chen', mutual: 8, interests: ['Data Science', 'Music', 'Tech'], avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: 3, name: 'Sarah Jenkins', mutual: 24, interests: ['Bio-Tech', 'Gaming', 'Design'], avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: 4, name: 'David Kim', mutual: 5, interests: ['Web3', 'Cricket', 'Travel'], avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: 5, name: 'Anita Patel', mutual: 19, interests: ['Neural Networks', 'Math', 'Chess'], avatar: 'https://i.pravatar.cc/150?u=5' },
  { id: 6, name: 'John Doe', mutual: 2, interests: ['Photography', 'Music', 'Fitness'], avatar: 'https://i.pravatar.cc/150?u=6' },
];

const Dashboard = () => {
  const [toastMessage, setToastMessage] = useState(null);
  const [friends, setFriends] = useState(SUGGESTED_FRIENDS);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleAddFriend = (friendObj) => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const currentUser = JSON.parse(storedUser);
      const key = `connections_user_${currentUser.id}`;
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      if (!existing.some(c => c.name === friendObj.name)) {
        const newConn = {
          id: friendObj.id,
          name: friendObj.name,
          role: "Direct Node",
          image: friendObj.avatar
        };
        localStorage.setItem(key, JSON.stringify([...existing, newConn]));
        
        // Add dynamic notification
        addNotification(currentUser.id, `Friend request sent to ${friendObj.name}!`);
      }
    }
    setToastMessage(`Friend request sent to ${friendObj.name}!`);
    setTimeout(() => setToastMessage(null), 3000);
    handleDismiss(friendObj.id);
  };

  const handleDismiss = (id) => {
    setFriends(friends.filter(f => f.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0a0a14] text-white flex flex-col relative overflow-hidden">
      {/* Unified Header */}
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Unified Sidebar */}
        <Sidebar activeTab="dashboard" />

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto relative z-0">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl font-extrabold tracking-tight text-white mb-1">People You May Know</h1>
            <p className="text-gray-400 text-sm mt-1 mb-8">Expand your network with engineered nodes.</p>
            
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {friends.map((friend) => (
                  <motion.div
                    key={friend.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="bg-[#131326] border border-white/5 p-6 rounded-[2rem] flex flex-col items-center text-center shadow-lg hover:border-white/10 transition-all"
                  >
                    <img 
                      src={friend.avatar} 
                      alt={friend.name} 
                      className="w-24 h-24 rounded-full mb-4 border-2 border-accent/30 p-1 object-cover"
                    />
                    <h3 className="text-xl font-bold text-white mb-1">{friend.name}</h3>
                    <p className="text-gray-400 text-xs mb-4">
                      <span className="text-accent font-semibold">{friend.mutual}</span> Mutual Friends
                    </p>
                    
                    <div className="flex flex-wrap justify-center gap-1.5 mb-6">
                      {friend.interests.map((interest, idx) => (
                        <span key={idx} className="text-[10px] bg-white/[0.03] border border-white/5 px-2 py-0.5 rounded text-gray-300">
                          #{interest}
                        </span>
                      ))}
                    </div>

                    <div className="w-full flex gap-3 mt-auto">
                      <button 
                        onClick={() => handleAddFriend(friend)}
                        className="flex-1 bg-accent hover:bg-accent/90 text-white py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Add Friend
                      </button>
                      <button 
                        onClick={() => handleDismiss(friend.id)}
                        className="flex-1 bg-[#1a1a2e] border border-white/5 hover:bg-[#222240] text-white py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </main>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-2xl font-semibold z-50 flex items-center gap-3"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
