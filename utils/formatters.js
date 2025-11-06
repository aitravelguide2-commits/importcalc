// Utility functions for formatting data

/**
 * Format currency to Euro
 * @param {number} amount - Amount to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, decimals = 2) => {
  if (typeof amount !== 'number' || isNaN(amount)) {
    return '0,00 €';
  }
  return `${amount.toFixed(decimals).replace('.', ',')} €`;
};

/**
 * Format percentage
 * @param {number} percentage - Percentage value (0-100)
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted percentage string
 */
export const formatPercentage = (percentage, decimals = 2) => {
  if (typeof percentage !== 'number' || isNaN(percentage)) {
    return '0%';
  }
  return `${percentage.toFixed(decimals)}%`;
};

/**
 * Format number with thousands separator
 * @param {number} number - Number to format
 * @returns {string} Formatted number string
 */
export const formatNumber = (number) => {
  if (typeof number !== 'number' || isNaN(number)) {
    return '0';
  }
  return number.toLocaleString('de-DE');
};

/**
 * Get rating color classes based on emoji
 * @param {string} emoji - Rating emoji
 * @returns {string} Tailwind CSS classes
 */
export const getRatingColor = (emoji) => {
  const colorMap = {
    '💎': 'text-green-600 bg-green-50',
    '✅': 'text-blue-600 bg-blue-50',
    '⚠️': 'text-yellow-600 bg-yellow-50',
    '❌': 'text-red-600 bg-red-50',
  };
  return colorMap[emoji] || 'text-gray-600 bg-gray-50';
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} Is valid email
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate price input
 * @param {string} priceString - Price string to validate
 * @returns {Object} Validation result
 */
export const validatePrice = (priceString) => {
  const price = parseFloat(priceString);
  return {
    isValid: !isNaN(price) && price >= 0,
    value: price
  };
};

