// Catálogo Oficial Pré-Cadastrado (MSA, Métodos de Violino e Hinário 5)
const CATALOGO_METODOS = {
  MSA: [
    { id: "MSA_1", titulo: "Fase 1 — Exercício 1 a 4", pagina: 13, detalhe: "Propriedades do Som e Pauta Musical" },
    { id: "MSA_2", titulo: "Fase 2 — Exercício 5 a 12", pagina: 21, detalhe: "Figuras Musicais e Compasso Binário" },
    { id: "MSA_3", titulo: "Fase 3 — Exercício 13 a 22", pagina: 31, detalhe: "Endecagrama e Leitura Rítmica/Métrica" },
    { id: "MSA_4", titulo: "Fase 4 — Exercício 23 a 35", pagina: 41, detalhe: "Ligadura, Ponto de Aumento e Solfejo" },
    { id: "MSA_5", titulo: "Fase 5 — Exercício 36 a 48", pagina: 52, detalhe: "Tercinas e Semicolcheias" },
    { id: "MSA_6", titulo: "Fase 6 — Exercício 49 a 60", pagina: 64, detalhe: "Escalas Maiores e Armadura de Clave" },
    { id: "MSA_8", titulo: "Fase 8 — Exercício 71 a 82", pagina: 85, detalhe: "Compassos Compostos (6/8, 9/8, 12/8)" }
  ],
  VIOLINO_CCB: [
    { id: "VCCB_1", titulo: "Lição 1 a 10 — Cordas Soltas", pagina: 6, detalhe: "Controle de Arco (Talão ao Meio/Ponta)" },
    { id: "VCCB_25", titulo: "Lição 25 — 1º, 2º e 3º Dedos", pagina: 15, detalhe: "Fôrma de Mão na Corda Lá e Ré" },
    { id: "VCCB_58", titulo: "Lição 58 — Ligaduras e Mudança de Corda", pagina: 28, detalhe: "Legato e Ponto de Contato" },
    { id: "VCCB_113", titulo: "Lição 113 — Marco Reunião de Jovens", pagina: 46, detalhe: "Avaliação Oficial RJM (1ª Posição)" },
    { id: "VCCB_140", titulo: "Lição 140 — Introdução à 3ª Posição", pagina: 58, detalhe: "Mudança de Posição (Shift) e Afinação" },
    { id: "VCCB_162", titulo: "Lição 162 — Marco Cultos Oficiais", pagina: 67, detalhe: "Avaliação Oficial Cultos (1ª e 3ª Posições)" }
  ],
  LAOUREUX: [
    { id: "LAO_1", titulo: "Parte 1 — Estudo de Cordas Soltas", pagina: 4, detalhe: "Divisão de Arco e Sonoridade" },
    { id: "LAO_12", titulo: "Parte 1 — Exercício 12 (4º Dedo)", pagina: 14, detalhe: "Fortalecimento e Afinação do 4º Dedo" },
    { id: "LAO_30", titulo: "Parte 1 — Estudo em Escalas Maiores", pagina: 26, detalhe: "Agilidade de Dedilhado" }
  ],
  HINARIO_5: [] // Preenchido automaticamente abaixo com os 480 hinos
};

// Gera automaticamente os 480 hinos no catálogo
for (let i = 1; i <= 480; i++) {
  CATALOGO_METODOS.HINARIO_5.push({
    id: `HINO_${i}`,
    titulo: `Hino ${String(i).padStart(3, '0')}`,
    pagina: i, // No Hinário 5, o número corresponde à página/ordem
    detalhe: "Soprano (Natural / 8ª Acima) ou Contralto"
  });
}
