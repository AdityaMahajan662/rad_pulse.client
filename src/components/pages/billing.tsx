"use client";

import { useState } from "react";
import { Search, Plus, Download, DollarSign, TrendingUp, Clock, CheckCircle2, AlertCircle, Filter, ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const invoices = [
  { id: "INV-2026-0284", patient: "Sarah Johnson", avatar: "SJ", patientId: "P-0842", services: ["Cardiology Consult", "ECG", "Blood Panel"], amount: 1840, paid: 1840, status: "Paid", date: "Apr 15, 2026", method: "Insurance", insurance: "BlueCross" },
  { id: "INV-2026-0285", patient: "Michael Torres", avatar: "MT", patientId: "P-0843", services: ["Endocrinology Visit", "HbA1c Test", "Glucose Monitor"], amount: 950, paid: 475, status: "Partial", date: "Apr 15, 2026", method: "Cash + Insurance", insurance: "Aetna" },
  { id: "INV-2026-0286", patient: "Emma Wilson", avatar: "EW", patientId: "P-0844", services: ["Emergency Admit", "Appendectomy", "ICU 2 Days", "Anesthesia"], amount: 18500, paid: 0, status: "Pending", date: "Apr 15, 2026", method: "Insurance", insurance: "UnitedHealth" },
  { id: "INV-2026-0287", patient: "James Lee", avatar: "JL", patientId: "P-0845", services: ["ICU Admission", "Cardiac Catheterization", "Medications"], amount: 32000, paid: 0, status: "Processing", date: "Apr 14, 2026", method: "Insurance", insurance: "Medicare" },
  { id: "INV-2026-0288", patient: "Olivia Brown", avatar: "OB", patientId: "P-0846", services: ["Orthopedic Surgery", "X-Ray", "Physiotherapy x3"], amount: 12400, paid: 12400, status: "Paid", date: "Apr 12, 2026", method: "Credit Card", insurance: "Cigna" },
  { id: "INV-2026-0289", patient: "Robert Garcia", avatar: "RG", patientId: "P-0847", services: ["Oncology Consultation", "PET Scan", "Chemotherapy Session"], amount: 8750, paid: 4375, status: "Partial", date: "Apr 13, 2026", method: "Insurance", insurance: "Humana" },
];

const revenueData = [
  { day: "Mon", revenue: 28000, expenses: 18000 },
  { day: "Tue", revenue: 32000, expenses: 21000 },
  { day: "Wed", revenue: 25000, expenses: 17000 },
  { day: "Thu", revenue: 38000, expenses: 24000 },
  { day: "Fri", revenue: 41000, expenses: 28000 },
  { day: "Sat", revenue: 22000, expenses: 15000 },
  { day: "Sun", revenue: 18000, expenses: 12000 },
];

const statusStyles: Record<string, { badge: string; icon: React.ReactNode }> = {
  Paid: { badge: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> },
  Partial: { badge: "bg-amber-50 text-amber-700 border-amber-200", icon: <Clock className="w-3.5 h-3.5 text-amber-500" /> },
  Pending: { badge: "bg-blue-50 text-blue-700 border-blue-200", icon: <Clock className="w-3.5 h-3.5 text-blue-500" /> },
  Processing: { badge: "bg-purple-50 text-purple-700 border-purple-200", icon: <AlertCircle className="w-3.5 h-3.5 text-purple-500" /> },
};

export function BillingPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = invoices.filter((inv) => {
    const matchSearch = inv.patient.toLowerCase().includes(search.toLowerCase()) ||
      inv.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || inv.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const totalRevenue = invoices.reduce((s, i) => s + i.paid, 0);
  const totalPending = invoices.reduce((s, i) => s + (i.amount - i.paid), 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Monthly Revenue", value: "$210,450", sub: "+15.4% vs last month", icon: DollarSign, color: "bg-emerald-50 text-emerald-600" },
          { label: "Total Collected", value: `$${(totalRevenue / 1000).toFixed(1)}k`, sub: "From shown invoices", icon: CheckCircle2, color: "bg-blue-50 text-blue-600" },
          { label: "Outstanding", value: `$${(totalPending / 1000).toFixed(1)}k`, sub: "Awaiting payment", icon: Clock, color: "bg-amber-50 text-amber-600" },
          { label: "Collection Rate", value: "87%", sub: "Industry avg: 82%", icon: TrendingUp, color: "bg-violet-50 text-violet-600" },
        ].map((s) => (
          <Card key={s.label} className="border-border/60 shadow-sm">
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${s.color}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-xl font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.sub}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Revenue Chart */}
        <Card className="col-span-2 border-border/60 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">Weekly Revenue</CardTitle>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={revenueData} margin={{ top: 0, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.52 0.2 250)" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="oklch(0.52 0.2 250)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.01 240)" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} formatter={(v) => [`$${Number(v).toLocaleString()}`]} />
                <Area type="monotone" dataKey="revenue" stroke="oklch(0.52 0.2 250)" strokeWidth={2} fill="url(#gradRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Payment Breakdown */}
        <Card className="border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Payment Methods</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            {[
              { method: "Insurance", pct: 68, amount: "$143,106", color: "bg-primary" },
              { method: "Credit Card", pct: 18, amount: "$37,881", color: "bg-emerald-500" },
              { method: "Cash", pct: 9, amount: "$18,941", color: "bg-amber-500" },
              { method: "Bank Transfer", pct: 5, amount: "$10,523", color: "bg-violet-500" },
            ].map((m) => (
              <div key={m.method}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium">{m.method}</span>
                  <span className="text-muted-foreground">{m.pct}% · {m.amount}</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${m.color}`} style={{ width: `${m.pct}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Invoices Table */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search invoices..." className="pl-9 w-64 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="h-9 gap-2">
                    <Filter className="w-3.5 h-3.5" /> {filterStatus} <ChevronDown className="w-3.5 h-3.5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {["All", "Paid", "Partial", "Pending", "Processing"].map((s) => (
                    <DropdownMenuItem key={s} onClick={() => setFilterStatus(s)}>{s}</DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-9 gap-2">
                <Download className="w-3.5 h-3.5" /> Export
              </Button>
              <Button size="sm" className="h-9 gap-2">
                <Plus className="w-3.5 h-3.5" /> New Invoice
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/60 bg-muted/30">
                {["Invoice", "Patient", "Services", "Amount", "Paid", "Balance", "Method", "Date", "Status", ""].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {filtered.map((inv) => {
                const balance = inv.amount - inv.paid;
                const s = statusStyles[inv.status];
                return (
                  <tr key={inv.id} className="hover:bg-muted/20 transition-colors cursor-pointer">
                    <td className="px-4 py-3.5">
                      <span className="text-xs font-mono text-muted-foreground">{inv.id}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-[10px] font-bold text-primary">{inv.avatar}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium">{inv.patient}</p>
                          <p className="text-[10px] text-muted-foreground">{inv.patientId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 max-w-[200px]">
                      <p className="text-xs text-muted-foreground truncate">{inv.services.join(", ")}</p>
                    </td>
                    <td className="px-4 py-3.5 text-sm font-semibold">${inv.amount.toLocaleString()}</td>
                    <td className="px-4 py-3.5 text-sm text-emerald-600 font-medium">${inv.paid.toLocaleString()}</td>
                    <td className="px-4 py-3.5">
                      <span className={`text-sm font-medium ${balance > 0 ? "text-red-600" : "text-muted-foreground"}`}>
                        ${balance.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted-foreground">{inv.method}</td>
                    <td className="px-4 py-3.5 text-xs text-muted-foreground">{inv.date}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        {s.icon}
                        <Badge className={`text-[11px] px-2 border ${s.badge}`}>{inv.status}</Badge>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <Button variant="ghost" size="sm" className="h-7 text-xs text-primary px-2">View</Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
