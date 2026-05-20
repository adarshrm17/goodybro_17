import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';

const DEFAULT_INTERESTS = [
  'Artificial Intelligence', 'Data Science', 'Cybernetics', 
  'Neural Networks', 'Digital Art', 'Bio-Tech', 
  'Quantum Computing', 'Web3'
];

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    location: '',
  });
  const [avatar, setAvatar] = useState('');
  const [interestsList, setInterestsList] = useState(DEFAULT_INTERESTS);
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [isAddingInterest, setIsAddingInterest] = useState(false);
  const [customInterest, setCustomInterest] = useState('');
  const [error, setError] = useState('');
  
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleInterest = (interest) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleAddCustomInterest = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (customInterest.trim()) {
        const trimmed = customInterest.trim();
        if (!interestsList.includes(trimmed)) {
          setInterestsList([...interestsList, trimmed]);
        }
        if (!selectedInterests.includes(trimmed)) {
          setSelectedInterests([...selectedInterests, trimmed]);
        }
        setCustomInterest('');
        setIsAddingInterest(false);
      }
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await axios.post('http://127.0.0.1:5000/api/auth/signup', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        location: formData.location,
        interests: selectedInterests,
        avatar: avatar
      });
      
      if (response.status === 201) {
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.error || "An error occurred during signup.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6 relative overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-accent/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[150px]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl z-10"
      >
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-2">Create Your Profile</h2>
          <p className="text-gray-400 text-sm">Start mapping your social connections today.</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-5">
          {/* Avatar and Name row */}
          <div className="flex items-center gap-6 mb-5">
            <div 
              onClick={triggerFileInput} 
              className="relative w-24 h-24 rounded-full border-2 border-dashed border-[#8b5cf6]/50 bg-black/40 hover:border-[#8b5cf6] transition-all flex items-center justify-center cursor-pointer group shrink-0 overflow-visible"
            >
              {avatar ? (
                <img 
                  src={avatar} 
                  alt="Avatar Preview" 
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <div className="text-gray-400 group-hover:text-gray-300 transition-colors flex flex-col items-center">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              )}
              {/* Pencil Badge overlay */}
              <div className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#c084fc] flex items-center justify-center border-2 border-[#1a1a2e] shadow-md hover:bg-[#d8b4fe] transition-colors">
                <svg className="w-3.5 h-3.5 text-indigo-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </div>
            </div>
            
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleImageChange} 
            />

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                required
                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder-gray-500"
                placeholder="Alex Morgan"
                value={formData.name}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Email and Password side-by-side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <div className="relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full bg-black/20 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder-gray-500"
                  placeholder="alex@graph.com"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input
                  type="password"
                  name="password"
                  required
                  className="w-full bg-black/20 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder-gray-500"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>

          {/* Location full width */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <input
                type="text"
                name="location"
                className="w-full bg-black/20 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder-gray-500"
                placeholder="San Francisco, CA"
                value={formData.location}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Interests multi-select with custom add option */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Select Interests (Multi-select)</label>
            <div className="flex flex-wrap gap-2 items-center">
              {interestsList.map(interest => {
                const isSelected = selectedInterests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border flex items-center gap-1.5 ${
                      isSelected 
                        ? 'bg-[#c084fc]/20 border-[#c084fc]/30 text-[#c084fc]' 
                        : 'bg-transparent border-white/10 text-gray-400 hover:border-white/30 hover:text-gray-200'
                    }`}
                  >
                    {interest}
                    {isSelected && (
                      <span className="text-xs font-semibold leading-none">×</span>
                    )}
                  </button>
                );
              })}

              {isAddingInterest ? (
                <div className="flex items-center gap-1.5 bg-black/30 border border-[#c084fc]/50 rounded-full px-3 py-1">
                  <input
                    type="text"
                    className="bg-transparent text-white text-sm outline-none w-24 placeholder-gray-500"
                    placeholder="New interest..."
                    value={customInterest}
                    onChange={(e) => setCustomInterest(e.target.value)}
                    onKeyDown={handleAddCustomInterest}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomInterest}
                    className="text-[#c084fc] hover:text-[#d8b4fe] text-xs font-bold"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingInterest(false);
                      setCustomInterest('');
                    }}
                    className="text-gray-400 hover:text-white text-xs font-bold ml-1"
                  >
                    ×
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsAddingInterest(true)}
                  className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-white/10 hover:text-white cursor-pointer transition-all"
                  title="Add Custom Interest"
                >
                  +
                </button>
              )}
            </div>
          </div>

          {/* Lavender/purple connection button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-[#c084fc] hover:bg-[#d8b4fe] hover:shadow-[0_0_20px_rgba(192,132,252,0.4)] text-indigo-950 py-3.5 mt-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
          >
            Initialize Connection →
          </motion.button>
        </form>

        <div className="mt-8 text-center text-gray-400 text-sm">
          Already integrated?{' '}
          <Link to="/" className="text-accent font-semibold hover:text-white transition-colors">
            Sign In
          </Link>
        </div>

        {/* Footer agreements */}
        <div className="mt-6 text-center text-gray-500 text-xs leading-normal">
          By joining, you agree to our{' '}
          <span className="text-gray-400 hover:text-white cursor-pointer transition-colors underline">Intelligence Protocols</span> and{' '}
          <span className="text-gray-400 hover:text-white cursor-pointer transition-colors underline">Graph Privacy Terms</span>.
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
