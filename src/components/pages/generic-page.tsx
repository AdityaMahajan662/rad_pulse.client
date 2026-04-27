"use client";

import { Construction } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function GenericPage({ title }: { title: string }) {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardContent className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
          <Construction className="w-7 h-7 text-muted-foreground" />
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold">{title}</p>
          <p className="text-sm text-muted-foreground mt-1">This section is coming soon.</p>
        </div>
      </CardContent>
    </Card>
  );
}
