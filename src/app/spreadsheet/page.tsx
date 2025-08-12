
import { getDailyLogs } from '@/lib/actions';
import { SpreadsheetPreview } from '@/components/spreadsheet-preview';
import type { Metadata } from 'next';
import type { z } from 'zod';
import type { dailyLogSchema } from '@/lib/schema';
import { format } from 'date-fns';

export const metadata: Metadata = {
    title: 'Planilla Diaria - AquaTrack',
    description: 'Vea y filtre todos los registros históricos de la planta de agua en formato de planilla.',
};

type DailyLog = z.infer<typeof dailyLogSchema>;

export default async function SpreadsheetPage() {
    const allLogs = await getDailyLogs();
    
    // Get today's date as a 'yyyy-MM-dd' string for reliable comparison
    const todayString = format(new Date(), 'yyyy-MM-dd');

    // Filter logs where the date part matches today's date string.
    // This is more reliable than comparing Date objects.
    const dailyData = allLogs.filter(log => {
      // The log.date is already a string in 'yyyy-MM-dd' format from Firestore/actions.
      return log.date === todayString;
    });

    // We pass the array of logs for the day to the component
    return (
        <div className="container mx-auto p-4 md:p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                    Planilla Diaria
                </h1>
                <p className="text-muted-foreground">
                    Visualización de los registros del día actual.
                </p>
            </header>
            <SpreadsheetPreview data={dailyData} />
        </div>
    );
}
