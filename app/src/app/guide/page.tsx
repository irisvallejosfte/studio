
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CaudalesTable } from '@/components/caudales-table';
import { DosingTable } from '@/components/dosing-table';

export const metadata: Metadata = {
    title: 'Guía de Referencia - SPSE planta potabilizadora',
    description: 'Tablas de referencia para dosificación de PAC, SODA y medición de caudales.',
};

export default function GuidePage() {
    return (
        <div className="container mx-auto p-4 md:p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                    Guía de Referencia
                </h1>
                <p className="text-muted-foreground">
                    Tablas de consulta rápida para operadores.
                </p>
            </header>
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Tabla de Dosificación de PAC y SODA</CardTitle>
                        <CardDescription>
                            Valores de referencia para la dosificación. Filtre por caudal.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DosingTable />
                    </CardContent>
                </Card>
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
