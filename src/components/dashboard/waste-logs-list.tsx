"use client";

import type { WasteLog } from "@/lib/types";
import { format, formatDistanceToNow } from "date-fns";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { History } from "lucide-react";

interface WasteLogsListProps {
  logs: WasteLog[];
}

export function WasteLogsList({ logs }: WasteLogsListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <History />
            <span>Waste History</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {logs.map((log) => (
            <AccordionItem value={log.id} key={log.id}>
              <AccordionTrigger>
                <div className="flex justify-between w-full pr-4">
                  <span>
                    {log.items.length} {log.items.length > 1 ? "items" : "item"} wasted
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {formatDistanceToNow(new Date(log.createdAt), { addSuffix: true })}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Logged on {format(new Date(log.createdAt), "MMMM d, yyyy 'at' h:mm a")}
                </p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  {log.items.map((item, index) => (
                    <li key={index}>
                      <span className="font-medium">{item.name}</span> - {item.estimatedVolume}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
