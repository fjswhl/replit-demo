import { useState } from "react";
import StockSearchInput from "../StockSearchInput";

export default function StockSearchInputExample() {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    console.log("Search triggered for:", value);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <StockSearchInput
        value={value}
        onChange={setValue}
        onSearch={handleSearch}
      />
    </div>
  );
}
