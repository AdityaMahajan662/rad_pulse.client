"use client";

import {
  Users, Calendar, Bed, DollarSign, TrendingUp, TrendingDown,
  Activity, Clock, AlertCircle, CheckCircle2, ArrowRight,
  Stethoscope, Pill, FlaskConical, Heart
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import Link from "next/link";

const patientTrend = [
  { month: "Jan", admitted: 320, discharged: 290, emergency: 45 },
  { month: "Feb", admitted: 380, discharged: 350, emergency: 52 },
  { month: "Mar", admitted: 410, discharged: 390, emergency: 48 },
  { month: "Apr", admitted: 395, discharged: 370, emergency: 61 },
  { month: "May", admitted: 450, discharged: 420, emergency: 55 },
  { month: "Jun", admitted: 480, discharged: 460, emergency: 70 },
  { month: "Jul", admitted: 510, discharged: 490, emergency: 65 },
];

const revenueData = [
  { month: "Jan", revenue: 128000, expenses: 95000 },
  { month: "Feb", revenue: 145000, expenses: 102000 },
  { month: "Mar", revenue: 162000, expenses: 110000 },
  { month: "Apr", revenue: 155000, expenses: 108000 },
  { month: "May", revenue: 178000, expenses: 115000 },
  { month: "Jun", revenue: 195000, expenses: 122000 },
  { month: "Jul", revenue: 210000, expenses: 130000 },
];

const departmentData = [
  { name: "Cardiology", value: 24, color: "oklch(0.65 0.22 20)" },
  { name: "Orthopedics", value: 18, color: "oklch(0.52 0.2 250)" },
  { name: "Neurology", value: 15, color: "oklch(0.65 0.18 160)" },
  { name: "Oncology", value: 13, color: "oklch(0.72 0.17 50)" },
  { name: "Pediatrics", value: 16, color: "oklch(0.60 0.22 300)" },
  { name: "Others", value: 14, color: "oklch(0.75 0.04 240)" },
];

const recentPatients = [
  { id: "P-0842", name: "Sarah Johnson", age: 34, condition: "Hypertension", doctor: "Dr. Chen", status: "Admitted", time: "10 min ago", avatar: "SJ" },
  { id: "P-0843", name: "Michael Torres", age: 58, condition: "Diabetes Type 2", doctor: "Dr. Patel", status: "Under Review", time: "25 min ago", avatar: "MT" },
  { id: "P-0844", name: "Emma Wilson", age: 27, condition: "Appendicitis", doctor: "Dr. Robinson", status: "Surgery", time: "1 hr ago", avatar: "EW" },
  { id: "P-0845", name: "James Lee", age: 72, condition: "Cardiac Arrest", doctor: "Dr. Ahmed", status: "Critical", time: "2 hr ago", avatar: "JL" },
  { id: "P-0846", name: "Olivia Brown", age: 45, condition: "Fractured Tibia", doctor: "Dr. Singh", status: "Discharged", time: "3 hr ago", avatar: "OB" },
];

const upcomingAppointments = [
  { patient: "Alice Park", time: "09:00 AM", doctor: "Dr. Chen", type: "Cardiology", avatar: "AP" },
  { patient: "Bob Martinez", time: "10:30 AM", doctor: "Dr. Patel", type: "General", avatar: "BM" },
  { patient: "Carol Davis", time: "11:00 AM", doctor: "Dr. Robinson", type: "Surgery", avatar: "CD" },
  { patient: "David Kim", time: "02:00 PM", doctor: "Dr. Ahmed", type: "Neurology", avatar: "DK" },
];

const alerts = [
  { type: "critical", message: "ICU Bed Capacity at 92%", time: "5 min ago" },
  { type: "warning", message: "Low blood supply (O-) in blood bank", time: "15 min ago" },
  { type: "info", message: "Lab results ready for Patient P-0831", time: "30 min ago" },
  { type: "success", message: "OR 3 sanitization complete", time: "45 min ago" },
];

const bedStats = [
  { ward: "General Ward", total: 120, occupied: 98, color: "bg-primary" },
  { ward: "ICU", total: 24, occupied: 22, color: "bg-destructive" },
  { ward: "Emergency", total: 30, occupied: 18, color: "bg-amber-500" },
  { ward: "Maternity", total: 20, occupied: 12, color: "bg-emerald-500" },
];

const statusColors: Record<string, string> = {
  Admitted: "bg-blue-50 text-blue-700 border-blue-200",
  "Under Review": "bg-amber-50 text-amber-700 border-amber-200",
  Surgery: "bg-purple-50 text-purple-700 border-purple-200",
  Critical: "bg-red-50 text-red-700 border-red-200",
  Discharged: "bg-green-50 text-green-700 border-green-200",
};

const alertStyles: Record<string, { icon: React.ReactNode; bg: string; border: string; text: string }> = {
  critical: { icon: <AlertCircle className="w-4 h-4 text-red-500" />, bg: "bg-red-50", border: "border-red-200", text: "text-red-700" },
  warning: { icon: <AlertCircle className="w-4 h-4 text-amber-500" />, bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700" },
  info: { icon: <Activity className="w-4 h-4 text-blue-500" />, bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
  success: { icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />, bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700" },
};

function StatCard({
  title, value, sub, icon: Icon, trend, trendValue, color
}: {
  title: string; value: string; sub: string;
  icon: React.ElementType; trend: "up" | "down" | "neutral";
  trendValue: string; color: string;
}) {
  return (
    <Card className="overflow-hidden border-border/60 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold mt-1 tracking-tight">{value}</p>
            <p className="text-xs text-muted-foreground mt-1">{sub}</p>
          </div>
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${color}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-1.5">
          {trend === "up" ? (
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
          ) : trend === "down" ? (
            <TrendingDown className="w-3.5 h-3.5 text-red-500" />
          ) : null}
          <span className={`text-xs font-medium ${trend === "up" ? "text-emerald-600" : trend === "down" ? "text-red-500" : "text-muted-foreground"}`}>
            {trendValue}
          </span>
          <span className="text-xs text-muted-foreground">vs last month</span>
        </div>
      </CardContent>
    </Card>
  );
}

export function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* KPI Stats */}
      <div className="grid grid-cols-4 gap-5">
        <StatCard
          title="Total Patients"
          value="2,847"
          sub="Active records"
          icon={Users}
          trend="up"
          trendValue="+12.5%"
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Today's Appointments"
          value="142"
          sub="18 pending, 124 confirmed"
          icon={Calendar}
          trend="up"
          trendValue="+8.2%"
          color="bg-violet-50 text-violet-600"
        />
        <StatCard
          title="Bed Occupancy"
          value="78%"
          sub="148/194 beds occupied"
          icon={Bed}
          trend="down"
          trendValue="-3.1%"
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Monthly Revenue"
          value="$210K"
          sub="$80K profit margin"
          icon={DollarSign}
          trend="up"
          trendValue="+15.4%"
          color="bg-emerald-50 text-emerald-600"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-4 gap-5">
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">24</p>
              <p className="text-xs text-muted-foreground">ICU Patients</p>
            </div>
            <Badge className="ml-auto text-[10px] bg-red-50 text-red-600 border-red-200">92% Full</Badge>
          </CardContent>
        </Card>
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
              <Stethoscope className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">87</p>
              <p className="text-xs text-muted-foreground">Active Doctors</p>
            </div>
            <Badge className="ml-auto text-[10px] bg-blue-50 text-blue-600 border-blue-200">On Duty</Badge>
          </CardContent>
        </Card>
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center flex-shrink-0">
              <Pill className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">1,240</p>
              <p className="text-xs text-muted-foreground">Prescriptions Today</p>
            </div>
            <Badge className="ml-auto text-[10px] bg-purple-50 text-purple-600 border-purple-200">+5%</Badge>
          </CardContent>
        </Card>
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
              <FlaskConical className="w-5 h-5 text-teal-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">384</p>
              <p className="text-xs text-muted-foreground">Lab Tests Today</p>
            </div>
            <Badge className="ml-auto text-[10px] bg-teal-50 text-teal-600 border-teal-200">42 Pending</Badge>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-5">
        {/* Patient Trend */}
        <Card className="col-span-2 border-border/60 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">Patient Admissions & Discharges</CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">7-month overview</p>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />Admitted</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />Discharged</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-destructive inline-block" />Emergency</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={patientTrend} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradAdmitted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.52 0.2 250)" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="oklch(0.52 0.2 250)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradDischarged" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.65 0.18 160)" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="oklch(0.65 0.18 160)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.01 240)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "oklch(0.55 0.02 240)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "oklch(0.55 0.02 240)" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: "8px", border: "1px solid oklch(0.91 0.01 240)", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", fontSize: "12px" }}
                />
                <Area type="monotone" dataKey="admitted" stroke="oklch(0.52 0.2 250)" strokeWidth={2} fill="url(#gradAdmitted)" />
                <Area type="monotone" dataKey="discharged" stroke="oklch(0.65 0.18 160)" strokeWidth={2} fill="url(#gradDischarged)" />
                <Area type="monotone" dataKey="emergency" stroke="oklch(0.577 0.245 27.325)" strokeWidth={1.5} fill="none" strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Distribution */}
        <Card className="border-border/60 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">Department Load</CardTitle>
            <p className="text-xs text-muted-foreground">Patient distribution</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: "8px", border: "1px solid oklch(0.91 0.01 240)", fontSize: "12px" }}
                  formatter={(value) => [`${value}%`, ""]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-3 space-y-1.5">
              {departmentData.slice(0, 4).map((d) => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
                    <span className="text-muted-foreground">{d.name}</span>
                  </span>
                  <span className="font-medium">{d.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-3 gap-5">
        {/* Recent Patients */}
        <Card className="col-span-2 border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Recent Patients</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs text-primary h-7" asChild>
                <Link href="/patients">View all <ArrowRight className="w-3.5 h-3.5 ml-1" /></Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/60">
              {recentPatients.map((p) => (
                <div key={p.id} className="flex items-center gap-4 px-6 py-3 hover:bg-muted/30 transition-colors">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-primary">{p.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold truncate">{p.name}</p>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{p.age}y</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{p.id} · {p.condition} · {p.doctor}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge className={`text-[10px] px-2 py-0 h-5 border ${statusColors[p.status]}`}>
                      {p.status}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" />{p.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Right Column */}
        <div className="space-y-5">
          {/* Alerts */}
          <Card className="border-border/60 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">Active Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              {alerts.map((a, i) => {
                const s = alertStyles[a.type];
                return (
                  <div key={i} className={`flex items-start gap-2.5 p-2.5 rounded-lg border ${s.bg} ${s.border}`}>
                    <div className="flex-shrink-0 mt-0.5">{s.icon}</div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-medium ${s.text}`}>{a.message}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{a.time}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Bed Occupancy */}
          <Card className="border-border/60 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">Bed Occupancy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3.5 pt-0">
              {bedStats.map((b) => {
                const pct = Math.round((b.occupied / b.total) * 100);
                return (
                  <div key={b.ward}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium">{b.ward}</span>
                      <span className="text-xs text-muted-foreground">{b.occupied}/{b.total}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full ${b.color} transition-all`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">{pct}% occupied</p>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Revenue Chart + Today's Schedule */}
      <div className="grid grid-cols-3 gap-5">
        <Card className="col-span-2 border-border/60 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">Revenue vs Expenses</CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">Monthly financial overview</p>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />Revenue</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" />Expenses</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={revenueData} margin={{ top: 0, right: 10, left: -10, bottom: 0 }} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.01 240)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "oklch(0.55 0.02 240)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "oklch(0.55 0.02 240)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ borderRadius: "8px", border: "1px solid oklch(0.91 0.01 240)", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", fontSize: "12px" }}
                  formatter={(v) => [`$${Number(v).toLocaleString()}`, ""]}
                />
                <Bar dataKey="revenue" fill="oklch(0.52 0.2 250)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="oklch(0.75 0.14 20)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Today's Appointments */}
        <Card className="border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Today&apos;s Schedule</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs text-primary h-7" asChild>
                <Link href="/appointments">View <ArrowRight className="w-3.5 h-3.5 ml-1" /></Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            {upcomingAppointments.map((a, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted/40 transition-colors">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-primary">{a.avatar}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{a.patient}</p>
                  <p className="text-xs text-muted-foreground">{a.doctor} · {a.type}</p>
                </div>
                <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-5 border-border/60 text-muted-foreground">
                  {a.time}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
