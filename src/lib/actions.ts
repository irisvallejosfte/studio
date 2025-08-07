'use server';

import { z } from "zod";
import { dailyLogSchema } from "./schema";
import { historicalData } from "./data";
import { revalidatePath } from "next/cache";

export async function getDailyLogs() {
    // In a real application, you would fetch from a database.
    // Here, we're returning the in-memory array.
    return Promise.resolve(historicalData);
}

export async function saveDailyLog(data: z.infer<typeof dailyLogSchema>) {
  try {
    const validatedData = dailyLogSchema.parse(data);

    const newRecord = {
        date: new Date().toISOString().split('T')[0], // Get date in YYYY-MM-DD format
        ...validatedData
    };
    
    // In a real application, you would insert into a database.
    // Here, we're pushing to an in-memory array to simulate persistence.
    historicalData.unshift(newRecord); // Add to the beginning of the array

    console.log("Saving data (simulation):", newRecord);
    console.log("Current historical data count:", historicalData.length);

    // Revalidate the path to show the new data
    revalidatePath('/spreadsheet');

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return { success: true, message: "Data saved successfully." };
  } catch (error) {
    console.error("Failed to save daily log:", error);
    if (error instanceof z.ZodError) {
      return { success: false, message: "Validation error.", errors: error.errors };
    }
    return { success: false, message: "An unexpected error occurred." };
  }
}
