import React from 'react';
import { useSession } from '../SessionContext.jsx';
import './atm-frame.css';

/**
 * ATM Frame Component ATM frame that wraps all ATM pages,
 */

const AtmFrame = ({ children, title = "ATM Terminal", showStatus = true }) => {
  const { token } = useSession();
  const isOnline = !!token;
  return (
    <div className="atm-machine">
      {/* ATM Machine Exterior */}
      <div className="atm-exterior">
        {/* Top Panel with Branding */}
        <div className="atm-top-panel">
          <div className="atm-brand">
            <div className="brand-logo">QuickCash</div>
            <div className="brand-subtitle">SECURE TERMINAL</div>
          </div>
          <div className="atm-status">
            {showStatus && (
              <>
                <div className={`status-indicator ${isOnline ? 'online' : 'offline'}`}></div>
                <span className="status-text">{isOnline ? 'ONLINE' : 'OFFLINE'}</span>
              </>
            )}
          </div>
        </div>

        {/* Main Screen Area */}
        <div className="atm-screen-area">
          <div className="atm-screen-bezel">
            <div className="atm-screen-header">
              <div className="screen-title">{title}</div>
              <div className="screen-indicators">
                <div className="indicator wifi"></div>
                <div className="indicator security"></div>
              </div>
            </div>
            
            <div className="atm-screen-content">
              {children}
            </div>
          </div>
        </div>

        {/* Bottom Panel with Instructions */}
        <div className="atm-bottom-panel">
          <div className="atm-instructions">
            <div className="instruction-item">
              <div className="instruction-icon">⚠️</div>
              <span>Please enter your PIN securely</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ambient Lighting Effects */}
      <div className="atm-ambient-light"></div>
    </div>
  );
};

export default AtmFrame;