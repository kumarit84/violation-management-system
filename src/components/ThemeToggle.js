import React from 'react';
import '../styles/ThemeToggle.css';

function ThemeToggle({ isDarkTheme, toggleTheme }) {
  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {isDarkTheme ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}

export default ThemeToggle;