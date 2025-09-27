import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import config from './constants.js';
import './index.css';

const manifest = new Manifest(config.APP_ID);

function App() {
  const [user, setUser] = useState(null);
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [backendConnected, setBackendConnected] = useState(null); // null, true, or false for initial state

  // 1. Health check and session check on initial load
  useEffect(() => {
    const initializeApp = async () => {
      // Test backend connection
      try {
        const response = await fetch(`${config.BACKEND_URL}/api/health`);
        if (response.ok) {
          console.log('✅ [APP] Backend connection successful.');
          setBackendConnected(true);
          // If connected, check for active session
          const currentUser = await manifest.from('User').me().catch(() => null);
          if (currentUser) {
            setUser(currentUser);
            setCurrentScreen('dashboard');
          }
        } else {
          throw new Error('Backend not responding');
        }
      } catch (error) {
        console.error('❌ [APP] Backend connection failed:', error);
        setBackendConnected(false);
      }
    };

    initializeApp();
  }, []);

  // 2. Auth functions
  const handleLogin = async (email, password) => {
    try {
      await manifest.login(email, password);
      const currentUser = await manifest.from('User').me();
      setUser(currentUser);
      setCurrentScreen('dashboard');
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed. Please check your credentials.");
    }
  };
  
  const handleSignup = async (name, email, password) => {
    try {
      // Signup creates the user but doesn't log them in automatically
      await manifest.from('User').signup({ name, email, password });
      // So we log them in right after
      await handleLogin(email, password);
    } catch (error) {
      console.error("Signup failed:", error);
      alert("Signup failed. The email might already be in use.");
    }
  };

  const handleLogout = async () => {
    await manifest.logout();
    setUser(null);
    setCurrentScreen('landing');
  };

  // 3. Render logic
  const renderStatusIndicator = () => {
    if (backendConnected === null) {
      return (
        <div className="fixed top-4 right-4 z-50 flex items-center space-x-2 bg-yellow-100 text-yellow-800 text-xs font-medium px-3 py-1 rounded-full">
          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
          <span>Connecting...</span>
        </div>
      );
    }

    return (
      <div className={`fixed top-4 right-4 z-50 flex items-center space-x-2 text-xs font-medium px-3 py-1 rounded-full ${backendConnected ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
        <div className={`w-2 h-2 rounded-full ${backendConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
        <span>{backendConnected ? 'Backend Connected' : 'Backend Disconnected'}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {renderStatusIndicator()}
      
      {currentScreen === 'landing' || !user ? (
        <LandingPage onLogin={handleLogin} onSignup={handleSignup} />
      ) : (
        <DashboardPage user={user} onLogout={handleLogout} manifest={manifest} />
      )}
    </div>
  );
}

export default App;
