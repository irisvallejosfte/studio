
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Guía - AquaTrack',
    description: 'Guía de referencia y documentación.',
};

export default function GuidePage() {
    return (
        <div className="container mx-auto p-4 md:p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                    Guía de Operación
                </h1>
                <p className="text-muted-foreground">
                    Documentación de referencia y procedimientos.
                </p>
            </header>
            <Card>
                <CardHeader>
                    <CardTitle>Guía de Referencia</CardTitle>
                    <CardDescription>
                        Aquí puede añadir o mostrar guías en formato PDF o de texto.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64 border-2 border-dashed rounded-lg">
                        <FileText className="size-12 mb-4" />
                        <p>El contenido de la guía aparecerá aquí.</p>
                        <p className="text-xs mt-2">Actualmente esta sección es un marcador de posición.</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
