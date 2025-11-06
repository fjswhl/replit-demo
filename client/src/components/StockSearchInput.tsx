import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface StockSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  placeholder?: string;
}

export default function StockSearchInput({
  value,
  onChange,
  onSearch,
  placeholder = "Enter stock symbol (e.g., AAPL, TSLA, GOOGL)",
}: StockSearchInputProps) {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="flex gap-2 w-full">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          data-testid="input-stock-symbol"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          className="pl-10 h-12 text-base"
        />
      </div>
      <Button
        data-testid="button-search"
        onClick={onSearch}
        className="h-12 px-6"
      >
        Search
      </Button>
    </div>
  );
}
