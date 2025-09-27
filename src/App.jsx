import React, { useState, useEffect, useCallback } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import './App.css';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer/Footer';
import Home from './Pages/HOME/Home';
import Cart from './Pages/Cart/Cart';
import Order from './Pages/Order/Order';
import Profile from './Pages/Profile/Profile';
import Login from './Components/Login/Login';

// A simple Toast component to display messages
const Toast = ({ message, clearMessage }) => {
    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                clearMessage();
            }, 3000); 
            return () => clearTimeout(timer);
        }
    }, [message, clearMessage]);

    if (!message) return null;

    return (
        <div style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '10px 20px',
            backgroundColor: '#4CAF50',
            color: 'white',
            borderRadius: '5px',
            zIndex: 1000,
            transition: 'opacity 0.5s',
            opacity: 1
        }}>
            {message}
        </div>
    );
};

function App() { 
  const [showLogin, setShowLogin] = useState(false);
  const [userData, setUserData] = useState(null); 
  const [toastMessage, setToastMessage] = useState(null); 
  const navigate = useNavigate();

  const clearToastMessage = useCallback(() => setToastMessage(null), []); 

  const handleLogout = () => {
    setUserData(null);
    setToastMessage("Logged out successfully.");
    navigate('/');
  }

  const handleLoginSuccess = (user) => {
    setUserData(user);
    setShowLogin(false);
    setToastMessage(`Welcome back, ${user.name}!`);
    navigate('/');
  }

  const handleProfileUpdate = (updatedUser) => {
    setUserData(updatedUser);
    setToastMessage("Profile updated successfully!");
  }
  
  return (
    <div className="app">
      <Toast message={toastMessage} clearMessage={clearToastMessage} />

      {showLogin ? (
        <Login 
          setShowLogin={setShowLogin} 
          onLoginSuccess={handleLoginSuccess} 
          setToastMessage={setToastMessage}
        />
      ) : null}
      
      <Navbar 
        setShowLogin={setShowLogin} 
        userName={userData ? userData.name : null} 
        handleLogout={handleLogout}
      />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={<Order userData={userData} />} /> 
        <Route 
          path="/profile" 
          element={
            <Profile 
              userData={userData} 
              onUpdate={handleProfileUpdate} 
              setToastMessage={setToastMessage}
            />
          } 
        />
      </Routes>
      
      <Footer />
    </div>
  );
}

export default App;
