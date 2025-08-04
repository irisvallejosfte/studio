"use client"

import * as React from 'react';
import { DataCharts } from './data-charts';
import { DataTable } from './data-table';
import { Card, CardContent } from './ui/card';

interface DashboardClientProps {
  data: any[];
}

export function DashboardClient({ data }: DashboardClientProps) {
  return (
    <div className="space-y-8">
        <DataCharts historicalData={data} />
        <Card>
            <CardContent className="p-2 md:p-6">
                 <DataTable data={data} />
            </CardContent>
        </Card>
    </div>
  );
}
