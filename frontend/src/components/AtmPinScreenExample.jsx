import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AtmPinScreen from './AtmPinScreen';

/**
 * Example usage of AtmPinScreen component
 * 
 * This demonstrates how to integrate the ATM PIN screen into your application
 * with proper state management and navigation.
 */

const AtmPinScreenExample = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Mock transaction data
  const cardLast4 = '1234';
  const quickCashAmounts = [200, 500, 1000, 2000, 5000];

  // Translation object (you can integrate with your i18n system)
  const t = {
    enterPin: 'Enter your PIN'
  };

  // Handle PIN submission
  const handlePinSubmit = async (pin) => {
    setLoading(true);
    setErrorMessage('');
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock PIN validation
      if (pin === '1234') {
        console.log('PIN submitted:', pin);
        // Navigate to dashboard or next step
        navigate('/dashboard');
      } else {
        setErrorMessage('Invalid PIN. Please try again.');
        throw new Error('Invalid PIN');
      }
    } catch (error) {
      console.error('PIN submission error:', error);
      // Error message is already set above
    } finally {
      setLoading(false);
    }
  };

  // Handle Quick Cash submission
  const handleQuickCashSubmit = async (amount) => {
    setLoading(true);
    setErrorMessage('');
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Quick cash amount:', amount);
      // Navigate to transaction confirmation or dashboard
      navigate('/dashboard', { 
        state: { 
          transactionType: 'quickCash', 
          amount: amount 
        } 
      });
    } catch (error) {
      console.error('Quick cash error:', error);
      setErrorMessage('Transaction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle cancel
  const handleCancel = () => {
    console.log('Transaction cancelled');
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
      enableSound={true}
      maxPinLength={4}
      t={t}
    />
  );
};

export default AtmPinScreenExample;

/**
 * USAGE INSTRUCTIONS:
 * 
 * 1. Import the component:
 *    import AtmPinScreen from './components/AtmPinScreen';
 * 
 * 2. Use in your JSX:
 *    <AtmPinScreen
 *      onSubmit={(pin) => handlePinSubmission(pin)}
 *      onCancel={() => navigate('/previous-page')}
 *      loading={isLoading}
 *      errorMessage={errorMsg}
 *      cardLast4="1234"
 *      quickCashAmounts={[200, 500, 1000, 2000]}
 *      enableSound={true}
 *      maxPinLength={4}
 *      t={{ enterPin: 'Enter your PIN' }}
 *    />
 * 
 * 3. Required props:
 *    - onSubmit: Function to handle PIN submission
 *    - onCancel: Function to handle cancel action
 * 
 * 4. Optional props:
 *    - loading: Boolean for loading state
 *    - errorMessage: String for error display
 *    - cardLast4: String for card display (default: '1234')
 *    - quickCashAmounts: Array of numbers for quick cash options
 *    - enableSound: Boolean for sound effects (default: false)
 *    - maxPinLength: Number for PIN length (default: 4)
 *    - t: Translation object with enterPin key
 * 
 * 5. Integration with routing:
 *    The component works with React Router. Use useNavigate() to handle
 *    navigation after successful PIN entry or cancellation.
 * 
 * 6. State management:
 *    The component manages its own internal state for PIN entry and
 *    success overlay. Parent components only need to handle the
 *    submission callbacks.
 */
