"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Clock, User, Search, Filter, ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const timeSlots = ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"];

const doctors = ["All Doctors", "Dr. Chen Wei", "Dr. Anita Patel", "Dr. James Robinson", "Dr. Omar Ahmed", "Dr. Raj Singh", "Dr. Lisa Kim"];

const appointments = [
  { id: "A-001", patient: "Alice Park", avatar: "AP", doctor: "Dr. Chen Wei", type: "Cardiology", date: "Apr 18", time: "09:00", duration: 30, status: "Confirmed", room: "C-201" },
  { id: "A-002", patient: "Bob Martinez", avatar: "BM", doctor: "Dr. Anita Patel", type: "General Checkup", date: "Apr 18", time: "09:30", duration: 30, status: "Confirmed", room: "G-104" },
  { id: "A-003", patient: "Carol Davis", avatar: "CD", doctor: "Dr. James Robinson", type: "Pre-Surgery", date: "Apr 18", time: "10:00", duration: 60, status: "Confirmed", room: "S-301" },
  { id: "A-004", patient: "David Kim", avatar: "DK", doctor: "Dr. Omar Ahmed", type: "Neurology", date: "Apr 18", time: "11:00", duration: 45, status: "Pending", room: "N-102" },
  { id: "A-005", patient: "Eva Brown", avatar: "EB", doctor: "Dr. Chen Wei", type: "Follow-up", date: "Apr 18", time: "11:30", duration: 30, status: "Confirmed", room: "C-201" },
  { id: "A-006", patient: "Frank Lee", avatar: "FL", doctor: "Dr. Raj Singh", type: "Orthopedics", date: "Apr 18", time: "13:00", duration: 45, status: "Confirmed", room: "O-205" },
  { id: "A-007", patient: "Grace Hall", avatar: "GH", doctor: "Dr. Lisa Kim", type: "Oncology Review", date: "Apr 18", time: "13:30", duration: 60, status: "Pending", room: "K-401" },
  { id: "A-008", patient: "Henry Wu", avatar: "HW", doctor: "Dr. Anita Patel", type: "Diabetes Management", date: "Apr 18", time: "14:00", duration: 30, status: "Cancelled", room: "G-104" },
  { id: "A-009", patient: "Iris Chen", avatar: "IC", doctor: "Dr. James Robinson", type: "Post-Op Check", date: "Apr 18", time: "15:00", duration: 30, status: "Confirmed", room: "S-302" },
  { id: "A-010", patient: "Jack White", avatar: "JW", doctor: "Dr. Omar Ahmed", type: "EEG Follow-up", date: "Apr 18", time: "16:00", duration: 45, status: "Confirmed", room: "N-103" },
];

const calendarDays = [
  { day: "Sun", date: 13, has: false },
  { day: "Mon", date: 14, has: true },
  { day: "Tue", date: 15, has: true },
  { day: "Wed", date: 16, has: true },
  { day: "Thu", date: 17, has: true },
  { day: "Fri", date: 18, has: true, active: true },
  { day: "Sat", date: 19, has: false },
];

const statusStyles: Record<string, string> = {
  Confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Cancelled: "bg-red-50 text-red-700 border-red-200",
  Completed: "bg-blue-50 text-blue-700 border-blue-200",
};

const typeColors: Record<string, string> = {
  Cardiology: "bg-red-50 text-red-600",
  "General Checkup": "bg-blue-50 text-blue-600",
  "Pre-Surgery": "bg-purple-50 text-purple-600",
  Neurology: "bg-indigo-50 text-indigo-600",
  "Follow-up": "bg-teal-50 text-teal-600",
  Orthopedics: "bg-orange-50 text-orange-600",
  "Oncology Review": "bg-pink-50 text-pink-600",
  "Diabetes Management": "bg-amber-50 text-amber-600",
  "Post-Op Check": "bg-violet-50 text-violet-600",
  "EEG Follow-up": "bg-cyan-50 text-cyan-600",
};

