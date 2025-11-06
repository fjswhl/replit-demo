import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, ArrowDown } from "lucide-react";

interface MetricData {
  label: string;
  value: string;
  change?: number;
  changePercent?: number;
}

interface FinancialMetricsGridProps {
  currentPrice?: MetricData;
  marketCap?: MetricData;
  peRatio?: MetricData;
  fiftyTwoWeekRange?: MetricData;
  volume?: MetricData;
}

function MetricCard({ metric }: { metric: MetricData }) {
  const hasChange = metric.change !== undefined && metric.changePercent !== undefined;
  const isPositive = metric.change ? metric.change > 0 : false;

  return (
    <Card data-testid={`card-metric-${metric.label.toLowerCase().replace(/\s+/g, '-')}`} className="p-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          {metric.label}
        </p>
        <div className="flex items-end justify-between">
          <p className="text-2xl font-semibold" data-testid={`text-${metric.label.toLowerCase().replace(/\s+/g, '-')}`}>
            {metric.value}
          </p>
          {hasChange && (
            <Badge
              variant={isPositive ? "default" : "destructive"}
              className="gap-1"
              data-testid={`badge-change-${metric.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {isPositive ? (
                <ArrowUp className="h-3 w-3" />
              ) : (
                <ArrowDown className="h-3 w-3" />
              )}
              {metric.changePercent?.toFixed(2)}%
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
}

export default function FinancialMetricsGrid({
  currentPrice,
  marketCap,
  peRatio,
  fiftyTwoWeekRange,
  volume,
}: FinancialMetricsGridProps) {
  const metrics = [currentPrice, marketCap, peRatio, fiftyTwoWeekRange].filter(
    (m): m is MetricData => m !== undefined
  );

  if (metrics.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <MetricCard key={index} metric={metric} />
      ))}
    </div>
  );
}
