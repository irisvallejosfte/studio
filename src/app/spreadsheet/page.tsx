
import { getDailyLogs } from '@/lib/actions';
import { SpreadsheetPreview } from '@/components/spreadsheet-preview';
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export const metadata: Metadata = {
    title: 'Planilla Diaria - AquaTrack',
    description: 'Vea y filtre todos los registros históricos de la planta de agua en formato de planilla.',
};

export default async function SpreadsheetPage() {
    const data = await getDailyLogs();
    
    // For this preview, we'll just show the latest entry.
    // In a real scenario, you might want to fetch data for a specific day.
    const latestLog = data.length > 0 ? data[0] : {};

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
            <SpreadsheetPreview data={latestLog} />
        </div>
    );
}
