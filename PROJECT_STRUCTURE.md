# 📋 Project Structure Documentation

## Architecture Overview

This Import Calculator application follows a **modular, structured architecture** with clear separation of concerns. Each part has a specific responsibility, making the code maintainable, testable, and scalable.

```
Import Kalk/
│
├── 📁 config/                          # Configuration Layer
│   └── constants.js                    # ✅ All configuration & constants
│       - N8N webhook URL
│       - API settings
│       - Platform configurations
│       - Source countries
│       - Mock products
│
├── 📁 services/                        # Business Logic Layer
│   ├── apiService.js                   # ✅ N8N API communication
│   │   - analyzeProduct()
│   │   - searchProducts()
│   │   - Error handling
│   │   - Timeout management
│   │
│   └── webScraperService.js            # ✅ Web scraping service (Ready)
│       - scrapeProductPrices()
│       - scrapeProductFromUrl()
│       - getShippingEstimates()
│       - ⏳ Ready for implementation
│
├── 📁 components/                      # UI Components Layer
│   ├── ProductSearch.jsx               # ✅ Product search with autocomplete
│   ├── PriceInput.jsx                  # ✅ Reusable price input
│   ├── AnalysisResult.jsx              # ✅ Display results
│   │   ├── MarketPricesSection
│   │   ├── CostCalculationSection
│   │   └── ComplianceSection
│   └── ErrorDisplay.jsx                # ✅ Error handling UI
│
├── 📁 hooks/                           # Custom Hooks Layer
│   └── useProductSearch.js             # ✅ Product search logic
│       - Debouncing
│       - Suggestions management
│       - Click outside detection
│
├── 📁 utils/                           # Utilities Layer
│   └── formatters.js                   # ✅ Helper functions
│       - formatCurrency()
│       - formatPercentage()
│       - getRatingColor()
│       - Validators
│
├── 📄 importcalculator.jsx             # ✅ Main component (Refactored)
├── 📄 main.jsx                         # ✅ App entry point
├── 📄 index.html                       # ✅ HTML template
├── 📄 index.css                        # ✅ Tailwind styles
│
├── 📁 Configuration Files
│   ├── package.json                    # ✅ Dependencies
│   ├── vite.config.js                  # ✅ Vite configuration
│   ├── tailwind.config.js              # ✅ Tailwind setup
│   ├── postcss.config.js               # ✅ PostCSS setup
│   ├── .gitignore                      # ✅ Git ignore rules
│   └── README.md                       # ✅ Documentation
│
└── 📄 PROJECT_STRUCTURE.md             # This file
```

---

## 🔄 Data Flow

```
User Input
    ↓
[ProductSearch Component]
    ↓
[useProductSearch Hook]
    ↓
[apiService.searchProducts()]
    ↓
Config Constants
    ↓
Display Suggestions
    ↓
User Submits Form
    ↓
[importcalculator.jsx]
    ↓
[apiService.analyzeProduct()]
    ↓
N8N Webhook
    ↓
Response
    ↓
[AnalysisResult Component]
    ↓
Display Results
```

---

## 📦 Key Modules

### 1. **Config Layer** (`config/constants.js`)
**Purpose**: Centralize all configuration

**Contains**:
- N8N webhook URLs
- API settings
- Platform configurations (Amazon, eBay, etc.)
- Country configurations
- Mock data for development

**Benefits**:
- Single source of truth
- Easy to update
- Environment-specific configs

---

### 2. **Services Layer** (`services/`)

#### `apiService.js`
**Purpose**: Handle all API communication

**Responsibilities**:
- N8N webhook integration
- Request/response handling
- Error management
- Timeout handling
- Product search

**Example Usage**:
```javascript
const data = await apiService.analyzeProduct({
  product_input: "Product Name",
  platform_type: "Amazon",
  source_country: "China"
});
```

#### `webScraperService.js`
**Purpose**: Real-time web scraping

**Status**: ⏳ Framework ready, implementation pending

**Methods**:
- `scrapeProductPrices()` - Scrape from multiple platforms
- `scrapeProductFromUrl()` - Scrape specific URL
- `getShippingEstimates()` - Get shipping costs

**Benefits**:
- Separate scraping concerns
- Easy to swap scraping providers
- Testable in isolation

---

### 3. **Components Layer** (`components/`)

All components follow React best practices:
- Functional components
- Props-based data flow
- Single responsibility

#### `ProductSearch.jsx`
- Search input with autocomplete
- Suggestions dropdown
- Click outside to close

#### `PriceInput.jsx`
- Reusable input component
- Configurable icon
- Helper text support

#### `AnalysisResult.jsx`
- Main results container
- Three sub-sections:
  - MarketPricesSection
  - CostCalculationSection
  - ComplianceSection

#### `ErrorDisplay.jsx`
- User-friendly error messages
- Consistent styling
- Icon support

---

### 4. **Hooks Layer** (`hooks/`)

#### `useProductSearch.js`
**Purpose**: Encapsulate product search logic

**Features**:
- Debouncing (300ms)
- Click outside detection
- Loading state
- Suggestions management

**Benefits**:
- Reusable logic
- Clean component code
- Testable independently

---

### 5. **Utils Layer** (`utils/`)

