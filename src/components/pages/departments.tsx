"use client";

import { Users, Stethoscope, Bed, TrendingUp, MoreHorizontal, ChevronRight, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const departments = [
  { id: "D-01", name: "Cardiology", head: "Dr. Chen Wei", staff: 12, patients: 45, beds: { total: 30, occupied: 26 }, monthlyRevenue: 125000, rating: 4.9, color: "bg-red-500", light: "bg-red-50", text: "text-red-600", icon: "❤️", desc: "Heart & vascular care" },
  { id: "D-02", name: "Neurology", head: "Dr. Omar Ahmed", staff: 10, patients: 38, beds: { total: 24, occupied: 20 }, monthlyRevenue: 110000, rating: 4.8, color: "bg-indigo-500", light: "bg-indigo-50", text: "text-indigo-600", icon: "🧠", desc: "Brain & nervous system" },
  { id: "D-03", name: "Orthopedics", head: "Dr. Raj Singh", staff: 14, patients: 52, beds: { total: 28, occupied: 22 }, monthlyRevenue: 140000, rating: 4.7, color: "bg-orange-500", light: "bg-orange-50", text: "text-orange-600", icon: "🦴", desc: "Bone & joint care" },
  { id: "D-04", name: "General Surgery", head: "Dr. James Robinson", staff: 16, patients: 29, beds: { total: 20, occupied: 18 }, monthlyRevenue: 160000, rating: 4.8, color: "bg-purple-500", light: "bg-purple-50", text: "text-purple-600", icon: "🔬", desc: "Surgical procedures" },
  { id: "D-05", name: "Oncology", head: "Dr. Lisa Kim", staff: 11, patients: 33, beds: { total: 22, occupied: 16 }, monthlyRevenue: 175000, rating: 4.9, color: "bg-pink-500", light: "bg-pink-50", text: "text-pink-600", icon: "🎗️", desc: "Cancer treatment" },
  { id: "D-06", name: "Pediatrics", head: "Dr. Sarah Long", staff: 15, patients: 41, beds: { total: 25, occupied: 19 }, monthlyRevenue: 95000, rating: 4.9, color: "bg-teal-500", light: "bg-teal-50", text: "text-teal-600", icon: "👶", desc: "Child healthcare" },
  { id: "D-07", name: "Emergency", head: "Dr. Mike Torres", staff: 20, patients: 18, beds: { total: 30, occupied: 18 }, monthlyRevenue: 210000, rating: 4.6, color: "bg-rose-500", light: "bg-rose-50", text: "text-rose-600", icon: "🚨", desc: "24/7 emergency care" },
  { id: "D-08", name: "Gastroenterology", head: "Dr. Priya Nair", staff: 9, patients: 27, beds: { total: 16, occupied: 11 }, monthlyRevenue: 88000, rating: 4.7, color: "bg-amber-500", light: "bg-amber-50", text: "text-amber-600", icon: "🫁", desc: "Digestive system care" },
];

const monthlyData = departments.map((d) => ({
  name: d.name.substring(0, 6),
  revenue: Math.round(d.monthlyRevenue / 1000),
  patients: d.patients,
}));

export function DepartmentsPage() {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Departments", value: "12", icon: Activity, color: "bg-blue-50 text-blue-600" },
          { label: "Total Staff", value: "283", icon: Stethoscope, color: "bg-violet-50 text-violet-600" },
          { label: "Active Patients", value: "352", icon: Users, color: "bg-emerald-50 text-emerald-600" },
          { label: "Bed Utilization", value: "76%", icon: Bed, color: "bg-amber-50 text-amber-600" },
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

      {/* Revenue Chart */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold">Department Revenue This Month</CardTitle>
        </CardHeader>
        <CardContent className="pb-4">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={monthlyData} margin={{ top: 0, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.01 240)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "oklch(0.55 0.02 240)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "oklch(0.55 0.02 240)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}k`} />
              <Tooltip
                contentStyle={{ borderRadius: "8px", border: "1px solid oklch(0.91 0.01 240)", fontSize: "12px" }}
                formatter={(v) => [`$${Number(v)}k`, "Revenue"]}
              />
              <Bar dataKey="revenue" fill="oklch(0.52 0.2 250)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Department Grid */}
      <div className="grid grid-cols-4 gap-5">
        {departments.map((dept) => {
          const bedPct = Math.round((dept.beds.occupied / dept.beds.total) * 100);
          return (
            <Card key={dept.id} className="border-border/60 shadow-sm hover:shadow-md transition-all cursor-pointer group overflow-hidden">
              <div className={`h-1.5 ${dept.color}`} />
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${dept.light}`}>
                    {dept.icon}
                  </div>
                  <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="w-3.5 h-3.5" />
                  </Button>
                </div>
                <h3 className="font-bold text-sm leading-tight">{dept.name}</h3>
                <p className="text-xs text-muted-foreground">{dept.desc}</p>
                <p className="text-xs text-muted-foreground mt-1">{dept.head}</p>

                <div className="border-t border-border/60 mt-4 pt-4 space-y-2.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Staff</span>
                    <span className="font-semibold">{dept.staff}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Patients</span>
                    <span className="font-semibold">{dept.patients}</span>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-muted-foreground">Bed Occupancy</span>
                      <span className={`font-semibold ${bedPct > 85 ? "text-red-600" : bedPct > 70 ? "text-amber-600" : "text-emerald-600"}`}>
                        {bedPct}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${bedPct > 85 ? "bg-red-500" : bedPct > 70 ? "bg-amber-500" : "bg-emerald-500"}`}
                        style={{ width: `${bedPct}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">{dept.beds.occupied}/{dept.beds.total} beds</p>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Revenue</span>
                    <span className="font-semibold">${(dept.monthlyRevenue / 1000).toFixed(0)}k/mo</span>
                  </div>
                </div>

                <Button variant="ghost" size="sm" className={`w-full mt-4 h-7 text-xs gap-1 ${dept.text}`}>
                  View Details <ChevronRight className="w-3 h-3" />
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
