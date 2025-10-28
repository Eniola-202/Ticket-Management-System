import React, { useState, useEffect } from 'react'
import Hero from './components/hero.jsx'
import Footer from './components/footer.jsx'
import Login from './components/login.jsx'
import Signup from './components/sign-up.jsx'
import Dashboard from './components/Dashboard.jsx'
import TicketManagement from './components/TicketManagement.jsx'
import './App.css'

function App() {
  // Track which page to show
  const [currentPage, setCurrentPage] = useState('hero'); // 'landing', 'login', 'signup', 'dashboard'
  
  // Track logged-in user
  const [user, setUser] = useState(null);

  // Check if user is already logged in (on page load)
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentPage('dashboard');
    }
  }, []);

  // Handle successful authentication
  const handleAuthSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setCurrentPage('dashboard');
  };

  // Handle logout
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
    setCurrentPage('hero');
  };

  // Navigate between pages
  const navigateTo = (page) => {
    console.log(`clicked ${page}`);
    setCurrentPage(page);
  };

  return (
    <div className='min-h-screen bg-white'>
      <div className='max-w-[1440px] mx-auto'>
        
        {/* CONDITIONALLY RENDER BASED ON CURRENT PAGE */}
        
        {currentPage === 'hero' && (
          <>
            <Hero onNavigate={navigateTo} />
            <Footer />
          </>
        )}

        {currentPage === 'login' && (
          <Login 
            onAuthSuccess={handleAuthSuccess}
            onBack={() => navigateTo('hero')}
          />
        )}

        {currentPage === 'signup' && (
          <Signup 
            onAuthSuccess={handleAuthSuccess}
            onBack={() => navigateTo('hero')}
          />
        )}

        {currentPage === 'dashboard' && user && (
          <>
            <Dashboard 
              user={user}
              onLogout={handleLogout}
              onNavigate={navigateTo}
            />
            <Footer />
          </>
        )}
        {currentPage === 'tickets' && user && (
          <>
            <TicketManagement 
              user={user}
              //onLogout={handleLogout}
              onNavigate={navigateTo}
            />
            <Footer />
          </>
        )}
      </div>
    </div>
  );
};

export default App;