'use client';

import { SelectFilter } from "@/components/select/selectFilter";
import { useDashboard } from "@/contexts/dashboardContext";
import { useTheme } from "@/contexts/themeContext";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const { selectedLocationId, setSelectedLocationId } = useDashboard();
  const { theme, toggleTheme } = useTheme();
  
  return (
    <header className="flex w-full items-center justify-center py-4 sm:py-6 px-4 sm:px-16 bg-system-surface rounded-lg shadow-sm border border-system-neutral/20">
        <div className="flex w-full max-w-[1920px] items-center justify-between mx-auto sm:px-8">
          <h1 className="text-lg sm:text-3xl font-semibold sm:leading-10 tracking-tight text-system-text-primary">
              SMA
          </h1>
          <div className="flex items-center gap-3 justify-between lg:min-w-[300px] sm:min-w-[400px]">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={toggleTheme}
              className="h-9 w-9 rounded-md"
              aria-label="Alternar tema"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <SelectFilter
              value={selectedLocationId}
              onValueChange={setSelectedLocationId}
            />
          </div>          
        </div>      
    </header>
  );
}