import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Suggestions from './pages/Suggestions';
import GraphPage from './pages/GraphPage';
import Settings from './pages/Settings';
import Friends from './pages/Friends';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-white font-sans selection:bg-accent/30">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/suggestions" element={<Suggestions />} />
          <Route path="/graph" element={<GraphPage />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
