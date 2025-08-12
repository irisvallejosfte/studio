
import { getDailyLogs } from '@/lib/actions';
import { SpreadsheetPreview } from '@/components/spreadsheet-preview';
import type { Metadata } from 'next';
import type { z } from 'zod';
import type { dailyLogSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: 'Planilla Diaria - AquaTrack',
    description: 'Vea y filtre todos los registros históricos de la planta de agua en formato de planilla.',
};

type DailyLog = z.infer<typeof dailyLogSchema>;

// This function will get all logs for the current day.
async function getTodaysSpreadsheetData() {
    const allLogs = await getDailyLogs();
    
    // Get today's date at midnight UTC for comparison
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    // Filter logs that are from today
    const logsForDay = allLogs.filter(log => {
        const logDate = new Date(log.date);
        logDate.setUTCHours(0, 0, 0, 0);
        return logDate.getTime() === today.getTime();
    });

    return logsForDay;
}


export default async function SpreadsheetPage() {
    const dailyData = await getTodaysSpreadsheetData();
    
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
