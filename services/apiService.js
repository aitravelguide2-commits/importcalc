// API Service for communicating with N8N webhook
import { CONFIG } from '../config/constants';

/**
 * Product Analysis API Service
 * Handles all API communication with the N8N webhook
 */
export class ApiService {
  constructor() {
    this.baseUrl = CONFIG.N8N_WEBHOOK_URL;
  }

  /**
   * Send product analysis request to N8N webhook
   * @param {Object} payload - Product data to analyze
   * @param {string} payload.product_input - Product name or SKU
   * @param {number} [payload.buy_price_input] - Optional buy price
   * @param {number} [payload.shipping_cost] - Optional shipping cost
   * @param {string} payload.platform_type - Sales platform
   * @param {string} payload.source_country - Source country
   * @returns {Promise<Object>} Analysis result
   */
  async analyzeProduct(payload) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), CONFIG.API_TIMEOUT);

      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP-Fehler: ${response.status}`);
      }

      const data = await response.json();

      // Debug-Logging für die API-Antwort
      console.log('N8N Antwort erhalten:', data);

      // Flexiblere Fehlerbehandlung - prüfe verschiedene mögliche Antwortstrukturen
      if (data.success === false || data.error || data.status === 'error') {
        const errorMessage = data.error || data.message || 'Unbekannter Fehler bei der Analyse';
        console.error('N8N Fehler:', errorMessage);
        throw new Error(errorMessage);
      }

      // Rückgabe der Daten auch wenn keine success-Eigenschaft vorhanden ist
      return data;
    } catch (error) {
      if (error.name === 'AbortError') {
        throw new Error('Zeitüberschreitung: Die Anfrage hat zu lange gedauert');
      }
      throw error;
    }
  }

  /**
   * Search for product suggestions
   * @param {string} query - Search query
   * @returns {Promise<string[]>} Array of suggested products
   */
  async searchProducts(query) {
    // This is a placeholder - replace with real API call when available
    // For now, returns mock data
    const { MOCK_PRODUCTS } = await import('../config/constants');
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = MOCK_PRODUCTS.filter(p => 
          p.toLowerCase().includes(query.toLowerCase())
        ).slice(0, CONFIG.MAX_SUGGESTIONS);
        
        resolve(filtered);
      }, 200); // Simulate API delay
    });
  }
}

// Export singleton instance
export const apiService = new ApiService();

