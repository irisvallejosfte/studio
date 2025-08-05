import { z } from 'zod';

const numericString = z.string().refine(val => !isNaN(parseFloat(val)), {
    message: "Debe ser un número válido",
}).optional();

const statusString = z.string().min(1, "Este campo es requerido");

export const dailyLogSchema = z.object({
  hora: z.string().min(1, "La hora es requerida"),
  // Agua Cruda
  aguaCruda_caudal: numericString,
  aguaCruda_turbidez: numericString,
  aguaCruda_pH: numericString,
  aguaCruda_temperatura: numericString,

  // Agua CAF
  aguaCAF_turbidez: numericString,
  aguaCAF_pH: numericString,
  aguaCAF_cloro: numericString,

  // Dosificacion
  dosificacion_pac_ml_seg: numericString,
  dosificacion_pac_ppm: numericString,

  // EBAC
  ebac_b1: statusString,
  ebac_b2: statusString,
  ebac_b3: statusString,

  // EBAP
  ebap_b1: statusString,
  ebap_b4: statusString,

  // Módulos
  moduloA_1: statusString,
  moduloA_2: statusString,
  moduloA_3: statusString,
  moduloA_4: statusString,
  moduloB_1: statusString,
  moduloB_2: statusString,
  moduloB_3: statusString,
  moduloB_4: statusString,

  // Observaciones
  observaciones: z.string().optional(),
});
