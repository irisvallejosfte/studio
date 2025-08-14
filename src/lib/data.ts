// Mock data for demonstration purposes

export const getMockData = () => {
    const mockData = [];
    const today = new Date();

    for (let i = 0; i < 15; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        
        mockData.push({
            id: `mock-${i}`,
            date: date.toISOString().split('T')[0],
            hora: `${String(8 + (i % 12)).padStart(2, '0')}:00`,
            aguaCruda_caudal: (Math.random() * (250 - 200) + 200).toFixed(2),
            aguaCruda_turbidez: (Math.random() * (15 - 5) + 5).toFixed(2),
            aguaCruda_pH: (Math.random() * (7.8 - 7.2) + 7.2).toFixed(1),
            aguaCruda_temperatura: (Math.random() * (22 - 18) + 18).toFixed(1),
            aguaCAF_turbidez: (Math.random() * (1 - 0.1) + 0.1).toFixed(2),
            aguaCAF_pH: (Math.random() * (7.5 - 7.0) + 7.0).toFixed(1),
            aguaCAF_cloro: (Math.random() * (1.5 - 0.8) + 0.8).toFixed(2),
            dosificacion_pac_ml_seg: (Math.random() * (12 - 8) + 8).toFixed(1),
            dosificacion_pac_ppm: (Math.random() * (5 - 2) + 2).toFixed(1),
            ebac_b1: i % 3 === 0 ? 'M' : 'P',
            ebac_b2: i % 3 === 1 ? 'M' : 'P',
            ebac_b3: i % 3 === 2 ? 'M' : 'P',
            ebac_b4: 'P',
            ebap_b1: i % 2 === 0 ? 'M' : 'P',
            ebap_b2: 'P',
            ebap_b3: 'P',
            ebap_b4: i % 2 === 1 ? 'M' : 'P',
            moduloA_1: 'M',
            moduloA_2: 'M',
            moduloA_3: i % 4 === 0 ? 'L' : 'M',
            moduloA_4: 'M',
            moduloB_1: 'M',
            moduloB_2: 'M',
            moduloB_3: 'M',
            moduloB_4: i % 5 === 0 ? 'L' : 'M',
            observaciones: i === 2 ? 'Se realizó mantenimiento en la bomba 3 de EBAC.' : '',
        });
    }
    return mockData;
};

