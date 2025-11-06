import React, { useState } from "react";
import { Package, TrendingUp, Loader2, Euro, Ship } from "lucide-react";
import { useProductSearch } from "./hooks/useProductSearch";
import { apiService } from "./services/apiService";
import { PLATFORMS, SOURCE_COUNTRIES } from "./config/constants";
import ProductSearch from "./components/ProductSearch";
import PriceInput from "./components/PriceInput";
import AnalysisResult from "./components/AnalysisResult";
import ErrorDisplay from "./components/ErrorDisplay";

const ImportCalculator = () => {
  const [buyPrice, setBuyPrice] = useState("");
  const [shippingCost, setShippingCost] = useState("");
  const [platform, setPlatform] = useState("Amazon");
  const [sourceCountry, setSourceCountry] = useState("China");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Use custom hook for product search
  const {
    productInput,
    setProductInput,
    suggestions,
    showSuggestions,
    suggestionsRef,
    selectSuggestion,
  } = useProductSearch();

  const handleSubmit = async () => {
    if (!productInput.trim()) {
      setError("Bitte gib einen Produktnamen ein");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = {
        product_input: productInput.trim(),
        ...(buyPrice && { buy_price_input: parseFloat(buyPrice) }),
        ...(shippingCost && { shipping_cost: parseFloat(shippingCost) }),
        platform_type: platform,
        source_country: sourceCountry,
      };

      const data = await apiService.analyzeProduct(payload);
      setResult(data);
    } catch (err) {
      // Detaillierte Fehlerbehandlung
      let errorMessage = 'Unbekannter Fehler bei der Analyse';
      
      if (err.message) {
        errorMessage = err.message;
      } else if (err.response) {
        errorMessage = `Server-Fehler: ${err.response.status} - ${err.response.statusText}`;
      } else if (err.request) {
        errorMessage = 'Keine Antwort vom Server erhalten';
      }
      
      console.error('Detaillierte Fehlerinformationen:', {
        message: err.message,
        response: err.response,
        request: err.request,
        stack: err.stack
      });
      
      setError(`Fehler bei der Verbindung: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto p-6">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Package className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">
              Import-Kalkulator
            </h1>
          </div>
          <p className="text-gray-600">
            Analysiere Produkte für den Import aus Asien
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-6">
            <ProductSearch
              productInput={productInput}
              setProductInput={setProductInput}
              suggestions={suggestions}
              showSuggestions={showSuggestions}
              isSearching={false}
              suggestionsRef={suggestionsRef}
              selectSuggestion={selectSuggestion}
            />

            <PriceInput
              label="Einkaufspreis (€)"
              value={buyPrice}
              onChange={(e) => setBuyPrice(e.target.value)}
              placeholder="z.B. 25.50"
              helperText="Leer lassen für automatische Schätzung"
              Icon={Euro}
            />

            <PriceInput
              label="Versandkosten (€)"
              value={shippingCost}
              onChange={(e) => setShippingCost(e.target.value)}
              placeholder="z.B. 7.50"
              helperText="Leer lassen für automatische Berechnung"
              Icon={Ship}
            />

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Verkaufsplattform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
              >
                {Object.values(PLATFORMS).map((plat) => (
                  <option key={plat.name} value={plat.name}>
                    {plat.description}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Herkunftsland
              </label>
              <select
                value={sourceCountry}
                onChange={(e) => setSourceCountry(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
              >
                {SOURCE_COUNTRIES.map((country) => (
                  <option key={country.value} value={country.value}>
                    {country.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Wird analysiert...
              </>
            ) : (
              <>
                <TrendingUp className="w-5 h-5" />
                Produkt analysieren
              </>
            )}
          </button>
        </div>

        <ErrorDisplay error={error} />
        <AnalysisResult result={result} />
      </div>
    </div>
  );
};

export default ImportCalculator;
