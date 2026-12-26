import{r as q,j as o,T as x,R as h}from"./index-7SHHXWMt.js";import{L as z}from"./ListaLonga-B3p3WmOA.js";const V=r=>r.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,""),a=(r,u,m,p,v="")=>({id:V(r+" "+u),grupo:r,nome:u,pagina:m,texto:p,tipo:v}),e="Condições",n="Ações",g="Manobras",d="Combate",c="Testes",t="Habilidades e efeitos",b="Descanso e medidas",s="Parceiros e NPCs",A=[e,n,g,d,c,t,b,s],C=[a(e,"Como funcionam as condições",394,"Condições com o mesmo efeito não se somam: vale só a mais severa. Desprevenido e vulnerável ao mesmo tempo dão –5 na Defesa, não –7. Salvo indicação em contrário, uma condição acaba no fim da cena. Algumas têm um tipo de efeito (medo, mental, movimento e outros), que diz como ela interage com imunidades e resistências."),a(e,"Abalado",394,"Sofre –2 em testes de perícia. Se ficar abalado de novo, fica apavorado.","Medo"),a(e,"Agarrado",394,"Fica desprevenido e imóvel, sofre –2 em testes de ataque e só pode atacar com armas leves. Ataques à distância contra um alvo envolvido em uma manobra agarrar têm 50% de chance de acertar o alvo errado.","Movimento"),a(e,"Alquebrado",394,"O custo em PM das habilidades do personagem aumenta +1.","Mental"),a(e,"Apavorado",394,"Sofre –5 em testes de perícia e não pode se aproximar voluntariamente da fonte do medo.","Medo"),a(e,"Atordoado",394,"Fica desprevenido e não pode fazer ações.","Mental"),a(e,"Caído",394,"Sofre –5 na Defesa contra ataques corpo a corpo e recebe +5 na Defesa contra ataques à distância (cumulativos com outras condições). Sofre –5 em ataques corpo a corpo, e o deslocamento cai para 1,5m."),a(e,"Cego",394,"Fica desprevenido e lento, não pode fazer testes de Percepção para observar e sofre –5 em testes de perícias baseadas em Força ou Destreza. Todos os alvos dos seus ataques recebem camuflagem total. Você conta como cego enquanto estiver em escuridão total, a não ser que algo permita perceber no escuro.","Sentidos"),a(e,"Confuso",394,`Age de modo aleatório. No início de cada turno, role 1d6.
1: move-se em uma direção definida por 1d8.
2 ou 3: não pode fazer ações e fica balbuciando.
4 ou 5: ataca a criatura mais próxima com a arma que estiver empunhando, ou a si mesmo se estiver sozinho (nesse caso, só role o dano).
6: a condição acaba e o personagem age normalmente.`,"Mental"),a(e,"Debilitado",394,"Sofre –5 em testes de Força, Destreza e Constituição e de perícias baseadas nesses atributos. Se ficar debilitado de novo, fica inconsciente."),a(e,"Desprevenido",394,"Sofre –5 na Defesa e em Reflexos. Você fica desprevenido contra inimigos que não consegue perceber."),a(e,"Doente",394,"Está sob o efeito de uma doença.","Metabolismo"),a(e,"Em Chamas",394,"No início de cada turno, sofre 1d6 de dano de fogo. Pode gastar uma ação padrão para apagar o fogo com as mãos. Entrar na água também apaga."),a(e,"Enfeitiçado",394,"Torna-se prestativo em relação à fonte da condição. Não fica sob controle dela, mas entende as palavras e ações dela do jeito mais favorável possível. A fonte recebe +10 em testes de Diplomacia com o personagem.","Mental"),a(e,"Enjoado",394,"Só pode fazer uma ação padrão ou uma de movimento por rodada, não as duas. Pode gastar a ação padrão em uma investida, mas avança no máximo o deslocamento, e não o dobro.","Metabolismo"),a(e,"Enredado",394,"Fica lento e vulnerável e sofre –2 em testes de ataque.","Movimento"),a(e,"Envenenado",394,"O efeito depende do veneno: pode ser perda de vida recorrente ou outra condição, como fraco ou enjoado. Perda de vida recorrente de venenos é cumulativa.","Veneno"),a(e,"Esmorecido",394,"Sofre –5 em testes de Inteligência, Sabedoria e Carisma e de perícias baseadas nesses atributos.","Mental"),a(e,"Exausto",394,"Fica debilitado, lento e vulnerável. Se ficar exausto de novo, fica inconsciente.","Cansaço"),a(e,"Fascinado",394,"Tem a atenção presa em alguma coisa: sofre –5 em Percepção e não pode fazer ações, só observar o que o fascinou. A condição acaba com qualquer ação hostil contra o personagem ou se aquilo que o fascinou sair de vista. Sacudir uma criatura fascinada para tirá-la do transe gasta uma ação padrão.","Mental"),a(e,"Fatigado",395,"Fica fraco e vulnerável. Se ficar fatigado de novo, fica exausto.","Cansaço"),a(e,"Fraco",395,"Sofre –2 em testes de Força, Destreza e Constituição e de perícias baseadas nesses atributos. Se ficar fraco de novo, fica debilitado."),a(e,"Frustrado",395,"Sofre –2 em testes de Inteligência, Sabedoria e Carisma e de perícias baseadas nesses atributos. Se ficar frustrado de novo, fica esmorecido.","Mental"),a(e,"Imóvel",395,"Todas as formas de deslocamento do personagem caem para 0m.","Movimento"),a(e,"Inconsciente",395,"Fica indefeso e não pode fazer ações, nem reações. Ainda faz os testes que se fazem naturalmente inconsciente, como o de Constituição para estabilizar um sangramento. Sacudir uma criatura para acordá-la gasta uma ação padrão."),a(e,"Indefeso",395,"Fica desprevenido, mas com –10 na Defesa, falha automaticamente em testes de Reflexos e pode sofrer golpes de misericórdia."),a(e,"Lento",395,"Todas as formas de deslocamento caem à metade (arredondando para baixo, para o primeiro incremento de 1,5m), e o personagem não pode correr nem fazer investidas.","Movimento"),a(e,"Ofuscado",395,"Sofre –2 em testes de ataque e de Percepção.","Sentidos"),a(e,"Paralisado",395,"Fica imóvel e indefeso e só pode fazer ações puramente mentais.","Movimento"),a(e,"Pasmo",395,"Não pode fazer ações.","Mental"),a(e,"Petrificado",395,"Fica inconsciente e recebe redução de dano 8.","Metamorfose"),a(e,"Sangrando",395,"No início do seu turno, faz um teste de Constituição (CD 15). Se falhar, perde 1d6 PV e continua sangrando. Se passar, a condição acaba.","Metabolismo"),a(e,"Sobrecarregado",395,"Sofre penalidade de armadura –5, e o deslocamento cai 3m.","Movimento"),a(e,"Surdo",395,"Não pode fazer testes de Percepção para ouvir e sofre –5 em testes de Iniciativa. Além disso, conta como em condição ruim para lançar magias.","Sentidos"),a(e,"Surpreendido",395,"Fica desprevenido e não pode fazer ações."),a(e,"Vulnerável",395,"Sofre –2 na Defesa."),a(n,"O que cabe em um turno",233,`Uma rodada dura cerca de seis segundos, e nela cada personagem tem o seu turno. No turno você pode fazer:
Uma ação padrão e uma ação de movimento, em qualquer ordem.
Ou duas ações de movimento (trocando a padrão por outra de movimento; o inverso não vale).
Ou uma ação completa, abrindo mão das duas.
Além disso, quantas ações livres e reações quiser.
Efeitos que duram um número de rodadas acabam logo antes do mesmo resultado de Iniciativa em que começaram.`),a(n,"Tipos de ação",233,`Ação padrão: executa uma tarefa. Atacar e lançar uma magia são as mais comuns.
Ação de movimento: um movimento físico. O uso mais comum é percorrer o seu deslocamento; levantar-se, sacar uma arma, pegar um item na mochila, abrir uma porta e montar também contam.
Ação completa: toma todo o tempo e esforço da rodada. Você abre mão da padrão e da de movimento, mas normalmente ainda faz ações extras, livres e reações.
Ação livre: quase não toma tempo, mas só pode ser feita no seu turno. O mestre pode decidir que algo é complicado demais para ser livre.
Reação: resposta automática a outra coisa, que pode acontecer fora do seu turno e em qualquer quantidade. Você reage mesmo sem poder fazer ações, como quando está atordoado. Um teste de Reflexos para escapar de uma explosão é uma reação.`),a(n,"Agredir (padrão)",233,`Você faz um ataque com uma arma corpo a corpo ou à distância.
Corpo a corpo: ataca qualquer inimigo no seu alcance natural (1,5m para criaturas Pequenas e Médias, ou um inimigo adjacente no mapa). Personagens maiores e certas armas alcançam mais longe. O ataque pode ser trocado por uma manobra de combate.
À distância: ataca qualquer inimigo que você veja e que esteja no alcance da arma, ou até o dobro do alcance com –5 no teste.
Atirando em combate corpo a corpo: um ataque à distância contra uma criatura que esteja no alcance natural de qualquer inimigo dela (você incluído) sofre –5 no teste de ataque.`),a(n,"Atropelar (padrão)",233,"Durante um movimento, você usa uma ação padrão para avançar pelo espaço ocupado por uma criatura (é uma exceção à regra de não fazer ação padrão no meio do movimento). A criatura pode dar passagem, e então você passa sem teste, ou resistir. Se resistir, façam um teste de manobra oposto: vencendo, você a deixa caída e segue em frente; perdendo, ela fica de pé e o seu avanço para ali. Durante uma investida, atropelar é ação livre."),a(n,"Fintar (padrão)",234,"Faça um teste de Enganação oposto ao teste de Reflexos de uma criatura em alcance curto. Se vencer, ela fica desprevenida contra o seu próximo ataque, mas só até o fim do seu próximo turno."),a(n,"Lançar uma magia",234,"A maioria das magias pede uma ação padrão. Magias com execução maior que uma ação completa consomem uma ação completa a cada rodada."),a(n,"Preparar (padrão)",234,"Você prepara uma ação padrão, de movimento ou livre para fazer mais tarde, depois do seu turno e antes do seu turno na rodada seguinte. Diga qual é a ação e em que circunstância ela acontece (disparar a besta na primeira criatura que passar pela porta). A qualquer momento antes do seu próximo turno, você faz a ação preparada como reação a essa circunstância. Se o seu próximo turno chegar sem que ela tenha acontecido, a ação se perde, mas pode ser preparada de novo. Pelo resto do combate, a sua Iniciativa fica logo acima do ponto em que você fez a ação preparada."),a(n,"Usar habilidade ou item (padrão)",234,"Algumas habilidades e alguns itens, como poções, pedem uma ação padrão para serem usados."),a(n,"Levantar-se (movimento)",234,"Levantar do chão, de uma cama ou de uma cadeira gasta uma ação de movimento."),a(n,"Manipular item (movimento)",234,"Pegar um objeto na mochila, abrir ou fechar uma porta e atirar uma corda para alguém são ações de movimento."),a(n,"Mirar (movimento)",234,"Você mira em um alvo que consiga ver, dentro do alcance da sua arma. Isso anula a penalidade de –5 em testes de Pontaria feitos neste turno contra esse alvo quando ele está em combate corpo a corpo."),a(n,"Movimentar-se (movimento)",234,"Você percorre uma distância igual ao seu deslocamento (em geral 9m para raças de tamanho Médio). Nadar, escalar e cavalgar também usam esta ação."),a(n,"Sacar ou guardar item (movimento)",234,"Sacar ou guardar um item gasta uma ação de movimento. Quem pode usar mais de uma arma, como quem tem Ambidestria, saca todas de uma vez."),a(n,"Corrida (completa)",235,"Você corre mais rápido que o seu deslocamento normal. A regra está na perícia Atletismo."),a(n,"Golpe de misericórdia (completa)",235,"Você desfere um golpe letal em um oponente adjacente e indefeso. É um acerto crítico automático. Além do dano, a vítima tem chance de morrer na hora: 25% (1 em 1d4) para personagens e NPCs importantes, 75% (1 a 3 em 1d4) para NPCs secundários."),a(n,"Investida (completa)",235,"Você avança até o dobro do seu deslocamento (no mínimo 3m) em linha reta e, no fim do movimento, faz um ataque corpo a corpo. Recebe +2 no teste de ataque, mas sofre –2 na Defesa até o seu próximo turno. Não dá para fazer investida em terreno difícil. Durante a investida, você pode atropelar como ação livre, mas não pode atropelar e atacar o mesmo alvo."),a(n,"Atrasar (livre)",235,`Você escolhe agir mais tarde na ordem de Iniciativa, o que equivale a reduzir a sua Iniciativa pelo resto do combate. Pode dizer o novo valor ou só esperar e agir quando quiser, fixando ali a nova Iniciativa.
Limite: dá para atrasar até –10 menos o seu valor de Iniciativa. Com Iniciativa +3, você pode esperar até a contagem chegar a –13; nesse ponto, age ou perde o turno.
Vários atrasos: entre personagens que estão atrasando, quem tem o maior valor de Iniciativa (ou a maior Destreza, no empate) leva vantagem. Se dois quiserem agir na mesma contagem, o de maior valor age primeiro; se ambos quiserem agir depois do outro, o de maior valor tem o direito de agir depois.`),a(n,"Falar (livre)",236,"Em geral, falar é ação livre. Lançar magias e usar habilidades de classe que dependam da voz não são. O mestre pode limitar o quanto se fala em uma rodada; vinte palavras são o limite padrão."),a(n,"Jogar-se no chão (livre)",236,"Você fica caído, com os benefícios e as penalidades normais da condição, e em geral não sofre dano por isso."),a(n,"Largar um item (livre)",236,"Deixar cair um item que você segura é ação livre. Largar ou jogar um item para acertar algo é ação padrão. Largar ou jogar para outra pessoa pegar é ação de movimento."),a(g,"Como funcionam as manobras",234,"Uma manobra é um ataque corpo a corpo que faz algo diferente de causar dano. Não existe manobra com ataque à distância. Faça um teste de manobra (um teste de ataque corpo a corpo) oposto ao da criatura, que usa o valor de Luta dela mesmo que esteja com uma arma de ataque à distância. No empate, vence quem tem o maior bônus; se os bônus forem iguais, repitam o teste. Em geral, qualquer arma corpo a corpo serve para manobras. Tamanho conta: criaturas menores sofrem penalidade em manobras, e as maiores recebem bônus."),a(g,"Agarrar",234,`Você segura a criatura. Ela fica desprevenida e imóvel, sofre –2 em testes de ataque e só pode atacar com armas leves. Para se soltar, ela gasta uma ação padrão e vence um teste de manobra oposto.
Você só agarra com um ataque desarmado ou uma arma natural, e essa mão ou arma fica ocupada enquanto durar.
Agarrando, você se move com metade do deslocamento, mas arrasta a criatura. Soltá-la é ação livre.
Você pode atacar a criatura agarrada com a mão livre. Também pode trocar um ataque por um teste de agarrar contra ela: se vencer, causa dano de impacto igual ao de um ataque desarmado ou da arma natural.
Um ataque à distância contra um alvo envolvido em agarrar tem 50% de chance de mirar no alvo errado.`),a(g,"Derrubar",234,"O alvo fica caído; em geral a queda não causa dano. Vencendo o teste oposto por 5 ou mais, você também o empurra um quadrado na direção que quiser. Se isso o jogar além de um parapeito ou precipício, ele pode fazer um teste de Reflexos (CD 20) para se agarrar na beirada."),a(g,"Desarmar",234,"Você derruba um item que a criatura segura. Em geral o item cai no mesmo lugar em que o alvo está. Vencendo o teste oposto por 5 ou mais, você também empurra o item um quadrado na direção que quiser."),a(g,"Empurrar",234,"Você empurra a criatura 1,5m, e mais 1,5m para cada 5 pontos de diferença entre os testes. Pode gastar uma ação de movimento para avançar junto com ela, até o limite do seu deslocamento."),a(g,"Quebrar",234,"Você atinge um item que a criatura segura. O item usa as estatísticas de objetos (veja Quebrando objetos, em Combate)."),a(d,"Passo a passo do combate",231,`Passo 1: cada personagem faz um teste de Iniciativa. O mestre faz um só teste para os inimigos (se eles têm valores diferentes, usa o menor).
Passo 2: o mestre diz quem percebeu os inimigos. Quem não percebeu começa surpreendido: fica desprevenido e não age na primeira rodada.
Passo 3: todos têm o seu turno, na ordem da Iniciativa, menos os surpreendidos.
Passo 4: quando todos tiverem agido, a rodada acaba e começa outra, na mesma ordem. Os que estavam surpreendidos agora agem.`),a(d,"Iniciativa e surpresa",231,`A ordem definida pelo teste de Iniciativa vale o combate inteiro. No empate, age primeiro quem tem o maior valor na perícia; se continuar empatado, os dois rolam de novo entre si.
Quem entra na batalha depois faz o teste e age quando o turno chegar, na rodada seguinte.
Surpresa: se você não percebeu os inimigos, está surpreendido; se só você percebeu, eles é que estão. Em geral o mestre pede Percepção contra uma CD ou contra a Furtividade dos inimigos.
Quem nunca fica surpreendido (Esquiva Sobrenatural, por exemplo) rola Iniciativa e age mesmo falhando na Percepção.`),a(d,"Teste de ataque e dano",230,`O teste de ataque é um teste de perícia: Luta para corpo a corpo, Pontaria para ataque à distância. A dificuldade é a Defesa do alvo; igualando ou superando, você acerta e causa dano.
Dano com arma corpo a corpo ou de arremesso = dano da arma + Força do atacante.
Dano com arma de disparo = dano da arma.
Com Força 3 e uma espada longa, o dano é 1d8+3.`),a(d,"Tipos de dano",230,`O tipo não muda nada sozinho: ele diz como o dano interage com reduções, imunidades e vulnerabilidades.
Ácido: certos monstros, perigos e itens alquímicos. Ligado ao elemento terra.
Corte: espadas, machados, garras.
Eletricidade: algumas magias e relâmpagos. Ligada ao elemento ar.
Essência: energia mágica pura.
Fogo: calor e chamas, naturais ou mágicas.
Frio: algumas magias e clima severo. Ligado ao elemento água.
Impacto: clavas, maças, ondas de choque, explosões, ataques sônicos e quedas.
Luz: magias e efeitos de divindades bondosas.
Perfuração: lanças e mordidas.
Psíquico: ataques mentais.
Trevas: necromancia e divindades malignas.`),a(d,"Acerto crítico",230,"Cada arma tem uma margem de ameaça (18, 19 ou 20; sem indicação, 20) e um multiplicador (x2, x3 ou x4; sem indicação, x2). Você faz um acerto crítico quando acerta o ataque tirando no dado um valor igual ou maior que a margem de ameaça. Nesse caso, multiplica os dados de dano do ataque, incluindo aumentos por passos, pelo multiplicador da arma. Bônus numéricos e dados extras (como os do Ataque Furtivo) não são multiplicados. Criatura imune a acertos críticos sofre o dano de um ataque normal."),a(d,"Ferimentos e morte",236,`O dano reduz os PV, mas não atrapalha as suas ações enquanto você tiver 1 PV ou mais.
Com 0 PV ou menos, você cai inconsciente e fica sangrando: no início de cada turno, teste de Constituição (CD 15). Passando, estabiliza e para de testar (a menos que perca mais PV). Falhando, perde 1d6 PV e testa de novo na rodada seguinte.
Um personagem sangrando pode ser estabilizado com um teste de Cura (CD 15) ou com qualquer efeito que cure pelo menos 1 PV.
Se os PV voltarem a um valor positivo, o personagem recobra a consciência e age normalmente.
Morte: você morre ao chegar a –10 PV ou a um valor negativo igual à metade dos seus PV totais, o que for mais baixo. Com 12 PV totais, morre com –10; com 30 PV totais, só com –15.`),a(d,"Dano não letal",236,"Dano não letal conta para definir quando você cai inconsciente, mas não para sangrar nem morrer. Curas recuperam primeiro os PV perdidos por dano não letal. Quase todo dano é letal. Você pode usar uma arma para causar dano não letal com –5 no teste de ataque. Ataques desarmados e certas armas causam dano não letal; para causar dano letal com eles, a penalidade é a mesma, –5."),a(d,"Movimentação",238,`Deslocamento: quantos metros você percorre com uma ação de movimento. O padrão é 9m.
Espaço ocupado: você atravessa o espaço de um aliado. O de um inimigo, só se ele estiver caído ou indefeso, se for pelo menos três categorias de tamanho maior ou menor que você, ou usando Acrobacia ou a ação atropelar. Espaço de inimigo conta como terreno difícil.
Carga: sobrecarregado, o deslocamento cai 3m.
Diagonais: no mapa, andar na diagonal custa o dobro (1 quadrado conta como 2).
Subir ou mergulhar: voando ou nadando, subir custa o dobro (o triplo em diagonal) e descer custa metade (o normal em diagonal).
Terreno difícil: mover-se custa o dobro, ou seja, você anda metade do deslocamento.
Mapa de batalha (regra variante): cada quadrado vale 1,5m, então 9m são 6 quadrados.`),a(d,"Camuflagem",238,`Camuflagem leve: algo dificulta a visão dos inimigos (escuridão leve, neblina, folhagem). Ataques contra você têm 20% de chance de falha: o atacante rola 1d10 junto com o d20 e, com 1 ou 2, o ataque erra, seja qual for o resultado do teste.
Camuflagem total: algo impede a visão dos inimigos, como escuridão total. A chance de falha é 50% (1 a 5 no d10).
Chance de falha nunca passa de 75% somando efeitos.`),a(d,"Cobertura",239,`Cobertura leve: você está atrás de algo que bloqueia o ataque, como uma árvore, uma muralha, a lateral de uma carroça ou uma criatura maior. Dá +5 na Defesa.
No mapa: atacante e alvo escolhem um canto do próprio quadrado e traçam uma linha reta entre os dois. Se ela for interrompida por obstáculo ou criatura, há cobertura leve. Linha que só corre ao longo do obstáculo ou toca a ponta dele não dá cobertura.
Cobertura total: os inimigos não conseguem alcançar você, como atrás de uma parede. Você não pode ser atacado.`),a(d,"Flanquear",239,"Quando você luta corpo a corpo contra um oponente e um aliado faz o mesmo do lado oposto, com o inimigo entre os dois, vocês o flanqueiam: ambos recebem +2 nos testes de ataque contra ele. Não se flanqueia à distância nem com ataques desarmados, a não ser que você tenha Briga ou Estilo Desarmado."),a(d,"Situações especiais (tabela)",239,`Quando o atacante está:
Caído: –5 no ataque, só em corpo a corpo.
Cego: 50% de chance de falha.
Em posição elevada: +2 no ataque.
Flanqueando o alvo: +2 no ataque, só em corpo a corpo.
Invisível: o alvo sofre –5 na Defesa.
Ofuscado: –2 no ataque.
Quando o alvo está:
Caído: –5 na Defesa contra corpo a corpo e +5 contra ataques à distância.
Cego: –5 na Defesa.
Desprevenido: –5 na Defesa.
Sob camuflagem leve: 20% de chance de falha.
Sob camuflagem total: 50% de chance de falha.
Sob cobertura leve: +5 na Defesa.
Sob cobertura total: não pode ser atacado.`),a(d,"Quebrando objetos",239,`Quebrar um objeto é parecido com atacar uma criatura. Objeto solto: ataque contra a Defesa dele, definida pelo tamanho (+5 se estiver em movimento). Objeto segurado por uma criatura: manobra quebrar. Acertando, você causa dano normal, mas o objeto costuma ter redução de dano conforme o material. Com 0 PV ou menos, ele é destruído.
Objetos gerais (tamanho, Defesa, RD, PV):
Pergaminho: Minúsculo, Defesa 15, RD 0, 1 PV.
Corda: Minúsculo, Defesa 15, RD 0, 2 PV.
Corrente: Minúsculo, Defesa 15, RD 10, 2 PV.
Cadeira: Pequeno, Defesa 12, RD 5, 5 PV.
Barril: Médio, Defesa 10, RD 5, 10 PV.
Porta de madeira: Grande, Defesa 8, RD 5, 20 PV.
Porta de pedra: Grande, Defesa 8, RD 8, 100 PV.
Porta de ferro: Grande, Defesa 8, RD 10, 100 PV.
Carroça: Grande, Defesa 8, RD 5, 50 PV.
Casebre: Enorme, Defesa 5, RD 5, 100 PV.
Celeiro: Colossal, Defesa 0, RD 5, 200 PV.
Armas, armaduras e escudos (RD, PV):
Arma leve de madeira (machadinha): RD 5, 2 PV.
Arma de uma mão de madeira (clava): RD 5, 5 PV.
Arma de duas mãos de madeira (bordão): RD 5, 10 PV.
Arma leve de metal (adaga): RD 10, 2 PV.
Arma de uma mão de metal (espada longa): RD 10, 5 PV.
Arma de duas mãos de metal (montante): RD 10, 10 PV.
Escudo leve: RD 5, 10 PV.
Escudo pesado: RD 10, 20 PV.
Armadura leve: RD 5, 20 PV.
Armadura pesada: RD 10, 40 PV.
Esses PV são de itens comuns: metade para itens reduzidos, o dobro para aumentados e cinco vezes para gigantes.`),a(c,"Como se faz um teste",220,`Um teste é 1d20 + um modificador, e você passa se o resultado igualar ou superar a CD.
Teste de atributo = 1d20 + atributo. Serve para tarefas básicas sem perícia: erguer um objeto pesado (Força), amarrar cordas (Destreza), estabilizar sangramento (Constituição), resolver um enigma (Inteligência), decidir se algo é prudente (Sabedoria), causar boa impressão (Carisma).
Teste de perícia = 1d20 + valor da perícia.
Teste comum: contra o ambiente, com CD definida pelo mestre.
Teste oposto: entre personagens; vence o maior resultado. No empate, vence quem tem o maior valor; se forem iguais, rolem de novo.
Um teste pode ser as duas coisas: todos testam contra uma CD e, entre os que passam, o maior resultado chega primeiro.`),a(c,"Dificuldades (tabela)",220,`Fácil, CD 5: subir uma encosta íngreme (Atletismo). Em geral o mestre nem pede o teste.
Média, CD 10: ouvir um guarda se aproximando (Percepção).
Difícil, CD 15: estancar um sangramento (Cura).
Desafiadora, CD 20: nadar contra uma correnteza (Atletismo).
Formidável, CD 25: sabotar uma armadilha complexa (Ladinagem).
Heroica, CD 30: decifrar um pergaminho antigo em idioma morto (Conhecimento).
Quase impossível, CD 40: fabricar um item com quatro melhorias (Ofício).`),a(c,"20 natural e 1 natural",221,"Em qualquer teste, 20 no dado é sempre sucesso e 1 no dado é sempre falha, seja qual for o valor a alcançar."),a(c,"Condições favoráveis e desfavoráveis",221,"O mestre pode dar um bônus de +2 ou mais quando a situação ajuda (procurar um livro em uma biblioteca bem organizada) ou impor uma penalidade de –2 ou mais quando atrapalha (procurar um frasco em um laboratório bagunçado)."),a(c,"Novas tentativas",221,"Em geral, dá para tentar de novo depois de uma falha, quantas vezes quiser. Mas alguns testes cobram pela falha: ao escalar uma encosta com Atletismo, falhar por 5 ou mais significa cair."),a(c,"Ferramentas",221,"Algumas perícias pedem ferramentas, e a descrição da perícia avisa. Sem o item, você ainda pode usar a perícia, com –5 no teste."),a(c,"Ajudar",221,"Um personagem é o líder (em geral o de maior bônus) e faz o teste normal. Cada ajudante faz um teste contra CD 10, com a mesma perícia ou outra que faça sentido. Cada ajuda bem-sucedida dá ao líder +1, e mais +1 para cada 10 pontos acima da CD (+2 com resultado 20, +3 com 30). O mestre limita a ajuda conforme a tarefa: ninguém ajuda um colega a ser mais silencioso, e só cabe certo número de pessoas em volta de uma fechadura."),a(c,"Escolher 0, 10 ou 20",222,`Escolher 0: se o seu bônus total já iguala ou supera a CD, você passa sem rolar. Em testes com graus de sucesso, obtém o mínimo; pode rolar para tentar mais, arriscando falhar com 1 natural.
Escolher 10: sem pressão, você pode considerar que tirou 10 no dado.
Escolher 20: sem pressão e sem consequência por falhar, você pode considerar que tirou 20. Leva vinte vezes o tempo normal (ou, para simplificar, a cena inteira).`),a(c,"Testes estendidos",222,`Para tarefas longas e complexas, o grupo precisa acumular um número de sucessos antes de três falhas; a terceira falha é a falha total.
Complexidade baixa: 3 sucessos (escalar um paredão).
Complexidade média: 5 sucessos (atravessar um pântano).
Complexidade alta: 7 sucessos (compreender um ritual antigo).
Pode envolver mais de uma perícia: um sucesso em Atletismo para o muro e dois em Furtividade para as sentinelas, por exemplo.
Aberto: o mestre deixa cada jogador escolher a perícia e explicar como a usa; nesse caso, cada teste tem de usar uma perícia diferente.
Em grupo: resolve-se por rodadas, cada jogador testa uma vez e somam-se sucessos e falhas de todos.
Ajuda: vale a regra normal, mas a perícia usada para ajudar não pode voltar a ser usada no mesmo teste estendido.
Mais difícil: a CD pode subir +2 a cada teste, e cada falha pode trazer uma penalidade (–2 cumulativo nos testes seguintes, ou dano, como 3d6 por falha em uma escalada).
Interrupção: em geral não há problema, mas o mestre pode contá-la como uma falha ou como falha total.`),a(t,"Usando habilidades",224,`Habilidades são passivas (sempre funcionam) ou ativadas (precisam ser usadas, com uma ação e, em geral, PM).
Ação: é a que a descrição indicar. Se não indicar nada, é ação livre.
Habilidade engatilhada: ativada por outro evento (como fazer um ataque), é usada como reação e só uma vez por ocorrência do evento. Frenesi, por exemplo, só uma vez por ação agredir.
Custo em PM: você gasta os PM mesmo que a habilidade falhe (errar um Ataque Especial ainda custa).
Custo variável: o máximo de PM por uso é o seu nível na classe que dá a habilidade; para habilidades de raça, origem, outras fontes e poderes gerais, é o seu nível de personagem. O custo mínimo sempre pode ser usado.
Encerrar uma habilidade sua é ação livre.`),a(t,"Custos especiais",224,`Componente material: os ingredientes têm de estar na mão e são consumidos no uso, mesmo que a habilidade falhe.
Penalidade de PM: os seus PM máximos ficam reduzidos enquanto a habilidade estiver ativa; você só recupera esses PM quando a duração acabar.
Sacrifício de PM: você perde permanentemente a quantidade indicada de PM.`),a(t,"Alcance",224,`É a distância máxima, a partir do personagem, de onde o efeito pode se originar. Se parte da área passar do alcance, ela é afetada normalmente.
Pessoal: afeta só o personagem e o que ele carrega, ou é uma área que começa nele.
Toque: é preciso tocar o alvo no alcance natural; o toque faz parte da ação, sem teste.
Curto: até 9m (6 quadrados).
Médio: até 30m (20 quadrados).
Longo: até 90m (60 quadrados).
Ilimitado: qualquer lugar no mesmo mundo; em geral é preciso conhecer o ponto de origem ou já ter estado lá.`),a(t,"Alvos e áreas",224,`Linha de efeito: um caminho direto e sem obstrução até o alvo ou o ponto de origem. Qualquer barreira sólida, visível ou não, a anula.
Alvo: você precisa perceber o alvo. Usada no tipo errado de alvo, a habilidade falha.
Área: você escolhe um ponto no alcance que consiga perceber, e tudo na área é afetado, você inclusive. Em habilidades de alcance pessoal, você é a origem e não é afetado, salvo indicação. Para afetar uma área que não percebe, o mestre pode pedir Percepção (Misticismo, para magias) contra CD 20 + o custo em PM.
Cilindro: nasce na interseção de quatro quadrados, com a largura e a altura indicadas.
Cone: nasce adjacente a você e alarga com a distância.
Esfera: nasce na interseção de quatro quadrados e se estende até o raio.
Linha: nasce adjacente a você e segue reta até o fim do alcance, com 1,5m de largura salvo indicação.
Quadrado: afeta o piso; o cubo afeta também a altura.
Criação: o que é criado ou invocado surge em um lugar do alcance para o qual você tenha linha de efeito e que perceba; depois pode sair da linha de efeito.
Redirecionar: quando a habilidade permite mudar o alvo ou a área depois de usada, isso é uma ação padrão.`),a(t,"Duração",227,`Instantânea: o efeito acaba na hora, mas as consequências ficam (o ferimento curado continua curado).
Cena: dura até aquele momento da história acabar, sejam rodadas, minutos, horas ou dias.
Sustentada: você gasta 1 PM como ação livre no início de cada turno seu para manter. Dá para manter várias habilidades sustentadas, pagando cada uma, mas só uma magia sustentada por vez.
Definida: em rodadas, horas, dias ou outra unidade.
Permanente: fica ativa para sempre, mas pode ser encerrada de outras formas.
Áreas: o efeito fica na área pela duração; quem entra é afetado e deixa de ser ao sair.
Descarregar: o efeito fica dormente até um evento acontecer, ou acaba sem efeito quando a duração termina.
Morte: a morte do personagem não encerra as habilidades dele, só as sustentadas.`),a(t,"Testes de resistência",227,`CD de qualquer efeito gerado por um personagem = 10 + metade do nível dele + o atributo indicado (em magias, o atributo-chave). Uma nobre de 10º nível com Carisma 4 tem CD 19 em Presença Aristocrática.
Evita: quem passa não sofre o efeito.
Parcial: quem passa sofre um efeito menor.
Reduz à metade: quem passa sofre metade.
Desacredita (ilusões): quem interage com a ilusão, examinando de perto ou tocando, tem direito a um teste para perceber que não é real. A ilusão continua existindo; quem percebeu pode avisar os aliados como ação livre, e eles ganham o teste.
Objetos: itens carregados não sofrem dano de habilidades, salvo indicação; objetos soltos sofrem. Itens mundanos soltos falham automaticamente em testes de resistência; os carregados usam o bônus do portador; itens mágicos sempre testam, com o próprio bônus ou o do portador, o que for maior.
Perícia para resistir: quando a habilidade pede um teste de perícia, a dificuldade é a mesma CD.`),a(t,"Acumulando efeitos",226,`As fontes de efeito são habilidades, perícias, itens, magias, parceiros e o ambiente.
Habilidades e perícias: somam entre si, menos quando vêm da mesma habilidade ou perícia. Magias não entram aqui.
Itens, magias, parceiros e ambiente: somam com outras fontes, mas não entre si. Um item e uma magia que dão +1 em Fortitude somam +2; dois itens, ou duas magias, não.
Armaduras: bônus na Defesa e penalidade de armadura de armadura e escudo somam com os de mais um item à sua escolha.
Atributos: o mesmo atributo não entra duas vezes na mesma característica (um clérigo e druida não soma a Sabedoria duas vezes nos PM). Exceção: dá para somar um atributo a uma perícia que já o usa como atributo-chave, uma vez só.
Chance de falha: nunca passa de 75%.
Redução de custo: reduções de PM não somam, e nenhuma habilidade fica abaixo de 1 PM.`),a(t,"Efeitos em testes e limites de nível",226,`Bônus em teste ou mudança de dificuldade: tem de ser usado antes de rolar o dado (Orgulho, do nobre).
Rolar de novo: tem de ser usado antes de o mestre dizer se você passou, e vale o segundo resultado, mesmo que seja pior (Mestre em Arma, do guerreiro).
Limitado pelo nível: em habilidades de classe, é o nível naquela classe; nos outros casos, o nível de personagem. Um bucaneiro de 2º nível com Carisma 3 soma só +2 na Defesa com Insolência.`),a(t,"Arredondar, ordem e multiplicações",226,`Arredondar: toda divisão arredonda para baixo, salvo indicação (metade de 7 é 3).
Ordem: primeiro o resultado do teste de resistência, depois multiplicações e divisões, por último somas e subtrações. Exemplo: Bola de Fogo de 26 de dano em um guerreiro com redução de fogo 10. Passando em Reflexos, 13; usando Durão, 6; tirando a RD 10, não sofre dano. Sem passar e sem Durão, sofre 16.
Multiplicações: vários multiplicadores viram um só, e cada um além do primeiro soma o próprio valor menos 1. Dois efeitos de x2 dão x3, não x4.`),a(t,"Tipos de efeito",228,`O tipo diz como o efeito interage com imunidades e resistências.
Arcano: das energias místicas de Arton; sempre mágico.
Atordoamento: afeta a capacidade de agir.
Cansaço: reduz as capacidades físicas. Construtos e mortos-vivos são imunes.
Climático: das forças da natureza.
Cura: recupera PV.
Dano: reduz PV, dividido em tipos de dano.
Divino: da energia de um deus; sempre mágico.
Luz: dano e cura de luz, iluminação e energia positiva.
Mágico: magias, itens mágicos e habilidades marcadas como mágicas.
Medo: criaturas de Inteligência nula são imunes.
Mental: afeta a mente; criaturas de Inteligência nula são imunes.
Metabolismo: doenças, sangramento, fome. Construtos e mortos-vivos são imunes.
Metamorfose: altera a forma ou a composição do corpo; inclui petrificação.
Movimento: afeta ou tira a capacidade de se mover.
Perda de vida: reduz PV sem ser afetada por redução de dano.
Sentidos: afeta os sentidos físicos, como cegar ou ensurdecer.
Trevas: necromancia, escuridão e energia negativa.
Veneno: construtos e mortos-vivos são imunes.`),a(t,"Habilidades gerais de criaturas",228,`Agarrar aprimorado: ao acertar com a arma natural indicada, a criatura faz a manobra agarrar com ela como ação livre; enquanto agarra, não ataca com essa arma.
Cura acelerada: no início do turno, recupera PV iguais ao valor. Com um tipo depois da barra (10/ácido), não recupera dano desse tipo. Não cura perda de PV, só dano.
Deslocamento de escalada: anda por superfícies verticais e de cabeça para baixo; cai se perder o deslocamento ou a capacidade de fazer ações físicas.
Deslocamento de escavação: move-se sob terra e areia, não por rocha sólida, e o terreno se fecha atrás.
Deslocamento de natação: nada sem testes de Atletismo (salvo situações como correnteza forte), respira na água e não sofre as penalidades de estar submersa.
Deslocamento de voo: pode parar no ar e se mover e atacar como criatura terrestre. Se perder o voo ou a capacidade de agir, cai 150m por rodada; derrubada, cai 1d6 x 1,5m antes de recuperar o voo.
Faro: contra inimigos em alcance curto que não percebe, não fica desprevenida, e a camuflagem total deles só causa 20% de chance de falha.
Fortificação: tem uma chance de ignorar o dano adicional de críticos e de ataques furtivos.
Imunidade: não sofre consequência direta daquilo a que é imune, mas pode ser afetada indiretamente. Imunidade a críticos os transforma em acertos normais.
Incorpóreo: só é afetada por armas e efeitos mágicos ou por criaturas incorpóreas; atravessa objetos sólidos, não os manipula e tem Força nula.
Percepção às cegas: percebe por outros sentidos, em alcance curto; escuridão e invisibilidade não a afetam.
Redução de dano (RD): ignora parte do dano. RD 5 contra 8 de dano deixa passar 3. Pode valer só para certos tipos; tipos depois da barra (RD 10/mágico) não são reduzidos.
Resistência a um efeito: bônus em testes de resistência contra efeitos daquele tipo.
Visão na penumbra: enxerga em escuridão leve não mágica em alcance curto e ignora a camuflagem leve dela.
Visão no escuro: enxerga em escuridão total não mágica em alcance curto e ignora a camuflagem total dela.
Vulnerabilidade a dano: sofre 50% a mais de dano daquele tipo (15 vira 22).`),a(b,"Recuperando PV e PM",106,`Com uma noite de descanso (pelo menos oito horas de sono), você recupera PV e PM conforme o nível e a condição de descanso.
Ruim: metade do nível. Dormir ao relento, sem saco de dormir nem acampamento.
Normal: igual ao nível. Uma estalagem comum.
Confortável: o dobro do nível.
Luxuosa: o triplo do nível.
Você nunca recupera além do seu máximo.`),a(b,"Pontos temporários",106,"PV e PM temporários somam aos pontos atuais, mesmo passando do máximo, e são sempre os primeiros a serem gastos. Salvo indicação, somem no fim do dia."),a(b,"PV, PM e Defesa",106,`Com 1 PV ou mais, você age e luta normalmente; com 0 ou menos, cai inconsciente e sangrando.
Você não pode gastar mais PM do que tem, mas ficar com 0 PM não traz penalidade.
Defesa = 10 + Destreza + bônus de armadura e de escudo. É a CD dos testes de ataque contra você.`),a(b,"Tamanho",106,`Há seis categorias: Minúsculo, Pequeno, Médio, Grande, Enorme e Colossal. O padrão é Médio, sem modificadores.
Criaturas menores recebem bônus em Furtividade e penalidade em manobras; nas maiores, é o inverso. Pequeno: +2 em Furtividade e –2 em manobras. Minúsculo: +5 e –5. Grande: –2 em Furtividade e +2 em manobras. Enorme: –5 e +5.
Armas: criaturas Minúsculas usam armas reduzidas (um passo a menos de dano); Grandes e Enormes usam armas aumentadas (um passo a mais); Colossais usam armas gigantes (dois passos a mais). Dá para usar uma arma feita para uma categoria acima ou abaixo da sua, com –5 nos testes de ataque e ocupando um espaço a mais ou a menos (mínimo meio espaço).`),a(s,"Como funcionam os parceiros",260,`Parceiros são NPCs que acompanham o grupo: vêm de habilidades, são contratados ou comprados (animais e construtos) ou chegam como recompensa.
Sem turno: o parceiro não age nem tem turno. Ele ajuda um personagem por vez, dando um bônus conforme o tipo e o nível de poder (iniciante, veterano ou mestre).
Nível de poder: é uma classificação abstrata, definida pelo mestre. Parceiro vindo de habilidade só sobe de nível quando a habilidade manda.
Passar o parceiro: no início do seu turno, você gasta uma ação de movimento para passá-lo a outro personagem em alcance curto, até o fim da cena. Para fazer isso com um animal, é preciso ser treinado em Adestramento.
Limite: um parceiro até o 4º nível, dois do 5º ao 16º e três do 17º em diante. Parceiro temporário além do limite não dá benefício a você, mas pode ser passado a outro personagem.
Proteção: parceiros não são afetados por ações hostis, embora o mestre possa decidir que algo acontece com eles em situações dramáticas.
Mistura: o mestre pode criar outros tipos ou combinar benefícios, como um combatente veterano que também é guardião iniciante (+3 em testes de ataque e +2 na Defesa).`),a(s,"Parceiro: Adepto",260,`Um conjurador que ajuda a lançar as suas magias.
Iniciante: o custo das suas magias de 1º círculo cai 1 PM.
Veterano: como acima, e o custo das magias de 2º círculo também cai.
Mestre: como acima, e essa redução passa a somar com outras reduções.`),a(s,"Parceiro: Ajudante",260,`Um bardo, nobre ou sábio que ajuda com palavras. As perícias são definidas pelo parceiro e nunca incluem Luta nem Pontaria.
Iniciante: +2 em duas perícias.
Veterano: +2 em três perícias.
Mestre: +4 em três perícias.`),a(s,"Parceiro: Assassino",260,`Um ladino ou outro tipo furtivo e letal.
Iniciante: você pode usar Ataque Furtivo +1d6; se já tem a habilidade, o bônus soma.
Veterano: além disso, dá bônus de flanquear contra um inimigo por rodada (o que também facilita o seu Ataque Furtivo).
Mestre: o dano do Ataque Furtivo passa a +2d6.`),a(s,"Parceiro: Atirador",261,`Um arqueiro, besteiro ou outro combatente à distância. Uma vez por rodada, você recebe um bônus em uma rolagem de dano à distância.
Iniciante: +1d6.
Veterano: +1d10.
Mestre: +2d8.`),a(s,"Parceiro: Combatente",261,`Um bucaneiro, guerreiro, paladino ou animal de caça.
Iniciante: +2 em testes de ataque.
Veterano: +3 em testes de ataque.
Mestre: +4 em testes de ataque e, uma vez por rodada, você pode gastar 5 PM para um ataque extra.`),a(s,"Parceiro: Destruidor",261,`Um arcanista ou inventor. O tipo de dano (ácido, eletricidade, fogo ou frio) depende do parceiro.
Iniciante: uma vez por rodada, como ação livre, você gasta 1 PM para causar 2d6 de dano em um alvo em alcance curto.
Veterano: como acima, ou gasta 2 PM para causar 4d6.
Mestre: como acima, ou gasta 4 PM para causar 6d6 em uma área de 6m de raio em alcance médio.`),a(s,"Parceiro: Fortão",261,`Um bárbaro, lutador ou outro que bate primeiro e pensa depois. Uma vez por rodada, você recebe um bônus em uma rolagem de dano corpo a corpo.
Iniciante: +1d8.
Veterano: +1d12.
Mestre: +3d6.`),a(s,"Parceiro: Guardião",261,`Um cavaleiro, cão de guarda ou outro NPC que protege.
Iniciante: +2 na Defesa.
Veterano: +3 na Defesa.
Mestre: +4 na Defesa e +2 em testes de resistência.`),a(s,"Parceiro: Magivocador",261,`Um conjurador de magias ofensivas.
Iniciante: o dano das suas magias aumenta um dado do mesmo tipo.
Veterano: como acima, e a CD para resistir às suas magias sobe +1.
Mestre: os dois bônus dobram, para +2 dados de dano e +2 na CD.`),a(s,"Parceiro: Médico",261,`Um clérigo, druida, herbalista ou outro NPC que cura.
Iniciante: uma vez por rodada, você gasta 1 PM para curar 1d8+1 PV de uma criatura adjacente.
Veterano: como acima, ou gasta 3 PM para curar 3d8+3 PV ou remover uma condição prejudicial, como abalado ou fatigado.
Mestre: como acima, ou gasta 5 PM para curar 6d8+6 PV.`),a(s,"Parceiro: Perseguidor",261,`Um caçador, animal farejador ou outro especialista em localizar alvos.
Iniciante: +2 em Percepção e em Sobrevivência.
Veterano: você pode usar Sentidos Aguçados.
Mestre: você pode usar Percepção às Cegas.`),a(s,"Parceiro: Vigilante",261,`Um vigia ou animal de guarda, sempre atento.
Iniciante: +2 em Percepção e em Iniciativa.
Veterano: você pode usar Esquiva Sobrenatural.
Mestre: você pode usar Olhos nas Costas.`),a(s,"Montarias e combate montado",261,`A montaria é um parceiro com regras próprias.
Montar e desmontar: cada um gasta uma ação de movimento. Para passar a montaria a um aliado, é preciso desmontar antes.
Guiar: montado, você gasta uma ação de movimento e faz um teste de Cavalgar (CD 10) por turno. Passando, recebe os benefícios da montaria; falhando, perde a ação; falhando por 5 ou mais, cai e sofre 1d6 de dano. Quem é treinado em Cavalgar recebe os benefícios sem gastar a ação nem testar.
Ao sofrer dano: teste de Cavalgar com CD igual ao dano; se falhar, cai e sofre 1d6 de dano. Quem tem o poder Ginete não faz esse teste.
Tamanho: você só monta em algo maior que você e, montado, usa o tamanho da montaria para o espaço ocupado e para o modificador de Furtividade.
Balanço: montado, você sofre –2 em testes de ataque à distância e conta como em condição ruim para lançar magias. Ginete anula as duas penalidades.
Origem: montaria comprada é sempre parceiro iniciante; a recebida por habilidade tem o poder que a habilidade define. Cavalos e trobos se compram com facilidade; um grifo à venda é quase impossível de achar.`),a(s,"Montaria: Cavalo",262,`Tamanho Grande. A montaria mais comum do Reinado. As mesmas estatísticas valem para o pônei, de tamanho Médio.
Iniciante: o seu deslocamento passa a 12m e você recebe uma ação de movimento extra por turno, só para se deslocar.
Veterano: como acima, mas o deslocamento passa a 15m e você recebe +2 em ataques corpo a corpo.
Mestre: como acima, e você recebe uma segunda ação de movimento extra por turno, também só para se deslocar.`),a(s,"Montaria: Cão de caça",262,`Tamanho Médio ou Pequeno. Montaria comum para personagens Pequenos ou Minúsculos.
Iniciante: o seu deslocamento passa a 9m, você pode usar faro e recebe uma ação de movimento extra por turno, só para se deslocar.
Veterano: como acima, mas o deslocamento passa a 12m e você recebe +2 na Defesa.
Mestre: como acima e, uma vez por rodada, ao acertar um ataque corpo a corpo, você pode fazer a manobra derrubar como ação livre.`),a(s,"Montaria: Lobo-das-cavernas",262,`Tamanho Grande. Usado por goblinoides e aventureiros selvagens. As mesmas estatísticas valem para lobos comuns, de tamanho Médio.
Iniciante: o seu deslocamento passa a 12m e você recebe uma ação de movimento extra por turno, só para se deslocar.
Veterano: como acima, mas o deslocamento passa a 15m e, uma vez por rodada, você recebe +1d8 em uma rolagem de dano corpo a corpo.
Mestre: como acima e, uma vez por rodada, ao acertar um ataque corpo a corpo, você pode fazer a manobra derrubar como ação livre.`),a(s,"Montaria: Grifo",262,`Tamanho Grande.
Iniciante: uma vez por rodada, +1d8 em uma rolagem de dano corpo a corpo. O grifo iniciante é um filhote e não serve de montaria.
Veterano: como acima, e já pode ser montado: o seu deslocamento passa a voo 18m.
Mestre: como acima, e você recebe uma ação de movimento extra por turno, só para se deslocar.`),a(s,"Montaria: Gorlogg",262,`Tamanho Grande. Besta primitiva, montaria dos mais selvagens.
Iniciante: o seu deslocamento passa a 12m e, uma vez por rodada, você recebe +1d6 em uma rolagem de dano corpo a corpo.
Veterano: como acima, mas o bônus de dano passa a +1d10.
Mestre: o deslocamento passa a 15m e o bônus de dano passa a +2d8.`),a(s,"Montaria: Trobo",262,`Tamanho Grande. Animal de carga e tração que também serve de montaria.
Iniciante: o seu deslocamento passa a 9m e você recebe uma ação de movimento extra por turno, só para se deslocar, e +1 em testes de resistência.
Veterano: como acima, mas o deslocamento passa a 12m e o bônus em testes de resistência passa a +2.
Mestre: como acima, mas o bônus em testes de resistência passa a +5.`),a(s,"Parceiros vulneráveis (regra variante)",262,"Com esta variante, parceiros podem se ferir e morrer. Sempre que o personagem sofre dano, rola um dado para cada parceiro: d4 para iniciantes, d6 para veteranos e d8 para mestres. Com resultado 1, o parceiro fica ferido, o que sozinho não muda nada. Um novo 1 para um parceiro já ferido o mata. O livro recomenda a variante só para parceiros circunstanciais, não para os recebidos por habilidade de classe."),a(s,"Atitude dos NPCs",259,`Todo NPC tem uma categoria de atitude em relação a cada personagem.
Prestativo: adora o personagem e pode ajudá-lo mesmo correndo perigo. O herói recebe +5 em testes de persuasão contra ele.
Amistoso: gosta do personagem e pode ajudar, mas dificilmente se arrisca.
Indiferente: não gosta nem desgosta; trata o personagem como é socialmente esperado. É a categoria padrão.
Inamistoso: desgosta, mas não a ponto de se arriscar para prejudicar; pode enganar ou criar intrigas. O herói sofre –5 em testes de persuasão contra ele.
Hostil: odeia o personagem e tenta prejudicá-lo mesmo correndo perigo. O herói falha automaticamente em testes de persuasão contra ele.`),a(s,"Perícias de NPCs (tabela)",259,`Quando uma interação pede um valor de perícia de um NPC sem ficha, o mestre define o patamar dele e se a perícia é forte ou fraca para ele. Um mercador usa a coluna forte para Diplomacia, Ofício e Vontade e a fraca para o resto.
Iniciante (guarda de cidade, mascate): perícia forte +5, fraca +0.
Veterano (capitão da guarda, mercador próspero): perícia forte +10, fraca +3.
Campeão (guarda-costas real, mestre de guilda): perícia forte +15, fraca +6.`)],P=r=>String(r).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),j=C.map(r=>({p:r,nome:P(r.nome),texto:P([r.nome,r.grupo,r.tipo,r.texto].join(" "))}));function S({texto:r,rotulo:u}){const m=r.split(`
`);return m.length===1?o.jsx("p",{className:"cs-efeito",children:o.jsx(h,{texto:r,rotulo:u})}):o.jsx("ul",{className:"rg-linhas",children:m.map((p,v)=>{const i=p.match(/^([^:.]{2,48}):\s(.+)$/);return o.jsx("li",{children:i?o.jsxs(o.Fragment,{children:[o.jsxs("strong",{children:[i[1],":"]})," ",o.jsx(h,{texto:i[2],rotulo:u})]}):o.jsx(h,{texto:p,rotulo:u})},v)})})}function I({p:r}){return o.jsxs("details",{className:"cs-magia pd-poder",children:[o.jsxs("summary",{children:[o.jsx("span",{className:"cs-nome",children:r.nome}),o.jsxs("span",{className:"cs-meta",children:[r.grupo,r.tipo?" · efeito de "+r.tipo.toLowerCase():""]})]}),o.jsx(S,{texto:r.texto,rotulo:r.nome}),o.jsxs("p",{className:"cs-pagina",children:["Tormenta20, livro básico, p. ",r.pagina]})]})}function F(){const[r,u]=q.useState(""),[m,p]=q.useState("");q.useEffect(()=>{document.title="Regras · Tormenta D20 | Grimório de Fichas"},[]);const v=q.useMemo(()=>{const i=P(r).split(/\s+/).filter(Boolean),M=j.filter(l=>(!m||l.p.grupo===m)&&i.every(f=>l.texto.includes(f))),D=l=>i.length&&i.every(f=>l.nome.includes(f))?0:1;return M.sort((l,f)=>D(l)-D(f)).map(l=>l.p)},[r,m]);return o.jsxs("main",{className:"pagina consulta tema-tormenta",id:"conteudo",children:[o.jsxs("div",{className:"pg-cabeca",children:[o.jsx("p",{className:"selo",children:"Tormenta D20 · consulta"}),o.jsx(x,{tag:"h1",children:"Regras de jogo"}),o.jsx("p",{children:'As condições, as ações do turno, as manobras, o combate, os testes, os efeitos, o descanso e os parceiros. Busque pelo que está acontecendo na mesa, como "caído", "investida", "cobertura" ou "montaria".'})]}),o.jsxs("div",{className:"cs-barra",children:[o.jsx("input",{type:"search",className:"cs-busca",value:r,onChange:i=>u(i.target.value),placeholder:"Buscar condição, ação ou regra","aria-label":"Buscar condição, ação ou regra"}),o.jsxs("div",{className:"cs-filtros",role:"group","aria-label":"Assunto",children:[o.jsx("button",{type:"button",className:"cs-filtro"+(m?"":" is-ativo"),"aria-pressed":!m,onClick:()=>p(""),children:"Tudo"}),A.map(i=>o.jsx("button",{type:"button",className:"cs-filtro"+(m===i?" is-ativo":""),"aria-pressed":m===i,onClick:()=>p(i),children:i},i))]}),o.jsxs("p",{className:"cs-conta",role:"status",children:[v.length," de ",C.length," regras"]})]}),o.jsxs("div",{className:"cs-lista",children:[v.length===0&&o.jsx("p",{className:"hub-vazio",children:"Nenhuma regra com esses termos."}),o.jsx(z,{itens:v,cada:i=>o.jsx(I,{p:i},i.id)})]})]})}export{F as default};
