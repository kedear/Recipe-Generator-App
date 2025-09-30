
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-8 text-white">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-amber-400"></div>
      <p className="text-lg font-medium">Crafting your recipe...</p>
    </div>
  );
};

export default LoadingSpinner;
