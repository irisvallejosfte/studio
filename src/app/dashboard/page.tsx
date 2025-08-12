
"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { dailyLogSchema } from "@/lib/schema";
import { DataForm } from "@/components/data-form";
import { saveDailyLog, getDailyLogs } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { SpreadsheetPreview } from "@/components/spreadsheet-preview";
import { highlightAnomalies, HighlightAnomaliesOutput } from "@/ai/flows/highlight-anomalies";
import { AnomalyDialog } from "@/components/anomaly-dialog";

type DailyLogFormValues = z.infer<typeof dailyLogSchema>;

const defaultFormValues: DailyLogFormValues = {
  date: new Date(),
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
  dosificacion_soda_ml_min: '',
  dosificacion_soda_ppm: '',
  ebac_b1: 'M',
  ebac_b2: 'M',
  ebac_b3: 'M',
  ebac_b4: 'M',
  ebap_b1: 'M',
  ebap_b2: 'M',
  ebap_b3: 'M',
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
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isConfirming, setIsConfirming] = React.useState(false);
  const [anomalyData, setAnomalyData] = React.useState<HighlightAnomaliesOutput | null>(null);
  const [isAnomalyDialogOpen, setIsAnomalyDialogOpen] = React.useState(false);
  const [formDataToSave, setFormDataToSave] = React.useState<DailyLogFormValues | null>(null);
  const [dailyLogs, setDailyLogs] = React.useState<any[]>([]);

  const form = useForm<DailyLogFormValues>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: {
        ...defaultFormValues,
        date: new Date(),
        hora: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false })
    },
    mode: 'onChange',
  });

  const watchedData = form.watch();

  React.useEffect(() => {
    // Fetch initial data for the preview
    const fetchLogs = async () => {
        const logs = await getDailyLogs();
        const todayLogs = logs.filter(log => new Date(log.date).toDateString() === new Date().toDateString());
        setDailyLogs(todayLogs);
    }
    fetchLogs();
  }, []);

  const previewData = React.useMemo(() => {
    // Combine saved logs with current form data for a live preview
    const currentFormData = { ...watchedData };
    const combined = [...dailyLogs];
    const existingIndex = combined.findIndex(log => log.hora === currentFormData.hora);
    if (existingIndex !== -1) {
        combined[existingIndex] = currentFormData;
    } else {
        combined.push(currentFormData);
    }
    return combined;
  }, [watchedData, dailyLogs]);

  const handleInitialSubmit = async (data: DailyLogFormValues) => {
    setIsSubmitting(true);
    setFormDataToSave(data);

    try {
      const historicalData = await getDailyLogs();
      const currentReadings: Record<string, number> = {};
      
      Object.keys(data).forEach(key => {
        const fieldKey = key as keyof DailyLogFormValues;
        const value = data[fieldKey];
        if (typeof value === 'string' && !isNaN(parseFloat(value.replace(',', '.')))) {
            currentReadings[fieldKey] = parseFloat(value.replace(',', '.'));
        }
      });

      const historicalReadings = historicalData
        .map(log => {
            const numericLog: Record<string, number> = {};
            Object.keys(log).forEach(key => {
                const value = (log as any)[key];
                if (typeof value === 'string' && !isNaN(parseFloat(value))) {
                    numericLog[key] = parseFloat(value);
                } else if (typeof value === 'number') {
                    numericLog[key] = value;
                }
            });
            return numericLog;
        })
        .filter(log => Object.keys(log).length > 0);


      const result = await highlightAnomalies({ currentReadings, historicalData: historicalReadings });
      setAnomalyData(result);
      
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error de IA",
        description: error.message || "No se pudo analizar los datos en busca de anomalías.",
      });
    } finally {
        setIsSubmitting(false);
        setIsAnomalyDialogOpen(true);
    }
  };

  const handleConfirmSubmit = async () => {
    if (!formDataToSave) return;
    
    setIsConfirming(true);
    try {
      const result = await saveDailyLog(formDataToSave);
      if (result.success) {
        toast({
          title: "Registro Guardado",
          description: "Sus datos han sido guardados exitosamente.",
        });
        
        // Add the new log to the local state for the preview
        setDailyLogs(prev => [...prev, formDataToSave]);

        // Reset the form for the next entry
        const nextHour = (parseInt(formDataToSave.hora.substring(0, 2)) + 2) % 24;
        form.reset({
            ...defaultFormValues,
            date: formDataToSave.date,
            hora: `${String(nextHour).padStart(2, '0')}:00`,
        });

      } else {
        throw new Error(result.message || "An unknown error occurred");
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error al Guardar",
        description: error.message || "No se pudieron guardar los datos. Inténtelo de nuevo.",
      });
    } finally {
      setIsConfirming(false);
      setIsAnomalyDialogOpen(false);
      setAnomalyData(null);
      setFormDataToSave(null);
    }
  };

  const handleCloseDialog = () => {
    setIsAnomalyDialogOpen(false);
    setAnomalyData(null);
    setFormDataToSave(null);
  }


  return (
    <>
      <div className="container mx-auto p-4 md:p-8 space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Cargar Datos
          </h1>
          <p className="text-muted-foreground">
            Complete el formulario para añadir un nuevo registro a la planilla.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <DataForm form={form} onSubmit={form.handleSubmit(handleInitialSubmit)}>
            <div className="flex justify-end p-6 pt-0">
              <Button type="submit" disabled={isSubmitting} size="lg">
                {isSubmitting ? "Analizando..." : "Guardar Registro"}
              </Button>
            </div>
          </DataForm>
          <div className="hidden lg:block sticky top-8">
            <SpreadsheetPreview data={previewData} />
          </div>
        </div>
      </div>
      <AnomalyDialog 
        isOpen={isAnomalyDialogOpen}
        onClose={handleCloseDialog}
        onConfirm={handleConfirmSubmit}
        data={anomalyData}
        isSubmitting={isConfirming}
      />
    </>
  );
}
