'use server';

import { z } from "zod";
import { dailyLogSchema } from "./schema";
import { revalidatePath } from "next/cache";
import { db } from "./firebase";
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";

export async function getDailyLogs() {
    try {
        const q = query(collection(db, "dailyLogs"), orderBy("date", "desc"));
        const querySnapshot = await getDocs(q);
        const logs: any[] = [];
        querySnapshot.forEach((doc) => {
            logs.push({ id: doc.id, ...doc.data() });
        });
        return logs;
    } catch (error) {
        console.error("Error fetching daily logs: ", error);
        return [];
    }
}

export async function saveDailyLog(data: z.infer<typeof dailyLogSchema>) {
  try {
    const validatedData = dailyLogSchema.parse(data);

    const newRecord = {
        date: new Date().toISOString(), // Use full ISO string for sorting
        ...validatedData
    };
    
    const docRef = await addDoc(collection(db, "dailyLogs"), newRecord);
    console.log("Document written with ID: ", docRef.id);

    revalidatePath('/spreadsheet');

    return { success: true, message: "Data saved successfully." };
  } catch (error) {
    console.error("Failed to save daily log:", error);
    if (error instanceof z.ZodError) {
      return { success: false, message: "Validation error.", errors: error.errors };
    }
    return { success: false, message: "An unexpected error occurred." };
  }
}
