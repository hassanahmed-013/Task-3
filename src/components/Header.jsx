import React from 'react';

function Header({ setCurrentScreen }) {
  return (
    <header className="site-header">
      <img src="/logo.png" alt="RedCard Logo" />
      <nav className="nav-toggle">
        <button className="btn" onClick={() => setCurrentScreen('screen1')}>Screen 1 (Form)</button>
        <button className="btn" onClick={() => setCurrentScreen('screen2')}>Screen 2 (Stats)</button>
      </nav>
    </header>
  );
}

export default Header;
