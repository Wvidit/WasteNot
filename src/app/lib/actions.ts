"use server";

import { identifyWastedItems } from "@/ai/flows/identify-wasted-items";
import type { IdentifyWastedItemsOutput } from "@/ai/flows/identify-wasted-items";

export async function analyzeWasteImage(
  photoDataUri: string
): Promise<{ success: boolean; data?: IdentifyWastedItemsOutput; error?: string }> {
  if (!photoDataUri) {
    return { success: false, error: "No image data provided." };
  }

  try {
    const result = await identifyWastedItems({ photoDataUri });
    return { success: true, data: result };
  } catch (e) {
    console.error(e);
    const error = e instanceof Error ? e.message : "An unknown error occurred.";
    return { success: false, error: `AI analysis failed: ${error}` };
  }
}
