export const historicalData = Array.from({ length: 45 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (45 - i));
  
    const randomFactor = (param: string, day: number) => {
      // Create some pseudo-random but somewhat consistent noise
      return Math.sin(day * 0.1 + param.charCodeAt(0)) * 0.1 + 1;
    };
  
    return {
      date: date.toISOString().split('T')[0],
      aguaCruda_pH: parseFloat((7.5 * randomFactor('ac_ph', i)).toFixed(2)),
      aguaCruda_cloroResidual: parseFloat((0.2 * randomFactor('ac_cl', i)).toFixed(2)),
      aguaCruda_color: Math.round(15 * randomFactor('ac_co', i)),
      aguaCruda_turbiedad: parseFloat((5 * randomFactor('ac_tu', i)).toFixed(2)),
      
      aguaCAF_pH: parseFloat((7.2 * randomFactor('af_ph', i)).toFixed(2)),
      aguaCAF_cloroResidual: parseFloat((1.5 * randomFactor('af_cl', i)).toFixed(2)),
      aguaCAF_color: Math.round(5 * randomFactor('af_co', i)),
      aguaCAF_turbiedad: parseFloat((0.5 * randomFactor('af_tu', i)).toFixed(2)),
      
      dosificacion_cal: Math.round(100 * randomFactor('do_ca', i)),
      dosificacion_polimero: Math.round(10 * randomFactor('do_po', i)),
      dosificacion_hipoclorito: Math.round(50 * randomFactor('do_hi', i)),
      
      erac_nivel: parseFloat((80 * randomFactor('er_ni', i)).toFixed(2)),
      erac_presion: parseFloat((4.5 * randomFactor('er_pr', i)).toFixed(2)),
      erac_cloroResidual: parseFloat((0.3 * randomFactor('er_cl', i)).toFixed(2)),
      
      ebap_nivel: parseFloat((90 * randomFactor('eb_ni', i)).toFixed(2)),
      ebap_presion: parseFloat((5.0 * randomFactor('eb_pr', i)).toFixed(2)),
      ebap_cloroResidual: parseFloat((1.2 * randomFactor('eb_cl', i)).toFixed(2)),

      filtro1_estado: i % 5 === 1 ? 'Lavando' : 'En servicio',
      filtro1_tiempo: i % 5 === 1 ? 15 : 24,
      filtro2_estado: 'En servicio',
      filtro2_tiempo: 24,
      filtro3_estado: i % 6 === 2 ? 'Lavando' : 'En servicio',
      filtro3_tiempo: i % 6 === 2 ? 15 : 24,
      filtro4_estado: 'En servicio',
      filtro4_tiempo: 24,
      filtro5_estado: i % 7 === 3 ? 'Fuera de servicio' : 'En servicio',
      filtro5_tiempo: i % 7 === 3 ? 0 : 24,
      observaciones: i % 10 === 0 ? 'Lluvia intensa durante la noche.' : '',
    };
  });
  