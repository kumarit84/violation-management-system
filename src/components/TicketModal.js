import React, { useState } from 'react';
import TicketGroupTab from './TicketGroupTab';
import ViolationsTab from './ViolationsTab';
import HistoryTab from './HistoryTab';
import AutoCompleteInput from './AutoCompleteInput';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTicketAlt, 
  faTimes, 
  faUsers, 
  faExclamationTriangle, 
  faHistory,
  faUser,
  faCalendarAlt,
  faUserEdit,
  faTag
} from '@fortawesome/free-solid-svg-icons';
import '../styles/TicketModal.css';

function TicketModal({ ticket, onClose, onSaveReviewer, onSaveStatus }) {
  const [activeTab, setActiveTab] = useState('groups');
  const [reviewer, setReviewer] = useState(ticket.reviewer);
  const [status, setStatus] = useState(ticket.status);
  const [createdBy, setCreatedBy] = useState(ticket.createdBy);

  const handleSave = () => {
    onSaveReviewer(reviewer);
    onSaveStatus(status);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content ticket-modal" onClick={e => e.stopPropagation()}>
        <div className="ticket-header">
          <h2>
            <FontAwesomeIcon icon={faTicketAlt} />
            View Tickets - {ticket.ruleName}
          </h2>
          <button className="close-btn" onClick={onClose}>
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>

        <div className="ticket-info">
          <div className="info-grid">
            <div className="info-item">
              <label>
                <FontAwesomeIcon icon={faUserEdit} />
                Reviewer
              </label>
              <AutoCompleteInput
                value={reviewer}
                onChange={(value) => {
                  setReviewer(value);
                  onSaveReviewer(value);
                }}
                placeholder="Type to search reviewer (min 3 chars)..."
                icon={faUserEdit}
              />
              <div className="input-help-text">
                Search by name, email, or role
              </div>
            </div>
            <div className="info-item">
              <label>
                <FontAwesomeIcon icon={faTag} />
                Status
              </label>
              <div className="status-select-wrapper">
                <FontAwesomeIcon icon={faTag} className="select-icon" />
                <select
                  value={status}
                  onChange={(e) => {
                    setStatus(e.target.value);
                    onSaveStatus(e.target.value);
                  }}
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </div>
            <div className="info-item">
              <label>
                <FontAwesomeIcon icon={faUser} />
                Created By
              </label>
              <AutoCompleteInput
                value={createdBy}
                onChange={setCreatedBy}
                placeholder="Type to search creator (min 3 chars)..."
                icon={faUser}
              />
              <div className="input-help-text">
                Search by name, email, or role
              </div>
            </div>
            <div className="info-item">
              <label>
                <FontAwesomeIcon icon={faCalendarAlt} />
                Date Created
              </label>
              <span className="date-value">
                <FontAwesomeIcon icon={faCalendarAlt} />
                {ticket.dateCreated}
              </span>
            </div>
          </div>
        </div>

        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'groups' ? 'active' : ''}`}
            onClick={() => setActiveTab('groups')}
          >
            <FontAwesomeIcon icon={faUsers} />
            Ticket Groups
          </button>
          <button
            className={`tab-btn ${activeTab === 'violations' ? 'active' : ''}`}
            onClick={() => setActiveTab('violations')}
          >
            <FontAwesomeIcon icon={faExclamationTriangle} />
            All Violations
          </button>
          <button
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <FontAwesomeIcon icon={faHistory} />
            History
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'groups' && (
            <TicketGroupTab 
              groups={ticket.ticketGroups} 
              violations={ticket.violations}
              ruleId={ticket.id}
            />
          )}
          {activeTab === 'violations' && (
            <ViolationsTab 
              violations={ticket.violations}
              groups={ticket.ticketGroups}
            />
          )}
          {activeTab === 'history' && (
            <HistoryTab history={ticket.history} />
          )}
        </div>
      </div>
    </div>
  );
}

export default TicketModal;