// components/InteractiveButton.tsx
'use client'; // CRITICAL: This component contains state and event handlers.

import Button from './Button';
import React, { useState } from 'react';

// Using a named export (export function...) for more reliable module resolution 
// when importing via the '@/components' alias in Next.js.
export function InteractiveButton() {
  const [clickCount, setClickCount] = useState(0);

  const handleClick = () => {
    setClickCount(c => c + 1);
    console.log(`Button clicked! Total: ${clickCount + 1}`);
  };

  return (
    <Button variant="primary" onClick={handleClick}>
      Go ({clickCount} Clicks)
    </Button>
  );
}