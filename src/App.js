import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ChipRulesTable from './components/ChipRulesTable';
import TicketModal from './components/TicketModal';
import Dashboard from './components/Dashboard';
import ThemeToggle from './components/ThemeToggle';
import { sampleData } from './data/sampleData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChartBar, faTicketAlt, faHome } from '@fortawesome/free-solid-svg-icons';

import './styles/App.css';

function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [rulesData, setRulesData] = useState([]);
  const [currentUser, setCurrentUser] = useState("John Doe");

  useEffect(() => {
    setRulesData(sampleData);
  }, []);

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  const handleViewTicket = (ruleId) => {
    const rule = rulesData.find(r => r.id === ruleId);
    setSelectedTicket(rule);
  };

  const handleCloseTicket = () => {
    setSelectedTicket(null);
  };

  const handleSaveReviewer = (ruleId, reviewer) => {
    setRulesData(prev => prev.map(rule => 
      rule.id === ruleId ? { ...rule, reviewer } : rule
    ));
  };

  const handleSaveStatus = (ruleId, status) => {
    setRulesData(prev => prev.map(rule => 
      rule.id === ruleId ? { ...rule, status } : rule
    ));
  };

  const handleAssignToMe = (ruleId) => {
    setRulesData(prev => prev.map(rule => 
      rule.id === ruleId ? { ...rule, reviewer: currentUser } : rule
    ));
  };

  return (
    <Router>
      <div className={`app ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
        <nav className="app-nav">
          <div className="nav-container">
            <div className="nav-brand">
              <h1>Violation Management System</h1>
            </div>
            <div className="nav-links">
              <Link to="/" className="nav-link">
                <FontAwesomeIcon icon={faHome} />
                <span>Home</span>
              </Link>
              <Link to="/dashboard" className="nav-link">
                <FontAwesomeIcon icon={faChartBar} />
                <span>Dashboard</span>
              </Link>
              <Link to="/tickets" className="nav-link">
                <FontAwesomeIcon icon={faTicketAlt} />
                <span>All Tickets</span>
              </Link>
              <div className="nav-user">
                <span className="user-name">{currentUser}</span>
              </div>
              <ThemeToggle isDarkTheme={isDarkTheme} toggleTheme={toggleTheme} />
            </div>
          </div>
        </nav>

        <main className="app-main">
          <Routes>
            <Route path="/" element={
              <div className="home-container">
                <div className="welcome-section">
                  <h2>Welcome to Violation Management System</h2>
                  <p>Manage and track chip design violations efficiently</p>
                </div>
                <ChipRulesTable 
                  data={rulesData} 
                  onViewTicket={handleViewTicket}
                />
              </div>
            } />
            <Route path="/dashboard" element={
              <Dashboard 
                rulesData={rulesData}
                currentUser={currentUser}
              />
            } />
            <Route path="/tickets" element={
              <ChipRulesTable 
                data={rulesData} 
                onViewTicket={handleViewTicket}
              />
            } />
          </Routes>
        </main>

        {selectedTicket && (
          <TicketModal
            ticket={selectedTicket}
            onClose={handleCloseTicket}
            onSaveReviewer={(reviewer) => handleSaveReviewer(selectedTicket.id, reviewer)}
            onSaveStatus={(status) => handleSaveStatus(selectedTicket.id, status)}
          />
        )}
      </div>
    </Router>
  );
}

export default App;