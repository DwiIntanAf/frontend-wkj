import React from 'react';

export const LoadingSpinner: React.FC = () => (
  <div className="fixed inset-0 bg-white flex items-center justify-center z-[9999]">
    <div className="flex flex-col items-center">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid mb-4"></div>
      <p className="text-gray-600 text-lg">Loading products...</p>
    </div>
  </div>
);

export const LoadingOverlay: React.FC = () => (
  <div className="fixed inset-0 bg-black bg-opacity-25 flex items-center justify-center z-[9999]">
    <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
  </div>
);