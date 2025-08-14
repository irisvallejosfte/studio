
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

export default function DashboardPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<z.infer<typeof dailyLogSchema>>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: {
      date: new Date(),
      hora: "",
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
    },
  });

  const onSubmit = async (values: z.infer<typeof dailyLogSchema>) => {
    setIsSubmitting(true);
    const res = await saveDailyLog(values);

    if (res.success) {
      toast({
        title: "Registro Guardado",
        description: "Sus datos han sido guardados exitosamente.",
      });
       form.reset({
        date: new Date(),
        hora: "",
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

      <DataForm form={form} onSubmit={form.handleSubmit(onSubmit)}>
        <div className="flex justify-end pt-4">
          <Button type="submit" disabled={isSubmitting} size="lg">
            {isSubmitting ? "Guardando..." : "Guardar Registro"}
          </Button>
        </div>
      </DataForm>
    </div>
  );
}
