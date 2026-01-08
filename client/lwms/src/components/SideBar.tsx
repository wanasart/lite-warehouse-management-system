"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Package,
  Settings,
} from "lucide-react";

type SidebarProps = {
  collapsed: boolean;
};

const menus = [
  { title: "Dashboard", href: "/", icon: LayoutDashboard },
  { title: "Inventory", href: "/inventory", icon: Package },
  { title: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar({ collapsed }: SidebarProps) {
  return (
    <aside
      className={cn(
        "border-r bg-background transition-all duration-300",
        collapsed ? "w-16" : "w-60"
      )}
    >
      <nav className="p-2 space-y-1">
        {menus.map((menu) => (
          <Link
            key={menu.title}
            href={menu.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted",
              collapsed && "justify-center"
            )}
          >
            <menu.icon className="h-5 w-5" />
            {!collapsed && <span>{menu.title}</span>}
          </Link>
        ))}
      </nav>
    </aside>
  );
}