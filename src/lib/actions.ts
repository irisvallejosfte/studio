"use server";

import { z } from "zod";
import { dailyLogSchema } from "./schema";

export async function saveDailyLog(data: z.infer<typeof dailyLogSchema>) {
  try {
    const validatedData = dailyLogSchema.parse(data);

    // In a real application, you would integrate with Google Sheets API here.
    // For this example, we'll just log the data to the console to simulate saving.
    console.log("Saving data to Google Sheets (simulation):", {
        date: new Date().toISOString(),
        ...validatedData
    });

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return { success: true, message: "Data saved successfully." };
  } catch (error) {
    console.error("Failed to save daily log:", error);
    if (error instanceof z.ZodError) {
      return { success: false, message: "Validation error.", errors: error.errors };
    }
    return { success: false, message: "An unexpected error occurred." };
  }
}
