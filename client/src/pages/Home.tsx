import { useState } from "react";
import StockSearchInput from "@/components/StockSearchInput";
import FinancialMetricsGrid from "@/components/FinancialMetricsGrid";
import TimeRangeSelector, { TimeRange } from "@/components/TimeRangeSelector";
import PriceChart from "@/components/PriceChart";
import VolumeChart from "@/components/VolumeChart";
import StockDataTable, { StockDataRow } from "@/components/StockDataTable";
import ExportButton from "@/components/ExportButton";

export default function Home() {
  const [symbol, setSymbol] = useState("");
  const [timeRange, setTimeRange] = useState<TimeRange>("1M");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    if (symbol.trim()) {
      console.log("Searching for stock:", symbol);
      setHasSearched(true);
    }
  };

  const mockPriceData = [
    { date: "Jan 1", price: 150.25 },
    { date: "Jan 8", price: 155.80 },
    { date: "Jan 15", price: 148.90 },
    { date: "Jan 22", price: 162.40 },
    { date: "Jan 29", price: 170.15 },
    { date: "Feb 5", price: 175.43 },
  ];

  const mockVolumeData = [
    { date: "Jan 1", volume: 85000000 },
    { date: "Jan 8", volume: 92000000 },
    { date: "Jan 15", volume: 78000000 },
    { date: "Jan 22", volume: 105000000 },
    { date: "Jan 29", volume: 88000000 },
    { date: "Feb 5", volume: 95000000 },
  ];

  const mockTableData: StockDataRow[] = [
    { date: "2024-02-05", open: 172.50, high: 176.20, low: 171.80, close: 175.43, volume: 95000000, adjClose: 175.43 },
    { date: "2024-01-29", open: 168.90, high: 171.50, low: 167.20, close: 170.15, volume: 88000000, adjClose: 170.15 },
    { date: "2024-01-22", open: 160.20, high: 164.80, low: 159.50, close: 162.40, volume: 105000000, adjClose: 162.40 },
    { date: "2024-01-15", open: 152.30, high: 154.20, low: 147.80, close: 148.90, volume: 78000000, adjClose: 148.90 },
    { date: "2024-01-08", open: 153.40, high: 157.60, low: 152.80, close: 155.80, volume: 92000000, adjClose: 155.80 },
    { date: "2024-01-01", open: 148.50, high: 151.90, low: 147.30, close: 150.25, volume: 85000000, adjClose: 150.25 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b h-16 flex items-center px-4 md:px-6">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold">Stock Analysis Dashboard</h1>
            <p className="text-xs md:text-sm text-muted-foreground hidden sm:block">
              Real-time Stock Analysis powered by Yahoo Finance
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="space-y-6">
          <div className="max-w-2xl mx-auto">
            <StockSearchInput
              value={symbol}
              onChange={setSymbol}
              onSearch={handleSearch}
            />
          </div>

          {!hasSearched ? (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">
                Enter a stock symbol to begin analyzing financial data
              </p>
            </div>
          ) : (
            <>
              <FinancialMetricsGrid
                currentPrice={{
                  label: "Current Price",
                  value: "$175.43",
                  change: 2.15,
                  changePercent: 1.24,
                }}
                marketCap={{
                  label: "Market Cap",
                  value: "$2.73T",
                }}
                peRatio={{
                  label: "P/E Ratio",
                  value: "28.45",
                }}
                fiftyTwoWeekRange={{
                  label: "52-Week Range",
                  value: "$124.17 - $199.62",
                }}
              />

              <div className="flex items-center justify-between flex-wrap gap-4">
                <h2 className="text-xl font-semibold">Charts</h2>
                <TimeRangeSelector selected={timeRange} onSelect={setTimeRange} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PriceChart data={mockPriceData} />
                <VolumeChart data={mockVolumeData} />
              </div>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <h2 className="text-xl font-semibold">Historical Data</h2>
                <ExportButton data={mockTableData} filename={`${symbol}_data.csv`} />
              </div>

              <StockDataTable data={mockTableData} />
            </>
          )}
        </div>
      </main>
    </div>
  );
}