export function AppointmentsPage() {
  const [view, setView] = useState<"list" | "timeline">("list");
  const [search, setSearch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("All Doctors");

  const filtered = appointments.filter((a) => {
    const matchSearch = a.patient.toLowerCase().includes(search.toLowerCase()) ||
      a.type.toLowerCase().includes(search.toLowerCase());
    const matchDoctor = selectedDoctor === "All Doctors" || a.doctor === selectedDoctor;
    return matchSearch && matchDoctor;
  });

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Today's Appointments", value: "142", sub: "Total scheduled", color: "text-foreground" },
          { label: "Confirmed", value: "124", sub: "87% confirmation rate", color: "text-emerald-600" },
          { label: "Pending", value: "18", sub: "Awaiting confirmation", color: "text-amber-600" },
          { label: "Cancelled", value: "6", sub: "4% cancellation rate", color: "text-red-600" },
        ].map((s) => (
          <Card key={s.label} className="border-border/60 shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-5">
        {/* Weekly Calendar */}
        <Card className="col-span-1 border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold">April 2026</CardTitle>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <ChevronLeft className="w-3.5 h-3.5" />
                </Button>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <ChevronRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0 space-y-3">
            {/* Week row */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((d) => (
                <div key={d.day} className="text-center">
                  <p className="text-[10px] text-muted-foreground mb-1">{d.day}</p>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center mx-auto text-xs font-semibold cursor-pointer transition-colors
                    ${d.active ? "bg-primary text-white" : d.has ? "hover:bg-muted text-foreground" : "text-muted-foreground/40"}`}>
                    {d.date}
                  </div>
                  {d.has && !d.active && (
                    <div className="w-1 h-1 rounded-full bg-primary/60 mx-auto mt-0.5" />
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-border/60 pt-3">
              <p className="text-xs font-semibold text-muted-foreground mb-2">Upcoming</p>
              <div className="space-y-2">
                {appointments.slice(0, 5).map((a) => (
                  <div key={a.id} className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/30 cursor-pointer">
                    <div className={`w-1.5 rounded-full self-stretch flex-shrink-0 ${a.status === "Confirmed" ? "bg-emerald-400" : a.status === "Cancelled" ? "bg-red-400" : "bg-amber-400"}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold truncate">{a.patient}</p>
                      <p className="text-[10px] text-muted-foreground">{a.time} · {a.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Appointment List */}
        <Card className="col-span-3 border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search appointments..." className="pl-9 h-8 w-56 text-sm" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      {selectedDoctor === "All Doctors" ? "All Doctors" : selectedDoctor.replace("Dr. ", "")}
                      <ChevronDown className="w-3 h-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {doctors.map((d) => (
                      <DropdownMenuItem key={d} onClick={() => setSelectedDoctor(d)} className="text-sm">{d}</DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <Button size="sm" className="h-8 text-xs gap-1.5">
                <Plus className="w-3.5 h-3.5" />
                New Appointment
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/60 bg-muted/30">
                    {["Patient", "Doctor", "Type", "Date & Time", "Duration", "Room", "Status", ""].map((h) => (
                      <th key={h} className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {filtered.map((a) => (
                    <tr key={a.id} className="hover:bg-muted/20 transition-colors cursor-pointer">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <span className="text-[10px] font-bold text-primary">{a.avatar}</span>
                          </div>
                          <span className="text-sm font-medium">{a.patient}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{a.doctor}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${typeColors[a.type] || "bg-muted text-muted-foreground"}`}>
                          {a.type}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 text-sm">
                          <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                          <span>{a.date}, {a.time}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{a.duration} min</td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className="text-xs border-border/60 text-muted-foreground">{a.room}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge className={`text-[11px] px-2 border ${statusStyles[a.status]}`}>{a.status}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Button variant="ghost" size="sm" className="h-7 text-xs text-primary px-2">View</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
