import React from 'react';

interface NotificationProps {
  type: 'success' | 'error';
  message: string;
}

export const Notification: React.FC<NotificationProps> = ({ type, message }) => {
  const commonClasses = "fixed top-4 right-4 z-50 px-4 py-3 rounded relative";
  
  if (type === 'success') {
    return (
      <div className={`${commonClasses} bg-green-100 border border-green-400 text-green-700`}>
        <strong className="font-bold">Success! </strong>
        <span className="block sm:inline">{message}</span>
      </div>
    );
  }

  return (
    <div className={`${commonClasses} bg-red-100 border border-red-400 text-red-700`}>
      <strong className="font-bold">Error! </strong>
      <span className="block sm:inline">{message}</span>
    </div>
  );
};
