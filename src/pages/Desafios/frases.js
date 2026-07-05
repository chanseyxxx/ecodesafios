const desafios = [
  {
    id: 1,
    titulo: "Economize água",
    descricao: "Feche a torneira enquanto escova os dentes.",
    pontos: 10
  },
  {
    id: 2,
    titulo: "Recicle",
    descricao: "Separe o lixo reciclável da sua casa.",
    pontos: 15
  },
  {
    id: 3,
    titulo: "Transporte sustentável",
    descricao: "Faça um trajeto curto a pé ou de bicicleta.",
    pontos: 20
  },
  {
    id: 4,
    titulo: "Banho rápido",
    descricao: "Tome um banho de até 5 minutos.",
    pontos: 15
  },
  {
    id: 5,
    titulo: "Apague as luzes",
    descricao: "Apague as luzes ao sair de um cômodo.",
    pontos: 10
  },
  {
    id: 6,
    titulo: "Desligue aparelhos",
    descricao: "Desligue um aparelho da tomada quando não estiver em uso.",
    pontos: 10
  },
  {
    id: 7,
    titulo: "Use ecobag",
    descricao: "Faça suas compras usando uma sacola reutilizável.",
    pontos: 20
  },
  {
    id: 8,
    titulo: "Evite descartáveis",
    descricao: "Passe o dia sem usar copos descartáveis.",
    pontos: 20
  },
  {
    id: 9,
    titulo: "Garrafa reutilizável",
    descricao: "Use uma garrafa reutilizável durante todo o dia.",
    pontos: 15
  },
  {
    id: 10,
    titulo: "Recicle papel",
    descricao: "Separe papéis para reciclagem.",
    pontos: 15
  },
  {
    id: 11,
    titulo: "Recicle plástico",
    descricao: "Separe embalagens plásticas para reciclagem.",
    pontos: 15
  },
  {
    id: 12,
    titulo: "Recicle vidro",
    descricao: "Separe objetos de vidro para reciclagem.",
    pontos: 20
  },
  {
    id: 13,
    titulo: "Recicle metal",
    descricao: "Separe latas e metais recicláveis.",
    pontos: 20
  },
  {
    id: 14,
    titulo: "Plante uma muda",
    descricao: "Plante uma árvore, flor ou outra muda.",
    pontos: 30
  },
  {
    id: 15,
    titulo: "Cuide de uma planta",
    descricao: "Regue e cuide de uma planta da sua casa.",
    pontos: 10
  },
  {
    id: 16,
    titulo: "Reutilize embalagens",
    descricao: "Reutilize uma embalagem antes de descartá-la.",
    pontos: 20
  },
  {
    id: 17,
    titulo: "Menos papel",
    descricao: "Evite imprimir documentos hoje.",
    pontos: 15
  },
  {
    id: 18,
    titulo: "Luz natural",
    descricao: "Aproveite a iluminação natural sempre que possível.",
    pontos: 10
  },
  {
    id: 19,
    titulo: "Economize energia",
    descricao: "Desligue ventiladores ou aparelhos quando sair do ambiente.",
    pontos: 15
  },
  {
    id: 20,
    titulo: "Recolha lixo",
    descricao: "Recolha pelo menos cinco resíduos encontrados na rua.",
    pontos: 30
  },
  {
    id: 21,
    titulo: "Compre local",
    descricao: "Prefira comprar de produtores locais.",
    pontos: 20
  },
  {
    id: 22,
    titulo: "Sem canudos",
    descricao: "Recuse canudos descartáveis hoje.",
    pontos: 10
  },
  {
    id: 23,
    titulo: "Menos plástico",
    descricao: "Evite comprar produtos com excesso de embalagem.",
    pontos: 20
  },
  {
    id: 24,
    titulo: "Compartilhe conhecimento",
    descricao: "Ensine uma dica sustentável para alguém.",
    pontos: 15
  },
  {
    id: 25,
    titulo: "Doe roupas",
    descricao: "Separe roupas em bom estado para doação.",
    pontos: 30
  },
  {
    id: 26,
    titulo: "Doe livros",
    descricao: "Doe um livro que você não utiliza mais.",
    pontos: 25
  },
  {
    id: 27,
    titulo: "Conserte",
    descricao: "Conserte um objeto em vez de descartá-lo.",
    pontos: 25
  },
  {
    id: 28,
    titulo: "Reutilize folhas",
    descricao: "Use o verso de folhas já impressas.",
    pontos: 10
  },
  {
    id: 29,
    titulo: "Evite desperdício",
    descricao: "Sirva apenas a quantidade de comida que vai consumir.",
    pontos: 20
  },
  {
    id: 30,
    titulo: "Compostagem",
    descricao: "Separe resíduos orgânicos para compostagem, se possível.",
    pontos: 30
  },
  {
    id: 31,
    titulo: "Feche a geladeira",
    descricao: "Evite deixar a porta da geladeira aberta por muito tempo.",
    pontos: 10
  },
  {
    id: 32,
    titulo: "Menos elevador",
    descricao: "Use as escadas em vez do elevador.",
    pontos: 15
  },
  {
    id: 33,
    titulo: "Copo reutilizável",
    descricao: "Use uma caneca ou copo reutilizável o dia inteiro.",
    pontos: 15
  },
  {
    id: 34,
    titulo: "Consumo consciente",
    descricao: "Evite comprar algo que não seja necessário hoje.",
    pontos: 20
  },
  {
    id: 35,
    titulo: "Aproveite alimentos",
    descricao: "Use cascas ou talos em alguma receita.",
    pontos: 25
  },
  {
    id: 36,
    titulo: "Carona",
    descricao: "Compartilhe uma carona quando possível.",
    pontos: 20
  },
  {
    id: 37,
    titulo: "Desligue carregadores",
    descricao: "Retire carregadores da tomada quando não estiverem em uso.",
    pontos: 10
  },
  {
    id: 38,
    titulo: "Organize recicláveis",
    descricao: "Organize corretamente os materiais recicláveis.",
    pontos: 15
  },
  {
    id: 39,
    titulo: "Limpeza consciente",
    descricao: "Utilize apenas a quantidade necessária de produtos de limpeza.",
    pontos: 15
  },
  {
    id: 40,
    titulo: "Observe a natureza",
    descricao: "Passe 15 minutos apreciando um ambiente natural.",
    pontos: 10
  },
  {
    id: 41,
    titulo: "Economize papel",
    descricao: "Anote tarefas digitalmente em vez de usar papel.",
    pontos: 15
  },
  {
    id: 42,
    titulo: "Lixo eletrônico",
    descricao: "Separe um eletrônico antigo para descarte correto.",
    pontos: 30
  },
  {
    id: 43,
    titulo: "Menos ar-condicionado",
    descricao: "Reduza o uso do ar-condicionado quando possível.",
    pontos: 20
  },
  {
    id: 44,
    titulo: "Recicle tampinhas",
    descricao: "Guarde tampinhas plásticas para reciclagem.",
    pontos: 15
  },
  {
    id: 45,
    titulo: "Evite sacolas",
    descricao: "Recuse sacolas plásticas desnecessárias.",
    pontos: 15
  },
  {
    id: 46,
    titulo: "Mutirão",
    descricao: "Ajude a limpar um espaço comum.",
    pontos: 35
  },
  {
    id: 47,
    titulo: "Lâmpadas",
    descricao: "Substitua uma lâmpada por LED, se possível.",
    pontos: 30
  },
  {
    id: 48,
    titulo: "Consumo de água",
    descricao: "Use um balde em vez de mangueira para lavar o quintal.",
    pontos: 25
  },
  {
    id: 49,
    titulo: "Alimentação sustentável",
    descricao: "Faça uma refeição sem desperdício de alimentos.",
    pontos: 20
  },
  {
    id: 50,
    titulo: "Desafio completo",
    descricao: "Realize duas ações sustentáveis diferentes hoje.",
    pontos: 40
  }
];

export default desafios;