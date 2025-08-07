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
    return data.hora === hour ? data[field] || '' : '';
};

export function SpreadsheetPreview({ data }: SpreadsheetPreviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Vista Previa de Planilla</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {/* Agua Cruda / CAF / Dosificacion */}
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead colSpan={4} className="text-center font-bold border-b">AGUA CRUDA</TableHead>
                    <TableHead colSpan={3} className="text-center font-bold border-l border-r border-b">AGUA CAF</TableHead>
                    <TableHead colSpan={2} className="text-center font-bold border-b">DOSIFICACION PAC</TableHead>
                </TableRow>
                <TableRow>
                    <TableHead>HORA</TableHead>
                    <TableHead>CAUDAL m3/h</TableHead>
                    <TableHead>TURB. NTU</TableHead>
                    <TableHead>TEMP. °C</TableHead>
                    <TableHead className="border-l">TURB. NTU</TableHead>
                    <TableHead>PH</TableHead>
                    <TableHead className="border-r">CLORO ppm</TableHead>
                    <TableHead>ml/seg</TableHead>
                    <TableHead>ppm</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {hours.map(hour => (
                    <TableRow key={`agua-${hour}`}>
                        <TableCell>{hour}</TableCell>
                        <TableCell>{getValueForHour(hour, 'aguaCruda_caudal', data)}</TableCell>
                        <TableCell>{getValueForHour(hour, 'aguaCruda_turbidez', data)}</TableCell>
                        <TableCell>{getValueForHour(hour, 'aguaCruda_temperatura', data)}</TableCell>
                        <TableCell className="border-l">{getValueForHour(hour, 'aguaCAF_turbidez', data)}</TableCell>
                        <TableCell>{getValueForHour(hour, 'aguaCAF_pH', data)}</TableCell>
                        <TableCell className="border-r">{getValueForHour(hour, 'aguaCAF_cloro', data)}</TableCell>
                        <TableCell>{getValueForHour(hour, 'dosificacion_pac_ml_seg', data)}</TableCell>
                        <TableCell>{getValueForHour(hour, 'dosificacion_pac_ppm', data)}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>

        {/* EBAC / EBAP */}
        <div className="grid grid-cols-2 gap-4">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead colSpan={4} className="text-center font-bold border-b">EBAC</TableHead>
                    </TableRow>
                    <TableRow>
                        <TableHead>HORA</TableHead>
                        <TableHead>B1 m3/h</TableHead>
                        <TableHead>B2 m3/h</TableHead>
                        <TableHead>B3 m3/h</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {ebacHours.map(hour => (
                        <TableRow key={`ebac-${hour}`}>
                            <TableCell>{hour}</TableCell>
                            <TableCell>{getValueForHour(hour, 'ebac_b1', data)}</TableCell>
                            <TableCell>{getValueForHour(hour, 'ebac_b2', data)}</TableCell>
                            <TableCell>{getValueForHour(hour, 'ebac_b3', data)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead colSpan={3} className="text-center font-bold border-b">EBAP</TableHead>
                    </TableRow>
                     <TableRow>
                        <TableHead>B1 m3/h</TableHead>
                        <TableHead>B4 m3/h</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {ebacHours.map(hour => (
                         <TableRow key={`ebap-${hour}`}>
                            <TableCell>{getValueForHour(hour, 'ebap_b1', data)}</TableCell>
                            <TableCell>{getValueForHour(hour, 'ebap_b4', data)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>

        {/* Modulos */}
        <div>
            <h4 className="font-bold text-center mb-2">CONTROL DE FILTROS</h4>
            <div className="grid grid-cols-2 gap-4">
                <Table>
                     <TableHeader>
                        <TableRow><TableHead colSpan={4} className="text-center font-bold border-b">MODULO "A"</TableHead></TableRow>
                        <TableRow>
                            <TableHead>1</TableHead><TableHead>2</TableHead><TableHead>3</TableHead><TableHead>4</TableHead>
                        </TableRow>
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
                        <TableRow><TableHead colSpan={4} className="text-center font-bold border-b">MODULO "B"</TableHead></TableRow>
                        <TableRow>
                            <TableHead>1</TableHead><TableHead>2</TableHead><TableHead>3</TableHead><TableHead>4</TableHead>
                        </TableRow>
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
            </div>
        </div>
        
        {/* Observaciones */}
        <div>
            <h4 className="font-bold mb-1">OBSERVACIONES:</h4>
            <div className="border rounded-md p-2 min-h-[100px] text-sm">
                {data.observaciones}
            </div>
        </div>
        
      </CardContent>
    </Card>
  );
}
