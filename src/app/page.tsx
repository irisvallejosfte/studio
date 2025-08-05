"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { dailyLogSchema } from "@/lib/schema";
// import { highlightAnomalies, HighlightAnomaliesOutput } from "@/ai/flows/highlight-anomalies";
// import { historicalData } from "@/lib/data";
// import { AnomalyDialog } from "@/components/anomaly-dialog";
import { DataForm } from "@/components/data-form";
import { saveDailyLog } from "@/lib/actions";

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
  ebac_b1: '',
  ebac_b2: '',
  ebac_b3: '',
  ebap_b1: '',
  ebap_b4: '',
  moduloA_1: '',
  moduloA_2: '',
  moduloA_3: '',
  moduloA_4: '',
  moduloB_1: '',
  moduloB_2: '',
  moduloB_3: '',
  moduloB_4: '',
  observaciones: "",
};

export default function Home() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  // const [anomalyData, setAnomalyData] = React.useState<HighlightAnomaliesOutput | null>(null);
  const [formData, setFormData] = React.useState<DailyLogFormValues | null>(null);

  const form = useForm<DailyLogFormValues>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: defaultFormValues,
  });

  const handleConfirmSubmit = async (data: DailyLogFormValues) => {
    setIsLoading(true);
    try {
      await saveDailyLog(data);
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
      // setAnomalyData(null);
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

      <DataForm form={form} onSubmit={form.handleSubmit(handleConfirmSubmit)}>
        <div className="flex justify-end mt-8">
          <Button type="submit" disabled={isLoading} size="lg">
            {isLoading ? "Enviando..." : "Enviar Registro"}
          </Button>
        </div>
      </DataForm>
      
      {/* {anomalyData && (
         <AnomalyDialog
            isOpen={!!anomalyData}
            onClose={() => setAnomalyData(null)}
            onConfirm={handleConfirmSubmit}
            data={anomalyData}
            isSubmitting={isLoading}
        />
      )} */}
    </div>
  );
}
