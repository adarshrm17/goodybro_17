import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getNotifications, markAllNotificationsRead } from '../utils/notifications';

const Header = () => {
  const [user, setUser] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const notifRef = useRef(null);

  const refreshNotifications = (currentUser) => {
    if (currentUser) {
      setNotifications(getNotifications(currentUser.id));
    }
  };

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      refreshNotifications(parsedUser);
    }

    const handleUpdate = () => {
      if (storedUser) {
        refreshNotifications(JSON.parse(storedUser));
      }
    };

    window.addEventListener('notifications-updated', handleUpdate);

    // Handle clicking outside notifications to close it automatically
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('notifications-updated', handleUpdate);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleBellClick = () => {
    setShowNotifications(!showNotifications);
    if (!showNotifications && user) {
      setTimeout(() => {
        markAllNotificationsRead(user.id);
      }, 1000);
    }
  };

  return (
    <nav className="h-16 border-b border-white/5 bg-[#0a0a14] flex items-center justify-between px-8 relative z-50 shrink-0">
      <div className="w-64 md:block hidden"></div>
      
      {/* Search Bar */}
      <div className="relative w-96 max-w-lg">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
          <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </span>
        <input
          type="text"
          placeholder="Search GoodyBro..."
          className="w-full bg-[#131326] border border-white/5 rounded-xl py-2 pl-9 pr-4 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
        />
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-6 relative">
        {/* Notification Bell Container with click-outside Ref */}
        <div ref={notifRef} className="relative">
          <button 
            onClick={handleBellClick}
            className="relative p-1.5 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-accent rounded-full animate-pulse border border-[#0a0a14]"></span>
            )}
          </button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-10 right-0 w-80 bg-[#131326] border border-white/5 p-4 rounded-2xl shadow-2xl z-[9999]"
              >
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-white text-sm">Notifications</h3>
                  {unreadCount > 0 && <span className="text-[10px] bg-[#6366f1] px-2 py-0.5 rounded-full text-white font-bold">{unreadCount} New</span>}
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto scrollbar-hide">
                  {notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      className={`flex gap-3 items-start p-2.5 hover:bg-white/[0.03] rounded-xl transition-colors cursor-pointer border ${notif.unread ? 'border-white/5 bg-white/[0.01]' : 'border-transparent'}`}
                    >
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        notif.type === 'system' ? 'bg-accent/10 text-accent' : 'bg-green-500/10 text-green-400'
                      }`}>
                        {notif.type === 'system' ? (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        ) : (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-gray-300 leading-normal">{notif.text}</p>
                        <p className="text-[9px] text-gray-500 mt-1">{notif.time}</p>
                      </div>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <div className="text-center py-6 text-xs text-gray-500">No notifications.</div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mail Icon */}
        <button className="p-1.5 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition cursor-pointer">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </button>

        {/* Chat Icon */}
        <button className="p-1.5 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition cursor-pointer">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
        
        {/* Avatar */}
        <Link to="/profile" className="w-8 h-8 rounded-full overflow-hidden border border-accent/40 flex items-center justify-center hover:opacity-80 transition-opacity bg-accent/25">
          {user?.avatar ? (
            <img src={user.avatar} alt="Me" className="w-full h-full object-cover" />
          ) : (
            <span className="font-bold text-sm">ME</span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Header;
