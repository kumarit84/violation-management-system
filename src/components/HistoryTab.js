import React from 'react';
import '../styles/HistoryTab.css';

const HistoryTab = ({ history }) => {
  return (
    <div className="history-tab">
      <div className="tab-header">
        <h3>Ticket History</h3>
      </div>
      
      <div className="timeline">
        {history.map((entry, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <div className="timeline-header">
                <span className="action">{entry.action}</span>
                <span className="date">{entry.date}</span>
              </div>
              <div className="timeline-body">
                <span className="user">By: {entry.user}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryTab;