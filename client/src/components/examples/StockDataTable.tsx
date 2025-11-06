import StockDataTable from "../StockDataTable";

export default function StockDataTableExample() {
  const mockData = [
    { date: "2024-01-15", open: 175.20, high: 178.50, low: 174.80, close: 177.25, volume: 85000000, adjClose: 177.25 },
    { date: "2024-01-14", open: 173.50, high: 176.30, low: 172.90, close: 175.80, volume: 92000000, adjClose: 175.80 },
    { date: "2024-01-13", open: 171.80, high: 174.20, low: 171.20, close: 173.90, volume: 78000000, adjClose: 173.90 },
    { date: "2024-01-12", open: 170.50, high: 172.40, low: 169.80, close: 171.60, volume: 105000000, adjClose: 171.60 },
    { date: "2024-01-11", open: 168.90, high: 171.20, low: 168.30, close: 170.40, volume: 88000000, adjClose: 170.40 },
  ];

  return (
    <div className="p-6">
      <StockDataTable data={mockData} />
    </div>
  );
}
