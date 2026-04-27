"use client";

import { useState } from "react";
import {
  Search, Plus, Filter, Download, ChevronDown, MoreHorizontal,
  Phone, Mail, Calendar, MapPin, Heart, Activity, FileText,
  Pill, AlertCircle, X, User, Droplets, Weight, Ruler
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";

const patients = [
  { id: "P-0842", name: "Sarah Johnson", age: 34, gender: "Female", dob: "1990-03-15", blood: "A+", phone: "+1 (555) 234-5678", email: "sarah.johnson@email.com", address: "123 Maple St, Austin TX", doctor: "Dr. Chen Wei", department: "Cardiology", status: "Admitted", admitted: "Apr 14, 2026", condition: "Hypertension", avatar: "SJ", allergies: ["Penicillin", "Sulfa"], vitals: { bp: "140/90", hr: "88", temp: "98.6°F", spo2: "96%", weight: "68 kg", height: "165 cm" } },
  { id: "P-0843", name: "Michael Torres", age: 58, gender: "Male", dob: "1968-07-22", blood: "O+", phone: "+1 (555) 345-6789", email: "m.torres@email.com", address: "456 Oak Ave, Houston TX", doctor: "Dr. Anita Patel", department: "Endocrinology", status: "Under Review", admitted: "Apr 13, 2026", condition: "Diabetes Type 2", avatar: "MT", allergies: ["Aspirin"], vitals: { bp: "130/85", hr: "76", temp: "98.4°F", spo2: "97%", weight: "92 kg", height: "178 cm" } },
  { id: "P-0844", name: "Emma Wilson", age: 27, gender: "Female", dob: "1999-01-08", blood: "B-", phone: "+1 (555) 456-7890", email: "emma.w@email.com", address: "789 Pine Rd, Dallas TX", doctor: "Dr. James Robinson", department: "Surgery", status: "Surgery", admitted: "Apr 15, 2026", condition: "Appendicitis", avatar: "EW", allergies: [], vitals: { bp: "118/76", hr: "82", temp: "99.2°F", spo2: "98%", weight: "58 kg", height: "162 cm" } },
  { id: "P-0845", name: "James Lee", age: 72, gender: "Male", dob: "1954-11-30", blood: "AB+", phone: "+1 (555) 567-8901", email: "jlee@email.com", address: "321 Elm Blvd, San Antonio TX", doctor: "Dr. Omar Ahmed", department: "Cardiology", status: "Critical", admitted: "Apr 15, 2026", condition: "Cardiac Arrest", avatar: "JL", allergies: ["Warfarin", "NSAIDs", "Latex"], vitals: { bp: "160/100", hr: "110", temp: "101.2°F", spo2: "91%", weight: "78 kg", height: "172 cm" } },
  { id: "P-0846", name: "Olivia Brown", age: 45, gender: "Female", dob: "1981-05-20", blood: "O-", phone: "+1 (555) 678-9012", email: "olivia.brown@email.com", address: "654 Cedar Ln, Fort Worth TX", doctor: "Dr. Raj Singh", department: "Orthopedics", status: "Discharged", admitted: "Apr 10, 2026", condition: "Fractured Tibia", avatar: "OB", allergies: [], vitals: { bp: "120/78", hr: "72", temp: "98.6°F", spo2: "99%", weight: "65 kg", height: "168 cm" } },
  { id: "P-0847", name: "Robert Garcia", age: 63, gender: "Male", dob: "1963-09-14", blood: "A-", phone: "+1 (555) 789-0123", email: "r.garcia@email.com", address: "987 Birch Ct, Plano TX", doctor: "Dr. Lisa Kim", department: "Oncology", status: "Admitted", admitted: "Apr 12, 2026", condition: "Lung Cancer Stage III", avatar: "RG", allergies: ["Morphine"], vitals: { bp: "125/82", hr: "80", temp: "99.0°F", spo2: "94%", weight: "72 kg", height: "175 cm" } },
  { id: "P-0848", name: "Linda Martinez", age: 38, gender: "Female", dob: "1988-12-03", blood: "B+", phone: "+1 (555) 890-1234", email: "linda.m@email.com", address: "147 Spruce Way, Irving TX", doctor: "Dr. Ahmed Hassan", department: "Neurology", status: "Admitted", admitted: "Apr 14, 2026", condition: "Migraine (Chronic)", avatar: "LM", allergies: ["Codeine"], vitals: { bp: "122/80", hr: "68", temp: "98.2°F", spo2: "98%", weight: "61 kg", height: "163 cm" } },
  { id: "P-0849", name: "David Kim", age: 51, gender: "Male", dob: "1975-04-17", blood: "O+", phone: "+1 (555) 901-2345", email: "dkim@email.com", address: "258 Willow Dr, Garland TX", doctor: "Dr. Priya Nair", department: "Gastroenterology", status: "Under Review", admitted: "Apr 15, 2026", condition: "Crohn's Disease", avatar: "DK", allergies: ["Latex"], vitals: { bp: "128/84", hr: "74", temp: "99.5°F", spo2: "97%", weight: "74 kg", height: "180 cm" } },
];

const statusColors: Record<string, string> = {
  Admitted: "bg-blue-50 text-blue-700 border-blue-200",
  "Under Review": "bg-amber-50 text-amber-700 border-amber-200",
  Surgery: "bg-purple-50 text-purple-700 border-purple-200",
  Critical: "bg-red-50 text-red-700 border-red-200",
  Discharged: "bg-green-50 text-green-700 border-green-200",
};

const vitalColors: Record<string, string> = {
  bp: "bg-red-50 text-red-600",
  hr: "bg-pink-50 text-pink-600",
  temp: "bg-orange-50 text-orange-600",
  spo2: "bg-blue-50 text-blue-600",
  weight: "bg-violet-50 text-violet-600",
  height: "bg-teal-50 text-teal-600",
};

export function PatientsPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof patients[0] | null>(null);
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = patients.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.condition.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, ID, condition..."
              className="pl-9 w-80 h-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 gap-2">
                <Filter className="w-3.5 h-3.5" />
                Status: {filterStatus}
                <ChevronDown className="w-3.5 h-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {["All", "Admitted", "Under Review", "Surgery", "Critical", "Discharged"].map((s) => (
                <DropdownMenuItem key={s} onClick={() => setFilterStatus(s)}>{s}</DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9 gap-2">
            <Download className="w-3.5 h-3.5" />
            Export
          </Button>
          <Button size="sm" className="h-9 gap-2">
            <Plus className="w-3.5 h-3.5" />
            Add Patient
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { label: "Total Patients", value: "2,847", color: "text-foreground" },
          { label: "Admitted", value: "148", color: "text-blue-600" },
          { label: "Critical", value: "12", color: "text-red-600" },
          { label: "In Surgery", value: "8", color: "text-purple-600" },
          { label: "Discharged Today", value: "24", color: "text-green-600" },
        ].map((s) => (
          <Card key={s.label} className="border-border/60 shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Table */}
      <Card className="border-border/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/60 bg-muted/30">
                <th className="text-left text-xs font-semibold text-muted-foreground px-6 py-3">Patient</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">ID</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">Condition</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">Doctor</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">Department</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">Admitted</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">Status</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {filtered.map((p) => (
                <tr
                  key={p.id}
                  className="hover:bg-muted/20 transition-colors cursor-pointer"
                  onClick={() => setSelected(p)}
                >
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-primary">{p.avatar}</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.age}y · {p.gender} · {p.blood}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">{p.id}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-sm">{p.condition}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-sm text-muted-foreground">{p.doctor}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge variant="outline" className="text-[11px] border-border/60">{p.department}</Badge>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-xs text-muted-foreground">{p.admitted}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge className={`text-[11px] px-2 border ${statusColors[p.status]}`}>{p.status}</Badge>
                  </td>
                  <td className="px-4 py-3.5">
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={(e) => e.stopPropagation()}>
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Patient Detail Modal */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto p-0">
          {selected && (
            <>
              {/* Header */}
              <div className="p-6 pb-4 border-b border-border/60">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-primary">{selected.avatar}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h2 className="text-xl font-bold">{selected.name}</h2>
                      <Badge className={`text-xs px-2 border ${statusColors[selected.status]}`}>{selected.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{selected.id} · {selected.age} years · {selected.gender} · Blood Type: <span className="font-semibold text-red-600">{selected.blood}</span></p>
                    <p className="text-sm text-muted-foreground mt-0.5">{selected.condition}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setSelected(null)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Vitals */}
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-primary" /> Current Vitals
                  </h3>
                  <div className="grid grid-cols-6 gap-3">
                    {[
                      { label: "Blood Pressure", value: selected.vitals.bp, icon: "bp" },
                      { label: "Heart Rate", value: selected.vitals.hr, icon: "hr" },
                      { label: "Temperature", value: selected.vitals.temp, icon: "temp" },
                      { label: "SpO2", value: selected.vitals.spo2, icon: "spo2" },
                      { label: "Weight", value: selected.vitals.weight, icon: "weight" },
                      { label: "Height", value: selected.vitals.height, icon: "height" },
                    ].map((v) => (
                      <div key={v.label} className={`rounded-xl p-3 text-center ${vitalColors[v.icon]}`}>
                        <p className="text-lg font-bold">{v.value}</p>
                        <p className="text-[10px] mt-0.5 opacity-70">{v.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <Tabs defaultValue="info">
                  <TabsList className="w-full">
                    <TabsTrigger value="info" className="flex-1">Personal Info</TabsTrigger>
                    <TabsTrigger value="medical" className="flex-1">Medical</TabsTrigger>
                    <TabsTrigger value="history" className="flex-1">History</TabsTrigger>
                  </TabsList>

                  <TabsContent value="info" className="mt-4 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { icon: Calendar, label: "Date of Birth", value: selected.dob },
                        { icon: Droplets, label: "Blood Type", value: selected.blood },
                        { icon: Phone, label: "Phone", value: selected.phone },
                        { icon: Mail, label: "Email", value: selected.email },
                        { icon: MapPin, label: "Address", value: selected.address },
                        { icon: Calendar, label: "Admitted On", value: selected.admitted },
                      ].map((item) => (
                        <div key={item.label} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                          <item.icon className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-xs text-muted-foreground">{item.label}</p>
                            <p className="text-sm font-medium">{item.value}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="medical" className="mt-4 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg bg-muted/30">
                        <p className="text-xs text-muted-foreground mb-1">Attending Doctor</p>
                        <p className="text-sm font-semibold">{selected.doctor}</p>
                        <p className="text-xs text-muted-foreground">{selected.department}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/30">
                        <p className="text-xs text-muted-foreground mb-1">Primary Diagnosis</p>
                        <p className="text-sm font-semibold">{selected.condition}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-semibold mb-2 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-500" /> Allergies
                      </p>
                      {selected.allergies.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {selected.allergies.map((a) => (
                            <Badge key={a} className="bg-red-50 text-red-700 border-red-200 text-xs">{a}</Badge>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">No known allergies</p>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="history" className="mt-4">
                    <div className="space-y-3">
                      {[
                        { date: "Apr 15, 2026", event: "Admitted to hospital", type: "admission" },
                        { date: "Apr 15, 2026", event: "Initial assessment by " + selected.doctor, type: "exam" },
                        { date: "Apr 15, 2026", event: "Blood work ordered", type: "lab" },
                        { date: "Apr 14, 2026", event: "Emergency visit - " + selected.condition, type: "emergency" },
                      ].map((h, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-sm">{h.event}</p>
                            <p className="text-xs text-muted-foreground">{h.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <Button size="sm" className="flex-1 gap-2">
                    <FileText className="w-3.5 h-3.5" /> View Full Record
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Pill className="w-3.5 h-3.5" /> Prescriptions
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Calendar className="w-3.5 h-3.5" /> Schedule
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
