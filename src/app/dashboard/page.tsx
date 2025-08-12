"use client";

import { z } from "zod";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { dailyLogSchema } from "@/lib/schema";
import { saveDailyLog, getDailyLogs } from "@/lib/actions";
import { DataForm } from "@/components/data-form";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { SpreadsheetPreview } from "@/components/spreadsheet-preview";

type DailyLog = z.infer<typeof dailyLogSchema>;

// Helper to get the next even hour for the form default
const getNextEvenHour = (lastHour: string | undefined): string => {
  if (!lastHour) return "00:00";
  try {
    const hour = parseInt(lastHour.split(":")[0], 10);
    const nextHour = (hour + 2) % 24;
    return `${String(nextHour).padStart(2, "0")}:00`;
  } catch {
    return "00:00";
  }
};

export default function DashboardPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [dailyData, setDailyData] = React.useState<Partial<DailyLog>[]>([]);
  const formRef = React.useRef<UseFormReturn<z.infer<typeof dailyLogSchema>> | null>(null);

  const fetchTodaysData = React.useCallback(async () => {
    const allLogs = await getDailyLogs();
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    const todaysLogs = allLogs.filter((log) => {
      const logDate = new Date(log.date);
      logDate.setUTCHours(0, 0, 0, 0);
      return logDate.getTime() === today.getTime();
    });
    setDailyData(todaysLogs);

    // Set default values for the form
    if (formRef.current) {
        const latestLog = todaysLogs[todaysLogs.length -1];
        formRef.current.reset({
            date: new Date(),
            hora: getNextEvenHour(latestLog?.hora),
        });
    }
  }, []);

  React.useEffect(() => {
    fetchTodaysData();
  }, [fetchTodaysData]);

  const form = useForm<z.infer<typeof dailyLogSchema>>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: {
      date: new Date(),
      hora: "00:00",
      observaciones: "",
    },
  });
  formRef.current = form;

  const handleSubmit = async (values: z.infer<typeof dailyLogSchema>) => {
    setIsSubmitting(true);
    
    const res = await saveDailyLog(values);

    if (res.success) {
      toast({
        title: "Registro Guardado",
        description: "Sus datos han sido guardados exitosamente.",
      });
      // Fetch the latest data to update the preview
      await fetchTodaysData(); 
    } else {
      toast({
        variant: "destructive",
        title: "Error al Guardar",
        description:
          res.message || "No se pudieron guardar los datos. Inténtelo de nuevo.",
      });
    }
    setIsSubmitting(false);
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

      <DataForm form={form} onSubmit={form.handleSubmit(handleSubmit)}>
        <div className="flex justify-end pt-4">
          <Button type="submit" disabled={isSubmitting} size="lg">
            {isSubmitting ? "Guardando..." : "Guardar Registro"}
          </Button>
        </div>
      </DataForm>
      
      <div className="space-y-4">
          <h2 className="text-2xl font-bold">Vista Previa de Hoy</h2>
          <SpreadsheetPreview data={dailyData} />
      </div>

    </div>
  );
}