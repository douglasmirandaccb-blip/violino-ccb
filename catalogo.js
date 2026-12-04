const CATALOGO_METODOS = {
  // 1. MSA COMPLETO (16 Fases Oficiais CCB)
  MSA: [
    { id: "MSA_F01", titulo: "Fase 1 — Propriedades do Som e Pauta", pagina: 13, detalhe: "Exercícios 1 a 4 • Claves e Notas" },
    { id: "MSA_F02", titulo: "Fase 2 — Figuras Musicais e Compasso", pagina: 21, detalhe: "Exercícios 5 a 12 • Compasso Binário" },
    { id: "MSA_F03", titulo: "Fase 3 — Endecagrama e Leitura", pagina: 31, detalhe: "Exercícios 13 a 22 • Leitura Rítmica e Métrica" },
    { id: "MSA_F04", titulo: "Fase 4 — Ligadura e Ponto de Aumento", pagina: 41, detalhe: "Exercícios 23 a 35 • Solfejo em Dó Maior" },
    { id: "MSA_F05", titulo: "Fase 5 — Tercinas e Semicolcheias", pagina: 52, detalhe: "Exercícios 36 a 48 • Subdivisão Rítmica" },
    { id: "MSA_F06", titulo: "Fase 6 — Escalas Maiores e Armadura", pagina: 64, detalhe: "Exercícios 49 a 60 • Sustenidos e Bemóis" },
    { id: "MSA_F07", titulo: "Fase 7 — Intervalos e Dinâmica", pagina: 75, detalhe: "Exercícios 61 a 70 • Expressão Musical" },
    { id: "MSA_F08", titulo: "Fase 8 — Compassos Compostos (6/8, 9/8, 12/8)", pagina: 85, detalhe: "Exercícios 71 a 82 • Movimentos Compostos" },
    { id: "MSA_F09", titulo: "Fase 9 — Síncope e Contratempo", pagina: 96, detalhe: "Exercícios 83 a 90 • Acentuação Métrica" },
    { id: "MSA_F10", titulo: "Fase 10 — Quiálteras e Ornamentos", pagina: 106, detalhe: "Exercícios 91 a 96 • Apojatura e Mordente" },
    { id: "MSA_F11", titulo: "Fase 11 — Andamentos e Metrônomo", pagina: 115, detalhe: "Exercícios 97 a 101 • Variações de Tempo" },
    { id: "MSA_F12", titulo: "Fase 12 — Escalas Menores", pagina: 123, detalhe: "Exercícios 102 a 106 • Natural, Harmônica e Melódica" },
    { id: "MSA_F13", titulo: "Fase 13 — Compassos Alternados", pagina: 132, detalhe: "Exercícios 107 a 109 • 5/4 e 7/4" },
    { id: "MSA_F14", titulo: "Fase 14 — Modulação e Transporte", pagina: 140, detalhe: "Exercícios 110 a 111 • Leitura Relativa" },
    { id: "MSA_F15", titulo: "Fase 15 — Sinais de Repetição e Abreviaturas", pagina: 148, detalhe: "Exercício 112 • Da Capo, Dal Segno e Coda" },
    { id: "MSA_F16", titulo: "Fase 16 — Revisão Geral e Prática de Conjunto", pagina: 155, detalhe: "Exercício 113 • Preparação para Orquestra" }
  ],

  // 2. MÉTODO PARA VIOLINO CCB (Adaptado Schmoll - 214 Lições)
  VIOLINO_CCB: [],

  // 3. N. LAOUREUX (Escola Prática do Violino)
  LAOUREUX: [
    { id: "LAO_P1_01", titulo: "Vol. 1 — Cordas Soltas e Divisão de Arco", pagina: 4, detalhe: "Talão, Meio e Ponta" },
    { id: "LAO_P1_06", titulo: "Vol. 1 — Colocação do 1º, 2º e 3º Dedos", pagina: 9, detalhe: "Fôrma de Mão na 1ª Posição" },
    { id: "LAO_P1_12", titulo: "Vol. 1 — Estudo do 4º Dedo", pagina: 14, detalhe: "Afinação e Extensão do Dedo Mínimo" },
    { id: "LAO_P1_20", titulo: "Vol. 1 — Mudança de Cordas e Ligaduras", pagina: 20, detalhe: "Legato e Flexibilidade do Punho Direito" },
    { id: "LAO_P1_30", titulo: "Vol. 1 — Escalas e Arpejos em 1ª Posição", pagina: 28, detalhe: "Tonalidades com Sustenidos e Bemóis" },
    { id: "LAO_P3_01", titulo: "Vol. 3 — Estudo da 3ª Posição", pagina: 4, detalhe: "Fixação e Mudança 1ª -> 3ª Posição" },
    { id: "LAO_P3_15", titulo: "Vol. 3 — Estudo da 2ª e 4ª Posições", pagina: 18, detalhe: "Domínio Intermediário do Braço" }
  ],

  // 4. HANS SITT (Op. 32)
  HANS_SITT: [
    { id: "SITT_01", titulo: "Estudos 1 a 10 — 1ª Posição (Arcadas)", pagina: 3, detalhe: "Détaché e Controle de Sonoridade" },
    { id: "SITT_11", titulo: "Estudos 11 a 20 — Agilidade de Dedilhado", pagina: 12, detalhe: "1ª Posição em Andamento Moderado" },
    { id: "SITT_21", titulo: "Estudos 21 a 30 — 3ª Posição Fixa", pagina: 22, detalhe: "Afinação na 3ª Posição" },
    { id: "SITT_31", titulo: "Estudos 31 a 40 — Mudanças de Posição", pagina: 32, detalhe: "Transições entre 1ª, 2ª e 3ª Posições" }
  ],

  // 5. MÉTODO SUZUKI (Vol. 1 a 3)
  SUZUKI: [
    { id: "SUZ_V1_01", titulo: "Vol. 1 — Variações Estrelinha (Twinkle)", pagina: 6, detalhe: "Ritmo, Parada de Arco e 1ª Posição" },
    { id: "SUZ_V1_08", titulo: "Vol. 1 — Allegro & Perpétuo Movimento", pagina: 14, detalhe: "Staccato e Agilidade na Corda Lá/Mi" },
    { id: "SUZ_V1_15", titulo: "Vol. 1 — Minuetos 1, 2 e 3 (Bach)", pagina: 22, detalhe: "Expressão, Dinâmica e Ligaduras" },
    { id: "SUZ_V2_01", titulo: "Vol. 2 — Coro de Judas Macabeus", pagina: 4, detalhe: "Arco Longo e Ponto de Contato" },
    { id: "SUZ_V2_08", titulo: "Vol. 2 — Bourrée (Handel)", pagina: 16, detalhe: "Articulação Barroca e 4º Dedo" },
    { id: "SUZ_V3_01", titulo: "Vol. 3 — Gavotte (Martini) e Humoresque", pagina: 6, detalhe: "Introdução à 3ª Posição e Vibrato" }
  ],

  // 6. SCHRADIECK (Técnica e Dedilhado)
  SCHRADIECK: [
    { id: "SCH_01", titulo: "Livro 1 — Exercício 1 (Corda Lá)", pagina: 2, detalhe: "Independência e Velocidade dos Dedos" },
    { id: "SCH_02", titulo: "Livro 1 — Exercício 2 (Todas as Cordas)", pagina: 4, detalhe: "Fôrma de Mão Constante" },
    { id: "SCH_05", titulo: "Livro 1 — Exercício 5 (Mudanças de Posição)", pagina: 10, detalhe: "Precisão nos Shifts" }
  ],

  // 7. HINÁRIO Nº 5 (480 Hinos + 6 Coros)
  HINARIO_5: []
};

