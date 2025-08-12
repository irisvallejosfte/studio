
'use server';

import { z } from "zod";
import { simpleLogSchema } from "./schema"; // Using the new simple schema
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
            // Firestore timestamps need to be converted to a serializable format.
            const date = data.date?.toDate ? data.date.toDate().toISOString() : data.date;
            logs.push({ 
                id: doc.id, 
                ...data,
                date: date,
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

export async function saveDailyLog(data: any) {
  try {
    // 1. Validate the data against the Zod schema.
    const validatedData = simpleLogSchema.parse(data);
    
    // 2. Prepare the object to save to Firestore.
    // The date from the form is already a string in "YYYY-MM-DD" format.
    // We convert it to an ISO string to be consistent.
    const recordToSave = {
      ...validatedData,
      date: new Date(validatedData.date).toISOString(),
    };
    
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
