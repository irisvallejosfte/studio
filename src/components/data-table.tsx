"use client"

import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "./ui/button"
import { ArrowUpDown } from "lucide-react"
import { dailyLogSchema } from "@/lib/schema"
import { z } from "zod"

type DailyLog = z.infer<typeof dailyLogSchema> & { date: string };

type SortConfig = {
    key: keyof DailyLog;
    direction: 'ascending' | 'descending';
} | null;

export function DataTable({ data }: { data: DailyLog[] }) {
    const [filter, setFilter] = React.useState("")
    const [sortConfig, setSortConfig] = React.useState<SortConfig>(null);

    const sortedData = React.useMemo(() => {
        if (!data) return [];
        let sortableItems = [...data];
        if (sortConfig !== null) {
          sortableItems.sort((a, b) => {
            const valA = a[sortConfig.key] as string;
            const valB = b[sortConfig.key] as string;

            const numA = parseFloat(valA);
            const numB = parseFloat(valB);

            if (!isNaN(numA) && !isNaN(numB)) {
                 if (numA < numB) return sortConfig.direction === 'ascending' ? -1 : 1;
                 if (numA > numB) return sortConfig.direction === 'ascending' ? 1 : -1;
                 return 0
            }

            if (valA < valB) {
              return sortConfig.direction === 'ascending' ? -1 : 1;
            }
            if (valA > valB) {
              return sortConfig.direction === 'ascending' ? 1 : -1;
            }
            return 0;
          });
        }
        return sortableItems;
      }, [data, sortConfig]);

    const filteredData = sortedData.filter(item =>
        item.date.toLowerCase().includes(filter.toLowerCase()) ||
        item.hora.toLowerCase().includes(filter.toLowerCase()) ||
        (item.observaciones && item.observaciones.toLowerCase().includes(filter.toLowerCase()))
    );

    const requestSort = (key: keyof DailyLog) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
          direction = 'descending';
        }
        setSortConfig({ key, direction });
    };
    
    const columns: { key: keyof DailyLog, label: string }[] = [
        { key: 'date', label: 'Fecha' },
        { key: 'hora', label: 'Hora' },
        { key: 'aguaCruda_caudal', label: 'Caudal Cruda' },
        { key: 'aguaCruda_turbidez', label: 'Turb. Cruda' },
        { key: 'aguaCruda_pH', label: 'pH Cruda' },
        { key: 'aguaCruda_temperatura', label: 'Temp. Cruda' },
        { key: 'aguaCAF_turbidez', label: 'Turb. CAF' },
        { key: 'aguaCAF_pH', label: 'pH CAF' },
        { key: 'aguaCAF_cloro', label: 'Cloro CAF' },
        { key: 'dosificacion_pac_ml_seg', label: 'PAC ml/s' },
        { key: 'dosificacion_pac_ppm', label: 'PAC ppm' },
        { key: 'ebac_b1', label: 'EBAC B1' },
        { key: 'ebac_b2', label: 'EBAC B2' },
        { key: 'ebac_b3', label: 'EBAC B3' },
        { key: 'ebap_b1', label: 'EBAP B1' },
        { key: 'ebap_b4', label: 'EBAP B4' },
        { key: 'moduloA_1', label: 'Mod A1' },
        { key: 'moduloA_2', label: 'Mod A2' },
        { key: 'moduloA_3', label: 'Mod A3' },
        { key: 'moduloA_4', label: 'Mod A4' },
        { key: 'moduloB_1', label: 'Mod B1' },
        { key: 'moduloB_2', label: 'Mod B2' },
        { key: 'moduloB_3', label: 'Mod B3' },
        { key: 'moduloB_4', label: 'Mod B4' },
        { key: 'observaciones', label: 'Observaciones' },
    ];


  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <Input
          placeholder="Filtrar por fecha, hora u observaciones..."
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="max-w-full sm:max-w-sm"
        />
      </div>
      <div className="rounded-md border">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map(column => (
                  <TableHead key={column.key} className="whitespace-nowrap">
                      <Button
                          variant="ghost"
                          onClick={() => requestSort(column.key)}
                      >
                          {column.label}
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                      </Button>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length ? (
                filteredData.map((item, index) => (
                  <TableRow key={item.date || index}>
                      {columns.map(column => (
                          <TableCell key={column.key} className="whitespace-nowrap">
                              {column.key === 'date' && item.date
                                  ? new Date(item.date).toLocaleDateString('es-ES')
                                  : (item[column.key] as React.ReactNode)}
                          </TableCell>
                      ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No hay resultados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
