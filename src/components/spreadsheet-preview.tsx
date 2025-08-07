
"use client";

import { z } from "zod";
import { dailyLogSchema } from "@/lib/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type DailyLog = z.infer<typeof dailyLogSchema>;

interface SpreadsheetPreviewProps {
  data: Partial<DailyLog>;
}

const hours = [ "00", "02", "04", "06", "08", "10", "12", "14", "16", "18", "20", "22", "24" ];

const ebacHours = [ "01", "03", "05", "07", "09", "11", "13", "15", "17", "19", "21", "23" ];

const getValueForHour = (hour: string, field: keyof DailyLog, data: Partial<DailyLog>) => {
    // We check the first two characters of the hour from data
    const dataHour = data.hora ? data.hora.substring(0, 2) : null;
    return dataHour === hour ? data[field] || '' : '';
};

export function SpreadsheetPreview({ data }: SpreadsheetPreviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <div className="flex justify-between items-center">
            <span>Vista Previa de Planilla</span>
            <div className="text-sm font-normal">
              <span className="font-semibold">Fecha:</span> {data.date ? new Date(data.date).toLocaleDateString('es-ES') : '...'}
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {/* Agua Cruda / CAF / Dosificacion */}
        <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow className="bg-muted/50">
                        <TableHead colSpan={5} className="text-center font-bold border-b border-r">AGUA CRUDA</TableHead>
                        <TableHead colSpan={3} className="text-center font-bold border-b border-r">AGUA CAF</TableHead>
                        <TableHead colSpan={2} className="text-center font-bold border-b border-r">PAC</TableHead>
                        <TableHead colSpan={2} className="text-center font-bold border-b">SODA</TableHead>
                    </TableRow>
                    <TableRow className="bg-muted/50">
                        <TableHead>HS</TableHead>
                        <TableHead>CAUDAL</TableHead>
                        <TableHead>TURB.</TableHead>
                        <TableHead>PH</TableHead>
                        <TableHead className="border-r">°C</TableHead>
                        <TableHead>TURB.</TableHead>
                        <TableHead>PH</TableHead>
                        <TableHead className="border-r">CLORO</TableHead>
                        <TableHead>ml/min</TableHead>
                        <TableHead className="border-r">ppm</TableHead>
                        <TableHead>ml/min</TableHead>
                        <TableHead>ppm</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {hours.map(hour => (
                        <TableRow key={`agua-${hour}`}>
                            <TableCell className="font-semibold">{hour}</TableCell>
                            <TableCell>{getValueForHour(hour, 'aguaCruda_caudal', data)}</TableCell>
                            <TableCell>{getValueForHour(hour, 'aguaCruda_turbidez', data)}</TableCell>
                            <TableCell>{getValueForHour(hour, 'aguaCruda_pH', data)}</TableCell>
                            <TableCell className="border-r">{getValueForHour(hour, 'aguaCruda_temperatura', data)}</TableCell>
                            <TableCell>{getValueForHour(hour, 'aguaCAF_turbidez', data)}</TableCell>
                            <TableCell>{getValueForHour(hour, 'aguaCAF_pH', data)}</TableCell>
                            <TableCell className="border-r">{getValueForHour(hour, 'aguaCAF_cloro', data)}</TableCell>
                            <TableCell>{/* PAC ml/min - not in schema */}</TableCell>
                            <TableCell className="border-r">{getValueForHour(hour, 'dosificacion_pac_ppm', data)}</TableCell>
                            <TableCell>{/* SODA ml/min - not in schema */}</TableCell>
                            <TableCell>{/* SODA ppm - not in schema */}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             {/* EBAC / EBAP */}
            <div className="md:col-span-1">
                <div className="grid grid-cols-2 gap-x-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/50"><TableHead colSpan={4} className="text-center font-bold border-b">EBAC</TableHead></TableRow>
                            <TableRow className="bg-muted/50"><TableHead>HS</TableHead><TableHead>B1</TableHead><TableHead>B2</TableHead><TableHead>B3</TableHead><TableHead>B4</TableHead></TableRow>
                        </TableHeader>
                        <TableBody>
                            {ebacHours.map(hour => (
                                <TableRow key={`ebac-${hour}`}>
                                    <TableCell className="font-semibold">{hour}</TableCell>
                                    <TableCell>{getValueForHour(hour, 'ebac_b1', data)}</TableCell>
                                    <TableCell>{getValueForHour(hour, 'ebac_b2', data)}</TableCell>
                                    <TableCell>{getValueForHour(hour, 'ebac_b3', data)}</TableCell>
                                    <TableCell>{getValueForHour(hour, 'ebac_b4', data)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/50"><TableHead colSpan={4} className="text-center font-bold border-b">EBAP</TableHead></TableRow>
                            <TableRow className="bg-muted/50"><TableHead>HS</TableHead><TableHead>B1</TableHead><TableHead>B2</TableHead><TableHead>B3</TableHead><TableHead>B4</TableHead></TableRow>
                        </TableHeader>
                        <TableBody>
                            {ebacHours.map(hour => (
                                <TableRow key={`ebap-${hour}`}>
                                    <TableCell className="font-semibold">{hour}</TableCell>
                                    <TableCell>{getValueForHour(hour, 'ebap_b1', data)}</TableCell>
                                    <TableCell>{getValueForHour(hour, 'ebap_b2', data)}</TableCell>
                                    <TableCell>{getValueForHour(hour, 'ebap_b3', data)}</TableCell>
                                    <TableCell>{getValueForHour(hour, 'ebap_b4', data)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>

            {/* Modulos & Observaciones */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                <Table>
                     <TableHeader>
                        <TableRow className="bg-muted/50"><TableHead colSpan={4} className="text-center font-bold border-b">MODULO A FILTROS</TableHead></TableRow>
                        <TableRow className="bg-muted/50"><TableHead>1</TableHead><TableHead>2</TableHead><TableHead>3</TableHead><TableHead>4</TableHead></TableRow>
                    </TableHeader>
                    <TableBody>
                         {hours.map(hour => (
                            <TableRow key={`modA-${hour}`}>
                                <TableCell>{getValueForHour(hour, 'moduloA_1', data)}</TableCell>
                                <TableCell>{getValueForHour(hour, 'moduloA_2', data)}</TableCell>
                                <TableCell>{getValueForHour(hour, 'moduloA_3', data)}</TableCell>
                                <TableCell>{getValueForHour(hour, 'moduloA_4', data)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                 <Table>
                     <TableHeader>
                        <TableRow className="bg-muted/50"><TableHead colSpan={4} className="text-center font-bold border-b">MODULO B FILTROS</TableHead></TableRow>
                        <TableRow className="bg-muted/50"><TableHead>1</TableHead><TableHead>2</TableHead><TableHead>3</TableHead><TableHead>4</TableHead></TableRow>
                    </TableHeader>
                    <TableBody>
                         {hours.map(hour => (
                            <TableRow key={`modB-${hour}`}>
                                <TableCell>{getValueForHour(hour, 'moduloB_1', data)}</TableCell>
                                <TableCell>{getValueForHour(hour, 'moduloB_2', data)}</TableCell>
                                <TableCell>{getValueForHour(hour, 'moduloB_3', data)}</TableCell>
                                <TableCell>{getValueForHour(hour, 'moduloB_4', data)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <div className="md:col-span-2">
                    <h4 className="font-bold mb-1">OBSERVACIONES:</h4>
                    <div className="border rounded-md p-2 min-h-[100px] text-sm whitespace-pre-wrap">
                        {data.observaciones}
                    </div>
                </div>
            </div>
        </div>
        
      </CardContent>
    </Card>
  );
}
