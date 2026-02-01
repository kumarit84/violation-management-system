import React from 'react';
import '../styles/ViolationsTab.css';

function ViolationsTab({ violations, groups }) {
  const getGroupName = (groupId) => {
    const group = groups.find(g => g.id === groupId);
    return group ? group.name : 'Ungrouped';
  };

  return (
    <div className="violations-tab">
      <div className="tab-header">
        <h3>All Violations ({violations.length})</h3>
      </div>
      
      <div className="violations-table-container">
        <table className="violations-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Coordinates</th>
              <th>Group</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {violations.map((violation) => (
              <tr key={violation.id}>
                <td>{violation.id}</td>
                <td className="coordinates">
                  ({violation.coordinates.x}, {violation.coordinates.y})
                </td>
                <td>{getGroupName(violation.group)}</td>
                <td>
                  <span className={`status-badge status-${violation.status.toLowerCase().replace(' ', '-')}`}>
                    {violation.status}
                  </span>
                </td>
                <td>
                  <div className="violation-actions">
                    <button className="view-details-btn">View Details</button>
                    {!violation.group && (
                      <button className="add-to-group-btn">Add to Group</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViolationsTab;