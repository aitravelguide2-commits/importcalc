# Import Kalkulator 🚢

A modern, structured React application for analyzing import products with real-time web scraping capabilities and N8N automation integration.

## 🎯 Features

- **Product Analysis**: Analyze products for import from Asia
- **Real-time Price Comparison**: Compare prices from multiple suppliers
- **Cost Calculation**: Automatic calculation of all import costs including shipping, customs, VAT, etc.
- **Compliance Checking**: Identify required certificates and registrations
- **N8N Integration**: Seamless integration with N8N webhooks
- **Web Scraping Ready**: Service layer prepared for real-time web scraping APIs

## 📁 Project Structure

```
Import Kalk/
├── config/
│   └── constants.js           # Configuration and constants
├── services/
│   ├── apiService.js          # N8N webhook API service
│   └── webScraperService.js   # Web scraping service
├── components/
│   ├── ProductSearch.jsx      # Product search with autocomplete
│   ├── PriceInput.jsx         # Reusable price input component
│   ├── AnalysisResult.jsx     # Display analysis results
│   └── ErrorDisplay.jsx       # Error display component
├── hooks/
│   └── useProductSearch.js    # Custom hook for product search
├── utils/
│   └── formatters.js          # Utility functions
├── importcalculator.jsx       # Main component
├── package.json               # Dependencies
└── README.md                  # This file
```

## 🔧 Setup & Installation

### Prerequisites

- Node.js 18+ and npm/yarn
- N8N instance (or use provided webhook URL)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd "Import Kalk"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure N8N Webhook**
   - The N8N webhook URL is already configured in `config/constants.js`
   - URL: `https://n8n.tripvega.com/webhook/product-analysis`
   - Update if needed

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🌐 Integration

### N8N Webhook

The application sends product analysis requests to your N8N webhook:

**Endpoint**: `https://n8n.tripvega.com/webhook/product-analysis`

**Request Payload**:
```json
{
  "product_input": "Samsung Galaxy S23",
  "buy_price_input": 25.50,
  "shipping_cost": 7.50,
  "platform_type": "Amazon",
  "source_country": "China"
}
```

**Expected Response**:
```json
{
  "success": true,
  "evaluation": {
    "rating_emoji": "💎",
    "rating": "Sehr gut"
  },
  "product_analysis": {
    "product_name": "Samsung Galaxy S23"
  },
  "market_prices": { ... },
  "cost_calculation": { ... },
  "compliance": { ... }
}
```

### Web Scraping Service

The `webScraperService.js` is ready for integration with scraping APIs such as:
- ScrapFly
- Bright Data
- ScraperAPI
- Apify

To implement:
1. Update `services/webScraperService.js` with your API endpoint
2. Configure API keys in `config/constants.js`
3. Enable scraping features in `apiService.js`

## 🏗️ Architecture

### Separation of Concerns

- **Config**: Centralized configuration and constants
- **Services**: API communication and business logic
- **Components**: Reusable UI components
- **Hooks**: Custom React hooks for state management
- **Utils**: Helper functions and formatters

### Key Components

1. **ImportCalculator** - Main component orchestrating the app
2. **ProductSearch** - Search functionality with autocomplete
3. **AnalysisResult** - Displays market prices, costs, and compliance
4. **ErrorDisplay** - User-friendly error handling

### Services

1. **apiService** - N8N webhook integration
2. **webScraperService** - Web scraping API integration (ready to implement)

## 🎨 Styling

The application uses:
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Responsive design** for mobile and desktop

## 🚀 Future Enhancements

- [ ] Real-time web scraping integration
- [ ] Price tracking and alerts
- [ ] Historical data storage
- [ ] Multi-language support
- [ ] CSV export functionality
- [ ] Dashboard with analytics
- [ ] Product categories and filtering

## 📝 License

MIT

## 👨‍💻 Development

### Adding New Features

1. **New Component**: Add to `components/`
2. **New Service**: Add to `services/`
3. **Configuration**: Update `config/constants.js`
4. **Utilities**: Add to `utils/`

### Code Style

- Use functional components with hooks
- Follow React best practices
- Maintain component reusability
- Keep services testable
- Write clear documentation

## 🤝 Contributing

Contributions are welcome! Please ensure:
- Code follows existing patterns
- Components are reusable
- Services are testable
- Documentation is updated

## 📞 Support

For questions or issues with the N8N webhook integration:
- Check N8N workflow configuration
- Verify webhook URL
- Review API response format

---

**Built with ❤️ using React and N8N**

