import { PillProps } from '@/interfaces';
import React from 'react';

const Pill: React.FC<PillProps> = ({ label, onClick, selected }) => {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 bg-blue-500 text-white rounded-full text-sm font-semibold transition-all duration-300 m-2 shadow-sm  ${
        selected
          ? 'bg-blue-600 text-white hover:bg-blue-700'
          : 'bg-gray-300 text-gray-900 hover:bg-gray-400'
      }`}
    >
      {label}
    </button>
  );
};

export default Pill;