#### `formatters.js`
**Purpose**: Format and validate data

**Functions**:
- `formatCurrency()` - Euro formatting
- `formatPercentage()` - Percentage formatting
- `getRatingColor()` - Dynamic CSS classes
- `validateEmail()` - Email validation
- `validatePrice()` - Price validation

**Benefits**:
- Consistent formatting
- Centralized validators
- Reusable across app

---

## 🎯 Why This Structure?

### ✅ **Separation of Concerns**
Each layer has one clear responsibility

### ✅ **Maintainability**
Easy to find and modify code

### ✅ **Scalability**
Add features without breaking existing code

### ✅ **Testability**
Each layer can be tested independently

### ✅ **Reusability**
Components, hooks, and utils are reusable

### ✅ **Configuration Management**
Centralized config for easy updates

### ✅ **Future-Proof**
Ready for new features (web scraping, etc.)

---

## 🚀 Adding New Features

### Adding a New Component
1. Create in `components/YourComponent.jsx`
2. Import and use in `importcalculator.jsx`

### Adding a New Service
1. Create in `services/yourService.js`
2. Export methods
3. Import where needed

### Adding Configuration
1. Add to `config/constants.js`
2. Export and import where needed

### Adding Utilities
1. Add to `utils/formatters.js` or create new file
2. Export functions
3. Use throughout app

---

## 🔐 Environment Variables

For production, create `.env` file:

```
VITE_N8N_WEBHOOK_URL=https://n8n.tripvega.com/webhook/product-analysis
VITE_API_TIMEOUT=30000
VITE_ENVIRONMENT=production
```

Then update `config/constants.js`:
```javascript
export const CONFIG = {
  N8N_WEBHOOK_URL: import.meta.env.VITE_N8N_WEBHOOK_URL || 'https://n8n.tripvega.com/webhook/product-analysis',
  // ...
};
```

---

## 📊 Component Hierarchy

```
ImportCalculator (Main)
│
├── ProductSearch
│
├── PriceInput (Buy Price)
│
├── PriceInput (Shipping)
│
├── Select (Platform)
│
├── Select (Country)
│
├── Button (Submit)
│
├── ErrorDisplay
│   └── [conditional rendering]
│
└── AnalysisResult
    ├── Rating Card
    ├── MarketPricesSection
    │   ├── Supplier List
    │   └── Price Summary
    ├── CostCalculationSection
    │   ├── Line Items
    │   └── Total
    └── ComplianceSection
        ├── Certificates
        ├── Registrations
        └── Warnings
```

---

## 🧪 Testing Strategy

### Unit Tests
- Services: Test API calls with mocks
- Utils: Test formatters and validators
- Hooks: Test state management

### Integration Tests
- Components: Test user interactions
- Service integration: Test API communication

### E2E Tests
- Full user flows
- Error scenarios
- Success scenarios

---

## 📝 Naming Conventions

- **Components**: PascalCase (`ProductSearch.jsx`)
- **Services**: camelCase (`apiService.js`)
- **Hooks**: camelCase with `use` prefix (`useProductSearch.js`)
- **Utils**: camelCase (`formatters.js`)
- **Config**: UPPER_CASE constants (`CONFIG`, `PLATFORMS`)

---

## 🎨 Styling Approach

- **Tailwind CSS**: Utility-first CSS
- **Lucide React**: Icon library
- **Responsive**: Mobile-first design
- **Consistent**: Design system in config

---

## 🔗 External Dependencies

- **React 18**: UI library
- **Vite**: Build tool
- **Tailwind CSS**: Styling
- **Lucide React**: Icons
- **N8N**: Automation backend

---

## 📈 Performance Considerations

1. **Debouncing**: Search results debounced (300ms)
2. **Code Splitting**: Ready for lazy loading
3. **API Timeout**: 30s timeout for requests
4. **Optimistic Updates**: Where applicable
5. **Memoization**: Ready for React.memo

---

## 🛠️ Development Workflow

1. **Install**: `npm install`
2. **Dev**: `npm run dev`
3. **Build**: `npm run build`
4. **Preview**: `npm run preview`
5. **Deploy**: Build to production

---

## 📧 N8N Integration

### Webhook Endpoint
```
POST https://n8n.tripvega.com/webhook/product-analysis
```

### Request Payload
```json
{
  "product_input": "string",
  "buy_price_input": "number",
  "shipping_cost": "number",
  "platform_type": "Amazon|eBay|Eigenhandel",
  "source_country": "China|Vietnam|Thailand|Indien"
}
```

### Response Format
```json
{
  "success": true,
  "evaluation": { ... },
  "product_analysis": { ... },
  "market_prices": { ... },
  "cost_calculation": { ... },
  "compliance": { ... }
}
```

---

## 🎯 Next Steps

1. ✅ **Project Structure**: Complete
2. ✅ **Components**: Split and modular
3. ✅ **Services**: Separated logic
4. ✅ **Configuration**: Centralized
5. ⏳ **Web Scraping**: Implement scraping service
6. ⏳ **Testing**: Add unit tests
7. ⏳ **Deployment**: Production setup

---

**Last Updated**: 2025-11-02
**Version**: 1.0.0

