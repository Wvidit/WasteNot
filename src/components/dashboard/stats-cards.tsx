"use client";

import type { WasteLog } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BarChart3, Utensils, Repeat } from "lucide-react";
import { useMemo } from "react";

interface StatsCardsProps {
  logs: WasteLog[];
}

export function StatsCards({ logs }: StatsCardsProps) {
  const stats = useMemo(() => {
    if (!logs || logs.length === 0) {
      return { totalLogs: 0, totalItems: 0, mostWasted: "N/A" };
    }

    const totalLogs = logs.length;
    const totalItems = logs.reduce((sum, log) => sum + log.items.length, 0);

    const itemCounts = logs
      .flatMap((log) => log.items.map(item => item.name.trim().toLowerCase()))
      .reduce((acc, name) => {
        acc[name] = (acc[name] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    let mostWasted = "N/A";
    let maxCount = 0;
    for (const item in itemCounts) {
      if (itemCounts[item] > maxCount) {
        mostWasted = item;
        maxCount = itemCounts[item];
      }
    }
    
    // Capitalize first letter
    mostWasted = mostWasted.charAt(0).toUpperCase() + mostWasted.slice(1);

    return { totalLogs, totalItems, mostWasted };
  }, [logs]);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Logs</CardTitle>
          <BarChart3 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalLogs}</div>
          <p className="text-xs text-muted-foreground">waste incidents recorded</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Items Wasted</CardTitle>
          <Utensils className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalItems}</div>
          <p className="text-xs text-muted-foreground">individual items across all logs</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Most Frequent</CardTitle>
          <Repeat className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold truncate">{stats.mostWasted}</div>
          <p className="text-xs text-muted-foreground">your most commonly wasted item</p>
        </CardContent>
      </Card>
    </div>
  );
}
