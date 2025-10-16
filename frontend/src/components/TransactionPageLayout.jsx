import React from 'react';
import './transaction-page.css';

/**
 * Transaction Page Layout Component
 * 
 * Provides consistent layout and styling for all transaction pages
 * within the ATM frame with proper alignment and typography.
 */

const TransactionPageLayout = ({ 
  title, 
  children, 
  onSubmit, 
  onCancel, 
  onBack, 
  loading = false, 
  errorMessage = '',
  submitLabel = 'Submit',
  showBackButton = true,
  showCancelButton = true,
  accountInfo = null
}) => {
  return (
    <div className="transaction-page-container">
      {/* Page Header */}
      <div className="transaction-header">
        <h2 className="transaction-title">{title}</h2>
        {accountInfo && (
          <div className="account-info">
            <div className="account-row">
              <span className="account-label">Account Type:</span>
              <span className="account-value">{accountInfo.accountType || 'Savings'}</span>
            </div>
            <div className="account-row">
              <span className="account-label">Balance:</span>
              <span className="account-value balance">₹{accountInfo.balance || '0.00'}</span>
            </div>
          </div>
        )}
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="transaction-error" role="alert">
          {errorMessage}
        </div>
      )}

      {/* Main Content */}
      <div className="transaction-content">
        {children}
      </div>

      {/* Action Buttons */}
      <div className="transaction-actions">
        {showCancelButton && (
          <button 
            className="btn btn-cancel" 
            onClick={onCancel}
            disabled={loading}
          >
            Exit
          </button>
        )}
        
        {showBackButton && (
          <button 
            className="btn btn-back" 
            onClick={onBack}
            disabled={loading}
          >
            Back
          </button>
        )}
        
        <button 
          className="btn btn-submit" 
          onClick={onSubmit}
          disabled={loading}
        >
          {loading ? 'Processing...' : submitLabel}
        </button>
      </div>
    </div>
  );
};

export default TransactionPageLayout;
