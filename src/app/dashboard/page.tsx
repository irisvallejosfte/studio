"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from 'next/navigation';

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { dailyLogSchema } from "@/lib/schema";
import { highlightAnomalies, HighlightAnomaliesOutput } from "@/ai/flows/highlight-anomalies";
import { historicalData } from "@/lib/data";
import { AnomalyDialog } from "@/components/anomaly-dialog";
import { DataForm } from "@/components/data-form";
import { saveDailyLog } from "@/lib/actions";
import { SpreadsheetPreview } from "@/components/spreadsheet-preview";

type DailyLogFormValues = z.infer<typeof dailyLogSchema>;

const defaultFormValues: DailyLogFormValues = {
  hora: '',
  aguaCruda_caudal: '',
  aguaCruda_turbidez: '',
  aguaCruda_pH: '',
  aguaCruda_temperatura: '',
  aguaCAF_turbidez: '',
  aguaCAF_pH: '',
  aguaCAF_cloro: '',
  dosificacion_pac_ml_seg: '',
  dosificacion_pac_ppm: '',
  ebac_b1: 'M',
  ebac_b2: 'M',
  ebac_b3: 'M',
  ebap_b1: 'M',
  ebap_b4: 'M',
  moduloA_1: 'M',
  moduloA_2: 'M',
  moduloA_3: 'M',
  moduloA_4: 'M',
  moduloB_1: 'M',
  moduloB_2: 'M',
  moduloB_3: 'M',
  moduloB_4: 'M',
  observaciones: "",
};

export default function DashboardPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const [anomalyData, setAnomalyData] = React.useState<HighlightAnomaliesOutput | null>(null);
  const [formData, setFormData] = React.useState<DailyLogFormValues | null>(null);

  const form = useForm<DailyLogFormValues>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: defaultFormValues,
  });

  const watchedData = useWatch({ control: form.control });

  const onSubmit = async (data: DailyLogFormValues) => {
    setIsLoading(true);
    setFormData(data);
    try {
        const numericData: { [key: string]: number } = {};
        Object.entries(data).forEach(([key, value]) => {
            if (typeof value === 'string') {
              const parsedValue = parseFloat(value);
              if (!isNaN(parsedValue)) {
                  numericData[key] = parsedValue;
              }
            }
        });

      const historicalReadings = historicalData.map(d => {
        const readings: { [key: string]: number } = {};
        Object.entries(d).forEach(([key, value]) => {
             if (typeof value === 'string') {
                const parsedValue = parseFloat(value);
                if (!isNaN(parsedValue)) {
                    readings[key] = parsedValue;
                }
             }
        });
        return readings;
      });

      const anomalies = await highlightAnomalies({
        currentReadings: numericData,
        historicalData: historicalReadings,
      });

      setAnomalyData(anomalies);
      
      if (!anomalies.anomalies || anomalies.anomalies.length === 0) {
        // Show confirmation dialog even if no anomalies
      }
      
    } catch (error) {
      console.error("Error checking for anomalies:", error);
      toast({
        variant: "destructive",
        title: "Error de IA",
        description: "No se pudo procesar la detección de anomalías. Confirme para guardar directamente.",
      });
      setAnomalyData({ anomalies: [] }); // Show confirmation dialog
    }
  };

  const handleConfirmSubmit = async (data?: DailyLogFormValues) => {
    setIsLoading(true);
    const dataToSubmit = data || formData || form.getValues();
    
    if (!dataToSubmit) {
        toast({ variant: "destructive", title: "Error", description: "No hay datos para enviar."});
        setIsLoading(false);
        return;
    }

    try {
      await saveDailyLog(dataToSubmit);
      toast({
        title: "Registro Guardado",
        description: "Sus datos han sido guardados exitosamente.",
      });
      form.reset(defaultFormValues);
      router.refresh(); 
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
  
  const handleDialogClose = () => {
    setAnomalyData(null);
    setIsLoading(false);
    setFormData(null);
  };


  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Cargue datos y vea la planilla actualizada en tiempo real.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
            <DataForm form={form} onSubmit={form.handleSubmit(onSubmit)}>
                <div className="flex justify-end mt-8">
                <Button type="submit" disabled={isLoading} size="lg">
                    {isLoading ? "Analizando..." : "Enviar Registro"}
                </Button>
                </div>
            </DataForm>
        </div>
        <div>
            <SpreadsheetPreview data={watchedData} />
        </div>
      </div>
      
      {anomalyData && (
         <AnomalyDialog
            isOpen={!!anomalyData}
            onClose={handleDialogClose}
            onConfirm={() => handleConfirmSubmit()}
            data={anomalyData}
            isSubmitting={isLoading}
        />
      )}
    </div>
  );
}