// Preenche automaticamente as 214 lições do Método para Violino CCB
for (let i = 1; i <= 214; i++) {
  let pag = Math.ceil(i * 0.42) + 4;
  let marco = "Estudo Regular";
  if (i <= 20) marco = "Cordas Soltas e 1º Dedo";
  else if (i === 113) { pag = 46; marco = "⭐ MARCO OFICIAL: Reunião de Jovens (1ª Pos.)"; }
  else if (i > 113 && i < 162) marco = "Introdução e Estudo da 3ª Posição";
  else if (i === 162) { pag = 67; marco = "⭐ MARCO OFICIAL: Cultos Oficiais (1ª e 3ª Pos.)"; }
  else if (i > 162) marco = "Aperfeiçoamento Técnico e Posições Altas";

  CATALOGO_METODOS.VIOLINO_CCB.push({
    id: `VCCB_${i}`,
    titulo: `Lição ${String(i).padStart(3, '0')}`,
    pagina: pag,
    detalhe: marco
  });
}

// Preenche os 480 Hinos + 6 Coros do Hinário nº 5
for (let i = 1; i <= 480; i++) {
  CATALOGO_METODOS.HINARIO_5.push({
    id: `HINO_${i}`,
    titulo: `Hino ${String(i).padStart(3, '0')}`,
    pagina: i,
    detalhe: "Hinário nº 5 • Soprano ou Contralto"
  });
}
for (let c = 1; c <= 6; c++) {
  CATALOGO_METODOS.HINARIO_5.push({
    id: `CORO_${c}`,
    titulo: `Coro ${c}`,
    pagina: 480 + c,
    detalhe: "Coros Finais do Hinário nº 5"
  });
}
