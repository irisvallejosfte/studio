
'use server';

import { z } from "zod";
import { dailyLogSchema } from "./schema";
import { revalidatePath } from "next/cache";
import { db } from "./firebase";
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";
import { getMockData } from "./data";

export async function getDailyLogs() {
    try {
        const q = query(collection(db, "dailyLogs"), orderBy("date", "desc"));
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
    const validatedData = dailyLogSchema.parse(data);
    
    // Create a mutable copy
    const recordToSave: Record<string, any> = { ...validatedData };

    // Convert date to ISO string for consistent storage
    recordToSave.date = validatedData.date.toISOString();

    // Process numeric fields: convert comma to dot, parse to number, and remove if empty/null/undefined
    for (const key in recordToSave) {
        if (Object.prototype.hasOwnProperty.call(recordToSave, key)) {
            let value = recordToSave[key];

            // Skip date and observations
            if (key === 'date' || key === 'observaciones' || key === 'hora') {
                continue;
            }

            const isStatusField = key.startsWith('ebac_') || key.startsWith('ebap_') || key.startsWith('modulo');
            if (isStatusField) {
                continue;
            }
            
            if (value === '' || value === null || value === undefined) {
                delete recordToSave[key];
                continue;
            }
            
            if (typeof value === 'string') {
                const a = String(value).replace(',', '.');
                const num = parseFloat(a);
                if (!isNaN(num)) {
                    recordToSave[key] = num;
                } else {
                    delete recordToSave[key];
                }
            }
        }
    }
    
    await addDoc(collection(db, "dailyLogs"), recordToSave);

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
