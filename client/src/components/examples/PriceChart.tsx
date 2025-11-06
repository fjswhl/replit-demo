import PriceChart from "../PriceChart";

export default function PriceChartExample() {
  const mockData = [
    { date: "Jan", price: 150 },
    { date: "Feb", price: 155 },
    { date: "Mar", price: 148 },
    { date: "Apr", price: 162 },
    { date: "May", price: 170 },
    { date: "Jun", price: 175 },
  ];

  return (
    <div className="p-6">
      <PriceChart data={mockData} />
    </div>
  );
}
