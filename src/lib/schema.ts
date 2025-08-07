
import { z } from 'zod';
import { parse } from 'date-fns';

const numericString = z.preprocess(
    (val) => (val === '' ? undefined : val), // Treat empty strings as undefined
    z.string().refine(val => val === undefined || !isNaN(parseFloat(String(val).replace(',', '.'))), {
        message: "Debe ser un número válido",
    }).optional()
);


const statusOptions = ['M', 'P', 'D', 'R', 'L', '0', 'FS'] as const;
const statusString = z.enum(statusOptions, {
    errorMap: () => ({ message: "Seleccione una opción válida" })
});

const dateSchema = z.union([
    z.date({
        required_error: "Se requiere una fecha.",
        invalid_type_error: "Fecha inválida",
    }),
    z.string().refine((val) => {
        try {
            return !isNaN(parse(val, 'dd/MM/yyyy', new Date()).getTime());
        } catch {
            return false;
        }
    }, "Formato de fecha inválido (dd/MM/yyyy)").transform((val) => parse(val, 'dd/MM/yyyy', new Date()))
]);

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
  dosificacion_pac_ml_seg: numericString, // Corresponds to ml/min in the sheet maybe? The user input was ml/seg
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
});
