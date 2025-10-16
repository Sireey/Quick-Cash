import React, { useState, useEffect, useCallback } from 'react';
import './atm-pin.css';

/**
 * ATM PIN Screen Component
 * 
 * A polished, interactive PIN entry screen with sci-fi aesthetics,
 * featuring a 3D bezel, holographic effects, and smooth animations.
 * 
 * @example
 * <AtmPinScreen
 *   onSubmit={(pin) => console.log('PIN:', pin)}
 *   onCancel={() => navigate('/dashboard')}
 *   loading={false}
 *   errorMessage=""
 *   cardLast4="1234"
 *   quickCashAmounts={[200, 500, 1000, 2000]}
 *   enableSound={true}
 * />
 */

const AtmPinScreen = ({
  onSubmit,
  onCancel,
  loading = false,
  errorMessage = '',
  cardLast4 = '1234',
  quickCashAmounts = [200, 500, 1000, 2000],
  enableSound = false,
  maxPinLength = 4,
  t = { enterPin: 'Enter your PIN' }
}) => {
  const [pin, setPin] = useState('');
  const [highlightedKey, setHighlightedKey] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sound effect for key presses
  const playClickSound = useCallback(() => {
    if (!enableSound) return;
    
    // Create a simple click sound using Web Audio API
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
    } catch (error) {
      console.warn('Audio not available:', error);
    }
  }, [enableSound]);

  // Handle key press
  const handleKeyPress = useCallback((key) => {
    if (isSubmitting) return;
    
    setHighlightedKey(key);
    playClickSound();
    
    setTimeout(() => setHighlightedKey(null), 150);
    
    if (key === 'C') {
      setPin('');
    } else if (key === '←') {
      setPin(prev => prev.slice(0, -1));
    } else if (key >= '0' && key <= '9') {
      if (pin.length < maxPinLength) {
        setPin(prev => prev + key);
      }
    }
  }, [pin.length, maxPinLength, isSubmitting, playClickSound]);

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (isSubmitting) return;
      
      const key = event.key;
      
      if (key === 'Enter' && pin.length >= maxPinLength) {
        handleSubmit();
      } else if (key === 'Escape') {
        onCancel();
      } else if (key === 'Backspace') {
        handleKeyPress('←');
      } else if (key >= '0' && key <= '9') {
        handleKeyPress(key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pin.length, maxPinLength, isSubmitting, handleKeyPress, onCancel]);

  // Handle PIN submission
  const handleSubmit = async () => {
    if (pin.length < maxPinLength || isSubmitting) return;
    
    setIsSubmitting(true);
    
    try {
      await onSubmit(pin);
      setShowSuccess(true);
    } catch (error) {
      console.error('PIN submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Quick Cash
  const handleQuickCash = async (amount) => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    
    try {
      await onSubmit(amount);
      setShowSuccess(true);
    } catch (error) {
      console.error('Quick cash error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success overlay close handler
  const handleSuccessClose = () => {
    setShowSuccess(false);
    setPin('');
    setIsSubmitting(false);
  };

  // Keypad component
  const Keypad = () => (
    <div className="keypad">
      {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((key) => (
        <button
          key={key}
          className={`key ${highlightedKey === key ? 'highlighted' : ''}`}
          onClick={() => handleKeyPress(key)}
          aria-label={`Number ${key}`}
          disabled={isSubmitting}
        >
          {key}
        </button>
      ))}
      
      <button
        className={`key ${highlightedKey === 'C' ? 'highlighted' : ''}`}
        onClick={() => handleKeyPress('C')}
        aria-label="Clear"
        disabled={isSubmitting}
      >
        C
      </button>
      
      <button
        className={`key ${highlightedKey === '0' ? 'highlighted' : ''}`}
        onClick={() => handleKeyPress('0')}
        aria-label="Number 0"
        disabled={isSubmitting}
      >
        0
      </button>
      
      <button
        className={`key ${highlightedKey === '←' ? 'highlighted' : ''}`}
        onClick={() => handleKeyPress('←')}
        aria-label="Backspace"
        disabled={isSubmitting}
      >
        ←
      </button>
    </div>
  );

  return (
    <div className="atm-pin-screen">
          {/* Quick Cash Label - Only visible when amounts provided */}
          {quickCashAmounts.length > 0 && (
            <div className="quick-cash-label">Quick Cash</div>
          )}
          
          {/* Main Title */}
          <h1 className="atm-title">{t.enterPin}</h1>
          
          {/* Subtitle and Card Display */}
          <div className="atm-subtitle">Please enter your PIN to continue</div>
          <div className="card-display">•••• {cardLast4}</div>
          
          {/* Error Message */}
          {errorMessage && (
            <div className="error-message" role="alert">
              {errorMessage}
            </div>
          )}
          
          {/* PIN Display */}
          <div className="pin-display" aria-label={`PIN: ${pin.replace(/./g, '•')}`}>
            {pin.split('').map((_, index) => (
              <span key={index} className="pin-dot" />
            ))}
            {pin.length < maxPinLength && (
              <span className="pin-dot" style={{ opacity: 0.3 }} />
            )}
          </div>
          
          {/* Quick Cash Options */}
          {quickCashAmounts.length > 0 && (
            <div className="quick-cash-container">
              {quickCashAmounts.map((amount) => (
                <button
                  key={amount}
                  className="quick-cash-item"
                  onClick={() => handleQuickCash(amount)}
                  disabled={isSubmitting}
                  aria-label={`Quick cash ₹${amount}`}
                >
                  ₹{amount}
                </button>
              ))}
            </div>
          )}
          
          {/* Keypad */}
          <Keypad />
          
          {/* Action Buttons */}
          <div className="action-buttons">
            <button
              className="btn neutral-btn"
              onClick={() => setPin('')}
              disabled={isSubmitting || pin.length === 0}
              aria-label="Clear PIN"
            >
              Clear
            </button>
            
            <button
              className="btn neutral-btn"
              onClick={onCancel}
              disabled={isSubmitting}
              aria-label="Cancel transaction"
            >
              Cancel
            </button>
            
            <button
              className="btn holo-btn"
              onClick={handleSubmit}
              disabled={isSubmitting || pin.length < maxPinLength}
              aria-label="Submit PIN"
            >
              Enter
            </button>
          </div>
          
          {/* Loading Overlay */}
          {(loading || isSubmitting) && (
            <div className="loading-overlay">
              <div className="loading-spinner" />
            </div>
          )}
          
          {/* Success Overlay */}
          {showSuccess && (
            <div className="success-overlay">
              <svg
                className="success-check"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="var(--ok)"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray="283"
                  strokeDashoffset="0"
                  style={{ animation: 'checkDraw 1s ease-out 0.5s both' }}
                />
                <path
                  d="M25 50L40 65L75 30"
                  stroke="var(--ok)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="60"
                  strokeDashoffset="60"
                  style={{ animation: 'checkDraw 1s ease-out 1s both' }}
                />
              </svg>
              
              <h2 className="success-title">Transaction Successful</h2>
              <p className="success-details">
                Your transaction has been processed successfully.
              </p>
              
              <button
                className="btn holo-btn"
                onClick={handleSuccessClose}
                aria-label="Close success message"
              >
                Done
              </button>
            </div>
          )}
    </div>
  );
};

// Export both default and named exports
export default AtmPinScreen;
export { AtmPinScreen };
