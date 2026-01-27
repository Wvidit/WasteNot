"use client";

import { useState, useEffect, useCallback } from "react";
import type { WasteLog } from "@/lib/types";

const LOCAL_STORAGE_KEY = "wasteNotApp.wasteLogs";

export function useWasteStore() {
  const [wasteLogs, setWasteLogs] = useState<WasteLog[]>([]);

  useEffect(() => {
    try {
      const storedLogs = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedLogs) {
        setWasteLogs(JSON.parse(storedLogs));
      }
    } catch (error) {
      console.error("Failed to parse waste logs from localStorage", error);
    }
  }, []);

  const addWasteLog = useCallback((newLog: Omit<WasteLog, "id" | "createdAt">) => {
    setWasteLogs((prevLogs) => {
      const logWithMetadata: WasteLog = {
        ...newLog,
        id: new Date().toISOString() + Math.random(),
        createdAt: new Date().toISOString(),
      };
      const updatedLogs = [logWithMetadata, ...prevLogs];
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedLogs));
      } catch (error) {
        console.error("Failed to save waste logs to localStorage", error);
      }
      return updatedLogs;
    });
  }, []);
  
  const clearWasteLogs = useCallback(() => {
    setWasteLogs([]);
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch (error) {
      console.error("Failed to clear waste logs from localStorage", error);
    }
  }, []);


  return { wasteLogs, addWasteLog, clearWasteLogs };
}
