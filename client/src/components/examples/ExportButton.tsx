import ExportButton from "../ExportButton";

export default function ExportButtonExample() {
  const mockData = [
    { date: "2024-01-15", open: 175.20, close: 177.25, volume: 85000000 },
    { date: "2024-01-14", open: 173.50, close: 175.80, volume: 92000000 },
    { date: "2024-01-13", open: 171.80, close: 173.90, volume: 78000000 },
  ];

  return (
    <div className="p-6 flex gap-4">
      <ExportButton data={mockData} filename="example_stock_data.csv" />
      <ExportButton data={[]} disabled />
    </div>
  );
}
