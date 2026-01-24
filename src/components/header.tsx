'use client';

import { DropdownMenuAvatar } from "@/components/dropdownMenuAvatar";
import { SelectFilter } from "./selectFilter";
import { useDashboard } from "@/contexts/dashboardContext";

export default function Header() {
  const { selectedLocationId, setSelectedLocationId } = useDashboard();
  
  return (
    <header className="flex w-full items-center justify-center py-4 sm:py-6 px-4 sm:px-16 bg-white rounded-lg shadow-sm border border-gray-100">
        <div className="flex w-full max-w-[1920px] items-center justify-between mx-auto sm:px-8">
          <h1 className="text-lg sm:text-3xl font-semibold sm:leading-10 tracking-tight text-black dark:text-zinc-50">
              SMA
          </h1>
          <div className="flex items-center justify-between lg:min-w-[300px] sm:min-w-[400px]">
            <SelectFilter
              value={selectedLocationId}
              onValueChange={setSelectedLocationId}
            />
            {/* <DropdownMenuAvatar /> */}
          </div>          
        </div>      
    </header>
  );
}