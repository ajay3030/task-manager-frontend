import React from 'react';

const Loading = ({ message = 'Loading...', size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className={`loading-spinner ${sizeClasses[size]} border-indigo-600`}></div>
      <p className="mt-2 text-gray-600">{message}</p>
    </div>
  );
};

export default Loading;
