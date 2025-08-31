// App.js
import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import TodoApp from './components/TodoApp';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authToken, setAuthToken] = useState('');

  // Check for existing token on app load
  useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    if (token) {
      setAuthToken(token);
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (token) => {
    setIsLoggedIn(true);
    setAuthToken(token);
    // Store token for future use
    localStorage.setItem('jwtToken', token);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAuthToken('');
    // Clear the stored token
    localStorage.removeItem('jwtToken');
  };

  return (
    <div className="App">
      {isLoggedIn ? (
        <TodoApp 
          authToken={authToken} 
          onLogout={handleLogout} 
        />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;