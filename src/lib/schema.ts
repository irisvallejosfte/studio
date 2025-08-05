import { z } from 'zod';

const textField = z.string().min(1, "Este campo es requerido");

export const dailyLogSchema = z.object({
  hora: textField,
  // Agua Cruda
  aguaCruda_caudal: textField,
  aguaCruda_turbidez: textField,
  aguaCruda_pH: textField,
  aguaCruda_temperatura: textField,

  // Agua CAF
  aguaCAF_turbidez: textField,
  aguaCAF_pH: textField,
  aguaCAF_cloro: textField,

  // Dosificacion
  dosificacion_pac_ml_seg: textField,
  dosificacion_pac_ppm: textField,

  // EBAC
  ebac_b1: textField,
  ebac_b2: textField,
  ebac_b3: textField,

  // EBAP
  ebap_b1: textField,
  ebap_b4: textField,

  // Módulos
  moduloA_1: textField,
  moduloA_2: textField,
  moduloA_3: textField,
  moduloA_4: textField,
  moduloB_1: textField,
  moduloB_2: textField,
  moduloB_3: textField,
  moduloB_4: textField,

  // Observaciones
  observaciones: z.string().optional(),
});
