// Custom hook for product search with debouncing
import { useState, useEffect, useRef } from 'react';
import { CONFIG } from '../config/constants';
import { apiService } from '../services/apiService';

/**
 * Custom hook for product search with debouncing
 * @returns {Object} Search functionality
 */
export const useProductSearch = () => {
  const [productInput, setProductInput] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const suggestionsRef = useRef(null);
  const searchTimerRef = useRef(null);

  // Handle search input with debouncing
  useEffect(() => {
    if (productInput.length < CONFIG.MIN_SEARCH_LENGTH) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    setIsSearching(true);

    // Clear previous timer
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
    }

    // Set new timer for debouncing
    searchTimerRef.current = setTimeout(async () => {
      try {
        const results = await apiService.searchProducts(productInput);
        setSuggestions(results);
        setShowSuggestions(results.length > 0);
      } catch (err) {
        console.error('Fehler bei Produktsuche:', err);
        setSuggestions([]);
        setShowSuggestions(false);
      } finally {
        setIsSearching(false);
      }
    }, CONFIG.SEARCH_DEBOUNCE_MS);

    // Cleanup
    return () => {
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current);
      }
    };
  }, [productInput]);

  // Handle click outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectSuggestion = (suggestion) => {
    setProductInput(suggestion);
    setShowSuggestions(false);
  };

  return {
    productInput,
    setProductInput,
    suggestions,
    showSuggestions,
    isSearching,
    suggestionsRef,
    selectSuggestion,
  };
};

