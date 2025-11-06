import VolumeChart from "../VolumeChart";

export default function VolumeChartExample() {
  const mockData = [
    { date: "Jan", volume: 85000000 },
    { date: "Feb", volume: 92000000 },
    { date: "Mar", volume: 78000000 },
    { date: "Apr", volume: 105000000 },
    { date: "May", volume: 88000000 },
    { date: "Jun", volume: 95000000 },
  ];

  return (
    <div className="p-6">
      <VolumeChart data={mockData} />
    </div>
  );
}
