import React from 'react';
import type { AppProps } from 'next/app';
// IMPORTANT: This imports your global Tailwind styles and ensures they are applied
import '@/globals.css'; 

/**
 * Custom App component for Next.js Pages Router.
 * This component is responsible for initializing pages. 
 * It ensures that global styles and necessary wrappers are applied to every page in your application.
 * * @param Component The page component currently being rendered (e.g., FeaturesPage from pages/index.tsx)
 * @param pageProps The initial props for the page component.
 */
export default function CustomApp({ Component, pageProps }: AppProps) {
  // In a Pages Router app, this is where you would wrap your application 
  // with things like state management providers, theme providers, or authentication contexts.

  return (
    // We render the current page component with its props
    <Component {...pageProps} />
  );
}
