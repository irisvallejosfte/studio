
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

// This function will get all logs for the most recent day and merge them.
async function getLatestDailySpreadsheetData() {
    const allLogs = await getDailyLogs();
    if (allLogs.length === 0) {
        return {};
    }

    // Find the most recent date from the logs
    const mostRecentDate = allLogs[0].date;
    const mostRecentDateObj = new Date(mostRecentDate);
    const mostRecentDateString = mostRecentDateObj.toISOString().split('T')[0];

    // Filter logs that are from the most recent day
    const logsForDay = allLogs.filter(log => {
        const logDate = new Date(log.date).toISOString().split('T')[0];
        return logDate === mostRecentDateString;
    });

    // Merge logs for the day into a single object for the preview component
    const consolidatedLog: Partial<DailyLog> & { date?: Date } = {
        date: mostRecentDateObj
    };

    logsForDay.forEach(log => {
        if (!log.hora) return;
        const logHour = log.hora.substring(0, 2);

        Object.keys(log).forEach(key => {
            const fieldKey = key as keyof DailyLog;
            // We only care about fields that are tied to a specific hour.
            if (fieldKey !== 'date' && fieldKey !== 'hora' && fieldKey !== 'observaciones') {
                // If the data for this hour is from the current log, we add it.
                 // This ensures that for a given hour, we only take data from one log.
                 if (!consolidatedLog[fieldKey] || (consolidatedLog as any).hora?.substring(0,2) !== logHour) {
                    (consolidatedLog as any)[fieldKey] = log[fieldKey];
                 }
            }
        });
        
        // Append observations
        if (log.observaciones) {
            if (consolidatedLog.observaciones) {
                consolidatedLog.observaciones += `\n[${log.hora}]: ${log.observaciones}`;
            } else {
                consolidatedLog.observaciones = `[${log.hora}]: ${log.observaciones}`;
            }
        }
    });
    
    // We need to pass the individual log entries to the preview component
    // so it can render each value in the correct time slot.
    const previewData = logsForDay.reduce((acc, log) => {
         if (log.hora) {
            acc.push(log);
        }
        return acc;
    }, [] as any[]);


    return logsForDay;
}


export default async function SpreadsheetPage() {
    const dailyData = await getLatestDailySpreadsheetData();
    
    // We pass the array of logs for the day to the component
    return (
        <div className="container mx-auto p-4 md:p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                    Planilla Diaria
                </h1>
                <p className="text-muted-foreground">
                    Visualización de los registros diarios de la planta de agua.
                </p>
            </header>
            <SpreadsheetPreview data={dailyData} />
        </div>
    );
}

