import { useState } from "react";
import TimeRangeSelector, { TimeRange } from "../TimeRangeSelector";

export default function TimeRangeSelectorExample() {
  const [selected, setSelected] = useState<TimeRange>("1M");

  const handleSelect = (range: TimeRange) => {
    setSelected(range);
    console.log("Time range selected:", range);
  };

  return (
    <div className="p-6">
      <TimeRangeSelector selected={selected} onSelect={handleSelect} />
    </div>
  );
}
