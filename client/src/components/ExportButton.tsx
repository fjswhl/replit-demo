import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { parse } from "papaparse";

interface ExportButtonProps {
  data: any[];
  filename?: string;
  disabled?: boolean;
}

export default function ExportButton({
  data,
  filename = "stock_data.csv",
  disabled = false,
}: ExportButtonProps) {
  const handleExport = () => {
    if (!data || data.length === 0) {
      console.log("No data to export");
      return;
    }

    const headers = Object.keys(data[0]).join(",");
    const rows = data.map((row) =>
      Object.values(row)
        .map((value) => `"${value}"`)
        .join(",")
    );
    const csv = [headers, ...rows].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    console.log("CSV exported:", filename);
  };

  return (
    <Button
      data-testid="button-export-csv"
      variant="outline"
      onClick={handleExport}
      disabled={disabled || !data || data.length === 0}
      className="gap-2"
    >
      <Download className="h-4 w-4" />
      Export CSV
    </Button>
  );
}
