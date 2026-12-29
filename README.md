# Guia do Oeste · Red Dead Redemption 2

Webapp em português de Portugal para consultar durante o Modo História. Inclui 38 guias, 615 fichas ilustradas, 1 358 imagens locais, um atlas com 5 351 pontos e zonas, comparadores, listas e quatro PDF. É um projecto independente de fãs para uso pessoal e não comercial.

## Começar

No Windows, extrai o ZIP portátil completo e abre **index.html** no Edge, Brave ou Chrome. Mantém as subpastas juntas. O primeiro botão leva ao tutorial em Colter. A tecla / abre a pesquisa. Em «Progresso» tens as missões, as listas de actividades e o histórico.

Para uma aplicação instalável, serve os ficheiros a partir de HTTPS ou executa `npm start` no computador e abre http://127.0.0.1:4173. No Android, usa uma origem HTTPS acessível ao telemóvel, abre «Livros e acesso offline», confirma a disponibilidade dos ficheiros e escolhe «Instalar aplicação» no menu do navegador. Um repositório privado é um arquivo de código. Esta edição não activa alojamento público.

As preferências, os locais visitados, as notas, os favoritos e as listas ficam guardados no navegador. Antes de mudar de aparelho, pasta, endereço ou perfil, usa a roda dentada para exportar o JSON. A importação pede confirmação antes de substituir os dados. A aplicação não lê gravações do jogo.

## Explorar

Abre o Compêndio e escolhe uma das oito colecções. Pesquisa em português ou inglês. Dentro de uma ficha, amplia a fotografia, marca a descoberta ou segue para o mapa. Para ver as pistas protegidas usa «Mostrar pistas e desbloqueios» ou as preferências de spoilers. O comparador fica no fim das listas de armas e cavalos.

No atlas, pesquisa o nome do local ou selecciona uma camada. Amplia os grupos de pontos e consulta a indicação de direcção em cada ficha. Usa o marcador para guardar o local ou adiciona uma paragem à rota. A roda do rato amplia em redor do ponteiro. No telemóvel usa os botões de zoom. No teclado, foca o mapa e usa as setas, mais e menos.

## Biblioteca

- [Guia integral](livros/guia.pdf) com os textos desta edição, tabelas e listas
- [Leitura sem spoilers](livros/sem-spoilers.pdf) sem soluções nem lista de missões
- [Atlas](livros/atlas.pdf) com mapas numerados, regiões e quadrículas de fauna e flora
- [Listas para imprimir](livros/listas.pdf) com os objectivos da campanha

## Desenvolvimento

A aplicação usa HTML, CSS e JavaScript sem dependências remotas. Os scripts clássicos permitem abrir o guia directamente do disco. O Node.js só é necessário para desenvolver, gerar o livro e testar. Usa Node 22.16 ou superior e Edge ou Chrome. Define BROWSER_PATH se o navegador estiver noutro local.

```sh
npm ci
npm start
npm run book
node tools/audit.mjs
npm run build
npm test
```

O comando start fica activo até Ctrl+C. Executa os restantes comandos num segundo terminal. O build actualiza o manifesto de cache, o service worker, a aplicação em dist e os ZIP em entrega. O comando book usa o navegador para paginar os conteúdos. O auditor extrai o texto dos quatro PDF e compara cada secção dos artigos com os dados de origem. O teste inicia o seu próprio servidor efémero.

Edita os artigos em data/guia.js ou data/roteiros.js sem reutilizar identificadores. As fichas ilustradas estão em data/fichas.js e os destinos em data/atlas.js. Conserva os identificadores e a ordem dos destinos ao acrescentar locais. Os dados das ferramentas estão em data/catalogo.js, as listas em data/desafios.js e as legendas em data/imagens.js. Coloca as fotografias WebP em assets/fotos com o mesmo nome das chaves. Para reconstruir as fontes, ícones e texturas, usa `node tools/assets.mjs`. A gestão do perfil e pesquisa fica em js/estado.js.

## Versões

A branch main recebe as alterações concluídas. Para uma nova edição, selecciona as alterações com `git add` e executa `npm run release -- patch "Resumo da alteração"`. Também podes escolher minor ou major. O script gera os PDF, audita, compila, testa e só depois cria e envia o commit e a tag por push atómico. Um erro de teste deixa os ficheiros locais disponíveis para revisão.

O workflow [.github/workflows/versao.yml](.github/workflows/versao.yml) audita os PDF e publica os ZIP e os quatro livros numa GitHub Release em cada envio válido a main. Se a versão já pertencer a outro commit, acrescenta o número da execução à tag. Nenhuma tag é reescrita.

Consulta [o estado e as limitações](PROGRESSO.md) e [os créditos](CREDITOS.md).

## Guarda-roupa e dicas avançadas

Abre #roupas para pesquisar os 432 registos do Modo História por nome, categoria, receita ou origem. Os 73 acessórios do compêndio partilham o progresso com as respectivas fichas. As variantes de cor estão agrupadas. O inventário inclui peças de missão e de edições especiais. Não inclui o catálogo de Red Dead Online. Abre #dicas para consultar 26 dicas por tema e capítulo. Estas duas secções são interactivas e estão disponíveis na aplicação offline.

## Cores e variantes

Em #roupas/variantes há 267 fichas visuais, incluindo 67 especiais. O filtro de cor usa a aparência nas capturas. A iluminação pode alterar os tons. As fichas mostram amostras do catálogo, acessórios, peças fabricadas e combinações. A cobertura das paletas de loja e das recompensas especiais é parcial. O progresso desta vista é independente da colecção de modelos e acompanha a exportação do perfil.
