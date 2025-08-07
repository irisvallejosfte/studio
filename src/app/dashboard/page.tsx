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
  ebac_b1: 'P',
  ebac_b2: 'P',
  ebac_b3: 'P',
  ebac_b4: 'P',
  ebap_b1: 'P',
  ebap_b2: 'P',
  ebap_b3: 'P',
  ebap_b4: 'P',
  moduloA_1: 'P',
  moduloA_2: 'P',
  moduloA_3: 'P',
  moduloA_4: 'P',
  moduloB_1: 'P',
  moduloB_2: 'P',
  moduloB_3: 'P',
  moduloB_4: 'P',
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
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Cargar Datos
        </h1>
        <p className="text-muted-foreground">
          Complete el formulario para añadir un nuevo registro a la planilla.
        </p>
      </header>

      <Card className="max-w-7xl mx-auto">
        <DataForm form={form} onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex justify-end mt-8 p-6 pt-0">
            <Button type="submit" disabled={isSubmitting} size="lg">
              {isSubmitting ? "Enviando..." : "Enviar Registro"}
            </Button>
          </div>
        </DataForm>
      </Card>
    </div>
  );
}
