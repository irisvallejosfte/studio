import { z } from 'zod';

const numberField = z.coerce.number().min(0, "Debe ser un número positivo");

export const dailyLogSchema = z.object({
  // Agua Cruda
  aguaCruda_pH: numberField,
  aguaCruda_cloroResidual: numberField,
  aguaCruda_color: numberField,
  aguaCruda_turbiedad: numberField,

  // Agua CAF
  aguaCAF_pH: numberField,
  aguaCAF_cloroResidual: numberField,
  aguaCAF_color: numberField,
  aguaCAF_turbiedad: numberField,

  // Dosificacion
  dosificacion_cal: numberField,
  dosificacion_polimero: numberField,
  dosificacion_hipoclorito: numberField,

  // ERAC (Estación de Rebombeo de Agua Cruda)
  erac_nivel: numberField,
  erac_presion: numberField,
  erac_cloroResidual: numberField,

  // EBAP (Estación de Bombeo de Agua Potable)
  ebap_nivel: numberField,
  ebap_presion: numberField,
  ebap_cloroResidual: numberField,

  // Control de Filtros
  filtro1_estado: z.enum(["En servicio", "Lavando", "Fuera de servicio"]),
  filtro1_tiempo: numberField,
  filtro2_estado: z.enum(["En servicio", "Lavando", "Fuera de servicio"]),
  filtro2_tiempo: numberField,
  filtro3_estado: z.enum(["En servicio", "Lavando", "Fuera de servicio"]),
  filtro3_tiempo: numberField,
  filtro4_estado: z.enum(["En servicio", "Lavando", "Fuera de servicio"]),
  filtro4_tiempo: numberField,
  filtro5_estado: z.enum(["En servicio", "Lavando", "Fuera de servicio"]),
  filtro5_tiempo: numberField,

  // Observaciones
  observaciones: z.string().optional(),
});
