// Textos adaptados do guia de campo entregue pelo utilizador.
const temas = [
  [
    "inicio",
    "Primeiros passos",
    "western-hat",
    "steam3",
    "Aprende os controlos, prepara a mochila e aproveita os primeiros dias em liberdade."
  ],
  [
    "combate",
    "Armas e combate",
    "crossed-pistols",
    "ps10",
    "Escolhe o equipamento, treina a pontaria e domina o Dead Eye."
  ],
  [
    "montadas",
    "Cavalos",
    "horse-head",
    "g2386",
    "Encontra uma montada, conquista a sua confiança e leva-a mais longe."
  ],
  [
    "caca",
    "Caça e pesca",
    "deer-head",
    "g2400",
    "Aprende a ler os rastos, escolher munições e reconhecer as águas certas."
  ],
  [
    "mundo",
    "Exploração",
    "compass",
    "pdc14",
    "Percorre o mapa, encontra tesouros e descobre segredos ao teu ritmo."
  ],
  [
    "campo",
    "Acampamento",
    "campfire",
    "pdc18",
    "Leva as peles a Pearson e escolhe as melhorias com mais impacto."
  ],
  [
    "economia",
    "Dinheiro e honra",
    "two-coins",
    "g2359",
    "Negócios, ouro, testemunhas e alternativas para ganhar dinheiro."
  ],
  [
    "jogos",
    "Jogos de mesa",
    "poker-hand",
    "pdc12",
    "Pratica o póquer, aprende a contar pontos e encontra as mesas."
  ],
  [
    "historia",
    "Missões e desafios",
    "treasure-map",
    "pdc13",
    "Segue as missões que desbloqueiam actividades e acompanha os 100%."
  ]
]
const fontes = [
  [
    "Rockstar Games / Manual oficial para PC",
    "https://media-rockstargames-com.akamaized.net/rockstargames-newsite/img/manuals/en_us/RDR2-PC-MANUAL-EN.pdf#page=5"
  ],
  [
    "RDR2.org / Viagem rápida",
    "https://www.rdr2.org/guides/red-dead-redemption-2-unlock-fast-travel-guide/"
  ],
  [
    "High Ground Gaming / Receitas das bolsas",
    "https://www.highgroundgaming.com/rdr2-satchel-upgrade-guide/"
  ],
  [
    "PowerPyx / Animais lendários",
    "https://www.powerpyx.com/red-dead-redemption-2-legendary-animals-locations/"
  ],
  [
    "PowerPyx / Pesca e envio das capturas",
    "https://www.powerpyx.com/red-dead-redemption-2-how-to-catch-legendary-fish/"
  ],
  [
    "GameNavi / Localização dos 13 peixes",
    "https://gamenavi.net/red-dead-redemption-2/guides/legendary-fish/"
  ],
  [
    "PowerPyx / Jogos de mesa",
    "https://www.powerpyx.com/red-dead-redemption-2-all-table-games-locations/"
  ],
  [
    "PowerPyx / Tesouro de Jack Hall",
    "https://www.powerpyx.com/red-dead-redemption-2-all-that-glitters-stranger-mission-walkthrough/"
  ],
  [
    "Gamepressure / Enigma das estátuas",
    "https://www.gamepressure.com/red-dead-redemption-2/the-strange-statues-puzzle/z0b80f"
  ],
  [
    "PowerPyx / Descobertas e curiosidades",
    "https://www.powerpyx.com/red-dead-redemption-2-secrets-easter-eggs/"
  ],
  [
    "PowerPyx / Requisitos de conclusão",
    "https://www.powerpyx.com/red-dead-redemption-2-100-guide-checklist/"
  ],
  [
    "PowerPyx / Missões da história",
    "https://www.powerpyx.com/red-dead-redemption-2-full-walkthrough-all-story-missions/"
  ],
  [
    "GTABase / Raças e pelagens",
    "https://www.gtabase.com/red-dead-redemption-2/horses/"
  ],
  [
    "GTABase / Armas",
    "https://www.gtabase.com/red-dead-redemption-2/weapons/"
  ],
  [
    "PowerPyx / Desafios",
    "https://www.powerpyx.com/red-dead-redemption-2-challenges/"
  ]
]
const metas = [
  "Guardar o jogo manualmente",
  "Comprar um reanimador para o cavalo",
  "Desbloquear o estábulo com Hosea",
  "Abrir o livro do acampamento",
  "Estudar um animal de três estrelas",
  "Doar uma pele perfeita a Pearson",
  "Comprar as ferramentas de couro",
  "Cozinhar carne temperada",
  "Atingir vínculo 4 com o cavalo",
  "Desbloquear a viagem rápida",
  "Ganhar uma mão de póquer",
  "Jogar dominó, blackjack e o jogo da faca",
  "Entregar um procurado vivo",
  "Completar uma sequência de tesouro",
  "Fabricar o amuleto do buck",
  "Enviar um peixe lendário a Gill",
  "Concluir um pedido de um companheiro",
  "Fabricar a bolsa Lenda do Este"
]
const base = [
  {
    "id": 1,
    "title": "O primeiro dia em liberdade",
    "cat": "inicio",
    "pic": "g2572",
    "chapter": 2,
    "level": 0,
    "sections": [
      [
        "A neve é o tutorial",
        "No capítulo 1, segue as missões amarelas. A liberdade aumenta no capítulo 2, quando a caravana chega a Horseshoe Overlook, a sul de Valentine. Este é um bom ponto para abrandar e explorar."
      ],
      [
        "Antes de sair",
        "Pausa › História › Guardar jogo. Cria uma gravação manual e conserva outra do capítulo anterior. Se a opção estiver indisponível, termina a missão, afasta-te do perigo e espera que a perseguição acabe. Alterna entre duas ou três gravações."
      ],
      [
        "Faz o percurso até Valentine",
        "Vai de dia. Entra na loja geral, vê os preços e compra apenas o que te falta. Leva comida, óleo para armas e um reanimador de cavalo. No salão, procura uma mesa de póquer. Na estação, experimenta os correios. Procura os cartazes de procurados junto do xerife."
      ],
      [
        "Volta pelo rio",
        "Procura o Dakota River a oeste. Estuda um animal com os binóculos, apanha uma planta com Eagle Eye e cozinha a primeira peça de carne numa fogueira. Se encontrares uma pele perfeita, leva-a a Pearson."
      ],
      [
        "Ao anoitecer",
        "Janta no acampamento, fala com os companheiros e vê se apareceu algum ícone branco. Dorme até de manhã. Se quiseres um objectivo para o dia seguinte, começa pelas missões de Hosea."
      ],
      [
        "Regra de ouro",
        "Podes perder conversas e actividades dos companheiros ao mudar de capítulo. Antes de avançar, dá uma volta pelo acampamento em diferentes horas do dia."
      ]
    ],
    "refs": [
      0,
      11
    ]
  },
  {
    "id": 2,
    "title": "Que missões fazer primeiro?",
    "cat": "historia",
    "pic": "pdc11",
    "chapter": 2,
    "level": 1,
    "sections": [
      [
        "Hosea / Exit Pursued by a Bruised Ego",
        "A saída para caçar o urso ensina a usar o estábulo, dá acesso à escova e apresenta os animais lendários. No fim, podes regressar com Hosea e voltar mais bem equipado. Não precisas de vencer o urso nessa altura."
      ],
      [
        "Strauss / Money Lending and Other Sins",
        "Faz uma das primeiras cobranças e deposita o valor no local indicado no acampamento. Consulta o livro ao lado da caixa de contribuições para comprar melhorias e ferramentas."
      ],
      [
        "Hosea / The Spines of America",
        "Em Emerald Ranch, conheces Seamus e desbloqueias a venda de carroças roubadas. Para vender ouro antes disso, procura o receptador de Rhodes. O comprador de cavalos roubados em Clemens Cove só aparece após Horse Flesh for Dinner, no capítulo 3."
      ],
      [
        "Swanson e Abigail",
        "Who Is Not Without Sin, em Flatneck Station, apresenta o póquer. A Fisher of Men, com Abigail e Jack, dá-te a cana e ensina a pescar. Se o marcador não aparece, continua as missões amarelas do capítulo 2 e volta ao acampamento de dia."
      ],
      [
        "John e Micah",
        "Pouring Forth Oil IV permite marcar alvos manualmente no Dead Eye. Blessed Are the Meek? dá um coldre secundário. Também há coldres no armadilheiro associados aos desafios."
      ],
      [
        "Lê o mapa",
        "Amarelo costuma avançar a história. Um ponto de interrogação branco indica um desconhecido. Um ponto branco intermitente costuma ser um encontro que pode desaparecer em segundos."
      ]
    ],
    "refs": [
      11,
      1
    ]
  },
  {
    "id": 3,
    "title": "Controlos essenciais",
    "cat": "inicio",
    "pic": "steam2",
    "chapter": 1,
    "level": 0,
    "sections": [
      [
        "PC / Exploração",
        "W A S D para andar. Shift para correr. Ctrl esquerdo para te agachares a pé. Espaço para saltar. M abre o mapa, L mostra o registo de tarefas e B abre a bolsa. Mantém Tab para a roda de armas e segue as indicações para mudar de separador."
      ],
      [
        "PC / Interacção",
        "Com mãos vazias, mantém o botão direito do rato sobre uma pessoa. R costuma cumprimentar e F provocar. Lê sempre a opção no canto inferior direito. E serve para montar e para várias interacções. H chama o cavalo e G acalma-o quando montado."
      ],
      [
        "PC / Combate",
        "Botão direito para apontar e esquerdo para disparar. R recarrega. Q entra em cobertura. Ao apontar, usa Espaço e uma direcção para te atirares ao chão. Em luta, F ataca, R defende e E agarra. Na roda, selecciona uma arma e usa F para a inspeccionar."
      ],
      [
        "PC / Visão especial",
        "Clica na roda do rato ou usa Caps Lock. Sem apontar activas Eagle Eye para procurar pistas. A apontar activas Dead Eye para disparar em câmara lenta. Q segue um rasto ou marca um alvo, conforme o contexto e o progresso."
      ],
      [
        "DualShock 4 / Esquema normal",
        "L1 abre a roda, L2 foca ou aponta e R2 dispara. Triângulo monta, seta para cima assobia, R1 dá cobertura e L3 + R3 activa Eagle Eye. A apontar, R3 activa Dead Eye e R1 marca alvos depois do desbloqueio."
      ],
      [
        "Se usas DS4Windows",
        "Se vires símbolos Xbox, A equivale a cruz, B a círculo, X a quadrado e Y a triângulo. LB/RB são L1/R1 e LT/RT são L2/R2. Verifica as associações em Definições › Controlos se algo diferir."
      ]
    ],
    "refs": [
      0
    ]
  },
  {
    "id": 4,
    "title": "Saúde, resistência e Dead Eye",
    "cat": "inicio",
    "pic": "g2565",
    "chapter": 1,
    "level": 0,
    "sections": [
      [
        "O centro e o anel",
        "O coração é a saúde, o raio é a resistência e o olho é o Dead Eye. O anel exterior mostra quanto podes usar agora. O núcleo no centro indica a reserva e influencia a recuperação. Se descansares e a barra continuar a encher devagar, verifica o núcleo."
      ],
      [
        "Quando usar cada coisa",
        "Se perdeste vida num tiroteio, protege-te e usa um medicamento para o anel. Se o coração está vazio, come carne cozinhada. Para correr ou nadar usa estimulantes. O Dead Eye recupera com acertos letais e produtos como óleo de cobra. Lê o efeito de cada item antes de o gastar."
      ],
      [
        "O que significa dourado",
        "Um anel dourado está temporariamente fortificado. Um núcleo dourado mantém a reserva em boas condições por mais tempo. Alguns produtos fortificam uma barra mas prejudicam outro núcleo. O tabaco de mascar é um exemplo."
      ],
      [
        "Frio, calor e peso",
        "Guarda na sela um conjunto para o frio e outro leve. Se o símbolo de temperatura aparecer, troca de roupa. Comer muito ou pouco durante vários dias altera o peso. Consulta Jogador › Arthur para ver os efeitos na resistência e no dano recebido."
      ],
      [
        "Como evoluir",
        "Corre e nada em segurança para ganhar resistência. A pesca e o uso do arco ajudam a desenvolver a saúde. Esfolar animais e acertar na cabeça ajuda o Dead Eye. Usa elixires de ginseng, rum antigo de pirata e raiz de valeriana para obter experiência nos respectivos atributos."
      ],
      [
        "Antes de atravessar um lago",
        "Quando a resistência acaba, podes afogar-te. Procura margens próximas, pontes ou um barco. Grava antes de ires a uma ilha com peles valiosas."
      ]
    ],
    "refs": [
      0
    ]
  },
  {
    "id": 5,
    "title": "Cuidar e domar cavalos",
    "cat": "montadas",
    "pic": "g2387",
    "chapter": 2,
    "level": 0,
    "sections": [
      [
        "O que comprar primeiro",
        "Um reanimador de cavalo tem prioridade sobre uma raça cara. Guarda-o na bolsa de Arthur. Se o cavalo cair gravemente ferido, aproxima-te rapidamente e escolhe reanimar enquanto a opção existir. A morte definitiva é permanente nessa gravação."
      ],
      [
        "Como aumentar o vínculo",
        "Monta, conduz a pé, alimenta, escova e acalma o animal. Ao nível 1 já tens um cavalo vinculado. Ao subir até 4, aumentam o alcance do assobio e a confiança. Usa o comando de acalmar durante o galope de vez em quando para o acalmar e ajudar a recuperar resistência."
      ],
      [
        "Domar um cavalo selvagem",
        "Desce do teu cavalo, guarda a arma, foca o animal e avança devagar. Acalma-o sempre que se agitar. Monta quando surgir a opção. Inclina-te para trás e compensa os movimentos laterais para manter o equilíbrio. Depois, cria vínculo e leva-o ao estábulo."
      ],
      [
        "Onde procurar",
        "Para começar, qualquer cavalo saudável serve. Se quiseres uma expedição, procura o árabe branco na margem ocidental do lago Isabella, após desbloquear os estábulos. Vai com roupa quente. Se fugir, sai da região e volta passados alguns dias de jogo."
      ],
      [
        "Sela, carga e estábulo",
        "A sela identifica a tua montada principal. No estábulo, guarda os animais que queres manter, muda o nome, a crina, a cauda e os acessórios. Melhores estribos ajudam em viagens longas. Criar vínculo com outro cavalo temporário pode substituir o anterior."
      ],
      [
        "Truque para a caça",
        "Usa um segundo cavalo vinculado e manda-o seguir-te. Assim podes levar duas cargas grandes. Confirma regularmente se ele ainda te acompanha, sobretudo depois de atravessar rios."
      ]
    ],
    "refs": [
      0,
      12
    ]
  },
  {
    "id": 6,
    "title": "Mapa e viagem rápida",
    "cat": "mundo",
    "pic": "steam4",
    "chapter": 2,
    "level": 0,
    "sections": [
      [
        "Como te orientares",
        "Abre o mapa e procura Valentine. A sul fica Horseshoe Overlook, a oeste o Dakota River e a sudeste Emerald Ranch. Continua para sul até Rhodes e para leste até Saint Denis. Strawberry fica a oeste de Valentine, do outro lado do rio."
      ],
      [
        "Marca o que interessa",
        "Define um destino para obter o traçado na estrada. Usa marcadores manuais diferentes do destino para assinalar casas fechadas, plantas raras e zonas de caça. Aproxima o mapa para distinguir edifícios e caminhos. O diário guarda desenhos de certos locais inspeccionados."
      ],
      [
        "Viagem automática pela estrada",
        "Escolhe o destino, entra numa estrada, ganha velocidade e mantém a tecla da câmara cinematográfica, normalmente V no PC. Verifica se o cavalo segue a rota. Fica atento a emboscadas, curvas, comboios e colisões. Volta à câmara normal para retomar o controlo."
      ],
      [
        "Comboio e diligência",
        "Na estação compra um bilhete para outra estação. A diligência liga várias povoações. Se a viagem estiver bloqueada, termina a missão ou perseguição, verifica a recompensa e tenta de novo. A viagem normal a cavalo continua a ser útil para encontrar estranhos."
      ],
      [
        "Viagem rápida do acampamento",
        "No livro, melhora primeiro o alojamento de Dutch e depois o de Arthur. Usa o mapa junto à cama de Arthur. Nas versões actualizadas também podes viajar a partir de uma fogueira que montes na natureza. Os destinos dependem dos sítios já visitados."
      ],
      [
        "Se a fogueira não aparece",
        "Afasta-te de casas, povoações, inimigos e da base do grupo. Na roda de objectos escolhe o acampamento. O jogo pode deslocar-te para um local plano próximo."
      ]
    ],
    "refs": [
      0,
      1
    ]
  },
  {
    "id": 7,
    "title": "Sobreviver a um tiroteio",
    "cat": "combate",
    "pic": "pdc15",
    "chapter": 1,
    "level": 0,
    "sections": [
      [
        "Antes de começares",
        "Junto à sela, equipa uma arma longa para média distância e outra adequada a espaços fechados. Confirma as duas depois de desmontar. Come, recarrega, prepara um medicamento e identifica uma rocha, parede ou carroça que te proteja."
      ],
      [
        "Quando começam os disparos",
        "Entra em cobertura. Observa os pontos vermelhos no radar e começa pelos inimigos próximos ou que te tentam contornar. Sai apenas para apontar e disparar. Quando o círculo da mira encolhe, o tiro tende a ser mais preciso. Volta a proteger-te para recarregar."
      ],
      [
        "Dead Eye, passo a passo",
        "Aponta, activa a câmara lenta e passa a mira pelo alvo. No início as marcas são automáticas. Depois de Pouring Forth Oil IV, coloca cada marca com Q, R1 ou RB. Dispara para executar a sequência. Evita gastar o medidor com várias marcas no mesmo alvo."
      ],
      [
        "Punhos e capturas",
        "Guarda a arma. Defende-te quando o adversário atacar e responde com um ou dois golpes. Para uma captura viva, escolhe o laço, aponta e lança. Mantém a tensão ao aproximar-te, usa a opção de amarrar e transporta o procurado no cavalo."
      ],
      [
        "Duelos",
        "Segue o indicador de saque. No comando, pressiona R2 gradualmente para ganhar tempo e depois até ao fundo para sacar. No rato, segue o aviso de manter e soltar ou premir. Se a missão exigir desarmar alguém, aponta à arma ou à mão."
      ],
      [
        "Exercício de treino",
        "Fora da cidade, escolhe uma garrafa abandonada e verifica o que está atrás dela. Treina sacar, esperar pela mira, disparar e guardar a arma antes de experimentar contra um bando."
      ]
    ],
    "refs": [
      0,
      11
    ]
  },
  {
    "id": 8,
    "title": "Que arma levar e porquê?",
    "cat": "combate",
    "pic": "g2497",
    "chapter": 1,
    "level": 0,
    "sections": [
      [
        "Revólver e pistola",
        "O Cattleman de início é suficiente para aprender. O Schofield é uma alternativa potente. Duas armas curtas dão mais disparos antes da recarga, mas para apontar com precisão uma só pode ser mais confortável."
      ],
      [
        "Repetidora e espingarda de caça",
        "A Lancaster é versátil em confrontos a média distância. Uma shotgun, como a de canos serrados, serve para combates próximos. A dispersão do chumbo estraga muitas peles. Para caçar, procura a classe exacta recomendada no Compêndio."
      ],
      [
        "Carabina de ferrolho ou Springfield",
        "Uma espingarda como a Springfield permite abater veados e outros animais grandes com precisão. Uma mira telescópica ajuda à distância. A Varmint usa munição .22 e serve para animais menores. São compras com funções diferentes."
      ],
      [
        "Munição",
        "Na roda, realça a arma e muda o tipo de bala com os comandos indicados. Normal serve no dia-a-dia. Express aumenta o dano, alta velocidade ajuda no alcance e penetração, e ponta dividida melhora a precisão e poupa Dead Eye. Confirma o tipo ao mudar de actividade."
      ],
      [
        "Limpeza e personalização",
        "Se a condição baixou, inspecciona a arma na roda e aplica óleo ou paga ao armeiro. Lama e água aceleram a degradação. No armeiro compara cano, raiamento e miras antes de gastares em metais e gravuras. Guarda armas pouco usadas no cacifo do acampamento."
      ],
      [
        "Armas únicas",
        "Alguns adversários de missões largam armas com nome próprio. Procura o símbolo no chão e recolhe-as antes de sair. Ao trocar uma arma normal que já possuis, costuma continuar disponível no cavalo."
      ]
    ],
    "refs": [
      13
    ]
  },
  {
    "id": 9,
    "title": "Como obter uma pele perfeita",
    "cat": "caca",
    "pic": "g2384",
    "chapter": 1,
    "level": 0,
    "sections": [
      [
        "Procura três estrelas",
        "De manhã, vai para os campos de The Heartlands. Usa os binóculos e mantém a opção de estudar sobre um veado. Lê as informações. Uma estrela significa qualidade baixa, duas boa e três perfeita. Começa por um exemplar de três estrelas."
      ],
      [
        "Aproxima-te sem o assustar",
        "Agacha-te e usa a vegetação. Activa Eagle Eye para veres rastos e a direcção em que o cheiro se espalha. Se o cheiro vai na direcção da presa, contorna-a. Se perderes o animal, foca o rasto e segue-o até voltares a ter visão directa."
      ],
      [
        "Escolhe a arma e o ângulo",
        "Para um veado, usa uma Springfield ou o arco com flecha normal. Espera que pare e que a cabeça fique visível. Faz um disparo preciso numa zona vital. Evita acertar no corpo várias vezes, usar a repetidora por engano ou atropelar o animal."
      ],
      [
        "Confirma e transporta",
        "Aproxima-te, confirma a qualidade e esfola. Guarda a pele na garupa. Se quiseres levar também a carcaça, pega nela e coloca-a no cavalo. Para certos pedidos de caça tens de levar o animal inteiro, sem o esfolar."
      ],
      [
        "Entrega no sítio certo",
        "Pearson recebe peles para bolsas e melhorias do acampamento. O armadilheiro compra materiais para roupa e equipamento. O talhante compra carne e carcaças. A mesma pele só pode ser entregue uma vez. Entrega peles raras antes de entrares em combate."
      ],
      [
        "Porque perdeste uma estrela?",
        "Verifica a qualidade inicial, a arma, a munição, o local do impacto e o número de tiros. O amuleto do veado lendário pode ajudar a recuperar qualidade ao esfolar, mas não garante uma pele perfeita."
      ]
    ],
    "refs": [
      0,
      3
    ]
  },
  {
    "id": 10,
    "title": "A arma certa para cada espécie",
    "cat": "caca",
    "pic": "g2398",
    "chapter": 1,
    "level": 1,
    "sections": [
      [
        "Flechas de caça miúda",
        "Esquilos, ratos, rãs, cobras e aves pequenas. Procura esquilos em bosques e cobras junto a caminhos. Para fabricar uma flecha pequena junta uma flecha normal, uma pena de voo e um cartucho normal de shotgun. Não uses uma flecha normal por engano."
      ],
      [
        "Varmint .22",
        "Coelhos nos caminhos de The Heartlands. Texugos e guaxinins ao anoitecer em torno de Riggs Station e de campos abertos. Castores junto à água a oeste de Strawberry, em Owanjila. Iguanas nas ilhas a oeste de Clemens Point. A Varmint também serve para muitas aves grandes."
      ],
      [
        "Rifle / Springfield ou equivalente",
        "Veados e machos com hastes nas clareiras de Big Valley. Javalis nas florestas de Lemoyne. Lobos nas estradas de Cumberland Forest e dos Grizzlies. Para raposas e coiotes consulta a indicação específica de repetidora ou arco no Compêndio."
      ],
      [
        "Animais muito grandes",
        "Bisontes nos campos a oeste de Heartland Overflow. Uapitis (elk) nas florestas de Big Valley. Ursos em zonas montanhosas. Usa uma rifle potente adequada à espécie ou flechas melhoradas. Confirma a recomendação antes de disparar."
      ],
      [
        "Predadores para as bolsas",
        "Para o puma (cougar), segue a estrada a norte de Owanjila, perto do armadilheiro. Para a pantera, procura o bosque a sul de Braithwaite Manor, junto a Old Harry Fen. Leva rifle, Dead Eye cheio e grava antes. Afasta-te e volta noutro dia se não aparecerem."
      ],
      [
        "Uma diferença importante",
        "Deer, buck, elk e moose podem ter traduções parecidas. São entradas distintas. Para as bolsas, confere os nomes no menu de Pearson. Os locais indicam zonas prováveis, sem garantia de aparecimento."
      ]
    ],
    "refs": [
      2,
      3
    ]
  },
  {
    "id": 11,
    "title": "Os 16 animais lendários",
    "cat": "caca",
    "pic": "g2403",
    "chapter": 2,
    "level": 2,
    "sections": [
      [
        "Segue as pistas",
        "Após a caçada de Hosea, abre o mapa lendário nos documentos. Ao entrar num território, espera pelo aviso. Usa Eagle Eye e procura uma coluna de partículas douradas. Inspecciona a pista, segue o rasto e repete até encontrares o animal. Se houver demasiada actividade, afasta-te, descansa e regressa."
      ],
      [
        "Começa pelo buck",
        "Procura o veado macho a noroeste de Strawberry, na zona de Black Bone Forest, a norte de Owanjila. Vende a pele ao armadilheiro. Com a haste, pede a um receptador que fabrique o Buck Antler Trinket. O efeito é passivo. As peles lendárias resistem a tiros adicionais."
      ],
      [
        "Norte e oeste",
        "Urso junto a O’Creagh’s Run. Bisonte branco junto ao lago Isabella. Carneiro selvagem perto de Cattail Pond. Lobo em Cotorra Springs. Uapiti a leste de Bacchus Station. Alce no extremo nordeste, próximo de Brandywine Drop."
      ],
      [
        "Leste e sul",
        "Castor no Kamassa, a sul de Elysian Pool. Javali perto de Bluewater Marsh. Raposa em Mattock Pond. Coiote a noroeste de Rhodes, perto de Old Greenbank Mill. O jacaré gigante do Bayou só fica disponível mais tarde na história."
      ],
      [
        "Reserva para depois",
        "A pantera Giaguaro, a sul de Bolger Glade, exige os primeiros nove desafios de Mestre Caçador. Em New Austin ficam o puma de Gaptooth Ridge, o antilocapra perto de Rio Del Lobo Rock e o bisonte Tatanka a sudeste de MacFarlane’s Ranch."
      ],
      [
        "Perdeste a pele lendária?",
        "Se a morte do animal ficou registada, os materiais de fabrico acabam por ficar disponíveis nos comerciantes respectivos. Perdes o dinheiro da venda. Para uma pele normal perdida, terás de caçar outra vez."
      ]
    ],
    "refs": [
      3
    ]
  },
  {
    "id": 12,
    "title": "Como começar a pescar",
    "cat": "caca",
    "pic": "g2385",
    "chapter": 2,
    "level": 0,
    "sections": [
      [
        "Antes de lançar",
        "Depois de A Fisher of Men, vai ao Dakota River. De pé na margem, abre a roda de objectos e equipa a cana. Volta a abrir a roda para escolher isco. Pão, milho ou queijo servem para começar com peixes pequenos. Compra iscos e amostras em Lagras."
      ],
      [
        "Com isco natural",
        "Lança perto de círculos na superfície. Espera pelos pequenos toques. Quando a cana vergar com força e o jogo indicar a ferragem, dá o toque para prender o anzol. Se puxares ao primeiro toque, podes perder o isco."
      ],
      [
        "Com amostra artificial",
        "Escolhe rio, lago ou pântano. Lança um pouco além do peixe e recolhe lentamente para imitar uma presa. Dá um toque ocasional. Se nada morder, muda o ângulo e experimenta outro local. Eagle Eye com a cana equipada ajuda a localizar silhuetas na água."
      ],
      [
        "Como evitar partir a linha",
        "Quando o peixe luta, pára de enrolar e inclina a cana no sentido oposto ao movimento. Quando ele acalma, enrola e levanta a ponta da cana para ganhar distância. Baixa-a e repete. Em comando, procura nas definições a opção de manter um botão para recolher a linha."
      ],
      [
        "Guardar ou libertar",
        "Soltar um peixe normal pode aumentar a honra. Os pequenos vão para a bolsa. Um peixe grande ocupa o espaço traseiro do cavalo. Podes vender a captura, doá-la ou preparar carne de peixe através das opções da bolsa, quando disponíveis."
      ],
      [
        "Treino de cinco minutos",
        "Apanha um peixe com pão, devolve-o à água e tenta outro com uma amostra. Repara na diferença entre esperar pela mordida e atrair o peixe em movimento."
      ]
    ],
    "refs": [
      4,
      0
    ]
  },
  {
    "id": 13,
    "title": "Os 13 peixes lendários",
    "cat": "caca",
    "pic": "g3708",
    "chapter": 2,
    "level": 2,
    "sections": [
      [
        "Activa A Fisher of Fish",
        "Fala com Jeremy Gill em Gill Landing, na costa norte de Flat Iron Lake, a sudeste de Flatneck Station. Em Lagras compra as amostras especiais de lago, rio e pântano, por 20 dólares cada. Para os lendários usa a amostra especial sem adicionar isco comum."
      ],
      [
        "Lago / quatro primeiras capturas",
        "Bluegill junto às ilhas a sul de Clemens Point. Perch em Elysian Pool. Smallmouth Bass no lago Owanjila, a oeste de Strawberry. Sockeye Salmon no lago Isabella, junto a uma abertura no gelo. Leva roupa de inverno."
      ],
      [
        "Rio / cinco locais",
        "Chain Pickerel no Dakota, a noroeste de Flatneck. Lake Sturgeon na ponte ferroviária a sul de Saint Denis. Muskie junto ao farol de Van Horn. Steelhead Trout perto da cascata a norte de Annesburg. Bullhead Catfish no lado oeste da ilha de Sisika, zona restrita a que convém chegar de barco."
      ],
      [
        "Pântano / Bayou Nwa",
        "Longnose Gar a noroeste de Lakay, perto de Lagras. Verifica se há jacarés antes de desceres para a margem. Se estiveres sempre a apanhar peixes normais, aproxima-te do desenho no mapa e lança noutra direcção."
      ],
      [
        "Três para o fim do jogo",
        "Rock Bass em Aurora Basin e Redfin Pickerel em Stillwater Creek, com amostra especial de lago. Largemouth Bass no rio San Luis, a sudeste de Lake Don Julio, com amostra especial de rio. Evita forçar a entrada nas regiões bloqueadas no início."
      ],
      [
        "Não vendas a captura",
        "Leva cada peixe lendário aos correios e envia-o a Gill. Mantém o cavalo perto do balcão se o peixe for grande. Depois dos 13, verifica o correio nos dias seguintes para concluir a actividade."
      ]
    ],
    "refs": [
      4,
      5
    ]
  },
  {
    "id": 14,
    "title": "Melhorias do acampamento",
    "cat": "campo",
    "pic": "g3712",
    "chapter": 2,
    "level": 0,
    "sections": [
      [
        "Duas caixas diferentes",
        "A caixa de contribuições junto ao livro financia a comunidade. A mesa de Pearson recebe comida, carcaças e materiais. Ao doar uma pele, confirma se aparece a indicação de fabrico. Doar dinheiro não substitui entregar os ingredientes."
      ],
      [
        "Se gostas de caçar",
        "Compra as ferramentas de couro de Pearson no livro, por 225 dólares de base. Depois fala com ele de dia e consulta as melhorias. Podes começar a entregar peles úteis antes de ter todas as receitas abertas."
      ],
      [
        "Se gostas de viajar",
        "Melhora a tenda de Dutch e, a seguir, a de Arthur. Reserva cerca de 550 dólares para as duas e confirma o preço indicado no livro. O mapa de viagem rápida fica junto ao alojamento de Arthur. O posto de cavalos permite recuperar montadas guardadas."
      ],
      [
        "Mantém a base abastecida",
        "Os indicadores de remédios, munições e comida mostram as reservas. Vermelho indica falta, branco nível razoável e dourado abundância. Compra reabastecimentos no livro se precisares. Melhorar uma carroça aumenta a variedade de artigos disponíveis."
      ],
      [
        "O que fazer ao regressar",
        "Descarrega a caça, corta lenha, transporta feno ou água, bebe café, come o guisado e ouve conversas. Alguns companheiros pedem objectos específicos. Consulta o registo e, quando encontrares o item, volta a falar com quem o pediu."
      ],
      [
        "Antes de comprar tudo",
        "Se tens pouco dinheiro, escolhe entre mais capacidade e menos tempo de viagem. Para um principiante que gosta de apanhar tudo, as ferramentas de couro costumam render mais cedo."
      ]
    ],
    "refs": [
      1,
      2
    ]
  },
  {
    "id": 15,
    "title": "As sete bolsas de Pearson",
    "cat": "campo",
    "pic": "g2382",
    "chapter": 2,
    "level": 2,
    "sections": [
      [
        "Como ler esta lista",
        "Cada uma das sete bolsas exige uma pele perfeita de veado comum (deer), mais as duas indicadas abaixo. Todas devem ter três estrelas. Entrega as peles a Pearson e manda fabricar cada bolsa. As melhorias de capacidade acumulam-se."
      ],
      [
        "Tónicos e ingredientes",
        "Tónicos — melhora duas vezes a carroça de medicamentos. Junta buck e elk. Ingredientes — entrega cinco carcaças de animais a Pearson. Junta texugo e esquilo. Se o esquilo estiver inteiro na bolsa, usa a opção de o decompor para obter a pele."
      ],
      [
        "Equipamento e provisões",
        "Equipamento (Kit) — doa três objectos de valor à caixa. Junta pantera e elk. Provisões — melhora duas vezes a carroça de alimentos. Junta bisonte e guaxinim."
      ],
      [
        "Materiais e valores",
        "Materiais — fabrica três artigos na fogueira pequena do acampamento. Junta javali e iguana. Valores — doa um total de 50 dólares em dinheiro à caixa. Junta coelho e castor."
      ],
      [
        "Lenda do Este",
        "Fabrica as seis anteriores. Para a última entrega outra pele de veado comum, uma de puma e uma de lobo. Esta bolsa aumenta para 99 o limite de muitos artigos. Os limites de carga do cavalo continuam a aplicar-se."
      ],
      [
        "Contagem para a expedição",
        "7 deer + 2 elk + 1 de cada um dos restantes 12 animais. Confere as doações no menu de Pearson antes de saíres. Para a pantera e o puma precisas de exemplares normais, não dos lendários."
      ]
    ],
    "refs": [
      2
    ]
  },
  {
    "id": 16,
    "title": "Cozinha e fabrico",
    "cat": "campo",
    "pic": "pdc18",
    "chapter": 2,
    "level": 0,
    "sections": [
      [
        "Como começar",
        "Monta uma fogueira fora da cidade e escolhe fabricar ou cozinhar. Mostra também as receitas com ingredientes em falta. Ao comprares ou encontrares um panfleto, abre a bolsa, procura Documentos e lê-o. Guardar o papel sem o ler pode deixar a receita bloqueada."
      ],
      [
        "Três temperos para decorar",
        "Hortelã selvagem (Wild Mint) ajuda a saúde. Orégãos (Oregano) ajudam a resistência. Tomilho (Creeping Thyme) ajuda o Dead Eye. Procura hortelã junto à água, orégãos em prados e tomilho em terreno mais seco e rochoso. Usa Eagle Eye e identifica antes de apanhar."
      ],
      [
        "A refeição mais útil",
        "Obtém carne de caça grossa (Big Game Meat) de jacarés, lobos, ursos ou grandes felinos. Com a grelha da fogueira, alterna as variantes da receita para juntar um tempero. A versão temperada dá um núcleo dourado correspondente. Escolhe guardar para levar na bolsa."
      ],
      [
        "Mais três receitas",
        "Flecha melhorada — flecha normal e pena de voo. Flecha de caça miúda — acrescenta um cartucho normal de shotgun. Óleo de cobra potente — uma unidade de tabaco indiano. Para fazer munição de ponta dividida, escolhe uma bala normal compatível no menu de fabrico."
      ],
      [
        "Iscos para animais",
        "Coloca o isco numa área onde a espécie já existe. Recua sem atravessar a zona de tiro, mantém o vento favorável e observa com os binóculos. Usa o produto para disfarçar o cheiro se necessário. O isco não garante que apareça um animal de três estrelas."
      ],
      [
        "Evita desperdícios",
        "Se a bolsa estiver cheia, cozinha parte da carne, vende duplicados ou doa à base. Antes de vender jóias únicas, visita um receptador e verifica os componentes exigidos para talismãs."
      ]
    ],
    "refs": [
      0
    ]
  },
  {
    "id": 17,
    "title": "Póquer para principiantes",
    "cat": "jogos",
    "pic": "g2359",
    "chapter": 2,
    "level": 0,
    "sections": [
      [
        "Onde te sentar",
        "Experimenta Flatneck Station, o salão de Valentine ou o de Saint Denis. Também há partidas no acampamento em certas horas. Aproxima-te da cadeira livre e confirma o valor de entrada. As fichas representam dinheiro do jogo."
      ],
      [
        "O objectivo do Texas Hold’em",
        "Recebes duas cartas privadas. Até cinco cartas comuns são reveladas no centro. Faz a melhor combinação possível de cinco cartas entre as sete. Podes usar as duas privadas, apenas uma ou nenhuma. Também ganhas se todos os outros desistirem."
      ],
      [
        "As quatro rondas",
        "Pré-flop — vês as duas cartas e decides se pagas. Flop — aparecem três cartas comuns. Turn — aparece a quarta. River — aparece a quinta. Há apostas em cada fase. No fim, quem ficou mostra a mão. As apostas obrigatórias iniciais chamam-se blinds."
      ],
      [
        "O que significa cada botão",
        "Fold é desistir e perder apenas o que já puseste. Check é passar sem pagar quando ninguém exige mais. Call é igualar. Bet é abrir uma aposta. Raise é aumentá-la. All-in é colocar todas as fichas que te restam. O pote é o total em disputa."
      ],
      [
        "Estratégia para a primeira mesa",
        "Joga pares, ases fortes e duas cartas altas. Com 7 e 2 de naipes diferentes, desiste se tiveres de pagar. Se veres a próxima carta de graça, passa. Quando alguém aumenta muito, pergunta que mãos melhores são possíveis na mesa. Evita tentar recuperar tudo numa jogada."
      ],
      [
        "Exemplo de custo",
        "Há 60 cêntimos no pote, já contando a aposta do adversário. Tens de pagar 20 para continuar. Se for a última aposta, disputas 80 por 20. Precisarias de ganhar mais de uma vez em quatro para compensar, ignorando empates."
      ]
    ],
    "refs": [
      6
    ]
  },
  {
    "id": 18,
    "title": "Combinações de póquer",
    "cat": "jogos",
    "pic": "g2359",
    "chapter": 2,
    "level": 1,
    "sections": [
      [
        "a 03 / As mais fortes",
        "1. Sequência real — 10, J, Q, K, A do mesmo naipe. 2. Sequência de cor (straight flush) — cinco seguidas do mesmo naipe. 3. Póquer ou quadra — quatro cartas do mesmo valor, por exemplo quatro noves e um rei."
      ],
      [
        "a 06 / Muito fortes",
        "4. Full house — um trio e um par, como 8, 8, 8, 3, 3. 5. Cor (flush) — cinco do mesmo naipe. 6. Sequência (straight) — cinco valores seguidos. O ás pode ser baixo em A, 2, 3, 4, 5 ou alto em 10, J, Q, K, A. Não liga K, A, 2."
      ],
      [
        "a 10 / As mais comuns",
        "7. Trio — três iguais. 8. Dois pares — dois valores repetidos duas vezes. 9. Um par — duas iguais. 10. Carta alta — nenhuma combinação anterior. J é valete, Q dama, K rei e A ás. Os naipes têm o mesmo valor."
      ],
      [
        "Exemplo A / Não confundas dois pares com trio",
        "Tens A e K. A mesa mostra A, 7, K, 4, 2 de naipes variados. Tens dois pares, ases e reis, com um 7. Quem tiver dois setes faz trio e ganha, desde que não haja uma combinação superior de cor."
      ],
      [
        "Exemplo B / Quando dividir o pote",
        "A mesa é 10, J, Q, K, A de naipes variados. Tu tens 2 e 2, o rival tem 9 e 9. Se ninguém formar cor ou sequência de cor, ambos usam a sequência da mesa. Dividem o pote. O par de noves não desempata."
      ],
      [
        "Desempate",
        "Se ambos têm par de ases, comparam-se as restantes três cartas da melhor mão, da maior para a menor. Com A, A, K, 8, 5 ganhas a A, A, Q, 8, 5 porque o rei supera a dama."
      ]
    ],
    "refs": [
      6
    ]
  },
  {
    "id": 19,
    "title": "Blackjack, dominó e jogo da faca",
    "cat": "jogos",
    "pic": "g2570",
    "chapter": 2,
    "level": 1,
    "sections": [
      [
        "Blackjack / Salão de Rhodes",
        "Queres superar a banca sem passar de 21. Figuras valem 10 e o ás vale 1 ou 11. Hit pede carta. Stand fica. Double duplica a aposta e dá só mais uma carta. Split separa um par em duas mãos com nova aposta. Acima de 21 perdes logo."
      ],
      [
        "Uma regra simples para começar",
        "Com 10 e 7, fica. Com 5 e 6, pedir mais uma carta é seguro e podes considerar duplicar. Com 10 e 6 contra um 10 da banca, pedir é arriscado mas ficar também. Com ás e 6, pedir uma carta não te faz passar de 21 porque o ás pode valer 1."
      ],
      [
        "Dominó / Emerald Station",
        "Procura a mesa junto à estação. Em Draw liga uma metade da tua peça a uma ponta do mesmo valor. Se as pontas forem 2 e 5, podes usar 5–6 e deixar 2 e 6. Sem jogada, compra até conseguires jogar ou até o monte acabar. Livra-te de peças pesadas cedo."
      ],
      [
        "Dominó por pontos / Outras mesas",
        "No parque de Saint Denis ou no acampamento verifica a variante. Em All Fives ganhas pontos quando as pontas expostas somam um múltiplo de 5. Em All Threes procuras múltiplos de 3. Com pontas simples de 4 e 6, marcas 10 em All Fives. Usa a pré-visualização para perceber as duplas."
      ],
      [
        "Jogo da faca / Strawberry ou Valentine",
        "Em Five Finger Fillet observa a sequência do rival. Identifica a tecla que se repete entre os outros toques. Treina lentamente e aumenta o ritmo quando já souberes a sequência. Os padrões mudam conforme o adversário."
      ],
      [
        "Se a mesa desapareceu",
        "Tenta outra hora, termina a missão activa e verifica se há lugar. Para consultar as regras durante o jogo abre Pausa › Ajuda › Actividades. Para o objectivo dos quatro jogos basta participar em cada modalidade."
      ]
    ],
    "refs": [
      6
    ]
  },
  {
    "id": 20,
    "title": "O que comprar e onde vender",
    "cat": "economia",
    "pic": "g2571",
    "chapter": 2,
    "level": 0,
    "sections": [
      [
        "Para ganhar os primeiros dólares",
        "Aceita um cartaz de procurado na esquadra de Valentine quando surgir. Lê se o alvo deve chegar vivo. Segue o marcador, usa o laço, amarra o alvo, coloca-o no cavalo e entrega-o ao xerife. Mais cartazes aparecem noutras cidades conforme avanças."
      ],
      [
        "Talhante, Pearson ou armadilheiro?",
        "O talhante é prático para carne, peixe e carcaças. Pearson fabrica bolsas. O armadilheiro (Trapper) compra peles para peças de roupa. Procura-o no mercado de Saint Denis ou na colina perto de Riggs Station. Os seus postos partilham materiais. Vender a pele e comprar a peça são duas etapas."
      ],
      [
        "Receptador / Fence",
        "Compra relógios, jóias e barras de ouro, vende panfletos e fabrica amuletos e talismãs. Procura-o em Rhodes, Saint Denis, Van Horn ou Emerald Ranch. Confere primeiro as receitas que usam objectos raros, como brincos de prata. Uma barra de ouro normal vale 500 dólares."
      ],
      [
        "Outros negócios",
        "Vende ervas ao médico e cavalos no estábulo. Após as missões correspondentes, entrega carroças a Seamus em Emerald Ranch e cavalos roubados aos irmãos em Clemens Cove. Antes de vender uma montada, confirma o nome e o vínculo."
      ],
      [
        "O que vale a pena comprar",
        "Prioridade para reanimador, comida, óleo, munição, Varmint e Springfield. A seguir, ferramentas de couro ou viagem rápida. Guarda algum dinheiro para correios e recompensas. Podes obter várias armas em missões e explorações."
      ],
      [
        "Um encontro que pode compensar",
        "Se encontrares alguém picado por uma cobra, oferece ajuda. Dias depois, a pessoa pode reconhecer-te à porta de uma loja e pagar uma compra. Ouve o diálogo e escolhe um artigo útil enquanto a oferta estiver activa."
      ]
    ],
    "refs": [
      7,
      1
    ]
  },
  {
    "id": 21,
    "title": "Honra, testemunhas e recompensas",
    "cat": "economia",
    "pic": "ps6",
    "chapter": 2,
    "level": 1,
    "sections": [
      [
        "Três sistemas diferentes",
        "A honra acompanha escolhas morais e pode alterar preços, diálogos e reacções. Procurado significa que as autoridades te estão a procurar agora. A recompensa é uma dívida que pode ficar no estado depois de a perseguição terminar. Pagar a dívida não recupera honra."
      ],
      [
        "Quando uma testemunha foge",
        "Vê o ícone no radar. Se for seguro, aproxima-te desarmado, foca a pessoa e usa a opção para a mandar parar. Tenta convencê-la. Se já houver homens da lei, cometer mais crimes durante a fuga tende a aumentar a dívida."
      ],
      [
        "O limite da bandana",
        "Pôr a máscara antes do crime pode impedir que civis identifiquem Arthur. Os agentes da lei conseguem reconhecê-lo mesmo mascarado. Retira a bandana antes de entrar nas lojas. Mudar de roupa não apaga uma recompensa existente."
      ],
      [
        "Como resolver uma perseguição",
        "Sai da zona vermelha, quebra a linha de visão e espera que o aviso desapareça. Depois vai a uma estação de correios e paga a recompensa do estado escolhido. Se a opção de rendição aparecer, guarda a arma, fica parado e segue a indicação. Podes perder dinheiro e passar algum tempo preso."
      ],
      [
        "Para subir a honra",
        "Cumprimenta pessoas diferentes em Saint Denis, devolve peixes ao rio, ajuda viajantes, cumpre tarefas na base e toma decisões generosas. Há limites de honra associados ao progresso. Saquear civis, atropelar peões e maltratar animais pode baixar o nível."
      ],
      [
        "O erro mais caro em Saint Denis",
        "Abranda para trote e desce do cavalo nas ruas cheias. Guarda a arma antes de focares alguém. Se montares o cavalo errado, desmonta imediatamente e evita transformar o engano num tiroteio."
      ]
    ],
    "refs": [
      0
    ]
  },
  {
    "id": 22,
    "title": "A vida fora da lei",
    "cat": "economia",
    "pic": "ps10",
    "chapter": 2,
    "level": 2,
    "sections": [
      [
        "Lojas e caixas registadoras",
        "Grava antes de experimentar. Com uma arma apontada ao comerciante, escolhe a opção de assalto. Alguns estabelecimentos têm outra actividade escondida. Primeiro tens de descobrir uma pista no exterior. Sem a pista, só poderás exigir o conteúdo da caixa."
      ],
      [
        "Casas e quintas",
        "Ouve conversas de companheiros e informações dadas por desconhecidos. Algumas indicam casas com esconderijos. Procura debaixo de camas, em chaminés, sótãos e tábuas soltas, quando surgir a interacção. Há locais onde seguir a conversa revela mais do que entrar a disparar."
      ],
      [
        "Carroças e diligências",
        "Uma carroça em bom estado pode ser vendida no celeiro de Emerald Ranch depois da missão de Hosea. Mais tarde, Friends in Very Low Places apresenta informadores que vendem pistas em estações. Lê a nota recebida para saber o percurso da diligência."
      ],
      [
        "Comboios",
        "Podes embarcar com bilhete e, durante a viagem, assaltar passageiros ou procurar caixas em vagões de carga. Os guardas e as autoridades reagem depressa. O custo da recompensa pode ultrapassar o saque. Conserva uma gravação anterior se quiseres apenas experimentar."
      ],
      [
        "Esconderijos de bandos",
        "Fumo ao longe pode indicar um pequeno acampamento inimigo. Observa com binóculos antes de te aproximares. Hanging Dog Ranch em Big Valley e Six Point Cabin em Cumberland Forest são zonas para investigar. A presença de inimigos varia com a história."
      ],
      [
        "Se preferes manter honra alta",
        "Faz caçadas a procurados, procura tesouros e explora edifícios abandonados. Os bancos das cidades dependem de missões específicas. Não há uma opção livre de assalto em cada banco."
      ]
    ],
    "refs": [
      0,
      9
    ]
  },
  {
    "id": 23,
    "title": "Desconhecidos e colecções",
    "cat": "historia",
    "pic": "ps2",
    "chapter": 2,
    "level": 1,
    "sections": [
      [
        "Fotografias de pistoleiros",
        "No pequeno salão de Valentine procura Theodore Levin e Jim Boy Calloway. Abre cada fotografia na bolsa, vira-a e lê o verso para obter pistas. Vai aos marcadores, segue as instruções e fotografa quando pedido. Verifica o chão à procura de armas únicas antes de partir."
      ],
      [
        "Ossos e gravuras",
        "Para A Test of Faith encontra Deborah MacGuiness nas escavações a sudeste de Horseshoe Overlook. Há 30 ossos. Para Geology for Beginners procura Francis Sinclair na cabana a noroeste de Strawberry. Há 10 gravuras. Inspecciona as descobertas e envia as coordenadas pelos correios."
      ],
      [
        "Cartas de cigarros",
        "Em Flatneck Station conhece Phineas Ramsbottom. Há 12 séries de 12 cartas. Procura em mesas, janelas, barris e maços de cigarros premium. Envia séries completas pelo correio. Para começar, concentra-te na série em que já tens mais cartas."
      ],
      [
        "Pedidos de caça e apanhadores de sonhos",
        "Lê o aviso de caça na estação de Valentine. Cada lista pede carcaças perfeitas específicas. Apanha primeiro os animais pequenos e deixa os que se deterioram para o fim. Nos bosques, procura também árvores com argolas e penas a balançar. Há 20 para inspeccionar."
      ],
      [
        "Mais histórias fora das cidades",
        "Procura Albert Mason a sudeste de Strawberry para acompanhar sessões de fotografia de animais. Em Rhodes podes encontrar um homem à procura de um amigo chamado Gavin. Para novas missões segue os pontos de interrogação que aparecerem."
      ],
      [
        "O correio faz parte das missões",
        "Depois de enviares uma colecção, espera alguns dias de jogo e volta aos correios. Abre as cartas recebidas na bolsa. Algumas séries têm uma última visita ou uma recompensa que não surge automaticamente."
      ]
    ],
    "refs": [
      10
    ]
  },
  {
    "id": 24,
    "title": "Os 90 desafios",
    "cat": "historia",
    "pic": "g2348",
    "chapter": 2,
    "level": 2,
    "sections": [
      [
        "Como progredir",
        "Pausa › Progresso › Desafios. Há dez etapas em cada categoria, num total de 90. Faz a etapa activa pela ordem indicada. Uma proeza feita antes de a etapa abrir pode não contar. Consulta o registo após cada tentativa e compra equipamento reforçado no armadilheiro."
      ],
      [
        "Mestre Caçador, Herborista e Sobrevivente",
        "Esfola três veados para iniciar Mestre Caçador. Apanha seis plantas de milefólio (Yarrow), com pequenas flores vermelhas, para Herborista. Apanha três Bluegill para Sobrevivente assim que tiveres a cana. Experimenta queijo em Flat Iron Lake."
      ],
      [
        "Cavaleiro, Atirador e Perito em Armas",
        "Para Cavaleiro, mata cinco coelhos a cavalo. Em Atirador, mata três aves em voo. Para Perito em Armas, elimina três inimigos com uma faca. Experimenta esta última tarefa em acampamentos de inimigos, com uma gravação prévia."
      ],
      [
        "Explorador, Jogador e Bandido",
        "Encontra um mapa do tesouro para Explorador. Ganha cinco mãos de póquer para Jogador. Para Bandido, assalta cinco habitantes de povoações. Esta categoria tem custos de honra e possíveis recompensas. Podes deixá-la para mais tarde."
      ],
      [
        "Como chegar aos atributos máximos",
        "A experiência normal permite chegar ao nível 8 de cada atributo. Os conjuntos completos de equipamento reforçado desbloqueados pelos desafios permitem atingir os níveis de bónus. Visita o armadilheiro para adquirir as peças, mesmo que prefiras vestir outra roupa."
      ],
      [
        "Uma boa combinação",
        "Em The Heartlands, procura milefólio, estuda coelhos enquanto cavalgas e caça um veado. Confirma o desafio activo antes de gastares munição. Os contadores de cada categoria são independentes."
      ]
    ],
    "refs": [
      14
    ]
  },
  {
    "id": 25,
    "title": "Pormenores que passam despercebidos",
    "cat": "mundo",
    "pic": "g3647",
    "chapter": 2,
    "level": 0,
    "sections": [
      [
        "Mexer nos objectos",
        "Mantém a opção de procurar para abrir gavetas sucessivas quando possível. Muda para primeira pessoa em cabanas apertadas. Inspecciona fotografias dos dois lados, lê jornais e abre cartas. Em certos espelhos podes ouvir comentários de Arthur sobre si próprio."
      ],
      [
        "Aparência e roupa",
        "O cabelo e a barba crescem ao longo dos dias. Compra tónico capilar para acelerar o processo e visita o barbeiro para escolher o estilo. No guarda-roupa modifica mangas, gola e posição das calças nas botas, conforme as peças. Recupera o chapéu de Arthur na roda do cavalo."
      ],
      [
        "Pequenos gestos",
        "Com uma única arma curta na mão, prime rapidamente duas vezes o botão de guardar para a fazer rodar. Com as mãos vazias, cumprimenta uma pessoa duas vezes e depois provoca-a para ouvires uma resposta diferente. Alguns habitantes podem começar uma luta."
      ],
      [
        "O que fazer na cidade",
        "Toma banho ou aluga um quarto no hotel. Procura um espectáculo de imagens em Valentine e o Théâtre Râleur em Saint Denis. Durante o espectáculo experimenta aplaudir ou reagir. No fotógrafo podes tirar um retrato. Com a câmara da bolsa, guarda imagens das tuas viagens."
      ],
      [
        "Entre missões",
        "Segue o fumo de fogueiras, ouve os companheiros a cantar, senta-te em alguns pontos de observação e consulta o diário. Podes participar em corridas propostas por cavaleiros desconhecidos. Uma canoa ou barco a remos permite chegar a ilhas sem esgotar a resistência."
      ],
      [
        "Ao encontrar um chapéu",
        "Alguns chapéus especiais brilham no chão e ficam registados ao serem usados. Outros são temporários. Verifica o guarda-roupa antes de assumires que a peça ficou guardada."
      ]
    ],
    "refs": [
      0
    ]
  },
  {
    "id": 26,
    "title": "Pistas para descobrir segredos",
    "cat": "mundo",
    "pic": "steam0",
    "chapter": 2,
    "level": 1,
    "sections": [
      [
        "Quatro negócios suspeitos",
        "Em Valentine, dá a volta ao consultório do médico. Em Rhodes, escuta junto à parte inferior da loja de armas. Em Strawberry, observa por baixo da loja geral. Em Saint Denis, entra na loja de armas e procura uma porta fechada ao fundo."
      ],
      [
        "Três pistas para ouro",
        "Uma povoação queimada perto de Horseshoe Overlook esconde algo numa repartição pública. Um viajante numa falésia a oeste de Flatneck vende um desenho. Por fim, uma pintura em Window Rock ajuda a compreender uma sala de pedra nos Grizzlies."
      ],
      [
        "Luzes a horas estranhas",
        "A norte de Emerald Ranch, perto de um pequeno lago, procura uma cabana chamada Hani’s Bethel. Lê o documento no interior e presta atenção à hora indicada. Para outra experiência nocturna, observa o céu nos campos perto da Meteor House, a oeste de Brandywine Drop."
      ],
      [
        "Construções fora do comum",
        "Procura uma casa encaixada numa encosta a nordeste de Bacchus Station, perto de Donner Falls. Nas colinas a nordeste de Wapiti, investiga uma construção com um caldeirão. A oeste de Van Horn, inspecciona o andar superior da casa abandonada junto à estrada."
      ],
      [
        "Se gostas de mistérios mais sombrios",
        "Há pistas de um assassino junto à linha férrea a sul de Valentine, a sul de Wallace Station e perto de uma árvore a sul de Braithwaite Manor. As cenas são gráficas. Podes ignorá-las e continuar a história normalmente."
      ],
      [
        "Segue uma pista de cada vez",
        "Tira uma fotografia da pista, marca o sítio onde a encontraste e regressa com luz do dia. As soluções têm uma protecção própria para poderes decidir quando queres espreitar."
      ]
    ],
    "refs": [
      9
    ]
  },
  {
    "id": 27,
    "title": "Seis barras de ouro",
    "cat": "economia",
    "pic": "g2502",
    "chapter": 2,
    "level": 2,
    "sections": [
      [
        "Uma barra / Limpany",
        "De Horseshoe Overlook desce em direcção ao Dakota River, para sudoeste. Entra nas ruínas queimadas de Limpany. Procura a placa do xerife, contorna a secretária e abre a caixa debaixo dela. Recolhe a barra e verifica se a caixa tem mais documentos."
      ],
      [
        "Duas barras / Jack Hall Gang",
        "A oeste de Flatneck Station, na falésia sobre o Dakota, compra o mapa a Máximo. Pede 10 dólares e pode baixar para 5 se recusares primeiro. Se o perdeste, verifica a loja do receptador. Segue a sequência. Ir apenas ao último local não activa a recompensa."
      ],
      [
        "Mapa 1 / Caliban’s Seat",
        "Sobe pelo lado norte da formação rochosa a sul de Valentine. Perto do topo, antes do pequeno acampamento, procura uma descida à direita para um caminho estreito na face da rocha. Deixa o cavalo. Salta a abertura, sobe o ressalto e inspecciona a fenda na parede."
      ],
      [
        "Mapas 2 e 3 / Fontes e lago",
        "Em Cotorra Springs procura os montes de pedras entre os géiseres. Examina o que tem uma pedra larga no topo. Segue depois para O’Creagh’s Run. Com a resistência cheia, alcança a pequena ilha rochosa e procura a pedra solta do lado sul."
      ],
      [
        "Três barras / Estátuas estranhas",
        "A nordeste de Bacchus Station, segue para leste de Donner Falls e procura uma fenda nas rochas a leste de Window Rock, na zona a leste do rio, perto da casa na colina. Na sala, activa as estátuas com 2, 3, 5 e 7 dedos. Conta também o braço caído. Um botão atrás desfaz um erro. Recolhe o ouro no centro."
      ],
      [
        "Quanto rende?",
        "Uma barra de Limpany, duas de Jack Hall e três das estátuas valem 3 000 dólares no receptador, antes do custo do mapa. Não precisas de esperar pelo epílogo para seguir estas pistas."
      ]
    ],
    "refs": [
      7,
      8
    ]
  },
  {
    "id": 28,
    "title": "Negócios secretos e descobertas",
    "cat": "mundo",
    "pic": "pdc12",
    "chapter": 2,
    "level": 2,
    "sections": [
      [
        "Valentine / Schofield",
        "Observa a sala das traseiras do consultório pela janela e investiga a porta de segurança. Na frente, ameaça o médico e escolhe a opção da sala dos fundos. Prepara-te para um confronto. Recolhe o revólver Schofield da caixa na mesa. É provável que a lei intervenha."
      ],
      [
        "Rhodes / Lancaster",
        "Procura uma pessoa que pede ajuda pela janela gradeada ao nível do chão, de lado na loja de armas. Fala com ela. Dentro da loja, obriga o armeiro a abrir a cave. Liberta o prisioneiro acertando na corrente, longe do corpo. Abre a caixa comprida da arma antes de sair."
      ],
      [
        "Strawberry e Saint Denis",
        "Espia pela janela da cave da loja geral de Strawberry para descobrir a destilaria. Exige acesso e procura o dinheiro escondido. Em Saint Denis bate à porta de segurança no fundo do armeiro, depois exige acesso. No piso superior há uma partida privada e um cofre. Ouve os presentes para o abrir."
      ],
      [
        "Hani’s Bethel e a casa na colina",
        "Depois de leres a nota na cabana de Hani’s Bethel, regressa por volta das 2 da madrugada, entra e olha pelo tecto para veres uma luz verde. A casa na colina perto de Donner Falls chama-se Mysterious Hill Home. Procura o ponto de inspecção para a registares no diário."
      ],
      [
        "Caldeirão e laboratório",
        "Na cabana da bruxa, beber o líquido faz Arthur perder os sentidos e acordar perto dali. Na casa a oeste de Van Horn, sobe pela estrutura exterior até à janela do piso superior. Inspecciona a criatura montada com partes de animais para acrescentar um desenho ao diário."
      ],
      [
        "Guarda antes de entrar",
        "As opções dos negócios dependem de teres descoberto a pista. Se só aparece a caixa registadora, volta ao exterior. Os assaltos podem trazer uma recompensa pela tua cabeça mesmo que não dispares."
      ]
    ],
    "refs": [
      9
    ]
  },
  {
    "id": 29,
    "title": "Passeios para diferentes ritmos",
    "cat": "mundo",
    "pic": "pdc16",
    "chapter": 2,
    "level": 0,
    "sections": [
      [
        "minutos / Valentine",
        "Sai de Horseshoe Overlook de manhã. Visita o pequeno salão dos pistoleiros, abre e vira uma fotografia, passa pelo médico e vende ervas. Experimenta uma mão de póquer no salão principal. Termina com um banho e um quarto de hotel ou volta para jantar no acampamento."
      ],
      [
        "Uma hora / Caça em Big Valley",
        "Leva roupa quente, rifle, Varmint, óleo e reanimador. Passa por Strawberry, segue para Owanjila e procura castores junto à água. Sobe pela estrada da floresta com atenção aos pumas. Procura o buck lendário. Vende a pele lendária ao armadilheiro e leva a de castor a Pearson."
      ],
      [
        "Uma tarde / Pesca em Lemoyne",
        "Depois da missão de Jack, começa em Gill Landing. Viaja para Lagras, compra as amostras especiais e pesca perto de Lakay de dia. Envia a captura nos correios de Saint Denis, joga dominó no parque e visita o mercado. À noite assiste a um espectáculo."
      ],
      [
        "Uma expedição / Montanhas",
        "Guarda um conjunto quente na sela, cozinha carne e grava. Vai a Cattail Pond, segue para o lago Isabella e procura o bisonte branco, o cavalo árabe e o salmão. Faz várias viagens. A pele enorme e o peixe grande competem pelo mesmo espaço da garupa."
      ],
      [
        "Dia de descanso / Sem gastar munição",
        "Faz tarefas da base, ouve conversas, procura pedidos de objectos e fabrica três artigos. Tira um retrato, procura plantas, joga cartas e termina a ler o diário. Experimenta um dia inteiro sem usar a viagem rápida para encontrar eventos de estrada."
      ],
      [
        "Os tempos são aproximados",
        "Dependem do ponto de partida, das actividades disponíveis e dos encontros pelo caminho. Se o tempo for curto, escolhe uma meta por viagem e guarda ao regressar."
      ]
    ],
    "refs": [
      0,
      1
    ]
  },
  {
    "id": 30,
    "title": "O caminho para os 100%",
    "cat": "historia",
    "pic": "ps7",
    "chapter": 2,
    "level": 2,
    "sections": [
      [
        "História e encontros",
        "Consulta Pausa › Progresso › Conclusão total. Termina a história, 10 séries de desconhecidos, 5 caçadas a procurados, 25 encontros ocasionais, uma emboscada sofrida e 6 esconderijos de bandos. Alguns requisitos só abrem depois da campanha."
      ],
      [
        "Colecções",
        "Regista 1 ponto de interesse, visita 9 sepulturas quando disponíveis, completa 1 série de 12 cartas, encontra 30 ossos, 13 peixes lendários, 10 gravuras e 20 apanhadores de sonhos. Termina os pedidos de caça, as encomendas de artigos exóticos e uma sequência de tesouro."
      ],
      [
        "Compêndio",
        "Descobre 50 animais, obtém 10 equipamentos, pesca 10 espécies, encontra 6 bandos, descobre 10 raças de cavalos, recolhe 20 espécies de plantas e usa 48 armas diferentes. Consulta os contadores para confirmar o que o jogo registou."
      ],
      [
        "Personagem",
        "Atinge o máximo de saúde, resistência e Dead Eye. Chega ao nível 4 de vínculo com uma montada. Termina as dez etapas de cada uma das nove categorias de desafios e adquire o equipamento reforçado necessário aos atributos."
      ],
      [
        "Outras actividades",
        "Visita 5 cabanas, caça 5 animais lendários, participa nos 4 jogos de mesa, interage com 5 personagens de rua especiais, toma 1 banho, vê 1 espectáculo e visita 1 teatro. Fabrica algo de cada categoria — cozinha, tónico, munição, caça, cuidados do cavalo e arma. Faz assaltos a casa, loja, diligência e comboio."
      ],
      [
        "Sem pressão para terminar cedo",
        "Os 100% do menu não exigem todas as entradas do Compêndio. Para conhecer ao máximo o mundo, guarda uma gravação por capítulo e volta ao acampamento regularmente para actividades que podem desaparecer."
      ]
    ],
    "refs": [
      10
    ]
  }
]
