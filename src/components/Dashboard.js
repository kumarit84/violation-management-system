import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTicketAlt, 
  faUser, 
  faClock, 
  faCheckCircle, 
  faExclamationTriangle, 
  faChartBar,
  faArrowUp,
  faArrowDown,
  faFilter,
  faCalendarAlt,
  faUserCheck,
  faUserClock,
  faListAlt
} from '@fortawesome/free-solid-svg-icons';
import '../styles/Dashboard.css';

function Dashboard({ rulesData, currentUser = "John Doe" }) {
  const [stats, setStats] = useState({
    totalTickets: 0,
    assignedToMe: 0,
    pendingAssignment: 0,
    inProgress: 0,
    completed: 0,
    overdue: 0
  });
  
  const [myTickets, setMyTickets] = useState([]);
  const [pendingTickets, setPendingTickets] = useState([]);
  const [timePeriod, setTimePeriod] = useState('week'); // 'day', 'week', 'month'
  const [selectedReviewer, setSelectedReviewer] = useState('all');

  // Calculate statistics
  useEffect(() => {
    if (!rulesData.length) return;

    const allReviewers = [...new Set(rulesData.map(rule => rule.reviewer))];
    const myTicketsList = rulesData.filter(rule => rule.reviewer === currentUser);
    const pendingTicketsList = rulesData.filter(rule => !rule.reviewer || rule.reviewer === '');
    const inProgressTickets = rulesData.filter(rule => rule.status === 'In Progress');
    const completedTickets = rulesData.filter(rule => rule.status === 'Completed');
    
    // Calculate overdue tickets (more than 7 days old)
    const today = new Date();
    const overdueTickets = rulesData.filter(rule => {
      const createdDate = new Date(rule.dateCreated);
      const diffDays = Math.floor((today - createdDate) / (1000 * 60 * 60 * 24));
      return diffDays > 7 && rule.status !== 'Completed';
    });

    setStats({
      totalTickets: rulesData.length,
      assignedToMe: myTicketsList.length,
      pendingAssignment: pendingTicketsList.length,
      inProgress: inProgressTickets.length,
      completed: completedTickets.length,
      overdue: overdueTickets.length
    });

    setMyTickets(myTicketsList);
    setPendingTickets(pendingTicketsList);
  }, [rulesData, currentUser]);

  // Get tickets by selected reviewer
  const getTicketsByReviewer = () => {
    if (selectedReviewer === 'all') {
      return rulesData;
    } else if (selectedReviewer === 'unassigned') {
      return rulesData.filter(rule => !rule.reviewer || rule.reviewer === '');
    } else {
      return rulesData.filter(rule => rule.reviewer === selectedReviewer);
    }
  };

  // Calculate reviewer performance
  const getReviewerStats = () => {
    const reviewers = {};
    
    rulesData.forEach(rule => {
      const reviewer = rule.reviewer || 'Unassigned';
      if (!reviewers[reviewer]) {
        reviewers[reviewer] = {
          name: reviewer,
          total: 0,
          completed: 0,
          inProgress: 0,
          open: 0,
          overdue: 0
        };
      }
      
      reviewers[reviewer].total++;
      
      if (rule.status === 'Completed') {
        reviewers[reviewer].completed++;
      } else if (rule.status === 'In Progress') {
        reviewers[reviewer].inProgress++;
      } else {
        reviewers[reviewer].open++;
      }
      
      // Calculate if overdue
      const today = new Date();
      const createdDate = new Date(rule.dateCreated);
      const diffDays = Math.floor((today - createdDate) / (1000 * 60 * 60 * 24));
      if (diffDays > 7 && rule.status !== 'Completed') {
        reviewers[reviewer].overdue++;
      }
    });
    
    return Object.values(reviewers).sort((a, b) => b.total - a.total);
  };

  const reviewerStats = getReviewerStats();

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>
          <FontAwesomeIcon icon={faChartBar} style={{ marginRight: '10px' }} />
          Ticket Assignment Dashboard
        </h1>
        <div className="dashboard-controls">
          <div className="time-period-selector">
            <FontAwesomeIcon icon={faCalendarAlt} style={{ marginRight: '8px' }} />
            <select 
              value={timePeriod} 
              onChange={(e) => setTimePeriod(e.target.value)}
              className="period-select"
            >
              <option value="day">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
          <div className="reviewer-filter">
            <FontAwesomeIcon icon={faFilter} style={{ marginRight: '8px' }} />
            <select 
              value={selectedReviewer} 
              onChange={(e) => setSelectedReviewer(e.target.value)}
              className="reviewer-select"
            >
              <option value="all">All Reviewers</option>
              <option value="unassigned">Unassigned</option>
              {[...new Set(rulesData.map(rule => rule.reviewer).filter(Boolean))].map(reviewer => (
                <option key={reviewer} value={reviewer}>{reviewer}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="current-user-info">
        <div className="user-avatar">
          <FontAwesomeIcon icon={faUser} />
        </div>
        <div className="user-details">
          <h3>{currentUser}</h3>
          <p>Violation Management System</p>
        </div>
        <div className="user-stats">
          <div className="user-stat-item">
            <span className="stat-label">Assigned to Me</span>
            <span className="stat-value">{stats.assignedToMe}</span>
          </div>
          <div className="user-stat-item">
            <span className="stat-label">In Progress</span>
            <span className="stat-value">
              {myTickets.filter(t => t.status === 'In Progress').length}
            </span>
          </div>
          <div className="user-stat-item">
            <span className="stat-label">Completed</span>
            <span className="stat-value">
              {myTickets.filter(t => t.status === 'Completed').length}
            </span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card total-tickets">
          <div className="card-icon">
            <FontAwesomeIcon icon={faTicketAlt} />
          </div>
          <div className="card-content">
            <h3>Total Tickets</h3>
            <div className="card-value">{stats.totalTickets}</div>
            <div className="card-trend">
              <FontAwesomeIcon icon={faArrowUp} />
              <span>+12% from last week</span>
            </div>
          </div>
        </div>

        <div className="summary-card pending-assignment">
          <div className="card-icon">
            <FontAwesomeIcon icon={faUserClock} />
          </div>
          <div className="card-content">
            <h3>Pending Assignment</h3>
            <div className="card-value">{stats.pendingAssignment}</div>
            <div className="card-trend">
              <FontAwesomeIcon icon={stats.pendingAssignment > 5 ? faArrowUp : faArrowDown} />
              <span>{stats.pendingAssignment > 5 ? 'Need attention' : 'Good'}</span>
            </div>
          </div>
        </div>

        <div className="summary-card in-progress">
          <div className="card-icon">
            <FontAwesomeIcon icon={faClock} />
          </div>
          <div className="card-content">
            <h3>In Progress</h3>
            <div className="card-value">{stats.inProgress}</div>
            <div className="card-trend">
              <FontAwesomeIcon icon={faArrowUp} />
              <span>Active tickets</span>
            </div>
          </div>
        </div>

        <div className="summary-card completed">
          <div className="card-icon">
            <FontAwesomeIcon icon={faCheckCircle} />
          </div>
          <div className="card-content">
            <h3>Completed</h3>
            <div className="card-value">{stats.completed}</div>
            <div className="card-trend">
              <FontAwesomeIcon icon={faArrowUp} />
              <span>{Math.round((stats.completed / stats.totalTickets) * 100)}% completion rate</span>
            </div>
          </div>
        </div>

        <div className="summary-card overdue">
          <div className="card-icon">
            <FontAwesomeIcon icon={faExclamationTriangle} />
          </div>
          <div className="card-content">
            <h3>Overdue</h3>
            <div className="card-value">{stats.overdue}</div>
            <div className="card-trend warning">
              <FontAwesomeIcon icon={faArrowUp} />
              <span>{stats.overdue > 0 ? 'Needs priority' : 'All good'}</span>
            </div>
          </div>
        </div>

        <div className="summary-card assigned-to-me">
          <div className="card-icon">
            <FontAwesomeIcon icon={faUserCheck} />
          </div>
          <div className="card-content">
            <h3>Assigned to Me</h3>
            <div className="card-value">{stats.assignedToMe}</div>
            <div className="card-trend">
              <span>My workload</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="dashboard-main">
        {/* My Tickets Section */}
        <div className="dashboard-section my-tickets">
          <div className="section-header">
            <h2>
              <FontAwesomeIcon icon={faListAlt} style={{ marginRight: '10px' }} />
              Tickets Assigned to Me
            </h2>
            <span className="section-badge">{myTickets.length} tickets</span>
          </div>
          <div className="tickets-table-container">
            <table className="tickets-table">
              <thead>
                <tr>
                  <th>Rule Name</th>
                  <th>PV Type</th>
                  <th>Violations</th>
                  <th>Status</th>
                  <th>Date Created</th>
                  <th>Progress</th>
                </tr>
              </thead>
              <tbody>
                {myTickets.map((ticket) => (
                  <tr key={ticket.id}>
                    <td className="rule-name">{ticket.ruleName}</td>
                    <td>
                      <span className="pv-badge">{ticket.pvType}</span>
                    </td>
                    <td>
                      <div className="violation-stats">
                        <span className="total-violations">{ticket.violationsCount}</span>
                        <div className="violation-breakdown">
                          <span className="fixed">{ticket.fixedCount} fixed</span>
                          <span className="waved">{ticket.wavedCount} waved</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge status-${ticket.status.toLowerCase().replace(' ', '-')}`}>
                        {ticket.status}
                      </span>
                    </td>
                    <td>{ticket.dateCreated}</td>
                    <td>
                      <div className="progress-container">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill"
                            style={{ width: `${Math.round((ticket.fixedCount / ticket.violationsCount) * 100)}%` }}
                          ></div>
                        </div>
                        <span className="progress-text">
                          {Math.round((ticket.fixedCount / ticket.violationsCount) * 100)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {myTickets.length === 0 && (
              <div className="no-data">
                <FontAwesomeIcon icon={faCheckCircle} size="2x" />
                <p>No tickets assigned to you</p>
              </div>
            )}
          </div>
        </div>

        {/* Pending Assignment Section */}
        <div className="dashboard-section pending-tickets">
          <div className="section-header">
            <h2>
              <FontAwesomeIcon icon={faUserClock} style={{ marginRight: '10px' }} />
              Tickets Pending Assignment
            </h2>
            <span className="section-badge warning">{pendingTickets.length} pending</span>
          </div>
          <div className="pending-tickets-container">
            {pendingTickets.map((ticket) => (
              <div key={ticket.id} className="pending-ticket-card">
                <div className="ticket-header">
                  <h4>{ticket.ruleName}</h4>
                  <span className="pv-type">{ticket.pvType}</span>
                </div>
                <div className="ticket-details">
                  <div className="detail-item">
                    <span className="label">Violations:</span>
                    <span className="value">{ticket.violationsCount}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Created:</span>
                    <span className="value">{ticket.dateCreated}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Created By:</span>
                    <span className="value">{ticket.createdBy}</span>
                  </div>
                </div>
                <div className="ticket-actions">
                  <button className="assign-btn">
                    <FontAwesomeIcon icon={faUserCheck} />
                    Assign to Me
                  </button>
                  <button className="assign-other-btn">
                    <FontAwesomeIcon icon={faUser} />
                    Assign to...
                  </button>
                </div>
              </div>
            ))}
            {pendingTickets.length === 0 && (
              <div className="no-data">
                <FontAwesomeIcon icon={faCheckCircle} size="2x" />
                <p>No pending tickets for assignment</p>
              </div>
            )}
          </div>
        </div>

        {/* Reviewer Performance Section */}
        <div className="dashboard-section reviewer-performance">
          <div className="section-header">
            <h2>
              <FontAwesomeIcon icon={faChartBar} style={{ marginRight: '10px' }} />
              Reviewer Performance
            </h2>
            <span className="section-badge">{reviewerStats.length} reviewers</span>
          </div>
          <div className="reviewers-table-container">
            <table className="reviewers-table">
              <thead>
                <tr>
                  <th>Reviewer</th>
                  <th>Total Tickets</th>
                  <th>Completed</th>
                  <th>In Progress</th>
                  <th>Open</th>
                  <th>Overdue</th>
                  <th>Completion Rate</th>
                </tr>
              </thead>
              <tbody>
                {reviewerStats.map((reviewer) => (
                  <tr key={reviewer.name} className={reviewer.name === currentUser ? 'current-user' : ''}>
                    <td className="reviewer-name">
                      {reviewer.name === 'Unassigned' ? (
                        <span className="unassigned">
                          <FontAwesomeIcon icon={faUserClock} style={{ marginRight: '8px' }} />
                          {reviewer.name}
                        </span>
                      ) : (
                        <span>
                          <FontAwesomeIcon icon={faUser} style={{ marginRight: '8px' }} />
                          {reviewer.name}
                          {reviewer.name === currentUser && (
                            <span className="you-badge">You</span>
                          )}
                        </span>
                      )}
                    </td>
                    <td>{reviewer.total}</td>
                    <td>
                      <span className="completed-count">{reviewer.completed}</span>
                    </td>
                    <td>
                      <span className="in-progress-count">{reviewer.inProgress}</span>
                    </td>
                    <td>
                      <span className="open-count">{reviewer.open}</span>
                    </td>
                    <td>
                      <span className={`overdue-count ${reviewer.overdue > 0 ? 'has-overdue' : ''}`}>
                        {reviewer.overdue > 0 ? (
                          <>
                            <FontAwesomeIcon icon={faExclamationTriangle} style={{ marginRight: '4px' }} />
                            {reviewer.overdue}
                          </>
                        ) : (
                          reviewer.overdue
                        )}
                      </span>
                    </td>
                    <td>
                      <div className="completion-rate">
                        <div className="rate-bar">
                          <div 
                            className="rate-fill"
                            style={{ width: `${Math.round((reviewer.completed / reviewer.total) * 100)}%` }}
                          ></div>
                        </div>
                        <span className="rate-text">
                          {Math.round((reviewer.completed / reviewer.total) * 100)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;