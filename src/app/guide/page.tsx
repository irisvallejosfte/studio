
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CaudalesTable } from '@/components/caudales-table';

export const metadata: Metadata = {
    title: 'Guía de Caudales - AquaTrack',
    description: 'Tabla de referencia para la medición de caudales en Canaleta Parshall.',
};

export default function GuidePage() {
    return (
        <div className="container mx-auto p-4 md:p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                    Guía de Caudales
                </h1>
                <p className="text-muted-foreground">
                    Tabla de referencia para la medición de caudales en Canaleta Parshall.
                </p>
            </header>
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Tabla de Caudales en Canaleta Parshall</CardTitle>
                        <CardDescription>
                            Busque por altura (cm) para encontrar el caudal (m³/h) correspondiente.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <CaudalesTable />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
