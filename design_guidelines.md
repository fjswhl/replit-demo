# Stock Financial Analysis Dashboard - Design Guidelines

## Design Approach

**Selected Approach**: Design System (Data-Focused)
**Reference Inspiration**: Modern financial dashboards (Yahoo Finance, Robinhood, TradingView)
**Key Principles**: Data clarity, scannable information hierarchy, efficient workflows

## Layout System

**Spacing Units**: Use Tailwind units of 2, 4, 6, and 8 for consistent spacing (p-4, gap-6, m-8)

**Container Strategy**:
- Max-width container: `max-w-7xl mx-auto px-4`
- Page padding: `py-8` for main content areas
- Component spacing: `space-y-6` between major sections

**Grid System**:
- Stock input section: Single column, centered, `max-w-2xl`
- Financial metrics: 4-column grid on desktop (`grid-cols-2 lg:grid-cols-4`)
- Charts section: 2-column grid on desktop (`grid-cols-1 lg:grid-cols-2`)

## Typography

**Font Family**: Inter or IBM Plex Sans via Google Fonts
- Primary: 400 (regular), 500 (medium), 600 (semibold)

**Hierarchy**:
- Page Title: text-3xl, font-semibold
- Section Headers: text-xl, font-semibold
- Metric Labels: text-sm, font-medium, uppercase tracking-wide
- Metric Values: text-2xl, font-semibold
- Table Headers: text-xs, font-medium, uppercase
- Table Data: text-sm, font-regular
- Chart Labels: text-xs, font-regular

## Component Library

### Input Section
- Stock symbol input: Large text input (h-12) with search icon
- Autocomplete dropdown: Positioned absolutely below input, max-height with scroll
- Search button: Primary button style, h-12 to match input height

### Financial Metrics Cards
- Card layout: Bordered containers with padding p-6
- 4 key metrics displayed: Current Price, Market Cap, P/E Ratio, 52-Week Range
- Each metric: Label on top, large value below
- Percentage change indicator: Small badge with +/- symbol

### Data Table
- Clean table with alternating row treatment
- Sticky header for scrolling
- Column headers: Left-aligned text, uppercase labels
- Minimum 8 rows visible before scroll
- Columns: Date, Open, High, Low, Close, Volume, Adjusted Close

### Charts
**Price Chart**:
- Line chart showing historical price
- Time range selector: Pills/buttons for 1D, 1W, 1M, 3M, 1Y, 5Y
- X-axis: Time labels
- Y-axis: Price values
- Tooltip on hover showing exact values

**Volume Chart**:
- Bar chart showing trading volume
- Same time range as price chart (synchronized)
- Y-axis: Volume with abbreviated numbers (1M, 1B)

### Export Section
- CSV download button: Secondary button style with download icon from Heroicons
- Position: Top-right of data table or bottom-right of page

### Loading & Error States
- Loading: Skeleton screens matching component shapes
- Error: Alert box with error icon and clear message
- Empty state: Centered message "Enter a stock symbol to begin"

## Navigation & Header

**Header Layout**:
- App title/logo: Left-aligned
- Subtitle: "Real-time Stock Analysis powered by Yahoo Finance"
- Height: h-16
- Bottom border separator

## Interactions

**Buttons**:
- Primary: Solid background, rounded-lg, px-6 py-3
- Secondary: Bordered, rounded-lg, px-6 py-3
- Time range pills: Rounded-full, px-4 py-2, active state indicated

**Input Fields**:
- Border on all states
- Focus: Enhanced border treatment
- Icon placement: Left-side for search icon

**Cards**:
- Subtle border
- No hover effects (data display focus)

## Responsive Behavior

**Mobile (< 768px)**:
- Single column layout for all sections
- Metrics stack vertically
- Charts stack vertically
- Table: Horizontal scroll with fixed left column
- Reduced padding: p-4 instead of p-6

**Tablet (768px - 1024px)**:
- 2-column grid for metrics
- Charts remain stacked
- Full table width

**Desktop (> 1024px)**:
- Full 4-column metric grid
- Side-by-side charts
- Optimal table width

## Icons

**Library**: Heroicons (outline) via CDN
**Usage**:
- Search icon in input field
- Download icon for CSV export
- Chart icons for time range selector
- Arrow icons for price change indicators

## Accessibility

- Semantic HTML: `<table>`, `<button>`, `<input>` elements
- ARIA labels for chart canvases
- Keyboard navigation for time range selector
- Screen reader announcements for dynamic data updates
- Sufficient contrast ratios for all text
- Focus indicators on interactive elements