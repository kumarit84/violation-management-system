import React from 'react';
import '../styles/ChipRulesTable.css';

function ChipRulesTable({ data, onViewTicket }) {
  return (
    <div className="rules-table-container">
      <table className="rules-table">
        <thead>
          <tr>
            <th>Rule Name</th>
            <th>PV Type</th>
            <th>Violations</th>
            <th>Waved</th>
            <th>Fixed</th>
            <th>Ticket</th>
          </tr>
        </thead>
        <tbody>
          {data.map((rule) => (
            <tr key={rule.id}>
              <td>{rule.ruleName}</td>
              <td>{rule.pvType}</td>
              <td>{rule.violationsCount}</td>
              <td>{rule.wavedCount}</td>
              <td>{rule.fixedCount}</td>
              <td>
                <button 
                  className="view-ticket-btn"
                  onClick={() => onViewTicket(rule.id)}
                >
                  View Ticket
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ChipRulesTable;