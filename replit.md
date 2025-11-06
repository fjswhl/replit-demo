# Stock Financial Analysis Dashboard

## Overview

A real-time stock analysis dashboard that provides comprehensive financial data visualization for publicly traded companies. Users can:
- **Single Stock Analysis**: Search for stock symbols, view current market data, track historical price movements, and analyze trading volumes through interactive charts and data tables
- **Multi-Stock Comparison**: Compare performance of up to 10 stocks side-by-side with normalized percentage change charts, allowing users to see relative performance across different time periods

The application fetches live data from Yahoo Finance and presents it through a modern, responsive interface built with React and shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing with multiple pages:
  - `/` - Single stock analysis view (Home)
  - `/compare` - Multi-stock comparison view
  - `*` - 404 Not Found page

**UI Component Strategy**
- shadcn/ui component library (New York style variant) with Radix UI primitives for accessible, composable components
- Tailwind CSS for utility-first styling with custom theme configuration
- Component composition pattern: reusable, testable components like `StockSearchInput`, `FinancialMetricsGrid`, `PriceChart`, `VolumeChart`, and `StockDataTable`
- Recharts library for data visualization (line charts for prices, bar charts for volume)

**State Management**
- TanStack Query (React Query) for server state management with automatic caching, background refetching, and request deduplication
- Local React state (useState) for UI state like search input, time range selection, and symbol management
- Query key conventions:
  - Single stock: `['/api/stock', symbol, { period: timeRange }]`
  - Stock comparison: `['/api/compare', { symbols: 'AAPL,MSFT,...', period: timeRange }]`
  - Array-based keys enable efficient cache invalidation by prefix or specific segments

**Design System**
- Typography: DM Sans, Geist Mono, Fira Code fonts from Google Fonts
- Spacing: Tailwind units (2, 4, 6, 8) for consistent layout
- Responsive grid layouts: 4-column metrics grid on desktop, 2-column charts grid
- Custom CSS variables for theming with light/dark mode support
- Data-focused design inspired by Yahoo Finance, Robinhood, and TradingView

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server with middleware for JSON parsing and request logging
- Custom logging middleware that captures API response times and payloads (truncated to 80 characters)
- Development features: Vite middleware integration for HMR, Replit-specific plugins for error overlays and dev banners

**API Design**
- RESTful endpoints:
  - `GET /api/stock/:symbol?period=<timeRange>` - Single stock analysis
  - `GET /api/compare?symbols=<comma-separated>&period=<timeRange>` - Multi-stock comparison
- Period mapping: converts client time ranges (1D, 1W, 1M, 3M, 1Y, 5Y) to Yahoo Finance API periods
- Interval calculation: automatically selects appropriate data granularity based on time period
- Compare endpoint features:
  - Accepts up to 10 stock symbols via comma-separated query parameter
  - Fetches data in parallel for all symbols
  - Gracefully handles individual symbol failures (filters out null results)
  - Returns normalized data structure with current price, change %, and historical closing prices

**Data Transformation**
- Server-side data normalization: Yahoo Finance responses transformed into consistent schema
- Historical data formatting: converts timestamps to ISO date strings, ensures all numeric fields have fallback values
- Response structure: `{ quote: {...}, history: [...] }` combining current market data with time-series data

**Error Handling**
- 404 responses for invalid stock symbols
- Try-catch blocks for external API failures
- Zod schema validation for type safety on shared data models

### External Dependencies

**Third-Party Services**
- **Yahoo Finance API** (via `yahoo-finance2` npm package): Primary data source for real-time stock quotes, historical prices, and market metrics
  - Fetches: current price, market cap, P/E ratio, 52-week range, trading volume
  - Historical data with configurable periods and intervals
  - No authentication required for basic market data

**Database & ORM**
- **Drizzle ORM** configured with PostgreSQL dialect for future data persistence
- Schema definition in `shared/schema.ts` using Zod for runtime validation
- Database configuration expects `DATABASE_URL` environment variable
- **Neon Database** serverless driver (`@neondatabase/serverless`) for PostgreSQL connections
- Migration system via `drizzle-kit` with output to `./migrations` directory
- Note: Database is configured but not actively used in current implementation (stock data fetched in real-time from Yahoo Finance)

**UI Component Libraries**
- **Radix UI**: Comprehensive set of unstyled, accessible component primitives (accordion, dialog, dropdown, popover, tabs, toast, tooltip, etc.)
- **Recharts**: Data visualization library for responsive charts
- **Lucide React**: Icon library for UI elements
- **cmdk**: Command menu component
- **Papaparse**: CSV parsing for data export functionality
- **date-fns**: Date manipulation and formatting

**Development Tools**
- **Replit Plugins**: Runtime error modal, cartographer for code navigation, dev banner
- **TypeScript**: Strict type checking with ESNext module resolution
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

**Styling & Theming**
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Type-safe variant composition for component styling
- **tailwind-merge**: Utility for merging Tailwind class names without conflicts