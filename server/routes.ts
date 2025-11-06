import type { Express } from "express";
import { createServer, type Server } from "http";
import yahooFinance from "yahoo-finance2";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/stock/:symbol", async (req, res) => {
    try {
      const symbol = req.params.symbol.toUpperCase();
      const period = req.query.period as string || "1mo";

      const periodMap: { [key: string]: string } = {
        "1D": "1d",
        "1W": "5d",
        "1M": "1mo",
        "3M": "3mo",
        "1Y": "1y",
        "5Y": "5y",
      };

      const yahooPeriod = periodMap[period] || "1mo";

      const [quote, history] = await Promise.all([
        yahooFinance.quote(symbol) as Promise<any>,
        yahooFinance.chart(symbol, {
          period1: new Date(Date.now() - getPeriodMilliseconds(yahooPeriod)),
          period2: new Date(),
          interval: getIntervalForPeriod(yahooPeriod),
        }) as Promise<any>,
      ]);

      if (!quote || !history) {
        return res.status(404).json({ error: "Stock symbol not found" });
      }

      const historicalData = (history.quotes || []).map((q: any) => ({
        date: new Date(q.date).toISOString().split("T")[0],
        open: q.open || 0,
        high: q.high || 0,
        low: q.low || 0,
        close: q.close || 0,
        volume: q.volume || 0,
        adjClose: q.adjclose || q.close || 0,
      }));

      const response = {
        quote: {
          symbol: quote.symbol,
          regularMarketPrice: quote.regularMarketPrice,
          regularMarketChange: quote.regularMarketChange,
          regularMarketChangePercent: quote.regularMarketChangePercent,
          marketCap: quote.marketCap,
          fiftyTwoWeekLow: quote.fiftyTwoWeekLow,
          fiftyTwoWeekHigh: quote.fiftyTwoWeekHigh,
          trailingPE: quote.trailingPE,
          regularMarketVolume: quote.regularMarketVolume,
        },
        history: historicalData,
      };

      res.json(response);
    } catch (error: any) {
      console.error("Error fetching stock data:", error);
      
      if (error.message?.includes("No data found")) {
        return res.status(404).json({ error: "Stock symbol not found" });
      }
      
      res.status(500).json({ 
        error: "Failed to fetch stock data",
        details: error.message 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function getPeriodMilliseconds(period: string): number {
  const periodMap: { [key: string]: number } = {
    "1d": 24 * 60 * 60 * 1000,
    "5d": 5 * 24 * 60 * 60 * 1000,
    "1mo": 30 * 24 * 60 * 60 * 1000,
    "3mo": 90 * 24 * 60 * 60 * 1000,
    "1y": 365 * 24 * 60 * 60 * 1000,
    "5y": 5 * 365 * 24 * 60 * 60 * 1000,
  };
  return periodMap[period] || periodMap["1mo"];
}

function getIntervalForPeriod(period: string): string {
  const intervalMap: { [key: string]: string } = {
    "1d": "5m",
    "5d": "15m",
    "1mo": "1d",
    "3mo": "1d",
    "1y": "1wk",
    "5y": "1mo",
  };
  return intervalMap[period] || "1d";
}
