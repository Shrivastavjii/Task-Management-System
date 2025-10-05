// src/components/Header.js
import React from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
    toast.success('Logged Out Successfully')
  };

  return (
    <header className="header">
      <div style={{ textAlign: 'center', fontSize: '30px' }}>Task Manager</div>
      <nav className="header-nav">
        {userInfo ? (
          <>
            <span>Hello, {userInfo.name}</span>
            <button onClick={logoutHandler}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
};

export default Header;