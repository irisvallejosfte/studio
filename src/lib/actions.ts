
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
            logs.push({ id: doc.id, ...doc.data() });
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
    
    const newRecord: Record<string, any> = { ...validatedData };

    // Convert date to ISO string for Firestore
    newRecord.date = validatedData.date.toISOString();

    // Replace comma with dot and handle empty/undefined strings for numeric fields before saving
    Object.keys(newRecord).forEach(key => {
        const fieldKey = key as keyof typeof newRecord;
        const value = newRecord[fieldKey];
        
        if (typeof value === 'string' && /^-?\d*[,.]?\d+$/.test(value)) {
            newRecord[fieldKey] = value.replace(',', '.');
        } else if (value === undefined || value === null || value === '') {
            delete newRecord[fieldKey];
        }
    });
    
    const docRef = await addDoc(collection(db, "dailyLogs"), newRecord);
    console.log("Document written with ID: ", docRef.id);

    revalidatePath('/spreadsheet');
    revalidatePath('/dashboard');

    return { success: true, message: "Data saved successfully." };
  } catch (error) {
    console.error("Failed to save daily log:", error);
    if (error instanceof z.ZodError) {
      return { success: false, message: "Validation error.", errors: error.errors };
    }
    // Casting error to any to access message property
    const errorMessage = (error as any)?.message || "An unexpected error occurred on the server.";
    return { success: false, message: errorMessage };
  }
}
