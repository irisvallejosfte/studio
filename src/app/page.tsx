"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { dailyLogSchema } from "@/lib/schema";
import { highlightAnomalies, HighlightAnomaliesOutput } from "@/ai/flows/highlight-anomalies";
import { historicalData } from "@/lib/data";
import { AnomalyDialog } from "@/components/anomaly-dialog";
import { DataForm } from "@/components/data-form";
import { saveDailyLog } from "@/lib/actions";

type DailyLogFormValues = z.infer<typeof dailyLogSchema>;

const defaultFormValues: Partial<DailyLogFormValues> = {
  filtro1_estado: 'En servicio',
  filtro2_estado: 'En servicio',
  filtro3_estado: 'En servicio',
  filtro4_estado: 'En servicio',
  filtro5_estado: 'En servicio',
  observaciones: "",
};

export default function Home() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  const [anomalyData, setAnomalyData] = React.useState<HighlightAnomaliesOutput | null>(null);
  const [formData, setFormData] = React.useState<DailyLogFormValues | null>(null);

  const form = useForm<DailyLogFormValues>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: defaultFormValues,
  });

  const handleAnalyze = async (data: DailyLogFormValues) => {
    setIsLoading(true);
    setFormData(data);

    try {
      const currentReadings: Record<string, number> = {};
      for (const key in data) {
        const value = data[key as keyof typeof data];
        if (typeof value === 'number') {
          currentReadings[key] = value;
        }
      }

      const result = await highlightAnomalies({
        currentReadings,
        historicalData: historicalData.slice(0, 30).map(d => {
            const readings: Record<string, number> = {};
            for (const key in d) {
                const value = d[key as keyof typeof d];
                if (typeof value === 'number') {
                    readings[key] = value;
                }
            }
            return readings;
        }),
      });
      setAnomalyData(result);
    } catch (error) {
      console.error("Error highlighting anomalies:", error);
      toast({
        variant: "destructive",
        title: "Error de IA",
        description: "No se pudo analizar los datos en busca de anomalías.",
      });
      // Allow submission even if AI fails
      setAnomalyData({ anomalies: [] });
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmSubmit = async () => {
    if (!formData) return;
    setIsLoading(true);
    try {
      await saveDailyLog(formData);
      toast({
        title: "Registro Guardado",
        description: "Sus datos han sido guardados exitosamente.",
      });
      form.reset(defaultFormValues);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error al Guardar",
        description: "No se pudieron guardar los datos. Inténtelo de nuevo.",
      });
    } finally {
      setIsLoading(false);
      setAnomalyData(null);
      setFormData(null);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Planilla de Registro Diario
        </h1>
        <p className="text-muted-foreground">
          Complete todos los campos del formulario.
        </p>
      </header>

      <DataForm form={form} onSubmit={form.handleSubmit(handleAnalyze)}>
        <div className="flex justify-end mt-8">
          <Button type="submit" disabled={isLoading} size="lg">
            {isLoading ? "Analizando..." : "Analizar y Enviar"}
          </Button>
        </div>
      </DataForm>
      
      {anomalyData && (
         <AnomalyDialog
            isOpen={!!anomalyData}
            onClose={() => setAnomalyData(null)}
            onConfirm={handleConfirmSubmit}
            data={anomalyData}
            isSubmitting={isLoading}
        />
      )}
    </div>
  );
}
