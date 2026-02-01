import React, { useState, useRef, useEffect, useCallback } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faSearch, faUser, faSpinner, faHistory, faStar } from '@fortawesome/free-solid-svg-icons';
import { searchUsers, getRecentUsers, getCommonUsers } from '../utils/autocompleteData';
import '../styles/AutoCompleteInput.css';

// Debounce function for search
const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

function AutoCompleteInput({ value, onChange, placeholder = "Search user...", icon }) {
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [commonUsers, setCommonUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showInitialSuggestions, setShowInitialSuggestions] = useState(true);
  const wrapperRef = useRef(null);

  // Load recent and common users on mount
  useEffect(() => {
    const loadInitialData = async () => {
      const [recent, common] = await Promise.all([
        getRecentUsers(),
        getCommonUsers()
      ]);
      setRecentUsers(recent);
      setCommonUsers(common);
    };
    loadInitialData();
  }, []);

  // Debounced search function
  const performSearch = useCallback(
    debounce(async (query) => {
      if (query.length < 3) {
        setShowInitialSuggestions(true);
        setSuggestions([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const results = await searchUsers(query);
        setSuggestions(results);
        setShowInitialSuggestions(false);
      } catch (error) {
        console.error('Search failed:', error);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 500),
    []
  );

  // Handle input change with debounced search
  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setSearchQuery(newValue);
    onChange(newValue);
    
    if (newValue.trim() === '') {
      setShowInitialSuggestions(true);
      setSuggestions([]);
    } else if (newValue.length >= 3) {
      setIsLoading(true);
      performSearch(newValue);
    } else {
      setShowInitialSuggestions(true);
      setSuggestions([]);
    }
    
    if (!isOpen) setIsOpen(true);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelectUser = (user) => {
    onChange(user.name);
    setSearchQuery('');
    setIsOpen(false);
  };

  const handleFocus = () => {
    setIsOpen(true);
  };

  const handleClear = () => {
    onChange('');
    setSearchQuery('');
    setShowInitialSuggestions(true);
    setSuggestions([]);
  };

  return (
    <div className="autocomplete-wrapper" ref={wrapperRef}>
      <div className="autocomplete-input-wrapper">
        {icon && <FontAwesomeIcon icon={icon} className="input-icon" />}
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={handleFocus}
          placeholder={placeholder}
          className="autocomplete-input"
        />
        {value && (
          <button 
            className="clear-btn"
            onClick={handleClear}
            type="button"
            title="Clear"
          >
            ×
          </button>
        )}
        <button 
          className="dropdown-toggle"
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          title="Show suggestions"
        >
          <FontAwesomeIcon icon={faChevronDown} />
        </button>
      </div>
      
      {isOpen && (
        <div className="suggestions-dropdown">
          <div className="dropdown-header">
            <FontAwesomeIcon icon={faSearch} />
            <input
              type="text"
              placeholder="Type at least 3 characters to search..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                handleInputChange(e);
              }}
              className="search-input"
              autoFocus
            />
            {isLoading && (
              <FontAwesomeIcon icon={faSpinner} className="loading-spinner" spin />
            )}
          </div>
          
          <div className="suggestions-list">
            {showInitialSuggestions && searchQuery.length < 3 ? (
              <>
                {recentUsers.length > 0 && (
                  <div className="suggestions-section">
                    <div className="section-title">
                      <FontAwesomeIcon icon={faHistory} />
                      <span>Recent Assignees</span>
                    </div>
                    {recentUsers.map((user) => (
                      <div
                        key={user.id}
                        className="suggestion-item"
                        onClick={() => handleSelectUser(user)}
                      >
                        <div className="user-avatar">
                          <FontAwesomeIcon icon={icon || faUser} />
                        </div>
                        <div className="user-info">
                          <div className="user-name">{user.name}</div>
                          <div className="user-details">
                            <span className="user-role">{user.role}</span>
                            <span className="user-email">{user.email}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {commonUsers.length > 0 && (
                  <div className="suggestions-section">
                    <div className="section-title">
                      <FontAwesomeIcon icon={faStar} />
                      <span>Frequently Assigned</span>
                    </div>
                    {commonUsers.map((user) => (
                      <div
                        key={user.id}
                        className="suggestion-item"
                        onClick={() => handleSelectUser(user)}
                      >
                        <div className="user-avatar">
                          <FontAwesomeIcon icon={icon || faUser} />
                        </div>
                        <div className="user-info">
                          <div className="user-name">{user.name}</div>
                          <div className="user-details">
                            <span className="user-role">{user.role}</span>
                            <span className="user-email">{user.email}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : searchQuery.length >= 3 ? (
              <>
                {suggestions.length > 0 ? (
                  <div className="suggestions-section">
                    <div className="section-title">
                      <span>Search Results ({suggestions.length})</span>
                    </div>
                    {suggestions.map((user) => (
                      <div
                        key={user.id}
                        className="suggestion-item"
                        onClick={() => handleSelectUser(user)}
                      >
                        <div className="user-avatar">
                          <FontAwesomeIcon icon={icon || faUser} />
                        </div>
                        <div className="user-info">
                          <div className="user-name">
                            {user.name}
                            {user.name.toLowerCase().includes(searchQuery.toLowerCase()) && (
                              <span className="match-highlight"> - Name Match</span>
                            )}
                          </div>
                          <div className="user-details">
                            <span className="user-role">{user.role}</span>
                            <span className="user-email">{user.email}</span>
                            <span className="user-department">{user.department}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : !isLoading && (
                  <div className="no-results">
                    <FontAwesomeIcon icon={faSearch} />
                    <div className="no-results-text">
                      <p>No users found for "{searchQuery}"</p>
                      <small>Try searching by name, email, role, or department</small>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="search-hint">
                <FontAwesomeIcon icon={faSearch} />
                <div className="hint-text">
                  <p>Start typing to search users</p>
                  <small>Minimum 3 characters required for search</small>
                </div>
              </div>
            )}
          </div>
          
          {suggestions.length > 0 && (
            <div className="dropdown-footer">
              Showing {suggestions.length} of many users
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default AutoCompleteInput;