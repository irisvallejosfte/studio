"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { dailyLogSchema } from "@/lib/schema";
import { saveDailyLog } from "@/lib/actions";
import { DataForm } from "@/components/data-form";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { AnomalyDialog } from "@/components/anomaly-dialog";
import { highlightAnomalies } from "@/ai/flows/highlight-anomalies";
import { getDailyLogs } from "@/lib/actions";
import type { HighlightAnomaliesOutput } from "@/ai/flows/highlight-anomalies";

export default function DashboardPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isCheckingAnomalies, setIsCheckingAnomalies] = React.useState(false);
  const [anomalyData, setAnomalyData] = React.useState<HighlightAnomaliesOutput | null>(null);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  const form = useForm<z.infer<typeof dailyLogSchema>>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: {
      date: new Date(),
      hora: "00:00",
      observaciones: "",
      ebac_b1: "M", ebac_b2: "M", ebac_b3: "M", ebac_b4: "M",
      ebap_b1: "M", ebap_b2: "M", ebap_b3: "M", ebap_b4: "M",
      moduloA_1: "M", moduloA_2: "M", moduloA_3: "M", moduloA_4: "M",
      moduloB_1: "M", moduloB_2: "M", moduloB_3: "M", moduloB_4: "M",
    },
  });

  const getReadingsForAnomalyCheck = (values: z.infer<typeof dailyLogSchema>) => {
    const readings: Record<string, number> = {};
    Object.entries(values).forEach(([key, value]) => {
      // Ensure we only check number fields that are not undefined or null
      if (typeof value === 'number' && value !== null && value !== undefined) {
        readings[key] = value;
      }
    });
    return readings;
  };

  const handleInitialSubmit = async (values: z.infer<typeof dailyLogSchema>) => {
    setIsCheckingAnomalies(true);
    try {
      const historicalLogs = await getDailyLogs();
      const historicalReadings = historicalLogs
        .map(log => getReadingsForAnomalyCheck(log as any))
        .filter(reading => Object.keys(reading).length > 0);

      const currentReadings = getReadingsForAnomalyCheck(values);
      
      if (Object.keys(currentReadings).length > 0) {
        const anomalyResult = await highlightAnomalies({
          currentReadings: currentReadings,
          historicalData: historicalReadings,
        });

        if (anomalyResult.anomalies && anomalyResult.anomalies.length > 0) {
          setAnomalyData(anomalyResult);
          setIsDialogOpen(true);
          return; // Stop here and wait for user confirmation from dialog
        }
      }

      // If no anomalies or no readings to check, proceed to save directly
      await handleConfirmSubmit(values);

    } catch (error) {
      console.error("Error checking anomalies:", error);
      toast({
        variant: "destructive",
        title: "Error de IA",
        description: "No se pudo verificar si hay anomalías. Guardando directamente.",
      });
      // As a fallback, let's allow saving without anomaly check
      await handleConfirmSubmit(values);

    } finally {
      setIsCheckingAnomalies(false);
    }
  };

  // The function now receives the data to be saved, or uses form.getValues() as a fallback
  const handleConfirmSubmit = async (dataToSave?: z.infer<typeof dailyLogSchema>) => {
    setIsSubmitting(true);
    const values = dataToSave || form.getValues();
    const res = await saveDailyLog(values);

    if (res.success) {
      toast({
        title: "Registro Guardado",
        description: "Sus datos han sido guardados exitosamente.",
      });
      // Reset form to default values for the next entry
      form.reset({
        date: new Date(),
        hora: "00:00",
        observaciones: "",
        ebac_b1: "M", ebac_b2: "M", ebac_b3: "M", ebac_b4: "M",
        ebap_b1: "M", ebap_b2: "M", ebap_b3: "M", ebap_b4: "M",
        moduloA_1: "M", moduloA_2: "M", moduloA_3: "M", moduloA_4: "M",
        moduloB_1: "M", moduloB_2: "M", moduloB_3: "M", moduloB_4: "M",
        aguaCruda_caudal: undefined,
        aguaCruda_turbidez: undefined,
        aguaCruda_pH: undefined,
        aguaCruda_temperatura: undefined,
        aguaCAF_turbidez: undefined,
        aguaCAF_pH: undefined,
        aguaCAF_cloro: undefined,
        dosificacion_pac_ml_seg: undefined,
        dosificacion_pac_ppm: undefined,
        dosificacion_soda_ml_min: undefined,
        dosificacion_soda_ppm: undefined,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error al Guardar",
        description: res.message || "No se pudieron guardar los datos. Inténtelo de nuevo.",
      });
    }
    setIsSubmitting(false);
    setIsDialogOpen(false);
  };
  
  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Cargar Datos
        </h1>
        <p className="text-muted-foreground">
          Complete el formulario para añadir un nuevo registro a la planilla.
        </p>
      </header>

      <DataForm form={form} onSubmit={form.handleSubmit(handleInitialSubmit)}>
        <div className="flex justify-end pt-4">
          <Button type="submit" disabled={isCheckingAnomalies || isSubmitting} size="lg">
            {isCheckingAnomalies ? "Verificando..." : "Guardar Registro"}
          </Button>
        </div>
      </DataForm>
      
      <AnomalyDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onConfirm={() => handleConfirmSubmit()}
        data={anomalyData}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
