const dispositivos = ['Teclado e rato','DualShock 4 / DualSense','Xbox']
const controlos = [
 ['Andar','W A S D','Manípulo esquerdo','Manípulo esquerdo'],['Correr','Shift','Cruz','A'],['Agachar','Ctrl esquerdo','L3','LS'],['Saltar','Espaço','Quadrado','X'],['Roda de armas','Manter Tab','Manter L1','Manter LB'],['Focar ou apontar','Manter botão direito','Manter L2','Manter LT'],['Disparar','Botão esquerdo','R2','RT'],['Cobertura','Q','R1','RB'],['Recarregar','R','Círculo','B'],['Eagle Eye','Clicar na roda','L3 + R3','LS + RS'],['Dead Eye','Apontar + clicar na roda','L2 + R3','LT + RS'],['Marcar no Dead Eye','Q','R1','RB'],['Montar ou desmontar','E','Triângulo','Y'],['Chamar o cavalo','H','Seta para cima','Seta para cima'],['Acalmar a cavalo','G','L3','LS'],['Abrir a bolsa','Manter B','Manter seta direita','Manter seta direita'],['Mapa','M','Manter Options','Manter Menu'],['Desviar a tiro','Apontar + direcção + Espaço','L2 + direcção + Quadrado','LT + direcção + X'],['Golpear','F','Círculo','B'],['Agarrar','E','Triângulo','Y'],['Defender','R','Quadrado','X'],['Câmara cinematográfica','Manter V','Manter painel táctil','Manter Ver']
]
const catalogos = {
 armas:{labels:['Dano','Cadência','Precisão','Alcance','Recarga'],rows:[
 ['Cattleman Revolver',[42,75,67,50,67],'6 balas · $50','Disponível no início. Bom para treinar o saque sem investir noutra arma.','cattleman-revolver'],
 ['Schofield Revolver',[46,70,70,50,64],'6 balas · $84','Após Blessed Are the Meek? Há também uma oportunidade no médico de Valentine. Mais dano por disparo, recarga mais lenta.','schofield-revolver'],
 ['Lancaster Repeater',[55,59,76,65,70],'14 balas · $135','An American Pastoral Scene. Boa para vários alvos a média distância. Evita usá-la para obter peles de veado.','lancaster-repeater'],
 ['Springfield Rifle',[80,30,78,75,43],'1 bala · $120','Após Eastward Bound. Para um único disparo de caça a longa distância. A recarga entre disparos exige pontaria.','springfield-rifle'],
 ['Pump-Action Shotgun',[61,47,37,35,60],'5 cartuchos · $148','Depois da sequência Pouring Forth Oil no capítulo 2. Usa-a em espaços apertados e troca de arma antes de sair para campo aberto.','pump-action-shotgun'],
 ['Bolt Action Rifle',[72,37,82,75,55],'5 balas · $180','Preaching Forgiveness as He Went, capítulo 3. A capacidade adicional ajuda quando há predadores nas imediações.','bolt-action-rifle']
 ]},
 cavalos:{labels:['Velocidade','Resistência','Saúde','Aceleração','Manejo'],rows:[
 ['Árabe branco',[60,50,50,60,80],'White Arabian · Selvagem','Margem ocidental do lago Isabella. Usa roupa quente, afasta a montada actual e aproxima-te a pé.','white-arabian-horse'],
 ['Árabe negro',[60,60,60,60,80],'Black Arabian · Estábulo','À venda em Saint Denis a partir do capítulo 4. Bom equilíbrio entre saúde e aceleração.','black-arabian-horse'],
 ['Árabe alazão',[50,40,30,40,80],'Red Chestnut · Selvagem','A oeste do lago Owanjila. Uma alternativa para quem ainda não quer atravessar a neve. Requer a versão actualizada.','red-chestnut-arabian-horse'],
 ['Árabe tigrado',[60,50,30,40,80],'Warped Brindle · Selvagem','Nas encostas junto à reserva de Wapiti. Deixa-lhe espaço para virar e evita empurrá-lo para as rochas. Versão actualizada.','warped-brindle-arabian-horse'],
 ['Standardbred americano',[40,30,30,30,60],'Black · Selvagem','Procura as manadas em Big Valley. Usa os binóculos para distinguir a pelagem preta à distância.','black-american-standardbred'],
 ['Mustang',[30,40,40,20,40],'Grullo Dun · Selvagem','Procura em The Heartlands. Confirma a raça antes de montares e pratica as curvas a baixa velocidade.','grullo-dun-mustang']
 ]}
}
const animais=[
 ['Veado','Deer','Big Valley','Rifle','g2384'],['Veado macho','Buck','Clareiras de Big Valley','Rifle','g2384'],['Uapiti','Elk','Big Valley','Rifle','g2400'],['Texugo','Badger','Riggs Station','Varmint'],['Esquilo','Squirrel','Bosques de West Elizabeth','Arco'],['Pantera','Panther','Old Harry Fen','Rifle'],['Bisonte','Bison','A oeste de Heartland Overflow','Rifle','g2398'],['Guaxinim','Raccoon','Riggs Station ao anoitecer','Varmint'],['Javali','Boar','Florestas de Lemoyne','Rifle'],['Iguana','Iguana','Ilhas a oeste de Clemens Point','Varmint','g2397'],['Coelho','Rabbit','Caminhos de The Heartlands','Varmint'],['Castor','Beaver','Owanjila','Varmint'],['Puma','Cougar','A norte de Owanjila','Rifle'],['Lobo','Wolf','Cumberland Forest','Rifle'],['Alce','Moose','Brandywine Drop','Rifle','g2402'],['Raposa','Fox','Cumberland Forest','Repetidora','g2401'],['Jacaré','Alligator','Bayou Nwa','Rifle','g2404'],['Urso pardo','Grizzly Bear','Grizzlies','Rifle','g2403'],['Cobra','Snake','Margens e caminhos','Arco'],['Rã','Frog','Pântanos de Lemoyne','Arco']
]
const municao={Rifle:'Bala de espingarda, por exemplo Express, num disparo vital',Varmint:'Munição .22 da Varmint',Arco:'Flecha de caça miúda',Repetidora:'Bala normal de repetidora'}
const bolsas=[
 ['Tónicos','Melhora duas vezes os medicamentos',1,2],['Ingredientes','Doa cinco carcaças a Pearson',3,4],['Equipamento','Doa três objectos de valor',5,2],['Provisões','Melhora duas vezes a carroça de alimentos',6,7],['Materiais','Fabrica três itens na fogueira pequena',8,9],['Valores','Doa $50 à caixa',10,11],['Lenda do Este','Requer as seis primeiras bolsas',12,13]
]
const receitas=[
 ['Carne com hortelã','Núcleo dourado de saúde','Carne de caça grossa','Hortelã selvagem'],
 ['Carne com tomilho','Núcleo dourado de Dead Eye','Carne de caça grossa','Tomilho'],
 ['Carne com orégãos','Núcleo dourado de resistência','Carne de caça grossa','Orégãos'],
 ['Flecha melhorada','Mais potência para caça grossa','Flecha','Pena de voo'],
 ['Flecha de caça miúda','Para esquilos e cobras','Flecha','Pena de voo','Cartucho normal de caçadeira'],
 ['Óleo de cobra potente','Recupera e fortifica o Dead Eye','Tabaco indiano']
]
const trajetos = [
 ['30 minutos','Faz uma gravação manual','Vê os preços em Valentine','Compra um reanimador e regressa pela estrada'],
 ['1 hora','Faz a saída de caça com Hosea quando disponível','Escova e alimenta a montada','Guarda um conjunto quente na sela'],
 ['2 horas','Faz uma cobrança para Strauss','Deposita o dinheiro e consulta o livro','Estuda um veado e leva a pele a Pearson'],
 ['5 horas','Explora a margem do Dakota','Segue a primeira pista de ouro','Visita o receptador e compra as ferramentas de couro'],
 ['10 horas','Activa a pesca com Abigail','Conhece Jeremy Gill e visita Lagras','Prepara a bolsa de tónicos'],
 ['20 horas','Caça o veado macho lendário','Fabrica o amuleto no receptador','Conclui uma sequência de tesouro','Prepara as restantes bolsas de Pearson'],
 ['Honra elevada','Ajuda um viajante','Liberta três peixes','Faz as tarefas do acampamento'],
 ['Vida de caçador','Obtém a Varmint e uma espingarda','Separa três espécies para as bolsas','Entrega as peles antes de iniciar uma missão'],
 ['Exploração livre','Desliga a rota no radar','Segue os sinais até Strawberry','Regista um ponto de interesse'],
 ['Fortuna inicial','Fala com Máximo','Completa o tesouro de Jack Hall','Vende o ouro e reserva dinheiro para o acampamento'],
 ['Fora da lei','Guarda numa ranhura separada','Investiga o negócio clandestino de Valentine','Confirma o custo da recompensa nos correios'],
 ['Rumo aos 100%','Consulta a conclusão total no jogo','Activa um desafio de cada vez','Confirma os tipos de actividade em falta'],
 ['Viagem imersiva','Leva apenas provisões para um dia','Viaja sem destino marcado','Monta a fogueira antes do anoitecer']
]
