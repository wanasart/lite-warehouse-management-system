"use client";

import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

type NavbarProps = {
  onToggleSidebar: () => void;
};

export function Navbar({ onToggleSidebar }: NavbarProps) {
  return (
    <header className="h-14 flex items-center gap-4 border-b px-4 bg-background">
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleSidebar}
      >
        <Menu className="h-5 w-5" />
      </Button>

      <span className="font-semibold">
        Lite Warehouse Management System
      </span>
    </header>
  );
}