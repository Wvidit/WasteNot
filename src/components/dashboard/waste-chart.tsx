"use client";

import type { WasteLog } from "@/lib/types";
import { useMemo } from "react";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts";

interface WasteChartProps {
  logs: WasteLog[];
}

const chartConfig = {
  items: {
    label: "Items",
    color: "hsl(var(--primary))",
  },
};

export function WasteChart({ logs }: WasteChartProps) {
  const chartData = useMemo(() => {
    const dataByDay: { [key: string]: number } = {};

    logs.forEach((log) => {
      const day = format(new Date(log.createdAt), "MMM d");
      const itemCount = log.items.length;
      if (dataByDay[day]) {
        dataByDay[day] += itemCount;
      } else {
        dataByDay[day] = itemCount;
      }
    });

    // Get last 14 days for a clean chart
    const last14Days = Array.from({ length: 14 }).map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - i);
        return format(d, "MMM d");
    }).reverse();


    return last14Days.map((day) => ({
      date: day,
      items: dataByDay[day] || 0,
    }));
  }, [logs]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Waste Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <ResponsiveContainer>
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                fontSize={12}
              />
              <YAxis allowDecimals={false} />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="items" fill="var(--color-items)" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
