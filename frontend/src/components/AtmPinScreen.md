# ATM PIN Screen Component

A polished, interactive PIN entry screen with sci-fi aesthetics, featuring a 3D bezel, holographic effects, and smooth animations.

## Features

- **3D Bezel Design**: Realistic ATM screen with depth, glow effects, and subtle scanlines
- **Interactive Keypad**: 3×4 grid with tactile feedback, hover effects, and keyboard support
- **Quick Cash Options**: Instant transaction amounts with Jupiter Spaceline typography
- **Success Animation**: Animated checkmark with stroke drawing and scale pop effects
- **Accessibility**: Full keyboard support, ARIA labels, and focus management
- **Responsive Design**: Scales gracefully from desktop to mobile
- **Sound Effects**: Optional Web Audio API click sounds
- **Color Palette**: Deep navy → slate blue → warm sand theme

## Installation

1. Copy `AtmPinScreen.jsx` and `atm-pin.css` to your components directory
2. Ensure the Jupiter Spaceline font is available at `/public/fonts/JupiterSpaceline.woff2`
3. Import and use the component in your application

## Usage

### Basic Usage

```jsx
import AtmPinScreen from './components/AtmPinScreen';

function MyApp() {
  const handlePinSubmit = (pin) => {
    console.log('PIN entered:', pin);
    // Handle PIN verification
  };

  const handleCancel = () => {
    console.log('Cancelled');
    // Handle cancellation
  };

  return (
    <AtmPinScreen
      onSubmit={handlePinSubmit}
      onCancel={handleCancel}
      cardLast4="1234"
      quickCashAmounts={[200, 500, 1000, 2000]}
    />
  );
}
```

### Advanced Usage with State Management

```jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AtmPinScreen from './components/AtmPinScreen';

function PinEntryPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handlePinSubmit = async (pin) => {
    setLoading(true);
    setErrorMessage('');
    
    try {
      const response = await fetch('/api/verify-pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });

      if (response.ok) {
        navigate('/dashboard');
      } else {
        setErrorMessage('Invalid PIN. Please try again.');
      }
    } catch (error) {
      setErrorMessage('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AtmPinScreen
      onSubmit={handlePinSubmit}
      onCancel={() => navigate('/card')}
      loading={loading}
      errorMessage={errorMessage}
      cardLast4="1234"
      quickCashAmounts={[200, 500, 1000, 2000]}
      enableSound={true}
      maxPinLength={4}
      t={{ enterPin: 'Enter your PIN' }}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onSubmit` | `function` | **Required** | Callback function called when PIN is submitted or quick cash is selected |
| `onCancel` | `function` | **Required** | Callback function called when cancel button is pressed |
| `loading` | `boolean` | `false` | Shows loading overlay when true |
| `errorMessage` | `string` | `''` | Error message to display above PIN input |
| `cardLast4` | `string` | `'1234'` | Last 4 digits of card to display |
| `quickCashAmounts` | `array` | `[200, 500, 1000, 2000]` | Array of quick cash amounts |
| `enableSound` | `boolean` | `false` | Enable click sound effects |
| `maxPinLength` | `number` | `4` | Maximum PIN length |
| `t` | `object` | `{ enterPin: 'Enter your PIN' }` | Translation object |

## Keyboard Support

- **Numbers 0-9**: Enter PIN digits
- **Backspace**: Delete last digit
- **Enter**: Submit PIN (when valid length)
- **Escape**: Cancel transaction

## Styling

The component uses CSS variables for theming. Key variables include:

```css
:root {
  --ink-900: #2C3E50;        /* Deep navy */
  --ink-800: #3A668C;        /* Slate blue */
  --ink-700: #7A9BB3;        /* Muted gray-blue */
  --sand-300: #E0D5C7;       /* Warm sand */
  --accentA: #4A90A4;        /* Teal accent */
  --accentB: #6BB6C7;        /* Light teal */
}
```

## Accessibility

- Full keyboard navigation support
- ARIA labels for screen readers
- Focus management with visible focus rings
- High contrast color scheme
- Semantic HTML structure

## Browser Support

- Modern browsers with CSS Grid support
- Web Audio API for sound effects (optional)
- CSS Custom Properties (CSS Variables)

## File Structure

```
components/
├── AtmPinScreen.jsx          # Main component
├── atm-pin.css              # Styles with CSS variables
├── AtmPinScreenExample.jsx  # Basic usage example
└── AtmPinScreenIntegration.jsx # Integration example
```

## Customization

### Colors
Modify the CSS variables in `atm-pin.css` to match your brand colors.

### Typography
The component uses Jupiter Spaceline font for headings. Ensure the font file is available or update the font-family in CSS.

### Animations
All animations are defined in CSS and can be customized or disabled by modifying the keyframes.

### Quick Cash
Remove or modify the `quickCashAmounts` prop to customize quick cash options.

## Integration with Existing Apps

The component is designed to be drop-in compatible with existing React applications. It doesn't require any external dependencies beyond React and standard web APIs.

For integration with existing ATM applications:
1. Replace your current PIN entry component
2. Update API endpoints to match your backend
3. Integrate with your state management system
4. Update routing as needed

## Performance

- Optimized with React.useCallback for event handlers
- CSS animations use GPU acceleration
- Minimal re-renders with proper state management
- Lazy loading of audio context for sound effects

## Troubleshooting

### Font not loading
Ensure the Jupiter Spaceline font file is in `/public/fonts/JupiterSpaceline.woff2` or update the font-family in CSS.

### Sound not working
Check browser console for Web Audio API errors. Sound requires user interaction to initialize audio context.

### Styling issues
Verify CSS variables are defined and Tailwind CSS is properly configured if using Tailwind utilities.

## License

This component is part of the ATM Simulator Application. Use according to your project's license terms.
