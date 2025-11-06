// Product Search Component with autocomplete suggestions
import React from 'react';
import { Search, Package } from 'lucide-react';

const ProductSearch = ({ 
  productInput, 
  setProductInput, 
  suggestions, 
  showSuggestions, 
  isSearching, 
  suggestionsRef, 
  selectSuggestion 
}) => {
  return (
    <div className="md:col-span-2 relative" ref={suggestionsRef}>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Produktname oder Produktnummer *
      </label>
      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={productInput}
          onChange={(e) => setProductInput(e.target.value)}
          placeholder="z.B. Samsung Galaxy S23, USB-C Kabel..."
          className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
        />
      </div>
      
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-10 w-full mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
          {suggestions.map((suggestion, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => selectSuggestion(suggestion)}
              className="w-full text-left px-4 py-3 hover:bg-blue-50 transition flex items-center gap-2 border-b last:border-b-0"
            >
              <Package className="w-4 h-4 text-gray-400" />
              <span>{suggestion}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductSearch;

