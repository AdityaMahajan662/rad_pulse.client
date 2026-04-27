"use client";

import { useState } from "react";
import { Search, Plus, Star, Phone, Mail, Calendar, Award, Filter, ChevronDown, MoreHorizontal } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const doctors = [
  { id: "D-001", name: "Dr. Chen Wei", specialty: "Cardiology", department: "Cardiology", status: "On Duty", experience: "15 years", patients: 42, rating: 4.9, phone: "+1 (555) 101-2020", email: "chen.wei@medicore.com", schedule: "Mon-Fri", avatar: "CW", qualifications: ["MBBS", "MD Cardiology", "FACC"], bio: "Specialist in interventional cardiology and heart failure management." },
  { id: "D-002", name: "Dr. Anita Patel", specialty: "Endocrinology", department: "General Medicine", status: "On Duty", experience: "12 years", patients: 38, rating: 4.8, phone: "+1 (555) 202-3030", email: "anita.patel@medicore.com", schedule: "Mon-Thu", avatar: "AP", qualifications: ["MBBS", "MD Internal Medicine", "DM Endocrinology"], bio: "Expert in diabetes management and thyroid disorders." },
  { id: "D-003", name: "Dr. James Robinson", specialty: "General Surgery", department: "Surgery", status: "In Surgery", experience: "20 years", patients: 28, rating: 4.7, phone: "+1 (555) 303-4040", email: "j.robinson@medicore.com", schedule: "Mon-Fri", avatar: "JR", qualifications: ["MBBS", "MS General Surgery", "FRCS"], bio: "Experienced in laparoscopic and robotic surgery." },
  { id: "D-004", name: "Dr. Omar Ahmed", specialty: "Neurology", department: "Neurology", status: "On Duty", experience: "18 years", patients: 35, rating: 4.9, phone: "+1 (555) 404-5050", email: "o.ahmed@medicore.com", schedule: "Mon-Fri", avatar: "OA", qualifications: ["MBBS", "MD Neurology", "DM Neuroscience"], bio: "Specializes in stroke management and epilepsy treatment." },
  { id: "D-005", name: "Dr. Raj Singh", specialty: "Orthopedics", department: "Orthopedics", status: "On Duty", experience: "14 years", patients: 45, rating: 4.6, phone: "+1 (555) 505-6060", email: "raj.singh@medicore.com", schedule: "Mon-Sat", avatar: "RS", qualifications: ["MBBS", "MS Orthopedics", "FRCS Ortho"], bio: "Joint replacement and sports medicine specialist." },
  { id: "D-006", name: "Dr. Lisa Kim", specialty: "Oncology", department: "Oncology", status: "On Leave", experience: "11 years", patients: 22, rating: 4.8, phone: "+1 (555) 606-7070", email: "lisa.kim@medicore.com", schedule: "Tue-Sat", avatar: "LK", qualifications: ["MBBS", "MD Oncology", "PhD Tumor Biology"], bio: "Cancer immunotherapy and targeted treatment specialist." },
  { id: "D-007", name: "Dr. Ahmed Hassan", specialty: "Neurology", department: "Neurology", status: "On Duty", experience: "9 years", patients: 30, rating: 4.7, phone: "+1 (555) 707-8080", email: "a.hassan@medicore.com", schedule: "Wed-Sun", avatar: "AH", qualifications: ["MBBS", "MD Neurology"], bio: "Specializes in headache disorders and movement disorders." },
  { id: "D-008", name: "Dr. Priya Nair", specialty: "Gastroenterology", department: "Gastroenterology", status: "On Duty", experience: "13 years", patients: 33, rating: 4.8, phone: "+1 (555) 808-9090", email: "priya.nair@medicore.com", schedule: "Mon-Fri", avatar: "PN", qualifications: ["MBBS", "MD Internal Medicine", "DM Gastroenterology"], bio: "Expert in IBD and hepatology." },
];

const statusStyles: Record<string, string> = {
  "On Duty": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "In Surgery": "bg-purple-50 text-purple-700 border-purple-200",
  "On Leave": "bg-amber-50 text-amber-700 border-amber-200",
  "Off Duty": "bg-gray-50 text-gray-600 border-gray-200",
};

const deptColors: Record<string, string> = {
  Cardiology: "bg-red-50 text-red-600",
  "General Medicine": "bg-blue-50 text-blue-600",
  Surgery: "bg-purple-50 text-purple-600",
  Neurology: "bg-indigo-50 text-indigo-600",
  Orthopedics: "bg-orange-50 text-orange-600",
  Oncology: "bg-pink-50 text-pink-600",
  Gastroenterology: "bg-teal-50 text-teal-600",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
      <span className="text-xs font-semibold">{rating}</span>
    </div>
  );
}

export function DoctorsPage() {
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = doctors.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialty.toLowerCase().includes(search.toLowerCase());
    const matchDept = filterDept === "All" || d.department === filterDept;
    const matchStatus = filterStatus === "All" || d.status === filterStatus;
    return matchSearch && matchDept && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Doctors", value: "87", sub: "Active staff" },
          { label: "On Duty Now", value: "62", sub: "71% available", color: "text-emerald-600" },
          { label: "In Surgery", value: "8", sub: "Across 6 ORs", color: "text-purple-600" },
          { label: "On Leave", value: "17", sub: "Scheduled absence", color: "text-amber-600" },
        ].map((s) => (
          <Card key={s.label} className="border-border/60 shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className={`text-2xl font-bold mt-1 ${s.color || "text-foreground"}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search doctors..." className="pl-9 w-72 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 gap-2 text-sm">
                <Filter className="w-3.5 h-3.5" />
                {filterDept} <ChevronDown className="w-3.5 h-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {["All", "Cardiology", "General Medicine", "Surgery", "Neurology", "Orthopedics", "Oncology", "Gastroenterology"].map((d) => (
                <DropdownMenuItem key={d} onClick={() => setFilterDept(d)}>{d}</DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 gap-2 text-sm">
                {filterStatus} <ChevronDown className="w-3.5 h-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {["All", "On Duty", "In Surgery", "On Leave", "Off Duty"].map((s) => (
                <DropdownMenuItem key={s} onClick={() => setFilterStatus(s)}>{s}</DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Button size="sm" className="h-9 gap-2">
          <Plus className="w-3.5 h-3.5" />
          Add Doctor
        </Button>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-4 gap-5">
        {filtered.map((d) => (
          <Card key={d.id} className="border-border/60 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-bold text-primary">{d.avatar}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Badge className={`text-[10px] px-1.5 border ${statusStyles[d.status]}`}>{d.status}</Badge>
                  <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              <h3 className="font-bold text-base leading-tight">{d.name}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{d.specialty}</p>

              <div className="flex items-center gap-2 mt-2">
                <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${deptColors[d.department] || "bg-muted text-muted-foreground"}`}>
                  {d.department}
                </span>
                <StarRating rating={d.rating} />
              </div>

              <div className="border-t border-border/60 mt-4 pt-4 grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] text-muted-foreground">Experience</p>
                  <p className="text-xs font-semibold mt-0.5">{d.experience}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground">Patients</p>
                  <p className="text-xs font-semibold mt-0.5">{d.patients} active</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground">Schedule</p>
                  <p className="text-xs font-semibold mt-0.5">{d.schedule}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground">ID</p>
                  <p className="text-xs font-semibold font-mono mt-0.5">{d.id}</p>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1 h-7 text-xs gap-1">
                  <Calendar className="w-3 h-3" /> Schedule
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Phone className="w-3.5 h-3.5" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Mail className="w-3.5 h-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
