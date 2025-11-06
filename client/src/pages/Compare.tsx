import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import TimeRangeSelector, { TimeRange } from "@/components/TimeRangeSelector";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Loader2, AlertCircle, TrendingUp, TrendingDown, Plus, X, Home } from "lucide-react";
import type { CompareResponse } from "@shared/schema";

const CHART_COLORS = [
  "#3b82f6", // blue
  "#10b981", // green
  "#f59e0b", // amber
  "#ef4444", // red
  "#8b5cf6", // purple
  "#ec4899", // pink
  "#06b6d4", // cyan
  "#f97316", // orange
  "#14b8a6", // teal
  "#a855f7", // violet
];

export default function Compare() {
  const [symbols, setSymbols] = useState<string[]>(["AAPL", "MSFT"]);
  const [newSymbol, setNewSymbol] = useState("");
  const [timeRange, setTimeRange] = useState<TimeRange>("1M");

  const symbolsQuery = symbols.join(",");

  const { data, isLoading, error } = useQuery<CompareResponse>({
    queryKey: ['/api/compare', { symbols: symbolsQuery, period: timeRange }],
    enabled: symbols.length > 0,
  });

  const handleAddSymbol = () => {
    const trimmed = newSymbol.trim().toUpperCase();
    if (trimmed && !symbols.includes(trimmed) && symbols.length < 10) {
      setSymbols([...symbols, trimmed]);
      setNewSymbol("");
    }
  };

  const handleRemoveSymbol = (symbol: string) => {
    if (symbols.length > 1) {
      setSymbols(symbols.filter(s => s !== symbol));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddSymbol();
    }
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

  const formatPercent = (value: number | undefined) => {
    if (!value) return "N/A";
    return `${value > 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const chartData = data?.stocks[0]?.history.map((dataPoint, index) => {
    const point: any = { date: new Date(dataPoint.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) };
    
    data.stocks.forEach((stock) => {
      const historyPoint = stock.history[index];
      if (historyPoint) {
        const firstPrice = stock.history[0]?.close || 1;
        const normalizedValue = ((historyPoint.close / firstPrice) - 1) * 100;
        point[stock.symbol] = normalizedValue;
      }
    });
    
    return point;
  }) || [];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b h-16 flex items-center px-4 md:px-6">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold">Compare Stocks</h1>
            <p className="text-xs md:text-sm text-muted-foreground hidden sm:block">
              Compare performance of multiple stocks side-by-side
            </p>
          </div>
          <Link href="/">
            <Button variant="outline" data-testid="button-home-nav">
              <Home className="h-4 w-4 mr-2" />
              Single Stock View
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Select Stocks to Compare</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {symbols.map((symbol, index) => (
                  <Badge 
                    key={symbol} 
                    variant="secondary"
                    className="px-3 py-1.5 text-sm flex items-center gap-2"
                    style={{ borderLeft: `3px solid ${CHART_COLORS[index % CHART_COLORS.length]}` }}
                    data-testid={`badge-symbol-${symbol}`}
                  >
                    {symbol}
                    <button
                      onClick={() => handleRemoveSymbol(symbol)}
                      disabled={symbols.length === 1}
                      className="hover:text-destructive disabled:opacity-50 disabled:cursor-not-allowed"
                      data-testid={`button-remove-${symbol}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              
              {symbols.length < 10 && (
                <div className="flex gap-2">
                  <Input
                    placeholder="Add stock symbol (e.g., TSLA)"
                    value={newSymbol}
                    onChange={(e) => setNewSymbol(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="max-w-xs"
                    data-testid="input-add-symbol"
                  />
                  <Button 
                    onClick={handleAddSymbol}
                    disabled={!newSymbol.trim() || symbols.includes(newSymbol.trim().toUpperCase())}
                    data-testid="button-add-symbol"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add
                  </Button>
                </div>
              )}
              
              <p className="text-xs text-muted-foreground">
                {symbols.length}/10 stocks selected
              </p>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <TimeRangeSelector
              selectedRange={timeRange}
              onRangeChange={setTimeRange}
            />
          </div>

          {isLoading && (
            <Card className="p-12">
              <div className="flex items-center justify-center gap-3 text-muted-foreground">
                <Loader2 className="h-6 w-6 animate-spin" />
                <p>Loading comparison data...</p>
              </div>
            </Card>
          )}

          {error && (
            <Card className="p-6 border-destructive">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                <div>
                  <h3 className="font-semibold text-destructive">Error Loading Data</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {error instanceof Error ? error.message : "Failed to fetch comparison data. Please try again."}
                  </p>
                </div>
              </div>
            </Card>
          )}

          {data && data.stocks.length > 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {data.stocks.map((stock, index) => (
                  <Card key={stock.symbol} data-testid={`card-stock-${stock.symbol}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base font-semibold">{stock.symbol}</CardTitle>
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}
                        />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-1">
                        <p className="text-2xl font-semibold" data-testid={`text-price-${stock.symbol}`}>
                          {formatCurrency(stock.currentPrice)}
                        </p>
                        {stock.priceChangePercent !== undefined && (
                          <div className={`flex items-center gap-1 text-sm ${
                            stock.priceChangePercent >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {stock.priceChangePercent >= 0 ? (
                              <TrendingUp className="h-4 w-4" />
                            ) : (
                              <TrendingDown className="h-4 w-4" />
                            )}
                            <span data-testid={`text-change-${stock.symbol}`}>
                              {formatPercent(stock.priceChangePercent)}
                            </span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card data-testid="card-comparison-chart">
                <CardHeader>
                  <CardTitle>Normalized Performance Comparison (%)</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Shows percentage change from the start of the period
                  </p>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis 
                        dataKey="date" 
                        className="text-xs"
                        tick={{ fill: 'hsl(var(--muted-foreground))' }}
                      />
                      <YAxis 
                        className="text-xs"
                        tick={{ fill: 'hsl(var(--muted-foreground))' }}
                        tickFormatter={(value) => `${value.toFixed(1)}%`}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '0.5rem',
                        }}
                        formatter={(value: number) => `${value.toFixed(2)}%`}
                      />
                      <Legend />
                      {data.stocks.map((stock, index) => (
                        <Line
                          key={stock.symbol}
                          type="monotone"
                          dataKey={stock.symbol}
                          stroke={CHART_COLORS[index % CHART_COLORS.length]}
                          strokeWidth={2}
                          dot={false}
                        />
                      ))}
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
