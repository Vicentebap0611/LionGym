/* ============================================================
   LION GYM — DADOS EDITÁVEIS
   Este é o único arquivo a alterar para atualizar informações.
   Campos com null ficam prontos para preenchimento e não
   aparecem como dado confirmado no site.
   ============================================================ */
window.LION = {
  whatsapp: "5551982528238",

  /* Horário em decimal: 5.5 = 5h30. Índice 0 = domingo. */
  horarios: [[9, 13], [5.5, 23], [5.5, 23], [5.5, 23], [5.5, 23], [5.5, 23], [8, 16]],

  /* Datas especiais: [abre, fecha], "fechado" ou null (a confirmar). */
  excecoes: {
    "2026-12-31": [5.5, 16],
    "2027-01-01": null
  },

  /* PLANOS: valores da tabela da academia.
     Com preco: null, o site mostra "Sob consulta". */
  planos: [
    {
      nome: "Musculação",
      opcoes: [
        { tipo: "Mensal", preco: "119,90", notas: ["Sem fidelidade", "Pix ou dinheiro"] },
        { tipo: "Anual", vezes: "12x", preco: "84,90", notas: ["Ocupa o limite do cartão de crédito"] }
      ]
    },
    {
      nome: "Livre", destaque: true,
      opcoes: [
        { tipo: "Mensal", preco: "139,90", notas: ["Sem fidelidade", "Pix ou dinheiro"] },
        { tipo: "Anual", vezes: "12x", preco: "99,90", notas: ["Ocupa o limite do cartão de crédito"] }
      ]
    }
  ],
  taxaAdesao: "70,00",

  /* GRADE: de segunda a sexta; "" = sem aula. */
  grade: [
    ["9h",  "Pilates", "",        "Pilates", "",        "Pilates"],
    ["16h", "Pilates", "Power",   "Pilates", "Power",   ""],
    ["17h", "",        "Pilates", "",        "Pilates", ""],
    ["18h", "Ritmos",  "",        "Ritmos",  "Ritmos",  ""]
  ],

  /* Aparece no rodapé somente quando preenchido. */
  cnpj: null
};
