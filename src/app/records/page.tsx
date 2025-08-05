// import { historicalData } from '@/lib/data';
import { DataTable } from '@/components/data-table';
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export const metadata: Metadata = {
    title: 'Registros Guardados - AquaTrack',
    description: 'Vea y filtre todos los registros históricos de la planta de agua.',
};

export default function RecordsPage() {
    const historicalData: any[] = [];
    return (
        <div className="container mx-auto p-4 md:p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                    Registros Guardados
                </h1>
                <p className="text-muted-foreground">
                    Vea y filtre todos los registros históricos de la planta de agua.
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
                    <DataTable data={historicalData} />
                </CardContent>
            </Card>
        </div>
    );
}
