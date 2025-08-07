
import type { Metadata } from 'next';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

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
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Tabla de Dosificación de PAC y SODA</CardTitle>
                        <CardDescription>
                            Referencia rápida para las dosis en p.p.m de PAC y SODA.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="w-full overflow-hidden rounded-lg border">
                           <Image
                             src="/guide.jpg"
                             alt="Tabla de dosificación"
                             width={1200}
                             height={800}
                             className="w-full h-auto"
                             />
                        </div>
                    </CardContent>
                </Card>

                <Separator />

                <Card>
                    <CardHeader>
                        <CardTitle>Tabla de Caudales en Canaleta Parshall</CardTitle>
                        <CardDescription>
                            Referencia rápida para la medición de caudales.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="w-full overflow-hidden rounded-lg border">
                           <Image
                             src="/parshall.jpg"
                             alt="Tabla de caudales en Canaleta Parshall"
                             width={800}
                             height={1200}
                             className="w-full h-auto"
                             />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
