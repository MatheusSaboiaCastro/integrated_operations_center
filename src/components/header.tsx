'use client';

import { DropdownMenuAvatar } from "@/components/dropdownMenuAvatar";

export default function Header() {
  return (
    <header className="flex w-full items-center justify-center py-8 px-16 bg-white dark:bg-black fixed top-0 left-0 right-0 z-10 shadow-md">
        <div className="flex w-full max-w-[1920px] items-center justify-between mx-auto px-8">
          <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
              SMA
          </h1>
          <DropdownMenuAvatar />
        </div>      
    </header>
  );
}