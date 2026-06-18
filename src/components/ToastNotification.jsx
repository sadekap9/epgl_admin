import React from 'react';

export default function ToastNotification({ message }) {
  if (!message) return null;
  return (
    <div className="toast-notification">
      <div className="toast-icon">⚡</div>
      {message}
    </div>
  );
}
