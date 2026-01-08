"use client";

import { useState } from "react";
import { Navbar } from "./NavBar";
import { Sidebar } from "./SideBar";

type UIProviderProps = {
  children: React.ReactNode;
};

export function UIProvider({ children }: UIProviderProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="h-screen flex flex-col">
      {/* Top Navbar */}
      <Navbar
        onToggleSidebar={() =>
          setSidebarCollapsed((prev) => !prev)
        }
      />

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar collapsed={sidebarCollapsed} />

        <main className="flex-1 overflow-auto bg-muted/40 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
