"use client";

import { Bell, Search, Sun, Moon, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "next-themes";
import { Badge } from "@/components/ui/badge";
import { usePathname } from "next/navigation";

const pageTitles: Record<string, { title: string; description: string }> = {
  "/": { title: "Dashboard", description: "Welcome back, Dr. Mills" },
  "/analytics": { title: "Analytics", description: "Hospital performance metrics" },
  "/patients": { title: "Patients", description: "Manage patient records" },
  "/appointments": { title: "Appointments", description: "Schedule & manage appointments" },
  "/admissions": { title: "Admissions", description: "Inpatient management" },
  "/emergency": { title: "Emergency", description: "Emergency room status" },
  "/doctors": { title: "Doctors", description: "Medical staff directory" },
  "/departments": { title: "Departments", description: "Hospital departments" },
  "/pharmacy": { title: "Pharmacy", description: "Medication management" },
  "/laboratory": { title: "Laboratory", description: "Lab tests & results" },
  "/billing": { title: "Billing", description: "Financial management" },
  "/reports": { title: "Reports", description: "Generate & view reports" },
  "/settings": { title: "Settings", description: "System configuration" },
};

export function Topbar() {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const page = pageTitles[pathname] || { title: "MediCore", description: "Hospital Management System" };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-8 py-4 bg-background/90 backdrop-blur-sm border-b border-border">
      <div>
        <h1 className="text-xl font-bold text-foreground leading-none">{page.title}</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{page.description}</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search patients, doctors..."
            className="pl-9 w-64 h-9 text-sm bg-muted/40 border-border/60 focus-visible:ring-primary/30"
          />
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="relative h-9 w-9"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>

        <Button variant="ghost" size="icon" className="relative h-9 w-9">
          <Bell className="h-4 w-4" />
          <Badge className="absolute -top-0.5 -right-0.5 h-4 w-4 p-0 text-[9px] flex items-center justify-center bg-destructive border-0">
            5
          </Badge>
        </Button>

        <div className="flex items-center gap-2 pl-3 border-l border-border">
          <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center">
            <span className="text-xs font-bold text-primary">DR</span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold leading-none">Dr. Mills</p>
            <p className="text-xs text-muted-foreground mt-0.5">Admin</p>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
        </div>
      </div>
    </header>
  );
}
