
'use server';

import { z } from "zod";
import { dailyLogSchema } from "./schema";
import { revalidatePath } from "next/cache";
import { db } from "./firebase";
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";
import { getMockData } from "./data";

export async function getDailyLogs() {
    try {
        const q = query(collection(db, "dailyLogs"), orderBy("date", "desc"), orderBy("hora", "asc"));
        const querySnapshot = await getDocs(q);
        const logs: any[] = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            logs.push({ 
                id: doc.id, 
                ...data,
                // Ensure date is a string for consistency, Firestore timestamp might be object
                date: data.date.toDate ? data.date.toDate().toISOString() : data.date,
            });
        });

        // If no logs in Firestore, return mock data
        if (logs.length === 0) {
            console.log("No logs found in Firestore, returning mock data.");
            return getMockData();
        }

        return logs;
    } catch (error) {
        console.error("Error fetching daily logs: ", error);
        // If there's an error fetching, return mock data as a fallback
        return getMockData();
    }
}

export async function saveDailyLog(data: z.infer<typeof dailyLogSchema>) {
  try {
    // 1. Validate the data against the Zod schema.
    // The schema now handles string-to-number conversion.
    const validatedData = dailyLogSchema.parse(data);
    
    // 2. Create a mutable copy to save.
    const recordToSave: Record<string, any> = { ...validatedData };

    // 3. Convert date to ISO string for consistent storage.
    recordToSave.date = validatedData.date.toISOString();

    // 4. Remove any fields that are undefined or null (optional fields not filled in).
    for (const key in recordToSave) {
        if (recordToSave[key] === undefined || recordToSave[key] === null || recordToSave[key] === '') {
            delete recordToSave[key];
        }
    }
    
    // 5. Add the document to Firestore.
    await addDoc(collection(db, "dailyLogs"), recordToSave);

    // 6. Revalidate paths to update cached data.
    revalidatePath('/spreadsheet');
    revalidatePath('/dashboard');

    return { success: true, message: "Data saved successfully." };

  } catch (error) {
    console.error("Failed to save daily log:", error);
    if (error instanceof z.ZodError) {
      // Flatten Zod errors for a more readable message
      const errorMessages = error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ');
      return { success: false, message: `Error de validación: ${errorMessages}` };
    }
    // Casting error to any to access message property
    const errorMessage = (error as any)?.message || "An unexpected error occurred on the server.";
    return { success: false, message: errorMessage };
  }
}
