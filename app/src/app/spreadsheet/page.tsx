
import { getDailyLogs } from '@/lib/actions';
import { SpreadsheetPreview } from '@/components/spreadsheet-preview';
import type { Metadata } from 'next';
import type { z } from 'zod';
import type { dailyLogSchema } from '@/lib/schema';
import { format, startOfToday } from 'date-fns';

export const metadata: Metadata = {
    title: 'Planilla Diaria - SPSE planta potabilizadora',
    description: 'Vea y filtre todos los registros históricos de la planta de agua en formato de planilla.',
};

type DailyLog = z.infer<typeof dailyLogSchema>;

export default async function SpreadsheetPage() {
    const allLogs = await getDailyLogs();
    
    const todayString = format(startOfToday(), 'yyyy-MM-dd');
    
    const dailyData = allLogs.filter(log => {
      if (!log.date) return false;
      const logDate = new Date(log.date);
      const logDateString = format(logDate, 'yyyy-MM-dd');
      return logDateString === todayString;
    });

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
