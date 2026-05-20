import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const Settings = () => {
  const [toastMessage, setToastMessage] = useState(null);
  const [user, setUser] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [showActivity, setShowActivity] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setName(parsedUser.name || '');
      setEmail(parsedUser.email || '');
      setBio(parsedUser.bio || '');
      setIsPrivate(parsedUser.private_account || false);
      setShowActivity(parsedUser.show_activity !== false);
    } else {
      navigate('/');
    }
  }, [navigate]);
  
  const handleSave = async () => {
    if (!user) return;
    try {
      await axios.put(`http://127.0.0.1:5000/api/user/${user.id}/settings`, {
        name,
        email,
        bio,
        private_account: isPrivate,
        show_activity: showActivity
      });
      
      const updatedUser = { ...user, name, email, bio, private_account: isPrivate, show_activity: showActivity };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      
      setToastMessage("Settings saved successfully!");
      setTimeout(() => setToastMessage(null), 3000);
    } catch (err) {
      console.error(err);
      setToastMessage("Failed to save settings.");
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a14] text-white flex flex-col relative overflow-hidden">
      {/* Unified Header */}
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Unified Sidebar */}
        <Sidebar activeTab="settings" />

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-extrabold tracking-tight text-white mb-1">Account Settings</h1>
            <p className="text-gray-400 text-sm mt-1 mb-8">Manage your GoodyBro node credentials and configuration.</p>
            
            <div className="space-y-6">
              {/* Profile Settings */}
              <div className="bg-[#131326] border border-white/5 p-6 rounded-[2rem] shadow-xl">
                <h2 className="text-xl font-bold mb-4 text-accent">Profile Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Display Name</label>
                    <input 
                      type="text" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition text-sm" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Email Address</label>
                    <input 
                      type="email" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition text-sm" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Bio</label>
                    <textarea 
                      rows="3" 
                      value={bio} 
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition resize-none text-sm"
                    ></textarea>
                  </div>
                </div>
              </div>
              
              {/* Privacy Settings */}
              <div className="bg-[#131326] border border-white/5 p-6 rounded-[2rem] shadow-xl">
                <h2 className="text-xl font-bold mb-4 text-accent">Privacy</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-white text-sm">Private Account</h4>
                      <p className="text-xs text-gray-400">Only approved followers can see your posts.</p>
                    </div>
                    <button 
                      onClick={() => setIsPrivate(!isPrivate)}
                      className={`w-12 h-6 rounded-full relative transition-colors cursor-pointer ${isPrivate ? 'bg-accent' : 'bg-white/20'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${isPrivate ? 'right-1' : 'left-1'}`}></div>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-white text-sm">Show Activity Status</h4>
                      <p className="text-xs text-gray-400">Let friends see when you are active.</p>
                    </div>
                    <button 
                      onClick={() => setShowActivity(!showActivity)}
                      className={`w-12 h-6 rounded-full relative transition-colors cursor-pointer ${showActivity ? 'bg-accent' : 'bg-white/20'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${showActivity ? 'right-1' : 'left-1'}`}></div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-end pt-4">
                <button onClick={handleSave} className="bg-accent hover:bg-accent/90 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-accent/20 cursor-pointer">
                  Save Changes
                </button>
              </div>
            </div>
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

export default Settings;
