"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { SortBy } from "@/types/filters";

interface SortSelectProps {
  value: SortBy;
  onValueChange: (value: SortBy) => void;
}

export const SortSelect = ({ value, onValueChange }: SortSelectProps) => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground whitespace-nowrap hidden sm:inline">Sort by:</span>
      <Select value={value} onValueChange={(v) => onValueChange(v as SortBy)}>
        <SelectTrigger className="w-[160px] h-9">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent align="end">
          <SelectItem value="newest">Newest First</SelectItem>
          <SelectItem value="oldest">Oldest First</SelectItem>
          <SelectItem value="salary_desc">Salary: High to Low</SelectItem>
          <SelectItem value="salary_asc">Salary: Low to High</SelectItem>
          <SelectItem value="most_openings">Most Openings</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
