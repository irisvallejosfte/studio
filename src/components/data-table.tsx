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
        let sortableItems = [...data];
        if (sortConfig !== null) {
          sortableItems.sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) {
              return sortConfig.direction === 'ascending' ? -1 : 1;
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
              return sortConfig.direction === 'ascending' ? 1 : -1;
            }
            return 0;
          });
        }
        return sortableItems;
      }, [data, sortConfig]);

    const filteredData = sortedData.filter(item =>
        item.date.toLowerCase().includes(filter.toLowerCase()) ||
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
        { key: 'aguaCruda_pH', label: 'pH Cruda' },
        { key: 'aguaCruda_turbiedad', label: 'Turb. Cruda' },
        { key: 'aguaCruda_color', label: 'Color Cruda' },
        { key: 'aguaCruda_cloroResidual', label: 'Cloro Cruda' },
        { key: 'aguaCAF_pH', label: 'pH CAF' },
        { key: 'aguaCAF_turbiedad', label: 'Turb. CAF' },
        { key: 'aguaCAF_color', label: 'Color CAF' },
        { key: 'aguaCAF_cloroResidual', label: 'Cloro CAF' },
        { key: 'ebap_cloroResidual', label: 'Cloro EBAP' },
        { key: 'observaciones', label: 'Observaciones' },
    ];


  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <Input
          placeholder="Filtrar por fecha u observaciones..."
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
                filteredData.map((item) => (
                  <TableRow key={item.date}>
                      {columns.map(column => (
                          <TableCell key={column.key} className="whitespace-nowrap">
                              {column.key === 'date' 
                                  ? new Date(item.date).toLocaleDateString('es-ES')
                                  : item[column.key]}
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
