import FinancialMetricsGrid from "../FinancialMetricsGrid";

export default function FinancialMetricsGridExample() {
  return (
    <div className="p-6">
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
    </div>
  );
}
