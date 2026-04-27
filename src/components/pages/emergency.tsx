"use client";

import { AlertTriangle, Ambulance, Clock, User, Activity, Bed, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const erPatients = [
  { id: "ER-001", name: "John Smith", age: 65, complaint: "Chest Pain", triage: "Critical", arrival: "08:12 AM", doctor: "Dr. Chen Wei", bay: "1", bp: "180/110", hr: "112", status: "Under Treatment" },
  { id: "ER-002", name: "Maria Lopez", age: 34, complaint: "Severe Abdominal Pain", triage: "Urgent", arrival: "08:45 AM", doctor: "Dr. Robinson", bay: "3", bp: "130/85", hr: "98", status: "Awaiting Labs" },
  { id: "ER-003", name: "Tom Lee", age: 8, complaint: "High Fever + Seizures", triage: "Critical", arrival: "09:10 AM", doctor: "Dr. Sarah Long", bay: "2", bp: "110/70", hr: "140", status: "Under Treatment" },
  { id: "ER-004", name: "Helen Park", age: 52, complaint: "Difficulty Breathing", triage: "Urgent", arrival: "09:28 AM", doctor: "Dr. Ahmed", bay: "4", bp: "140/90", hr: "105", status: "Stabilizing" },
  { id: "ER-005", name: "Charles Brown", age: 44, complaint: "Laceration - Head", triage: "Standard", arrival: "09:55 AM", doctor: "Awaiting", bay: "6", bp: "120/78", hr: "82", status: "Waiting" },
  { id: "ER-006", name: "Nina Wang", age: 29, complaint: "Allergic Reaction", triage: "Urgent", arrival: "10:05 AM", doctor: "Dr. Patel", bay: "5", bp: "118/74", hr: "110", status: "Under Treatment" },
];

const triageColors: Record<string, { badge: string; dot: string; bg: string }> = {
  Critical: { badge: "bg-red-50 text-red-700 border-red-200", dot: "bg-red-500 animate-pulse", bg: "bg-red-50/50" },
  Urgent: { badge: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500", bg: "bg-amber-50/30" },
  Standard: { badge: "bg-blue-50 text-blue-700 border-blue-200", dot: "bg-blue-500", bg: "" },
};

export function EmergencyPage() {
  const critical = erPatients.filter((p) => p.triage === "Critical").length;
  const urgent = erPatients.filter((p) => p.triage === "Urgent").length;

  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-red-800">Emergency Room — Live Status</p>
          <p className="text-xs text-red-600">{critical} critical cases require immediate attention · Last updated: 10:32 AM</p>
        </div>
        <Button size="sm" className="ml-auto bg-red-600 hover:bg-red-700 text-white h-8 text-xs gap-1.5">
          <Phone className="w-3.5 h-3.5" /> Alert On-Call
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { label: "Total in ER", value: erPatients.length.toString(), color: "text-foreground", icon: User },
          { label: "Critical", value: critical.toString(), color: "text-red-600", icon: AlertTriangle },
          { label: "Urgent", value: urgent.toString(), color: "text-amber-600", icon: Clock },
          { label: "Available Bays", value: "4", color: "text-emerald-600", icon: Bed },
          { label: "Ambulances En Route", value: "2", color: "text-blue-600", icon: Ambulance },
        ].map((s) => (
          <Card key={s.label} className="border-border/60 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <s.icon className={`w-5 h-5 flex-shrink-0 ${s.color}`} />
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bay Status Grid */}
      <div className="grid grid-cols-4 gap-5">
        {erPatients.map((p) => {
          const t = triageColors[p.triage];
          return (
            <Card key={p.id} className={`border-border/60 shadow-sm ${t.bg}`}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${t.dot}`} />
                    <span className="text-xs font-bold text-muted-foreground">BAY {p.bay}</span>
                  </div>
                  <Badge className={`text-[10px] px-1.5 border ${t.badge}`}>{p.triage}</Badge>
                </div>

                <h3 className="font-bold text-sm">{p.name}</h3>
                <p className="text-xs text-muted-foreground">{p.age}y · Arrived {p.arrival}</p>
                <p className="text-xs font-medium mt-1">{p.complaint}</p>

                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className="text-center p-1.5 rounded-lg bg-red-50">
                    <p className="text-xs font-bold text-red-700">{p.bp}</p>
                    <p className="text-[10px] text-red-400">BP</p>
                  </div>
                  <div className="text-center p-1.5 rounded-lg bg-pink-50">
                    <p className="text-xs font-bold text-pink-700">{p.hr}</p>
                    <p className="text-[10px] text-pink-400">HR</p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-border/60">
                  <p className="text-xs text-muted-foreground">{p.doctor}</p>
                  <Badge variant="outline" className="mt-1 text-[10px] px-1.5 h-5 border-border/60">{p.status}</Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
