
"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from 'next/navigation';
import { useToast } from "@/hooks/use-toast";
import { dailyLogSchema } from "@/lib/schema";
import { DataForm } from "@/components/data-form";
import { saveDailyLog } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SpreadsheetPreview } from "@/components/spreadsheet-preview";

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
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<DailyLogFormValues>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: defaultFormValues,
    mode: 'onChange',
  });

  const watchedData = form.watch();

  const onSubmit = async (data: DailyLogFormValues) => {
    setIsSubmitting(true);
    try {
      const result = await saveDailyLog(data);
      if (result.success) {
        toast({
          title: "Registro Guardado",
          description: "Sus datos han sido guardados exitosamente.",
        });
        form.reset(defaultFormValues);
        router.push('/spreadsheet'); 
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
    <div className="container mx-auto p-4 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Cargar Datos
        </h1>
        <p className="text-muted-foreground">
          Complete el formulario para añadir un nuevo registro a la planilla.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <DataForm form={form} onSubmit={form.handleSubmit(onSubmit)}>
            <div className="flex justify-end mt-8 p-6 pt-0">
              <Button type="submit" disabled={isSubmitting} size="lg">
                {isSubmitting ? "Enviando..." : "Enviar Registro"}
              </Button>
            </div>
          </DataForm>
        </Card>
        <div className="hidden lg:block">
           <SpreadsheetPreview data={watchedData} />
        </div>
      </div>
    </div>
  );
}
