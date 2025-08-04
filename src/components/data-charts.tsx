"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Legend, ResponsiveContainer, BarChart, Bar } from "recharts";

interface DataChartsProps {
  historicalData: any[];
}

const chartConfigPH = {
  aguaCruda_pH: { label: "Agua Cruda pH", color: "hsl(var(--chart-1))" },
  aguaCAF_pH: { label: "Agua CAF pH", color: "hsl(var(--chart-2))" },
};

const chartConfigCloro = {
    aguaCAF_cloroResidual: { label: "Agua CAF Cloro", color: "hsl(var(--chart-1))" },
    ebap_cloroResidual: { label: "EBAP Cloro", color: "hsl(var(--chart-2))" },
};

export function DataCharts({ historicalData }: DataChartsProps) {
  const chartData = historicalData.map(d => ({
    ...d,
    date: new Date(d.date).toLocaleDateString('es-ES', { month: 'short', day: 'numeric' }),
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Tendencia de pH</CardTitle>
          <CardDescription>Últimos 45 días</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfigPH} className="h-[250px] w-full">
            <AreaChart data={chartData} margin={{ left: -20, right: 20, top: 5, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="date" 
                tickLine={false} 
                axisLine={false} 
                tickMargin={8}
                tickFormatter={(value) => value}
                />
              <YAxis 
                tickLine={false} 
                axisLine={false} 
                tickMargin={8} 
                domain={[6, 9]}
                />
               <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
              <Legend />
              <Area type="monotone" dataKey="aguaCruda_pH" stackId="1" strokeWidth={2} fillOpacity={0.4} fill="var(--color-aguaCruda_pH)" stroke="var(--color-aguaCruda_pH)" />
              <Area type="monotone" dataKey="aguaCAF_pH" stackId="2" strokeWidth={2} fillOpacity={0.4} fill="var(--color-aguaCAF_pH)" stroke="var(--color-aguaCAF_pH)" />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Niveles de Cloro Residual (mg/L)</CardTitle>
           <CardDescription>Últimos 45 días</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfigCloro} className="h-[250px] w-full">
                <BarChart data={chartData} margin={{ left: -20, right: 20, top: 5, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis 
                        dataKey="date" 
                        tickLine={false} 
                        axisLine={false} 
                        tickMargin={8} 
                        />
                    <YAxis 
                        tickLine={false} 
                        axisLine={false} 
                        tickMargin={8}
                        domain={[0, 2]}
                        />
                    <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
                    <Legend />
                    <Bar dataKey="aguaCAF_cloroResidual" fill="var(--color-aguaCAF_cloroResidual)" radius={4} />
                    <Bar dataKey="ebap_cloroResidual" fill="var(--color-ebap_cloroResidual)" radius={4} />
                </BarChart>
            </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
