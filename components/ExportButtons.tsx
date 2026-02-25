"use client";

import { Button } from "./ui/button";
import { Download, FileText } from "lucide-react";
import { exportToCSV, exportToPDF } from "@/lib/utils/export";
import { Job } from "@/types/job";
import { Filters } from "@/types/filters";

interface ExportButtonsProps {
  filteredJobs: Job[];
  filters: Filters;
}

export const ExportButtons = ({ filteredJobs, filters }: ExportButtonsProps) => {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        className="h-9 gap-2 text-xs font-semibold"
        onClick={() => exportToCSV(filteredJobs)}
      >
        <Download className="h-3.5 w-3.5" />
        CSV
      </Button>
      <Button
        variant="outline"
        size="sm"
        className="h-9 gap-2 text-xs font-semibold"
        onClick={() => exportToPDF(filteredJobs, filters)}
      >
        <FileText className="h-3.5 w-3.5" />
        PDF
      </Button>
    </div>
  );
};
