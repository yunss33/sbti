import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total, className = '' }) => {
  const percentage = ((current + 1) / total) * 100;
  
  return (
    <div className={`w-full bg-gray-700 bg-opacity-50 rounded-full h-2.5 ${className}`}>
      <div 
        className="bg-gradient-to-r from-purple-600 to-yellow-400 h-2.5 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${percentage}%` }}
      />
      <div className="text-xs text-gray-300 mt-1 text-right">
        {current + 1} / {total}
      </div>
    </div>
  );
};

export default ProgressBar;