import React, { useState, useEffect } from 'react';
import '../styles/async-processing-indicator.css';

const AsyncProcessingIndicator = ({
  isProcessing = false,
  progress = 0,
  status = 'processing', // 'processing', 'success', 'error', 'idle'
  message = 'Processing...',
  onRetry = null,
}) => {
  const [displayStatus, setDisplayStatus] = useState(status);

  useEffect(() => {
    setDisplayStatus(status);
  }, [status]);

  const getStatusIcon = () => {
    switch (displayStatus) {
      case 'success':
        return (
          <svg className="status-icon success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
      case 'error':
        return (
          <svg className="status-icon error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        );
      case 'processing':
      default:
        return <div className="processing-spinner"></div>;
    }
  };

  return (
    <div className="async-indicator-container">
      <div className={`async-indicator ${displayStatus}`}>
        <div className="indicator-content">
          <div className="status-section">
            {getStatusIcon()}
            <div className="indicator-text">
              <p className="indicator-message">{message}</p>
            </div>
          </div>

          {displayStatus === 'processing' && progress > 0 && (
            <div className="progress-section">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }}></div>
              </div>
              <span className="progress-percentage">{progress}%</span>
            </div>
          )}

          {displayStatus === 'error' && onRetry && (
            <button className="retry-button" onClick={onRetry}>
              Retry
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AsyncProcessingIndicator;
