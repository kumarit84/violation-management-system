import React, { useState } from 'react';
import EditGroupModal from './EditGroupModal';
import AutoCompleteInput from './AutoCompleteInput';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUsers, 
  faPlus, 
  faEdit, 
  faTrash, 
  faUserTie,
  faChartLine,
  faExclamationTriangle,
  faCheckCircle,
  faTimesCircle,
  faUserFriends
} from '@fortawesome/free-solid-svg-icons';
import '../styles/TicketGroupTab.css';

function TicketGroupTab({ groups, violations, ruleId }) {
  const [editingGroup, setEditingGroup] = useState(null);
  const [localGroups, setLocalGroups] = useState(groups);

  const handleEditGroup = (group) => {
    setEditingGroup(group);
  };

  const handleDeleteGroup = (groupId) => {
    if (window.confirm('Are you sure you want to delete this group?')) {
      setLocalGroups(localGroups.filter(g => g.id !== groupId));
    }
  };

  const handleSaveGroup = (updatedGroup) => {
    setLocalGroups(prev => 
      prev.map(g => g.id === updatedGroup.id ? updatedGroup : g)
    );
    setEditingGroup(null);
  };

  const handleAddNewGroup = () => {
    const newGroupId = `group-${Date.now()}`;
    const newGroup = {
      id: newGroupId,
      name: `Group ${localGroups.length + 1}`,
      personInCharge: '',
      violationsCount: 0,
      progress: 0,
      violations: []
    };
    setLocalGroups([...localGroups, newGroup]);
    setEditingGroup(newGroup);
  };

  const handlePersonInChargeChange = (groupId, value) => {
    setLocalGroups(prev => 
      prev.map(g => g.id === groupId ? { ...g, personInCharge: value } : g)
    );
  };

  return (
    <div className="ticket-groups-tab">
      <div className="groups-header">
        <h3>
          <FontAwesomeIcon icon={faUsers} />
          Ticket Groups
        </h3>
        <button 
          className="add-group-btn"
          onClick={handleAddNewGroup}
        >
          <FontAwesomeIcon icon={faPlus} />
          Add New Group
        </button>
      </div>

      <div className="groups-list">
        {localGroups.map((group) => (
          <div key={group.id} className="group-card">
            <div className="group-header">
              <h4>
                <FontAwesomeIcon icon={faUserFriends} style={{ marginRight: '8px', color: 'var(--primary-color)' }} />
                {group.name}
              </h4>
              <div className="group-actions">
                <button 
                  className="edit-btn"
                  onClick={() => handleEditGroup(group)}
                  title="Edit group details"
                >
                  <FontAwesomeIcon icon={faEdit} />
                  Edit
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => handleDeleteGroup(group.id)}
                  title="Delete group"
                >
                  <FontAwesomeIcon icon={faTrash} />
                  Delete
                </button>
              </div>
            </div>
            
            <div className="group-details">
              <div className="detail-item">
                <span className="label">
                  <FontAwesomeIcon icon={faUserTie} style={{ marginRight: '6px' }} />
                  Person in Charge
                </span>
                <AutoCompleteInput
                  value={group.personInCharge}
                  onChange={(value) => handlePersonInChargeChange(group.id, value)}
                  placeholder="Assign a person..."
                />
              </div>
              
              <div className="progress-section">
                <div className="progress-header">
                  <span className="progress-text">
                    <FontAwesomeIcon icon={faChartLine} style={{ marginRight: '6px' }} />
                    Group Progress
                  </span>
                  <span className="progress-percentage">
                    {group.progress}%
                    {group.progress === 100 ? (
                      <FontAwesomeIcon icon={faCheckCircle} style={{ marginLeft: '6px', color: 'var(--success-color)' }} />
                    ) : group.progress > 50 ? (
                      <FontAwesomeIcon icon={faChartLine} style={{ marginLeft: '6px', color: 'var(--warning-color)' }} />
                    ) : (
                      <FontAwesomeIcon icon={faTimesCircle} style={{ marginLeft: '6px', color: 'var(--danger-color)' }} />
                    )}
                  </span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${group.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="group-stats">
                <div className="stat-item">
                  <span className="stat-label">
                    <FontAwesomeIcon icon={faExclamationTriangle} style={{ marginRight: '4px' }} />
                    Violations
                  </span>
                  <span className="stat-value">{group.violationsCount}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">
                    <FontAwesomeIcon icon={faCheckCircle} style={{ marginRight: '4px' }} />
                    Fixed
                  </span>
                  <span className="stat-value">
                    {Math.floor(group.violationsCount * group.progress / 100)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {localGroups.length === 0 && (
          <div className="no-groups">
            <FontAwesomeIcon icon={faUsers} size="3x" style={{ color: 'var(--text-tertiary)', marginBottom: '20px' }} />
            <p>No ticket groups created yet. Create your first group to organize violations.</p>
            <button 
              className="add-first-group-btn"
              onClick={handleAddNewGroup}
            >
              <FontAwesomeIcon icon={faPlus} />
              Create Your First Group
            </button>
          </div>
        )}
      </div>

      {editingGroup && (
        <EditGroupModal
          group={editingGroup}
          allViolations={violations}
          ticketGroups={localGroups}
          ruleId={ruleId}
          onClose={() => setEditingGroup(null)}
          onSave={handleSaveGroup}
        />
      )}
    </div>
  );
}

export default TicketGroupTab;