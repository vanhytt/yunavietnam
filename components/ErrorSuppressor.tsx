'use client';

import { useEffect } from 'react';

export default function ErrorSuppressor() {
  useEffect(() => {
    // Suppress errors from browser extensions
    const handleError = (event: ErrorEvent) => {
      const target = event.target as HTMLScriptElement;
      const filename = event.filename || (target?.src) || '';
      const message = event.message || '';
      
      // Check if error is from chrome extension or contains M_ID
      if (
        filename.startsWith('chrome-extension://') ||
        filename.includes('chrome-extension') ||
        message.includes('M_ID') ||
        message.includes('chrome-extension')
      ) {
        event.stopImmediatePropagation();
        event.preventDefault();
        return true;
      }
    };

    // Suppress unhandled promise rejections from extensions
    const handleRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason?.message || event.reason || '';
      
      if (
        typeof reason === 'string' &&
        (reason.includes('chrome-extension') || reason.includes('M_ID'))
      ) {
        event.stopImmediatePropagation();
        event.preventDefault();
        return true;
      }
    };

    // Add listeners with capture phase to intercept before Next.js
    window.addEventListener('error', handleError, true);
    window.addEventListener('unhandledrejection', handleRejection, true);

    return () => {
      window.removeEventListener('error', handleError, true);
      window.removeEventListener('unhandledrejection', handleRejection, true);
    };
  }, []);

  return null;
}
