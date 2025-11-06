import { z } from "zod";

export const stockQuoteSchema = z.object({
  symbol: z.string(),
  regularMarketPrice: z.number().optional(),
  regularMarketChange: z.number().optional(),
  regularMarketChangePercent: z.number().optional(),
  marketCap: z.number().optional(),
  fiftyTwoWeekLow: z.number().optional(),
  fiftyTwoWeekHigh: z.number().optional(),
  trailingPE: z.number().optional(),
  regularMarketVolume: z.number().optional(),
});

export const historicalDataPointSchema = z.object({
  date: z.string(),
  open: z.number(),
  high: z.number(),
  low: z.number(),
  close: z.number(),
  volume: z.number(),
  adjClose: z.number(),
});

export const stockDataResponseSchema = z.object({
  quote: stockQuoteSchema,
  history: z.array(historicalDataPointSchema),
});

export type StockQuote = z.infer<typeof stockQuoteSchema>;
export type HistoricalDataPoint = z.infer<typeof historicalDataPointSchema>;
export type StockDataResponse = z.infer<typeof stockDataResponseSchema>;
