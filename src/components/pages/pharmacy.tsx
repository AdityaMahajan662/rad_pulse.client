"use client";

import { useState } from "react";
import { Search, Plus, AlertTriangle, Package, TrendingDown, CheckCircle2, Filter, ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const medications = [
  { id: "MED-001", name: "Metformin 500mg", category: "Antidiabetic", stock: 2400, minStock: 500, unit: "tablets", supplier: "PharmaCorp", expiry: "Dec 2027", price: 0.12, status: "In Stock" },
  { id: "MED-002", name: "Lisinopril 10mg", category: "ACE Inhibitor", stock: 1800, minStock: 400, unit: "tablets", supplier: "MedSupply", expiry: "Mar 2027", price: 0.18, status: "In Stock" },
  { id: "MED-003", name: "Atorvastatin 20mg", category: "Statin", stock: 320, minStock: 400, unit: "tablets", supplier: "BioMed", expiry: "Jun 2027", price: 0.35, status: "Low Stock" },
  { id: "MED-004", name: "Amoxicillin 500mg", category: "Antibiotic", stock: 0, minStock: 200, unit: "capsules", supplier: "PharmaCorp", expiry: "Aug 2026", price: 0.45, status: "Out of Stock" },
  { id: "MED-005", name: "Omeprazole 20mg", category: "PPI", stock: 2100, minStock: 300, unit: "capsules", supplier: "MedSupply", expiry: "Jan 2028", price: 0.22, status: "In Stock" },
  { id: "MED-006", name: "Morphine 10mg/mL", category: "Opioid", stock: 180, minStock: 50, unit: "vials", supplier: "ControlPharma", expiry: "Sep 2026", price: 4.50, status: "In Stock" },
  { id: "MED-007", name: "Insulin Glargine", category: "Insulin", stock: 95, minStock: 100, unit: "pens", supplier: "InsulinCo", expiry: "Nov 2026", price: 28.0, status: "Low Stock" },
  { id: "MED-008", name: "Adrenaline 1mg/mL", category: "Emergency", stock: 240, minStock: 80, unit: "ampules", supplier: "EmergMed", expiry: "Mar 2027", price: 3.20, status: "In Stock" },
];

const recentPrescriptions = [
  { patient: "Sarah Johnson", doctor: "Dr. Chen Wei", medication: "Lisinopril 10mg", qty: 30, status: "Dispensed", time: "10 min ago" },
  { patient: "Michael Torres", doctor: "Dr. Patel", medication: "Metformin 500mg", qty: 60, status: "Processing", time: "25 min ago" },
  { patient: "James Lee", doctor: "Dr. Ahmed", medication: "Morphine 10mg", qty: 5, status: "Pending Approval", time: "1 hr ago" },
  { patient: "Linda Martinez", doctor: "Dr. Hassan", medication: "Omeprazole 20mg", qty: 28, status: "Dispensed", time: "2 hr ago" },
];

const statusStyles: Record<string, string> = {
  "In Stock": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Low Stock": "bg-amber-50 text-amber-700 border-amber-200",
  "Out of Stock": "bg-red-50 text-red-700 border-red-200",
};

const rxStatusStyles: Record<string, string> = {
  Dispensed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Processing: "bg-blue-50 text-blue-700 border-blue-200",
  "Pending Approval": "bg-amber-50 text-amber-700 border-amber-200",
};

export function PharmacyPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = medications.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || m.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Medications", value: "1,240", icon: Package, color: "bg-blue-50 text-blue-600" },
          { label: "Low Stock Items", value: "28", icon: AlertTriangle, color: "bg-amber-50 text-amber-600" },
          { label: "Out of Stock", value: "7", icon: TrendingDown, color: "bg-red-50 text-red-600" },
          { label: "Dispensed Today", value: "384", icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600" },
        ].map((s) => (
          <Card key={s.label} className="border-border/60 shadow-sm">
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${s.color}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-bold">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Inventory */}
        <Card className="col-span-2 border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Medication Inventory</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search..." className="pl-9 w-48 h-8 text-sm" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs">
                      <Filter className="w-3.5 h-3.5" />{filterStatus}<ChevronDown className="w-3 h-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {["All", "In Stock", "Low Stock", "Out of Stock"].map((s) => (
                      <DropdownMenuItem key={s} onClick={() => setFilterStatus(s)}>{s}</DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button size="sm" className="h-8 gap-1.5 text-xs">
                  <Plus className="w-3.5 h-3.5" /> Add
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/60 bg-muted/30">
                  {["Medication", "Category", "Stock", "Min Stock", "Expiry", "Price", "Status"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {filtered.map((m) => {
                  const pct = Math.min(100, Math.round((m.stock / (m.minStock * 4)) * 100));
                  return (
                    <tr key={m.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3">
                        <p className="text-sm font-semibold">{m.name}</p>
                        <p className="text-xs text-muted-foreground">{m.id}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{m.category}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${m.status === "Out of Stock" ? "bg-red-500" : m.status === "Low Stock" ? "bg-amber-500" : "bg-emerald-500"}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{m.stock}</span>
                          <span className="text-xs text-muted-foreground">{m.unit}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{m.minStock}</td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{m.expiry}</td>
                      <td className="px-4 py-3 text-sm">${m.price.toFixed(2)}</td>
                      <td className="px-4 py-3">
                        <Badge className={`text-[11px] px-2 border ${statusStyles[m.status]}`}>{m.status}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Recent Prescriptions */}
        <Card className="border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Recent Prescriptions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            {recentPrescriptions.map((rx, i) => (
              <div key={i} className="p-3 rounded-lg border border-border/60 hover:bg-muted/20 transition-colors">
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-sm font-semibold">{rx.patient}</p>
                  <Badge className={`text-[10px] px-1.5 border ${rxStatusStyles[rx.status]}`}>{rx.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{rx.medication} × {rx.qty}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{rx.doctor} · {rx.time}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
