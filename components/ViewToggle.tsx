"use client";

import { Button } from "./ui/button";
import { List, LayoutPanelLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export type ViewMode = "pagination" | "infinite";

interface ViewToggleProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export const ViewToggle = ({ mode, onChange }: ViewToggleProps) => {
  return (
    <div className="flex items-center bg-muted p-1 rounded-lg border">
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          "h-7 gap-1.5 text-xs font-semibold transition-all",
          mode === "pagination"
            ? "bg-background shadow-sm hover:bg-background"
            : "text-muted-foreground"
        )}
        onClick={() => onChange("pagination")}
      >
        <List className="h-3.5 w-3.5" />
        Pages
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          "h-7 gap-1.5 text-xs font-semibold transition-all",
          mode === "infinite"
            ? "bg-background shadow-sm hover:bg-background"
            : "text-muted-foreground"
        )}
        onClick={() => onChange("infinite")}
      >
        <LayoutPanelLeft className="h-3.5 w-3.5" />
        Infinite
      </Button>
    </div>
  );
};
