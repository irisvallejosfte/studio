
"use client";

import { z } from "zod";
import { dailyLogSchema } from "@/lib/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

type DailyLog = z.infer<typeof dailyLogSchema>;

interface SpreadsheetPreviewProps {
  data: Partial<DailyLog>[]; // Now accepts an array of logs for a single day
}

const hours = [ "00", "02", "04", "06", "08", "10", "12", "14", "16", "18", "20", "22" ];
const ebacHours = [ "01", "03", "05", "07", "09", "11", "13", "15", "17", "19", "21", "23" ];

// Helper to find the correct log entry for a specific hour and field
const getValueForHour = (hour: string, field: keyof DailyLog, data: Partial<DailyLog>[]) => {
    const logForHour = data.find(log => log.hora && log.hora.substring(0, 2) === hour);
    return logForHour ? logForHour[field] || '' : '';
};

const getAllObservations = (data: Partial<DailyLog>[]) => {
    return data
        .filter(log => log.observaciones)
        .map(log => `[${log.hora}]: ${log.observaciones}`)
        .join('\n');
}

const getStatusCellClass = (value: any) => {
    return cn(
        'text-center font-semibold',
        value === 'M' && 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
        value === 'D' && 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
        value === 'L' && 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
        value === 'FS' && 'bg-gray-200 dark:bg-gray-700',
        (value === 'P' || value === 'R' || value === '0') && 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
    );
};

export function SpreadsheetPreview({ data }: SpreadsheetPreviewProps) {
  const displayDate = data.length > 0 && data[0].date ? new Date(data[0].date) : new Date();

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <div className="flex justify-between items-center">
            <span>Vista Previa de Planilla</span>
            <div className="text-sm font-normal">
              <span className="font-semibold">Fecha:</span> {displayDate.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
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
                        <TableHead>ml/seg</TableHead>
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
                            <TableCell>{getValueForHour(hour, 'dosificacion_pac_ml_seg', data)}</TableCell>
                            <TableCell className="border-r">{getValueForHour(hour, 'dosificacion_pac_ppm', data)}</TableCell>
                            <TableCell>{getValueForHour(hour, 'dosificacion_soda_ml_min', data)}</TableCell>
                            <TableCell>{getValueForHour(hour, 'dosificacion_soda_ppm', data)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>

        {/* EBAC / EBAP */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <Table>
                <TableHeader>
                    <TableRow className="bg-muted/50"><TableHead colSpan={5} className="text-center font-bold border-b">EBAC</TableHead></TableRow>
                    <TableRow className="bg-muted/50"><TableHead>HS</TableHead><TableHead>B1</TableHead><TableHead>B2</TableHead><TableHead>B3</TableHead><TableHead>B4</TableHead></TableRow>
                </TableHeader>
                <TableBody>
                    {ebacHours.map(hour => (
                        <TableRow key={`ebac-${hour}`}>
                            <TableCell className="font-semibold">{hour}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'ebac_b1', data))}>{getValueForHour(hour, 'ebac_b1', data)}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'ebac_b2', data))}>{getValueForHour(hour, 'ebac_b2', data)}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'ebac_b3', data))}>{getValueForHour(hour, 'ebac_b3', data)}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'ebac_b4', data))}>{getValueForHour(hour, 'ebac_b4', data)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <Table>
                <TableHeader>
                    <TableRow className="bg-muted/50"><TableHead colSpan={5} className="text-center font-bold border-b">EBAP</TableHead></TableRow>
                    <TableRow className="bg-muted/50"><TableHead>HS</TableHead><TableHead>B1</TableHead><TableHead>B2</TableHead><TableHead>B3</TableHead><TableHead>B4</TableHead></TableRow>
                </TableHeader>
                <TableBody>
                    {ebacHours.map(hour => (
                        <TableRow key={`ebap-${hour}`}>
                            <TableCell className="font-semibold">{hour}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'ebap_b1', data))}>{getValueForHour(hour, 'ebap_b1', data)}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'ebap_b2', data))}>{getValueForHour(hour, 'ebap_b2', data)}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'ebap_b3', data))}>{getValueForHour(hour, 'ebap_b3', data)}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'ebap_b4', data))}>{getValueForHour(hour, 'ebap_b4', data)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
        
        {/* Modulos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Table>
                 <TableHeader>
                    <TableRow className="bg-muted/50"><TableHead colSpan={5} className="text-center font-bold border-b">MODULO A FILTROS</TableHead></TableRow>
                    <TableRow className="bg-muted/50"><TableHead>HS</TableHead><TableHead>1</TableHead><TableHead>2</TableHead><TableHead>3</TableHead><TableHead>4</TableHead></TableRow>
                </TableHeader>
                <TableBody>
                     {hours.map(hour => (
                        <TableRow key={`modA-${hour}`}>
                            <TableCell className="font-semibold">{hour}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'moduloA_1', data))}>{getValueForHour(hour, 'moduloA_1', data)}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'moduloA_2', data))}>{getValueForHour(hour, 'moduloA_2', data)}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'moduloA_3', data))}>{getValueForHour(hour, 'moduloA_3', data)}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'moduloA_4', data))}>{getValueForHour(hour, 'moduloA_4', data)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
             <Table>
                 <TableHeader>
                    <TableRow className="bg-muted/50"><TableHead colSpan={5} className="text-center font-bold border-b">MODULO B FILTROS</TableHead></TableRow>
                    <TableRow className="bg-muted/50"><TableHead>HS</TableHead><TableHead>1</TableHead><TableHead>2</TableHead><TableHead>3</TableHead><TableHead>4</TableHead></TableRow>
                </TableHeader>
                <TableBody>
                     {hours.map(hour => (
                        <TableRow key={`modB-${hour}`}>
                            <TableCell className="font-semibold">{hour}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'moduloB_1', data))}>{getValueForHour(hour, 'moduloB_1', data)}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'moduloB_2', data))}>{getValueForHour(hour, 'moduloB_2', data)}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'moduloB_3', data))}>{getValueForHour(hour, 'moduloB_3', data)}</TableCell>
                            <TableCell className={getStatusCellClass(getValueForHour(hour, 'moduloB_4', data))}>{getValueForHour(hour, 'moduloB_4', data)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
        
        {/* Observaciones */}
        <div>
            <h4 className="font-bold mb-1">OBSERVACIONES:</h4>
            <div className="border rounded-md p-2 min-h-[100px] text-sm whitespace-pre-wrap">
                {getAllObservations(data)}
            </div>
        </div>

      </CardContent>
    </Card>
  );
}
