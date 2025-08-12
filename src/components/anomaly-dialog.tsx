
"use client";

import { AlertTriangle } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "./ui/button";
import type { HighlightAnomaliesOutput } from "@/ai/flows/highlight-anomalies";
import { ScrollArea } from "./ui/scroll-area";

interface AnomalyDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  data: HighlightAnomaliesOutput | null;
  isSubmitting: boolean;
}

export function AnomalyDialog({
  isOpen,
  onClose,
  onConfirm,
  data,
  isSubmitting,
}: AnomalyDialogProps) {
  if (!data) return null;

  const hasAnomalies = data.anomalies && data.anomalies.length > 0;

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-2xl">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            {hasAnomalies ? (
              <>
                <AlertTriangle className="text-yellow-500" />
                Revisión de Anomalías
              </>
            ) : (
              "Confirmación de Envío"
            )}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {hasAnomalies
              ? "Nuestro sistema de IA ha detectado posibles anomalías en los datos ingresados. Por favor, revíselas antes de confirmar."
              : "No se detectaron anomalías en los datos. ¿Desea continuar y guardar el registro?"}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {hasAnomalies && (
          <ScrollArea className="max-h-[40vh] pr-4">
            <div className="space-y-4 my-4">
                {data.anomalies.map((anomaly, index) => (
                    <div key={index} className="p-4 border border-yellow-200 dark:border-yellow-900 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                        <p className="font-semibold text-sm text-yellow-800 dark:text-yellow-200">{anomaly.parameter}</p>
                        <p className="text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">Valor registrado:</span> {anomaly.value}
                        </p>
                        <p className="text-sm text-muted-foreground">
                           <span className="font-medium text-foreground">Rango esperado:</span> {anomaly.expectedRange.min} - {anomaly.expectedRange.max}
                        </p>
                        <p className="mt-2 text-xs text-yellow-700 dark:text-yellow-300 bg-yellow-100 dark:bg-yellow-900 p-2 rounded">
                           <span className="font-semibold">Razón:</span> {anomaly.reason}
                        </p>
                    </div>
                ))}
            </div>
          </ScrollArea>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
              Volver y Editar
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button onClick={onConfirm} disabled={isSubmitting}>
              {isSubmitting ? "Enviando..." : "Confirmar y Enviar"}
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
