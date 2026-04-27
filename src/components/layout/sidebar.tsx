"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Stethoscope,
  Building2,
  Pill,
  CreditCard,
  FileText,
  Settings,
  Bell,
  ChevronRight,
  Activity,
  Bed,
  FlaskConical,
  Ambulance,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

const navItems = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/", icon: LayoutDashboard },
      { label: "Analytics", href: "/analytics", icon: Activity },
    ],
  },
  {
    title: "Patient Care",
    items: [
      { label: "Patients", href: "/patients", icon: Users, badge: "2,847" },
      { label: "Appointments", href: "/appointments", icon: Calendar, badge: "12" },
      { label: "Admissions", href: "/admissions", icon: Bed },
      { label: "Emergency", href: "/emergency", icon: Ambulance, badge: "3", badgeVariant: "destructive" as const },
    ],
  },
  {
    title: "Medical Staff",
    items: [
      { label: "Doctors", href: "/doctors", icon: Stethoscope },
      { label: "Departments", href: "/departments", icon: Building2 },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Pharmacy", href: "/pharmacy", icon: Pill },
      { label: "Laboratory", href: "/laboratory", icon: FlaskConical },
      { label: "Billing", href: "/billing", icon: CreditCard },
      { label: "Reports", href: "/reports", icon: FileText },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 flex flex-col bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-sidebar-primary/20 ring-1 ring-sidebar-primary/30">
          <Activity className="w-5 h-5 text-sidebar-primary" />
        </div>
        <div>
          <p className="text-sidebar-foreground font-bold text-base leading-none">MediCore</p>
          <p className="text-sidebar-foreground/50 text-xs mt-0.5">HMS v2.0</p>
        </div>
      </div>

      {/* Nav */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-6">
          {navItems.map((section) => (
            <div key={section.title}>
              <p className="text-sidebar-foreground/40 text-[11px] font-semibold uppercase tracking-widest px-3 mb-2">
                {section.title}
              </p>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group",
                          isActive
                            ? "bg-sidebar-primary text-white shadow-sm"
                            : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                        )}
                      >
                        <item.icon
                          className={cn(
                            "w-4.5 h-4.5 flex-shrink-0",
                            isActive ? "text-white" : "text-sidebar-foreground/50 group-hover:text-sidebar-foreground"
                          )}
                          style={{ width: "18px", height: "18px" }}
                        />
                        <span className="flex-1">{item.label}</span>
                        {item.badge && (
                          <Badge
                            variant={item.badgeVariant || "secondary"}
                            className={cn(
                              "text-[10px] px-1.5 py-0 h-4 min-w-[18px] justify-center",
                              isActive
                                ? "bg-white/20 text-white border-white/20"
                                : item.badgeVariant === "destructive"
                                ? "bg-destructive/15 text-destructive border-destructive/20"
                                : "bg-sidebar-accent text-sidebar-foreground/60 border-sidebar-border"
                            )}
                          >
                            {item.badge}
                          </Badge>
                        )}
                        {isActive && (
                          <ChevronRight className="w-3.5 h-3.5 text-white/60" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </ScrollArea>

      {/* Bottom */}
      <div className="border-t border-sidebar-border p-3 space-y-0.5">
        <Link
          href="/notifications"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-all"
        >
          <Bell style={{ width: "18px", height: "18px" }} className="text-sidebar-foreground/50" />
          <span className="flex-1">Notifications</span>
          <Badge className="text-[10px] px-1.5 py-0 h-4 bg-sidebar-primary/80 text-white border-0">5</Badge>
        </Link>
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-all"
        >
          <Settings style={{ width: "18px", height: "18px" }} className="text-sidebar-foreground/50" />
          <span>Settings</span>
        </Link>
      </div>

      {/* User */}
      <div className="border-t border-sidebar-border px-4 py-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-sidebar-primary/30 flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-bold text-sidebar-primary">DR</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sidebar-foreground text-xs font-semibold truncate">Dr. Rebecca Mills</p>
          <p className="text-sidebar-foreground/40 text-[10px] truncate">Chief Administrator</p>
        </div>
      </div>
    </aside>
  );
}
