"use client";
import { Moon, Sun } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  onToggleDarkMode: () => void;
  isDarkMode: boolean;
}

export const Header = ({ onToggleDarkMode, isDarkMode }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-primary-foreground font-bold text-xl">wm</span>
          </div>
          <div className="flex flex-col">
            <h1 className="font-bold text-xl tracking-tight leading-none">JobPortal</h1>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest mt-0.5">windmark</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleDarkMode}
            className="rounded-full h-10 w-10 hover:bg-muted"
          >
            {isDarkMode ? <Sun className="h-[1.2rem] w-[1.2rem] transition-all" /> : <Moon className="h-[1.2rem] w-[1.2rem] transition-all" />}
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </div>
    </header>
  )
}

