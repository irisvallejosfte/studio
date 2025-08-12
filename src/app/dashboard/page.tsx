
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

type DailyLogFormValues = z.infer<typeof dailyLogSchema>;

const defaultFormValues: DailyLogFormValues = {
  date: new Date(),
  hora: '00:00',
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
  const [dailyLogs, setDailyLogs] = React.useState<any[]>([]);

  const form = useForm<DailyLogFormValues>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: {
        ...defaultFormValues,
        date: new Date(),
        hora: '00:00'
    },
    mode: 'onChange',
  });

  const watchedData = form.watch();

  React.useEffect(() => {
    const fetchLogs = async () => {
        const logs = await getDailyLogs();
        const todayLogs = logs.filter(log => {
            const logDate = new Date(log.date);
            const today = new Date();
            return logDate.getUTCFullYear() === today.getUTCFullYear() &&
                   logDate.getUTCMonth() === today.getUTCMonth() &&
                   logDate.getUTCDate() === today.getUTCDate();
        });
        setDailyLogs(todayLogs);
    }
    fetchLogs();
  }, []);
  
  const previewData = React.useMemo(() => {
    const currentFormData = { ...watchedData };
    const combined = [...dailyLogs];
    const existingIndex = combined.findIndex(log => log.hora === currentFormData.hora);
    if (existingIndex !== -1) {
        combined[existingIndex] = currentFormData;
    } else {
        combined.push(currentFormData);
    }
    return combined.sort((a,b) => a.hora.localeCompare(b.hora));
  }, [watchedData, dailyLogs]);

  const onSubmit = async (data: DailyLogFormValues) => {
    setIsSubmitting(true);
    try {
      const result = await saveDailyLog(data);
      if (result.success) {
        toast({
          title: "Registro Guardado",
          description: "Sus datos han sido guardados exitosamente.",
        });
        
        // Optimistically update the local state
        const updatedLogs = [...dailyLogs, data].sort((a,b) => a.hora.localeCompare(b.hora));
        setDailyLogs(updatedLogs);

        const nextHour = (parseInt(data.hora.substring(0, 2)) + 2) % 24;
        form.reset({
            ...defaultFormValues,
            date: data.date,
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
      setIsSubmitting(false);
    }
  };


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
          <DataForm form={form} onSubmit={form.handleSubmit(onSubmit)}>
            <div className="flex justify-end p-6 pt-0">
              <Button type="submit" disabled={isSubmitting} size="lg">
                {isSubmitting ? "Guardando..." : "Guardar Registro"}
              </Button>
            </div>
          </DataForm>
          <div className="hidden lg:block sticky top-8">
            <SpreadsheetPreview data={previewData} />
          </div>
        </div>
      </div>
    </>
  );
}
