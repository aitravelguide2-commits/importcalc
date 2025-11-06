// Price Input Component
import React from 'react';
import { DollarSign, Ship } from 'lucide-react';

const PriceInput = ({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  helperText, 
  Icon, 
  type = 'number' 
}) => {
  const IconComponent = Icon || DollarSign;
  
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <IconComponent className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
        <input
          type={type}
          step="0.01"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
        />
      </div>
      {helperText && (
        <p className="text-xs text-gray-500 mt-1">{helperText}</p>
      )}
    </div>
  );
};

export default PriceInput;

