import React, { useState, useEffect } from 'react';
import ViolationCoordinatesList from './ViolationCoordinatesList';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTimes, 
  faSearch, 
  faCheckSquare, 
  faSquare,
  faCheckCircle,
  faArrowRight,
  faArrowLeft,
  faTimesCircle,
  faTrash,
  faSave,
  faBan,
  faMapMarkerAlt,
  faLayerGroup,
  faEdit,
  faList,
  faFolder
} from '@fortawesome/free-solid-svg-icons';
import '../styles/EditGroupModal.css';

function EditGroupModal({ group, allViolations, ruleId, ticketGroups, onClose, onSave }) {
  const [searchRange, setSearchRange] = useState({ x1: '', y1: '', x2: '', y2: '' });
  const [selectedViolations, setSelectedViolations] = useState([]);
  const [groupViolations, setGroupViolations] = useState(
    group.violations.map(vId => allViolations.find(v => v.id === vId)).filter(Boolean)
  );
  const [multiSelectMode, setMultiSelectMode] = useState(true);

  // Get all violations that are already assigned to ANY group (including current group)
  const allGroupViolationIds = ticketGroups.reduce((ids, g) => {
    if (g.id === group.id) return ids;
    return [...ids, ...g.violations];
  }, []);

  // Filter available violations
  const availableViolations = allViolations.filter(v => {
    const isInCurrentGroup = groupViolations.some(gv => gv.id === v.id);
    const isInOtherGroups = allGroupViolationIds.includes(v.id);
    return !isInCurrentGroup && !isInOtherGroups;
  });

  const handleSearch = () => {
    const { x1, y1, x2, y2 } = searchRange;
    if (!x1 || !y1 || !x2 || !y2) return;

    const filtered = availableViolations.filter(v => {
      const { x, y } = v.coordinates;
      return x >= Math.min(x1, x2) && 
             x <= Math.max(x1, x2) && 
             y >= Math.min(y1, y2) && 
             y <= Math.max(y1, y2);
    });

    setSelectedViolations(filtered.map(v => v.id));
  };

  const handleAddSelected = () => {
    const violationsToAdd = allViolations.filter(v => 
      selectedViolations.includes(v.id) && 
      !groupViolations.some(gv => gv.id === v.id)
    );
    setGroupViolations([...groupViolations, ...violationsToAdd]);
    setSelectedViolations([]);
  };

  const handleRemoveFromGroup = (violationId) => {
    setGroupViolations(groupViolations.filter(v => v.id !== violationId));
  };

  const handleRemoveSelectedFromGroup = () => {
    setGroupViolations(groupViolations.filter(v => !selectedViolations.includes(v.id)));
    setSelectedViolations([]);
  };

  const handleSave = () => {
    const updatedGroup = {
      ...group,
      violations: groupViolations.map(v => v.id),
      violationsCount: groupViolations.length
    };
    onSave(updatedGroup);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content edit-group-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>
            <FontAwesomeIcon icon={faEdit} style={{ marginRight: '10px' }} />
            Edit Group: {group.name}
          </h2>
          <button className="close-btn" onClick={onClose}>
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>

        <div className="search-section">
          <h3>
            <FontAwesomeIcon icon={faSearch} style={{ marginRight: '8px' }} />
            Search Violations by Coordinates Range
          </h3>
          <div className="coordinate-inputs">
            <div className="coord-group">
              <label>
                <FontAwesomeIcon icon={faMapMarkerAlt} style={{ marginRight: '6px' }} />
                From:
              </label>
              <div className="coord-inputs-row">
                <input
                  type="number"
                  placeholder="X1"
                  value={searchRange.x1}
                  onChange={(e) => setSearchRange({...searchRange, x1: parseInt(e.target.value) || ''})}
                />
                <span className="coord-separator">,</span>
                <input
                  type="number"
                  placeholder="Y1"
                  value={searchRange.y1}
                  onChange={(e) => setSearchRange({...searchRange, y1: parseInt(e.target.value) || ''})}
                />
              </div>
            </div>
            
            <span className="coord-to-text">
              <FontAwesomeIcon icon={faArrowRight} />
            </span>
            
            <div className="coord-group">
              <label>
                <FontAwesomeIcon icon={faMapMarkerAlt} style={{ marginRight: '6px' }} />
                To:
              </label>
              <div className="coord-inputs-row">
                <input
                  type="number"
                  placeholder="X2"
                  value={searchRange.x2}
                  onChange={(e) => setSearchRange({...searchRange, x2: parseInt(e.target.value) || ''})}
                />
                <span className="coord-separator">,</span>
                <input
                  type="number"
                  placeholder="Y2"
                  value={searchRange.y2}
                  onChange={(e) => setSearchRange({...searchRange, y2: parseInt(e.target.value) || ''})}
                />
              </div>
            </div>
            
            <button className="search-btn" onClick={handleSearch}>
              <FontAwesomeIcon icon={faSearch} style={{ marginRight: '6px' }} />
              Search in Range
            </button>
          </div>
        </div>

        <div className="violations-container">
          <div className="available-violations">
            <div className="section-header">
              <h3>
                <FontAwesomeIcon icon={faList} style={{ marginRight: '8px' }} />
                Available Violations ({availableViolations.length})
              </h3>
              <div className="selection-controls">
                <button 
                  className={`select-mode-btn ${multiSelectMode ? 'active' : ''}`}
                  onClick={() => setMultiSelectMode(!multiSelectMode)}
                  title={multiSelectMode ? "Multi-select enabled" : "Multi-select disabled"}
                >
                  <FontAwesomeIcon icon={multiSelectMode ? faCheckSquare : faSquare} style={{ marginRight: '4px' }} />
                  {multiSelectMode ? 'Multi ON' : 'Multi OFF'}
                </button>
                <button 
                  className="select-all-btn"
                  onClick={() => setSelectedViolations(availableViolations.map(v => v.id))}
                  title="Select all available violations"
                >
                  <FontAwesomeIcon icon={faCheckCircle} style={{ marginRight: '4px' }} />
                  Select All
                </button>
              </div>
            </div>
            
            <div className="violations-content">
              <div className="violations-list-wrapper">
                <ViolationCoordinatesList
                  violations={availableViolations}
                  selectedViolations={selectedViolations}
                  onSelect={setSelectedViolations}
                  multiSelect={multiSelectMode}
                />
              </div>
              
              {selectedViolations.length > 0 && (
                <div className="add-to-group-controls">
                  <span>
                    <FontAwesomeIcon icon={faCheckCircle} style={{ marginRight: '6px' }} />
                    {selectedViolations.length} violations selected
                  </span>
                  <button className="add-selected-btn" onClick={handleAddSelected}>
                    <FontAwesomeIcon icon={faArrowRight} style={{ marginRight: '6px' }} />
                    Add Selected to Group
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="group-violations">
            <div className="section-header">
              <h3>
                <FontAwesomeIcon icon={faFolder} style={{ marginRight: '8px' }} />
                Violations in this Group ({groupViolations.length})
              </h3>
              {selectedViolations.length > 0 && (
                <button 
                  className="remove-selected-btn"
                  onClick={handleRemoveSelectedFromGroup}
                  title="Remove selected violations from group"
                >
                  <FontAwesomeIcon icon={faArrowLeft} style={{ marginRight: '6px' }} />
                  Remove Selected
                </button>
              )}
            </div>
            
            <div className="violations-content">
              <div className="violations-tabs">
                {groupViolations.map((violation) => (
                  <div 
                    key={violation.id}
                    className={`violation-tab ${selectedViolations.includes(violation.id) ? 'selected' : ''}`}
                    onClick={(e) => {
                      if (multiSelectMode && e.ctrlKey) {
                        setSelectedViolations(prev => 
                          prev.includes(violation.id)
                            ? prev.filter(id => id !== violation.id)
                            : [...prev, violation.id]
                        );
                      } else if (multiSelectMode) {
                        setSelectedViolations(prev => 
                          prev.includes(violation.id) ? prev : [violation.id]
                        );
                      } else {
                        setSelectedViolations([violation.id]);
                      }
                    }}
                    title={`(${violation.coordinates.x}, ${violation.coordinates.y}) - ${violation.status}`}
                  >
                    <span>
                      <FontAwesomeIcon icon={faMapMarkerAlt} style={{ marginRight: '6px', fontSize: '10px' }} />
                      ({violation.coordinates.x}, {violation.coordinates.y})
                    </span>
                    <button 
                      className="remove-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveFromGroup(violation.id);
                      }}
                      title="Remove from group"
                    >
                      <FontAwesomeIcon icon={faTimesCircle} />
                    </button>
                  </div>
                ))}
              </div>
              
              {groupViolations.length > 0 && (
                <div className="group-controls">
                  <button 
                    className="clear-all-btn"
                    onClick={() => {
                      if (window.confirm('Are you sure you want to remove all violations from this group?')) {
                        setGroupViolations([]);
                      }
                    }}
                    title="Remove all violations from group"
                  >
                    <FontAwesomeIcon icon={faTrash} style={{ marginRight: '6px' }} />
                    Clear All Violations
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>
            <FontAwesomeIcon icon={faBan} style={{ marginRight: '8px' }} />
            Cancel
          </button>
          <button className="save-btn" onClick={handleSave}>
            <FontAwesomeIcon icon={faSave} style={{ marginRight: '8px' }} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditGroupModal;