
import { getDailyLogs } from '@/lib/actions';
import { DataTable } from '@/components/data-table';
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export const metadata: Metadata = {
    title: 'Planilla Diaria - AquaTrack',
    description: 'Vea y filtre todos los registros históricos de la planta de agua en formato de planilla.',
};

export default async function SpreadsheetPage() {
    const data = await getDailyLogs();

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
            <Card>
                <CardHeader>
                    <CardTitle>Todos los Registros</CardTitle>
                    <CardDescription>
                        Datos históricos.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <DataTable data={data} />
                </CardContent>
            </Card>
        </div>
    );
}
