import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AtmPinScreen from './AtmPinScreen';

/**
 * Integration example for existing ATM application
 * 
 * This shows how to replace the existing Pin.jsx component
 * with the new AtmPinScreen component.
 */

const AtmPinScreenIntegration = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Get card info from session/context (adapt to your app's state management)
  const cardLast4 = '1234'; // Replace with actual card data
  const quickCashAmounts = [200, 500, 1000, 2000]; // Configure as needed

  // Translation object (integrate with your existing i18n system)
  const t = {
    enterPin: 'Enter your PIN'
  };

  // Handle PIN submission
  const handlePinSubmit = async (pin) => {
    setLoading(true);
    setErrorMessage('');
    
    try {
      // Replace with your actual API call
      const response = await fetch('/api/verify-pin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ pin }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('PIN verified successfully');
        
        // Navigate to dashboard or next step
        navigate('/dashboard');
      } else {
        setErrorMessage('Invalid PIN. Please try again.');
      }
    } catch (error) {
      console.error('PIN verification error:', error);
      setErrorMessage('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Quick Cash (optional feature)
  const handleQuickCashSubmit = async (amount) => {
    setLoading(true);
    setErrorMessage('');
    
    try {
      // Handle quick cash transaction
      const response = await fetch('/api/quick-cash', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount }),
      });

      if (response.ok) {
        console.log('Quick cash transaction completed:', amount);
        navigate('/dashboard', { 
          state: { 
            transactionType: 'quickCash', 
            amount: amount 
          } 
        });
      } else {
        setErrorMessage('Quick cash transaction failed. Please try again.');
      }
    } catch (error) {
      console.error('Quick cash error:', error);
      setErrorMessage('Transaction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle cancel - go back to card entry
  const handleCancel = () => {
    console.log('PIN entry cancelled');
    navigate('/card');
  };

  return (
    <AtmPinScreen
      onSubmit={handlePinSubmit}
      onCancel={handleCancel}
      loading={loading}
      errorMessage={errorMessage}
      cardLast4={cardLast4}
      quickCashAmounts={quickCashAmounts}
      enableSound={false} // Set to true if you want sound effects
      maxPinLength={4}
      t={t}
    />
  );
};

export default AtmPinScreenIntegration;

/**
 * TO REPLACE EXISTING PIN COMPONENT:
 * 
 * 1. Backup your existing Pin.jsx file
 * 2. Replace the content with this integration example
 * 3. Update your API endpoints to match your backend
 * 4. Integrate with your existing state management (Redux, Context, etc.)
 * 5. Update routing if needed
 * 
 * The component is fully self-contained and doesn't require
 * any changes to your existing app structure.
 */
