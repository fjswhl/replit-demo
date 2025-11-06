import { Button } from "@/components/ui/button";

export type TimeRange = "1D" | "1W" | "1M" | "3M" | "1Y" | "5Y";

interface TimeRangeSelectorProps {
  selected: TimeRange;
  onSelect: (range: TimeRange) => void;
}

const timeRanges: TimeRange[] = ["1D", "1W", "1M", "3M", "1Y", "5Y"];

export default function TimeRangeSelector({
  selected,
  onSelect,
}: TimeRangeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {timeRanges.map((range) => (
        <Button
          key={range}
          data-testid={`button-timerange-${range}`}
          variant={selected === range ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(range)}
          className="rounded-full min-w-[3rem]"
        >
          {range}
        </Button>
      ))}
    </div>
  );
}
