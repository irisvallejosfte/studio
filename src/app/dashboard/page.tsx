"use client";

import { useState } from "react";
import { saveDailyLog } from "@/lib/actions";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function DashboardPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    date: "",
    hora: "",
    aguaCruda_caudal: "",
    aguaCruda_turbidez: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Create a temporary object for submission with converted numbers
    const submissionData = {
      ...formData,
      aguaCruda_caudal: formData.aguaCruda_caudal ? Number(formData.aguaCruda_caudal.replace(',', '.')) : undefined,
      aguaCruda_turbidez: formData.aguaCruda_turbidez ? Number(formData.aguaCruda_turbidez.replace(',', '.')) : undefined,
    };

    const res = await saveDailyLog(submissionData);

    if (res.success) {
      toast({
        title: "Registro Guardado",
        description: "Sus datos han sido guardados exitosamente.",
      });
      // Clear form after successful submission
      setFormData({
        date: "",
        hora: "",
        aguaCruda_caudal: "",
        aguaCruda_turbidez: "",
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
    <div className="container mx-auto p-4 md:p-8">
       <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Cargar Datos
          </h1>
          <p className="text-muted-foreground">
            Complete el formulario para añadir un nuevo registro a la planilla.
          </p>
        </header>

      <Card>
        <CardHeader>
            <CardTitle>Formulario de Registro Simple</CardTitle>
            <CardDescription>Ingrese los datos básicos para el registro diario.</CardDescription>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="date">Fecha</Label>
                        <Input
                            id="date"
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="hora">Hora</Label>
                        <Input
                            id="hora"
                            type="time"
                            name="hora"
                            value={formData.hora}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="aguaCruda_caudal">Caudal Agua Cruda (m3/h)</Label>
                        <Input
                            id="aguaCruda_caudal"
                            type="text"
                            name="aguaCruda_caudal"
                            placeholder="Ej: 250.5"
                            value={formData.aguaCruda_caudal}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="aguaCruda_turbidez">Turbidez Agua Cruda (NTU)</Label>
                        <Input
                             id="aguaCruda_turbidez"
                            type="text"
                            name="aguaCruda_turbidez"
                            placeholder="Ej: 10,2"
                            value={formData.aguaCruda_turbidez}
                            onChange={handleChange}
                        />
                    </div>
                </div>
              
                <div className="flex justify-end pt-4">
                    <Button type="submit" disabled={isSubmitting} size="lg">
                       {isSubmitting ? "Guardando..." : "Guardar Registro"}
                    </Button>
                </div>
            </form>
        </CardContent>
      </Card>
    </div>
  );
}
