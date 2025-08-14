
'use server';

import { z } from "zod";
import { dailyLogSchema } from "./schema";
import { revalidatePath } from "next/cache";
import { db } from "./firebase";
import { collection, addDoc, getDocs, query, orderBy, Timestamp } from "firebase/firestore";
import { getMockData } from "./data";

export async function getDailyLogs() {
    try {
        const q = query(collection(db, "dailyLogs"), orderBy("date", "desc"), orderBy("hora", "asc"));
        const querySnapshot = await getDocs(q);
        const logs: any[] = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            // The date from firestore is a Timestamp, convert it to an ISO string for client-side usage
            // The document ID is also added to the log object.
            logs.push({ 
                id: doc.id, 
                ...data,
                date: data.date?.toDate ? data.date.toDate().toISOString().split('T')[0] : data.date,
            });
        });

        if (logs.length === 0) {
            console.log("No logs found in Firestore, returning mock data.");
            return getMockData();
        }

        return logs;
    } catch (error) {
        console.error("Error fetching daily logs: ", error);
        // Fallback to mock data in case of error
        return getMockData();
    }
}

export async function saveDailyLog(data: z.infer<typeof dailyLogSchema>) {
  try {
    // 1. Validate the data against the Zod schema.
    const validatedData = dailyLogSchema.parse(data);

    // 2. Prepare the object to save to Firestore.
    // Convert the date to a Firestore Timestamp object.
    const recordToSave: Record<string, any> = { 
        ...validatedData,
        date: Timestamp.fromDate(validatedData.date),
    };
    
    // Remove undefined or null fields before saving
    Object.keys(recordToSave).forEach(key => {
      const k = key as keyof typeof recordToSave;
      if (recordToSave[k] === undefined || recordToSave[k] === null || recordToSave[k] === '') {
        delete recordToSave[k];
      }
    });

    // 3. Add the document to Firestore.
    await addDoc(collection(db, "dailyLogs"), recordToSave);

    // 4. Revalidate paths to update cached data.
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
    const errorMessage = (error as any)?.message || "An unexpected error occurred on the server.";
    return { success: false, message: errorMessage };
  }
}

