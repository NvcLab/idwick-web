import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './i18n';
import { App } from './App';
import './index.css';

declare global {
  interface Window {
    trustedTypes?: {
      createPolicy: (
        name: string,
        rules: {
          createHTML?: (input: string) => string;
          createScript?: (input: string) => string;
          createScriptURL?: (input: string) => string;
        },
      ) => unknown;
    };
  }
}

if (typeof window !== 'undefined' && window.trustedTypes?.createPolicy) {
  try {
    window.trustedTypes.createPolicy('default', {
      createHTML: (input: string) => input,
      createScript: (input: string) => input,
      createScriptURL: (input: string) => {
        const parsed = new URL(input, window.location.origin);
        if (
          parsed.origin === window.location.origin ||
          parsed.origin === 'https://static.cloudflareinsights.com'
        ) {
          return input;
        }
        throw new TypeError(`Blocked untrusted script URL: ${input}`);
      },
    });
  } catch {
    // Default policy already exists
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
