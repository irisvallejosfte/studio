// import { historicalData } from '@/lib/data';
import { DashboardClient } from '@/components/dashboard-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Análisis de Datos - AquaTrack',
    description: 'Vea y analice los datos históricos de la planta de agua.',
};

export default function DashboardPage() {
    const historicalData: any[] = [];
    return (
        <div className="container mx-auto p-4 md:p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                    Análisis de Datos Históricos
                </h1>
                <p className="text-muted-foreground">
                    Visualice tendencias y filtre los registros de los últimos 45 días.
                </p>
            </header>
            <DashboardClient data={historicalData} />
        </div>
    );
}
