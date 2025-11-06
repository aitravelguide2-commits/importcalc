// Application configuration and constants
export const CONFIG = {
  // N8N Webhook URL
  N8N_WEBHOOK_URL: 'https://n8n.tripvega.com/webhook/product-analysis',
  
  // API Settings
  API_TIMEOUT: 120000, // 120 seconds (n8n Workflows können länger laufen)
  
  // Debounce delay for search
  SEARCH_DEBOUNCE_MS: 300,
  
  // Minimum search query length
  MIN_SEARCH_LENGTH: 2,
  
  // Maximum suggestions to show
  MAX_SUGGESTIONS: 5,
};

// Platform configurations
export const PLATFORMS = {
  Amazon: { name: 'Amazon', fee: 0.15, description: 'Amazon (15% Gebühr)' },
  eBay: { name: 'eBay', fee: 0.11, description: 'eBay (10-12% Gebühr)' },
  Eigenhandel: { name: 'Eigenhandel', fee: 0, description: 'Eigenhandel (0% Gebühr)' },
};

// Source countries
export const SOURCE_COUNTRIES = [
  { value: 'China', label: 'China' },
  { value: 'Vietnam', label: 'Vietnam' },
  { value: 'Thailand', label: 'Thailand' },
  { value: 'Indien', label: 'Indien' },
];

// Mock product suggestions (can be replaced with real API)
export const MOCK_PRODUCTS = [
  'Samsung Galaxy S23', 'Samsung Galaxy S24', 'Samsung Galaxy A54',
  'iPhone 15 Pro', 'iPhone 14', 'iPhone 13',
  'USB-C Kabel 2m', 'USB-C Ladekabel', 'USB-C Hub',
  'Powerbank 20000mAh', 'Powerbank 10000mAh',
  'LED Streifen 5m', 'LED Lampe E27', 'LED Panel',
  'Bluetooth Kopfhörer', 'Wireless Earbuds', 'Gaming Headset',
  'Smartwatch', 'Fitness Tracker', 'Apple Watch'
];

