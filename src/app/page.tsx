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

export default function Home() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSubmittedToday, setIsSubmittedToday] = React.useState(false);
  const [anomalyData, setAnomalyData] = React.useState<HighlightAnomaliesOutput | null>(null);
  const [formData, setFormData] = React.useState<DailyLogFormValues | null>(null);

  const form = useForm<DailyLogFormValues>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: {
      aguaCruda_pH: 0,
      aguaCruda_cloroResidual: 0,
      aguaCruda_color: 0,
      aguaCruda_turbiedad: 0,
      aguaCAF_pH: 0,
      aguaCAF_cloroResidual: 0,
      aguaCAF_color: 0,
      aguaCAF_turbiedad: 0,
      dosificacion_cal: 0,
      dosificacion_polimero: 0,
      dosificacion_hipoclorito: 0,
      erac_nivel: 0,
      erac_presion: 0,
      erac_cloroResidual: 0,
      ebap_nivel: 0,
      ebap_presion: 0,
      ebap_cloroResidual: 0,
      filtro1_estado: 'En servicio',
      filtro1_tiempo: 0,
      filtro2_estado: 'En servicio',
      filtro2_tiempo: 0,
      filtro3_estado: 'En servicio',
      filtro3_tiempo: 0,
      filtro4_estado: 'En servicio',
      filtro4_tiempo: 0,
      filtro5_estado: 'En servicio',
      filtro5_tiempo: 0,
      observaciones: "",
    },
  });

  React.useEffect(() => {
    const lastSubmission = localStorage.getItem("aquaTrackLastSubmission");
    if (lastSubmission) {
      const lastDate = new Date(lastSubmission);
      const today = new Date();
      if (
        lastDate.getFullYear() === today.getFullYear() &&
        lastDate.getMonth() === today.getMonth() &&
        lastDate.getDate() === today.getDate()
      ) {
        setIsSubmittedToday(true);
      }
    }
  }, []);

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
      localStorage.setItem("aquaTrackLastSubmission", new Date().toISOString());
      setIsSubmittedToday(true);
      form.reset();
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

  if (isSubmittedToday) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 text-center">
        <h1 className="text-2xl font-bold mb-4">Registro Completado</h1>
        <p className="text-muted-foreground">
          Ya has enviado el registro de hoy. Vuelve mañana para añadir uno nuevo.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Planilla de Registro Diario
        </h1>
        <p className="text-muted-foreground">
          Complete todos los campos del formulario. El registro solo se puede realizar una vez al día.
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
