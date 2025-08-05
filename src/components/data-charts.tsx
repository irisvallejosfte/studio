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
    aguaCAF_cloro: { label: "Agua CAF Cloro", color: "hsl(var(--chart-1))" },
};

export function DataCharts({ historicalData }: DataChartsProps) {
  if (!historicalData || historicalData.length === 0) {
    return <p>No hay datos disponibles para mostrar gráficos.</p>
  }

  const chartData = historicalData.map(d => ({
    ...d,
    date: new Date(d.date).toLocaleDateString('es-ES', { month: 'short', day: 'numeric' }),
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Tendencia de pH</CardTitle>
          <CardDescription>Comparación de pH en Agua Cruda y CAF</CardDescription>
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
          <CardTitle>Niveles de Cloro (mg/L)</CardTitle>
           <CardDescription>Cloro en Agua CAF</CardDescription>
        </Header>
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
                        />
                    <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
                    <Legend />
                    <Bar dataKey="aguaCAF_cloro" fill="var(--color-aguaCAF_cloro)" radius={4} />
                </BarChart>
            </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
