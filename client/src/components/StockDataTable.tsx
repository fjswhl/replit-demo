import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";

export interface StockDataRow {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  adjClose: number;
}

interface StockDataTableProps {
  data: StockDataRow[];
  title?: string;
}

function formatNumber(value: number, decimals = 2): string {
  return value.toFixed(decimals);
}

function formatVolume(value: number): string {
  return value.toLocaleString();
}

export default function StockDataTable({
  data,
  title = "Historical Data",
}: StockDataTableProps) {
  if (!data || data.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">{title}</h3>
        <div className="h-64 flex items-center justify-center text-muted-foreground">
          No data available
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6" data-testid="card-data-table">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <ScrollArea className="h-[400px]">
        <Table>
          <TableHeader className="sticky top-0 bg-card z-10">
            <TableRow>
              <TableHead className="text-xs font-medium uppercase">Date</TableHead>
              <TableHead className="text-xs font-medium uppercase text-right">Open</TableHead>
              <TableHead className="text-xs font-medium uppercase text-right">High</TableHead>
              <TableHead className="text-xs font-medium uppercase text-right">Low</TableHead>
              <TableHead className="text-xs font-medium uppercase text-right">Close</TableHead>
              <TableHead className="text-xs font-medium uppercase text-right">Volume</TableHead>
              <TableHead className="text-xs font-medium uppercase text-right">Adj Close</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row, index) => (
              <TableRow key={index} data-testid={`row-data-${index}`}>
                <TableCell className="font-medium">{row.date}</TableCell>
                <TableCell className="text-right">{formatNumber(row.open)}</TableCell>
                <TableCell className="text-right">{formatNumber(row.high)}</TableCell>
                <TableCell className="text-right">{formatNumber(row.low)}</TableCell>
                <TableCell className="text-right">{formatNumber(row.close)}</TableCell>
                <TableCell className="text-right">{formatVolume(row.volume)}</TableCell>
                <TableCell className="text-right">{formatNumber(row.adjClose)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </Card>
  );
}
