import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import MainPage from './pages/MainPage';
import CartPage from './pages/CartPage';
import { useState, useEffect } from 'react';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);

  return (
    <Routes>
      <Route path="/login" element={token ? <Navigate to="/" /> : <LoginPage setToken={setToken} />} />
      <Route path="/" element={token ? <MainPage token={token} /> : <Navigate to="/login" />} />
      <Route path="/cart" element={token ? <CartPage /> : <Navigate to="/login" />} />
    </Routes>
  );
}

export default App;