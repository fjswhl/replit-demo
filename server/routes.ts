import type { Express } from "express";
import { createServer, type Server } from "http";
import YahooFinanceAPI from "yahoo-finance2";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/compare", async (req, res) => {
    try {
      const symbolsParam = req.query.symbols as string;
      const period = req.query.period as string || "1M";

      if (!symbolsParam) {
        return res.status(400).json({ error: "Symbols parameter is required" });
      }

      const symbols = symbolsParam.split(",").map(s => s.trim().toUpperCase()).filter(Boolean);

      if (symbols.length === 0) {
        return res.status(400).json({ error: "At least one symbol is required" });
      }

      if (symbols.length > 10) {
        return res.status(400).json({ error: "Maximum 10 symbols allowed" });
      }

      const periodMap: { [key: string]: string } = {
        "1D": "1d",
        "1W": "5d",
        "1M": "1mo",
        "3M": "3mo",
        "1Y": "1y",
        "5Y": "5y",
      };

      const yahooPeriod = periodMap[period] || "1mo";

      const stocksData = await Promise.all(
        symbols.map(async (symbol) => {
          try {
            const [quote, history] = await Promise.all([
              YahooFinanceAPI.quoteSummary(symbol, { modules: ["price"] }) as Promise<any>,
              YahooFinanceAPI.chart(symbol, {
                period1: new Date(Date.now() - getPeriodMilliseconds(yahooPeriod)),
                period2: new Date(),
                interval: getIntervalForPeriod(yahooPeriod) as any,
              }) as Promise<any>,
            ]);

            const priceData = quote?.price || {};
            const historicalData = (history?.quotes || []).map((q: any) => ({
              date: new Date(q.date).toISOString().split("T")[0],
              close: q.close || 0,
            }));

            return {
              symbol: priceData.symbol || symbol,
              currentPrice: priceData.regularMarketPrice,
              priceChange: priceData.regularMarketChange,
              priceChangePercent: priceData.regularMarketChangePercent,
              history: historicalData,
            };
          } catch (error) {
            console.error(`Error fetching data for ${symbol}:`, error);
            return null;
          }
        })
      );

      const validStocks = stocksData.filter(Boolean);

      if (validStocks.length === 0) {
        return res.status(404).json({ error: "No valid stock data found" });
      }

      res.json({
        stocks: validStocks,
        period,
      });
    } catch (error: any) {
      console.error("Error fetching comparison data:", error);
      res.status(500).json({ 
        error: "Failed to fetch comparison data",
        details: error.message 
      });
    }
  });

  app.get("/api/stock/:symbol", async (req, res) => {
    try {
      const symbol = req.params.symbol.toUpperCase();
      const period = req.query.period as string || "1M";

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
        YahooFinanceAPI.quoteSummary(symbol, { modules: ["price", "summaryDetail"] }) as Promise<any>,
        YahooFinanceAPI.chart(symbol, {
          period1: new Date(Date.now() - getPeriodMilliseconds(yahooPeriod)),
          period2: new Date(),
          interval: getIntervalForPeriod(yahooPeriod) as any,
        }) as Promise<any>,
      ]);

      if (!quote || !history) {
        return res.status(404).json({ error: "Stock symbol not found" });
      }

      const priceData = quote.price || {};
      const summaryDetail = quote.summaryDetail || {};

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
          symbol: priceData.symbol || symbol,
          regularMarketPrice: priceData.regularMarketPrice,
          regularMarketChange: priceData.regularMarketChange,
          regularMarketChangePercent: priceData.regularMarketChangePercent,
          marketCap: priceData.marketCap,
          fiftyTwoWeekLow: summaryDetail.fiftyTwoWeekLow,
          fiftyTwoWeekHigh: summaryDetail.fiftyTwoWeekHigh,
          trailingPE: summaryDetail.trailingPE,
          regularMarketVolume: priceData.regularMarketVolume,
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
