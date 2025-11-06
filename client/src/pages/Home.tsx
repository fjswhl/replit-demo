import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import StockSearchInput from "@/components/StockSearchInput";
import FinancialMetricsGrid from "@/components/FinancialMetricsGrid";
import TimeRangeSelector, { TimeRange } from "@/components/TimeRangeSelector";
import PriceChart from "@/components/PriceChart";
import VolumeChart from "@/components/VolumeChart";
import StockDataTable, { StockDataRow } from "@/components/StockDataTable";
import ExportButton from "@/components/ExportButton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, AlertCircle, TrendingUp } from "lucide-react";
import type { StockDataResponse } from "@shared/schema";

export default function Home() {
  const [symbol, setSymbol] = useState("");
  const [searchedSymbol, setSearchedSymbol] = useState("");
  const [timeRange, setTimeRange] = useState<TimeRange>("1M");

  const { data, isLoading, error, refetch } = useQuery<StockDataResponse>({
    queryKey: ['/api/stock', searchedSymbol, { period: timeRange }],
    enabled: !!searchedSymbol,
  });

  const handleSearch = () => {
    if (symbol.trim()) {
      setSearchedSymbol(symbol.toUpperCase());
    }
  };

  const handleTimeRangeChange = (range: TimeRange) => {
    setTimeRange(range);
  };

  const formatCurrency = (value: number | undefined) => {
    if (!value) return "N/A";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatLargeNumber = (value: number | undefined) => {
    if (!value) return "N/A";
    if (value >= 1_000_000_000_000) {
      return `$${(value / 1_000_000_000_000).toFixed(2)}T`;
    } else if (value >= 1_000_000_000) {
      return `$${(value / 1_000_000_000).toFixed(2)}B`;
    } else if (value >= 1_000_000) {
      return `$${(value / 1_000_000).toFixed(2)}M`;
    }
    return formatCurrency(value);
  };

  const priceData = data?.history.map((h) => ({
    date: new Date(h.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    price: h.close,
  })) || [];

  const volumeData = data?.history.map((h) => ({
    date: new Date(h.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    volume: h.volume,
  })) || [];

  const tableData: StockDataRow[] = data?.history.map((h) => ({
    date: h.date,
    open: h.open,
    high: h.high,
    low: h.low,
    close: h.close,
    volume: h.volume,
    adjClose: h.adjClose,
  })) || [];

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
          <Link href="/compare">
            <Button variant="outline" data-testid="button-compare-nav">
              <TrendingUp className="h-4 w-4 mr-2" />
              Compare Stocks
            </Button>
          </Link>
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

          {isLoading && (
            <Card className="p-12">
              <div className="flex items-center justify-center gap-3 text-muted-foreground">
                <Loader2 className="h-6 w-6 animate-spin" />
                <p>Loading stock data for {searchedSymbol}...</p>
              </div>
            </Card>
          )}

          {error && (
            <Card className="p-6 border-destructive">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                <div>
                  <h3 className="font-semibold text-destructive">Error Loading Stock Data</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {error instanceof Error ? error.message : "Failed to fetch stock data. Please check the symbol and try again."}
                  </p>
                </div>
              </div>
            </Card>
          )}

          {!searchedSymbol && !isLoading && (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">
                Enter a stock symbol to begin analyzing financial data
              </p>
            </div>
          )}

          {data && !isLoading && (
            <>
              <FinancialMetricsGrid
                currentPrice={{
                  label: "Current Price",
                  value: formatCurrency(data.quote.regularMarketPrice),
                  change: data.quote.regularMarketChange,
                  changePercent: data.quote.regularMarketChangePercent,
                }}
                marketCap={{
                  label: "Market Cap",
                  value: formatLargeNumber(data.quote.marketCap),
                }}
                peRatio={{
                  label: "P/E Ratio",
                  value: data.quote.trailingPE?.toFixed(2) || "N/A",
                }}
                fiftyTwoWeekRange={{
                  label: "52-Week Range",
                  value: `${formatCurrency(data.quote.fiftyTwoWeekLow)} - ${formatCurrency(data.quote.fiftyTwoWeekHigh)}`,
                }}
              />

              <div className="flex items-center justify-between flex-wrap gap-4">
                <h2 className="text-xl font-semibold">Charts</h2>
                <TimeRangeSelector selected={timeRange} onSelect={handleTimeRangeChange} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PriceChart data={priceData} title={`${searchedSymbol} Price`} />
                <VolumeChart data={volumeData} title={`${searchedSymbol} Volume`} />
              </div>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <h2 className="text-xl font-semibold">Historical Data</h2>
                <ExportButton data={tableData} filename={`${searchedSymbol}_${timeRange}_data.csv`} />
              </div>

              <StockDataTable data={tableData} />
            </>
          )}
        </div>
      </main>
    </div>
  );
}
