"use client";

import { Header } from "@/components/layout/header";
import { useWasteStore } from "@/app/lib/hooks/use-waste-store";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { WasteChart } from "@/components/dashboard/waste-chart";
import { WasteLogsList } from "@/components/dashboard/waste-logs-list";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardPage() {
  const { wasteLogs, clearWasteLogs } = useWasteStore();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container py-8 md:py-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h1 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
              Your Waste Dashboard
            </h1>
            {wasteLogs.length > 0 && (
              <Button variant="destructive" size="sm" onClick={clearWasteLogs}>Clear History</Button>
            )}
          </div>
          
          {wasteLogs.length === 0 ? (
            <Card className="mt-12">
              <CardContent className="flex flex-col items-center justify-center gap-4 text-center p-12 border-2 border-dashed rounded-lg bg-muted/20">
                <AlertCircle className="w-12 h-12 text-muted-foreground" />
                <h2 className="text-xl font-semibold">No Waste Logged Yet</h2>
                <p className="text-muted-foreground max-w-sm">
                  Your dashboard is empty. Start by analyzing a photo of your leftovers to see your waste patterns here.
                </p>
                <Button asChild className="mt-4">
                  <Link href="/">Start Logging</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-8">
              <StatsCards logs={wasteLogs} />
              <WasteChart logs={wasteLogs} />
              <WasteLogsList logs={wasteLogs} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
