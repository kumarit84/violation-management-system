import React, { useRef, useEffect, useState, useCallback } from 'react';
import '../styles/ViolationCoordinatesList.css';

function ViolationCoordinatesList({ violations, selectedViolations, onSelect, multiSelect }) {
  const containerRef = useRef(null);
  const [dragSelecting, setDragSelecting] = useState(false);
  const [dragStart, setDragStart] = useState(null);
  const [dragRect, setDragRect] = useState(null);
  const [lastSelectedIndex, setLastSelectedIndex] = useState(null);
  const [showInstructions, setShowInstructions] = useState(true);

  // Handle single click, Ctrl+Click, and Shift+Click
  const handleViolationClick = useCallback((violationId, index, event) => {
    if (multiSelect && event.ctrlKey) {
      // Ctrl+Click: Toggle selection
      onSelect(prev => 
        prev.includes(violationId)
          ? prev.filter(id => id !== violationId)
          : [...prev, violationId]
      );
      setLastSelectedIndex(index);
    } else if (multiSelect && event.shiftKey && lastSelectedIndex !== null) {
      // Shift+Click: Select range
      const start = Math.min(lastSelectedIndex, index);
      const end = Math.max(lastSelectedIndex, index);
      const rangeViolations = violations.slice(start, end + 1).map(v => v.id);
      onSelect(prev => {
        const newSelection = [...prev];
        rangeViolations.forEach(id => {
          if (!newSelection.includes(id)) {
            newSelection.push(id);
          }
        });
        return newSelection;
      });
    } else if (multiSelect) {
      // Regular click in multi-select mode: Add to selection
      onSelect(prev => 
        prev.includes(violationId) ? prev : [...prev, violationId]
      );
      setLastSelectedIndex(index);
    } else {
      // Single selection mode
      onSelect([violationId]);
      setLastSelectedIndex(index);
    }
  }, [multiSelect, onSelect, violations, lastSelectedIndex]);

  // Handle mouse down for drag selection
  const handleMouseDown = (e) => {
    if (multiSelect && e.button === 0) { // Left click for drag selection
      e.preventDefault();
      setDragSelecting(true);
      const rect = containerRef.current.getBoundingClientRect();
      setDragStart({ 
        x: e.clientX - rect.left, 
        y: e.clientY - rect.top 
      });
      setDragRect({ 
        x: e.clientX - rect.left, 
        y: e.clientY - rect.top, 
        width: 0, 
        height: 0 
      });
    }
  };

  // Handle mouse move for drag selection
  const handleMouseMove = (e) => {
    if (!dragSelecting || !dragStart) return;

    const rect = containerRef.current.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    const newRect = {
      x: Math.min(dragStart.x, currentX),
      y: Math.min(dragStart.y, currentY),
      width: Math.abs(currentX - dragStart.x),
      height: Math.abs(currentY - dragStart.y)
    };
    setDragRect(newRect);

    // Select violations within drag rectangle
    const containerElements = containerRef.current.getElementsByClassName('violation-item');
    const selected = [];
    
    Array.from(containerElements).forEach((element, index) => {
      const elementRect = element.getBoundingClientRect();
      const relativeRect = {
        left: elementRect.left - rect.left,
        top: elementRect.top - rect.top,
        right: elementRect.right - rect.left,
        bottom: elementRect.bottom - rect.top
      };
      
      if (newRect.x < relativeRect.right &&
          newRect.x + newRect.width > relativeRect.left &&
          newRect.y < relativeRect.bottom &&
          newRect.y + newRect.height > relativeRect.top) {
        const violationId = element.getAttribute('data-violation-id');
        if (violationId && violations[index]) {
          selected.push(violationId);
        }
      }
    });

    onSelect(Array.from(new Set([...selectedViolations, ...selected])));
  };

  // Handle mouse up to end drag selection
  const handleMouseUp = () => {
    setDragSelecting(false);
    setDragStart(null);
    setDragRect(null);
  };

  // Handle Ctrl+A for select all
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (multiSelect && e.ctrlKey && e.key === 'a') {
        e.preventDefault();
        onSelect(violations.map(v => v.id));
      }
      
      // Hide instructions on any key press
      if (showInstructions) {
        setShowInstructions(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [multiSelect, onSelect, violations, showInstructions]);

  // Hide instructions after 10 seconds
  useEffect(() => {
    if (multiSelect && showInstructions) {
      const timer = setTimeout(() => {
        setShowInstructions(false);
      }, 10000);
      
      return () => clearTimeout(timer);
    }
  }, [multiSelect, showInstructions]);

  // Hide instructions on mouse interaction
  const handleContainerInteraction = () => {
    if (showInstructions) {
      setShowInstructions(false);
    }
  };

  // Reset drag selection when mouse leaves container
  const handleMouseLeave = () => {
    if (dragSelecting) {
      setDragSelecting(false);
      setDragStart(null);
      setDragRect(null);
    }
  };

  // Add global mouse up listener
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (dragSelecting) {
        setDragSelecting(false);
        setDragStart(null);
        setDragRect(null);
      }
    };

    document.addEventListener('mouseup', handleGlobalMouseUp);
    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [dragSelecting]);

  return (
    <div 
      ref={containerRef}
      className="violation-coordinates-list"
      onMouseDown={(e) => {
        handleMouseDown(e);
        handleContainerInteraction();
      }}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onClick={handleContainerInteraction}
    >
      <div className="violations-grid">
        {violations.map((violation, index) => (
          <div
            key={violation.id}
            data-violation-id={violation.id}
            className={`violation-item ${selectedViolations.includes(violation.id) ? 'selected' : ''}`}
            onClick={(e) => {
              handleViolationClick(violation.id, index, e);
              handleContainerInteraction();
            }}
            style={{ cursor: multiSelect ? 'pointer' : 'default' }}
          >
            <div className="coordinate">
              ({violation.coordinates.x}, {violation.coordinates.y})
            </div>
            <div className="violation-info">
              <span 
                className="status"
                data-status={violation.status}
              >
                {violation.status}
              </span>
              {violation.group && (
                <span className="group" title={violation.group}>
                  {violation.group.length > 8 ? `${violation.group.substring(0, 7)}...` : violation.group}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {dragSelecting && dragRect && (
        <div
          className="drag-selection"
          style={{
            left: `${dragRect.x}px`,
            top: `${dragRect.y}px`,
            width: `${dragRect.width}px`,
            height: `${dragRect.height}px`
          }}
        />
      )}

      {/* Selection instructions overlay */}
      {multiSelect && violations.length > 0 && showInstructions && (
        <div className="selection-instructions">
          <div className="instruction-item">
            <kbd>Ctrl</kbd> + <kbd>Click</kbd> to toggle
          </div>
          <div className="instruction-item">
            <kbd>Shift</kbd> + <kbd>Click</kbd> for range
          </div>
          <div className="instruction-item">
            <kbd>Ctrl</kbd> + <kbd>A</kbd> to select all
          </div>
          <div className="instruction-item">
            Drag to select multiple
          </div>
          <div className="instruction-item" style={{ fontSize: '9px', opacity: 0.7, marginTop: '8px' }}>
            (Click anywhere to hide)
          </div>
        </div>
      )}
    </div>
  );
}

export default ViolationCoordinatesList;