import { z } from 'zod';

// Schema for the new simplified form
export const simpleLogSchema = z.object({
  date: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Fecha inválida" }),
  hora: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Formato de hora inválido (HH:MM)"),
  aguaCruda_caudal: z.number({ invalid_type_error: "Debe ser un número" }).optional(),
  aguaCruda_turbidez: z.number({ invalid_type_error: "Debe ser un número" }).optional(),
});


// Preprocessor for numeric strings:
// 1. Replaces comma with a dot for decimal conversion.
// 2. If the result is an empty string or just whitespace, it becomes `undefined`.
// 3. This allows `.optional()` to work correctly for empty fields.
const numericString = z.preprocess(
  (val) => {
    if (val === null || val === undefined) return undefined;
    const strVal = String(val).replace(',', '.').trim();
    if (strVal === '') return undefined;
    const num = Number(strVal);
    return isNaN(num) ? strVal : num; // Return the string if it's not a valid number, letting the next rule catch it.
  },
  z.coerce.number({
    invalid_type_error: "Debe ser un número válido",
  }).optional()
);


const statusOptions = ['M', 'P', 'D', 'R', 'L', '0', 'FS'] as const;
const statusString = z.enum(statusOptions, {
    errorMap: () => ({ message: "Seleccione una opción válida" })
});

export const dailyLogSchema = z.object({
  date: z.date({
    required_error: "Se requiere una fecha.",
  }),
  hora: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Formato de hora inválido (HH:MM)"),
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
  ebac_b1: statusString.optional(),
  ebac_b2: statusString.optional(),
  ebac_b3: statusString.optional(),
  ebac_b4: statusString.optional(),

  // EBAP
  ebap_b1: statusString.optional(),
  ebap_b2: statusString.optional(),
  ebap_b3: statusString.optional(),
  ebap_b4: statusString.optional(),

  // Módulos
  moduloA_1: statusString.optional(),
  moduloA_2: statusString.optional(),
  moduloA_3: statusString.optional(),
  moduloA_4: statusString.optional(),
  moduloB_1: statusString.optional(),
  moduloB_2: statusString.optional(),
  moduloB_3: statusString.optional(),
  moduloB_4: statusString.optional(),

  // Observaciones
  observaciones: z.string().optional(),
}).passthrough();
