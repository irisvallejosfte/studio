
import { z } from 'zod';

// Preprocessor for numeric strings:
// 1. Replaces comma with a dot for decimal conversion.
// 2. If the result is an empty string, null, or undefined, it becomes `undefined`.
// 3. This allows `.optional()` to work correctly for empty fields.
// 4. It coerces the cleaned string into a number.
const numericString = z.preprocess(
  (val) => {
    if (val === null || val === undefined || val === '') return undefined;
    const strVal = String(val).replace(',', '.').trim();
    if (strVal === '') return undefined;
    const num = Number(strVal);
    // Return the number if it's a valid number, otherwise let Zod handle the invalid type
    return isNaN(num) ? val : num;
  },
  z.number({
    invalid_type_error: "Debe ser un número válido",
  }).optional()
);

const statusOptions = ['M', 'P', 'D', 'R', 'L', '0', 'FS'] as const;
const statusString = z.enum(statusOptions, {
    errorMap: () => ({ message: "Seleccione una opción válida" })
}).default('M');

export const dailyLogSchema = z.object({
  date: z.date({
    required_error: "Se requiere una fecha.",
    invalid_type_error: "La fecha no es válida.",
  }),
  hora: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Formato de hora inválido (HH:MM)").optional().or(z.literal('')),
  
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
  dosificacion_soda_ml_min: numericString,
  dosificacion_soda_ppm: numericString,

  // EBAC
  ebac_b1: statusString,
  ebac_b2: statusString,
  ebac_b3: statusString,
  ebac_b4: statusString,

  // EBAP
  ebap_b1: statusString,
  ebap_b2: statusString,
  ebap_b3: statusString,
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
}).passthrough();
