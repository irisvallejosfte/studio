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

type DailyLog = z.infer<typeof dailyLogSchema>;

export default function DashboardPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<z.infer<typeof dailyLogSchema>>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: {
      date: new Date(),
      hora: "00:00",
      observaciones: "",
    },
  });

  const handleSubmit = async (values: z.infer<typeof dailyLogSchema>) => {
    setIsSubmitting(true);
    
    const res = await saveDailyLog(values);

    if (res.success) {
      toast({
        title: "Registro Guardado",
        description: "Sus datos han sido guardados exitosamente.",
      });
      // Reset the form to its default values for the next entry
      form.reset({
        date: new Date(),
        hora: "00:00",
        observaciones: "",
      });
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
    </div>
  );
}
