// Analysis Result Display Component
import React from 'react';
import { TrendingUp, DollarSign, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { getRatingColor } from '../utils/formatters';

// Hilfsfunktion für Währungsformatierung (Euro)
const formatEuro = (val) => {
  const num = typeof val === 'number' ? val : (val !== undefined && val !== null ? Number(val) : null);
  return num !== null && !Number.isNaN(num) ? `${num.toFixed(2)} €` : '—';
};

const AnalysisResult = ({ result }) => {
  if (!result) return null;

  const calc = result.cost_calculation || {};
  const ratingEmoji = result.evaluation?.rating_emoji || '🙂';
  const ratingText = result.evaluation?.rating || 'Bewertung nicht verfügbar';
  const productName = result.product_analysis?.product_name || 'Produktname nicht verfügbar';
  const marginPercent = calc.margin_percent !== undefined ? calc.margin_percent : null;
  const targetSellingPrice = calc.target_selling_price !== undefined ? calc.target_selling_price : null;
  const totalCost = calc.total_cost ?? calc.total_cost_incl_fee ?? calc.total_cost_excl_fee;

  return (
    <div className="space-y-6">
      {/* Rating Card */}
      <div className={`${getRatingColor(ratingEmoji)} rounded-2xl p-6 border-2`}>
        <div className="flex items-center gap-4">
          <div className="text-6xl">{ratingEmoji}</div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold">{ratingText}</h2>
            <p className="text-lg mt-1">{productName}</p>
            {marginPercent !== null && (
              <p className="text-sm opacity-75 mt-1">Gewinnmarge: {marginPercent}%</p>
            )}
          </div>
          <div className="text-right">
            <div className="text-sm opacity-75">Empfohlener Verkaufspreis</div>
            <div className="text-3xl font-bold">
              {formatEuro(targetSellingPrice)}
            </div>
          </div>
        </div>
      </div>

      {/* Market Prices */}
      {result.market_prices && <MarketPricesSection marketPrices={result.market_prices} />}
      
      {/* Cost Calculation */}
      <CostCalculationSection costCalculation={calc} />
      
      {/* Compliance */}
      {result.compliance && <ComplianceSection compliance={result.compliance} />}
    </div>
  );
};

const MarketPricesSection = ({ marketPrices }) => (
  <div className="bg-white rounded-2xl shadow-xl p-6">
    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
      <TrendingUp className="w-5 h-5" />
      Marktpreise von {marketPrices.price_summary.total_suppliers} Anbietern
    </h3>
    <div className="space-y-2">
      {marketPrices.suppliers.map((supplier) => (
        <div key={supplier.rank} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
          <div className="flex items-center gap-3">
            <span className="font-bold text-gray-400">#{supplier.rank}</span>
            <span className="font-semibold">{supplier.name}</span>
            {supplier.rank === 1 && (
              <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded">Günstigster</span>
            )}
          </div>
          <div className="text-right">
            <div className="font-bold text-lg">{supplier.price.toFixed(2)} €</div>
            {supplier.difference_to_cheapest > 0 && (
              <div className="text-xs text-gray-500">
                +{supplier.difference_to_cheapest.toFixed(2)} € teurer
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
    <div className="mt-4 pt-4 border-t grid grid-cols-3 gap-4 text-center">
      <div>
        <div className="text-sm text-gray-600">Min</div>
        <div className="font-bold">{marketPrices.price_summary.min_price.toFixed(2)} €</div>
      </div>
      <div>
        <div className="text-sm text-gray-600">Durchschnitt</div>
        <div className="font-bold">{marketPrices.price_summary.avg_price.toFixed(2)} €</div>
      </div>
      <div>
        <div className="text-sm text-gray-600">Max</div>
        <div className="font-bold">{marketPrices.price_summary.max_price.toFixed(2)} €</div>
      </div>
    </div>
  </div>
);

const CostCalculationSection = ({ costCalculation }) => {
  const totalCost = costCalculation.total_cost ?? costCalculation.total_cost_incl_fee ?? costCalculation.total_cost_excl_fee;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <DollarSign className="w-5 h-5" />
        Kostenkalkulation
      </h3>
      <div className="space-y-3">
        <div className="flex justify-between py-2">
          <span className="text-gray-600">Einkaufspreis</span>
          <span className="font-semibold">{formatEuro(costCalculation.buy_price)}</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-gray-600">Versand ({costCalculation.shipping_method})</span>
          <span className="font-semibold">{formatEuro(costCalculation.shipping_cost)}</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-gray-600">Verpackung</span>
          <span className="font-semibold">{formatEuro(costCalculation.packaging_cost)}</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-gray-600">Zoll</span>
          <span className="font-semibold">{formatEuro(costCalculation.customs_duty)}</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-gray-600">Einfuhrumsatzsteuer (19%)</span>
          <span className="font-semibold">{formatEuro(costCalculation.import_vat)}</span>
        </div>
        <div className="border-t pt-2 flex justify-between">
          <span className="font-bold">Gesamtkosten</span>
          <span className="font-bold text-lg">{formatEuro(totalCost)}</span>
        </div>
        <div className="bg-blue-50 p-3 rounded-lg mt-4">
          <div className="flex justify-between">
            <span className="font-semibold">Gewinn pro Stück</span>
            <span className="font-bold text-blue-600 text-lg">
              {formatEuro(costCalculation.profit_per_unit)}
            </span>
          </div>
        </div>

        {/* Neue Box: Gesamtkosten ohne/mit Plattformgebühr */}
        <div className="bg-gray-50 p-3 rounded-lg mt-3">
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Plattformgebühr</span>
            <span className="font-semibold">{formatEuro(costCalculation.platform_fee)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Gesamtkosten ohne Plattformgebühr</span>
            <span className="font-semibold">{formatEuro(costCalculation.total_cost_excl_fee)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Gesamtkosten mit Plattformgebühr</span>
            <span className="font-semibold">{formatEuro(costCalculation.total_cost_incl_fee)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const ComplianceSection = ({ compliance }) => (
  <div className="bg-white rounded-2xl shadow-xl p-6">
    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
      <FileText className="w-5 h-5" />
      Zertifikate & Compliance
    </h3>
    
    {compliance.mandatory_certificates.length > 0 && (
      <div className="mb-4">
        <h4 className="font-semibold text-red-700 mb-2">Verpflichtende Zertifikate:</h4>
        <ul className="space-y-1">
          {compliance.mandatory_certificates.map((cert, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-red-600" />
              {cert}
            </li>
          ))}
        </ul>
      </div>
    )}

    {compliance.required_registrations.length > 0 && (
      <div className="mb-4">
        <h4 className="font-semibold text-orange-700 mb-2">Erforderliche Registrierungen:</h4>
        <ul className="space-y-1">
          {compliance.required_registrations.map((reg, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-orange-600" />
              {reg}
            </li>
          ))}
        </ul>
      </div>
    )}

    {compliance.warnings.length > 0 && (
      <div className="bg-yellow-50 p-3 rounded-lg">
        <h4 className="font-semibold text-yellow-800 mb-2">Wichtige Hinweise:</h4>
        <ul className="space-y-1">
          {compliance.warnings.map((warning, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-yellow-700">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              {warning}
            </li>
          ))}
        </ul>
      </div>
    )}
  </div>
);

export default AnalysisResult;

