const g="Candela Obscura",v=d=>d.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),q=(d,u,c,p,l=[])=>({id:v(d+"-"+u),cat:d,nome:u,pagina:c,texto:p,livro:g,fonte:"principal",errata:l}),a=q,s="Base do jogo",i="Motivações e ações",o="Rolagem de ação",m="Consequências",n="Resistências",t="Equipamento",e="Marcas e cicatrizes",r="Premissas do mundo",f=[s,i,o,m,n,t,e,r],h=[a(s,"O que você precisa para jogar",2,`Uma mesa tem um grupo de personagens jogadores (PJs) e um mestre, que apresenta o mundo, move a trama, controla os NPCs e cuida das regras.
Dados: cada jogador usa até nove dados de seis lados (d6). Três deles têm uma cor diferente e chamativa: são os dados dourados. Os outros seis são os dados comuns.
Fichas: todos devem ter acesso livre às fichas de personagem do jogo.
O mestre não é dono da história: ele mostra a realidade do mundo para os jogadores escolherem, e ajuda a definir o resultado das escolhas.`),a(s,"Uma conversa com a mesa",7,`O jogo é uma conversa: o mestre apresenta a situação e os jogadores respondem. Os dados só entram quando o resultado de uma decisão é incerto e a ação pode ter consequências.
O mestre não joga contra a mesa: ele traz desafios que empurram a história e dão aos jogadores a chance de mostrar do que os personagens são capazes.
Ficção primeiro: a narrativa conduz a ação, e não o contrário.
"Sim, e...": quando alguém traz uma ideia de boa-fé, procure apoiar e construir em cima. Isso não é carta branca para narrar o que foge da ficção combinada pela mesa.
Tudo pode mudar: regras, história e mecânicas podem ser adaptadas, trocadas ou deixadas de lado, conforme o que a mesa quer.`),a(s,"As rolagens só valem quando há risco",12,`Só se rola quando a ação é difícil ou perigosa.
Exemplo: um Jornalista que pergunta a um inocente o que ele viu não rola, porque quase nada pode dar errado e ele é bom nisso. Interrogando um suspeito fugitivo que o emboscou em um beco, é provável que role.`),a(s,"Ferramentas de segurança",5,`O jogo lida com horror, então a primeira preocupação é a segurança de quem está na mesa. Entender e respeitar os limites de cada um permite ir fundo nas partes do mundo que interessam ao grupo.
Sugestão do livro: o TTRPG Safety Toolkit, organizado por Kienna Shaw e Lauren Bryant-Monk.
Aviso de conteúdo do livro: abuso de poder, terror corporal, morte, carnificina e outros temas delicados.`),a(i,"As três motivações e as nove ações",8,`As motivações são Vigor, Astúcia e Intuição. Cada uma reúne três das nove ações que o investigador usa para superar os desafios.
Valor de ação: vai de 0 a 3 e é o número de dados que você rola ao tentar aquela ação. Mostra como o personagem costuma se sair nesse tipo de coisa sob pressão.
Papéis e especialidades: o papel é a posição do personagem no círculo, e a especialidade é o conjunto de perícias e experiências dele.`),a(i,"Gastando motivação",8,`Cada motivação tem de 0 a 9 pontos.
Gasto: você pode gastar quantos pontos tiver para somar um dado (+1d) por ponto a uma rolagem de uma ação daquela motivação. Vigor para uma rolagem de Mover, Intuição para uma de Sentir.
Conjunto de dados: é o nome dos dados que você vai rolar.
Máximo e disponível: cada motivação tem um máximo, que é o teto de pontos, e a quantidade disponível agora, que cai conforme você gasta.
Vazia: sem pontos, não dá para gastar até recuperar a motivação (p. 41).
Ajuda: você também pode gastar motivação para ajudar outro investigador da cena.`),a(i,"Dados dourados",8,`Algumas ações são douradas, marcadas na ficha por um diamante preenchido. Na história, é algo que revigora o personagem.
Como usar: ao rolar uma ação dourada, troque um dos dados comuns por um dado dourado.
Recuperar motivação: se, depois de rolar, você escolher o resultado do dado dourado, recupera 1 ponto da motivação daquela ação. Escolhendo o dourado em uma rolagem de Avaliar, você recupera 1 de Intuição.
A troca: nem sempre vale escolher o dourado. Com 6 no dado comum e 4 no dourado, você decide entre o sucesso completo e ficar com o sucesso misto para recuperar 1 ponto de motivação.`),a(o,"Riscos",9,`Antes da rolagem, o mestre pode definir o risco, para o jogador saber a gravidade do que vem em um sucesso misto ou em uma falha.
Risco baixo: as consequências não trazem perigo imediato e significativo. Vasculhar um quarto com tempo de sobra, ou convencer um civil inocente a ajudar.
Risco padrão: as consequências podem pôr você em perigo imediato e significativo. Vasculhar um quarto podendo ser pego, ou fechar um acordo com alguém importante. Toda rolagem é de risco padrão, salvo se o mestre disser outra coisa.
Risco alto: as consequências vão pôr você em perigo imediato e significativo, ou vão pesar na história. Vasculhar uma sala onde há uma criatura perigosa, ou negociar com um adversário poderoso.`),a(o,"Expectativa",9,`O mestre precisa alinhar com o jogador o que a rolagem pode render.
Efeito limitado: se a ação só pode dar um resultado limitado, mesmo saindo o melhor possível, o mestre avisa antes da rolagem.
Efeito forte: o mesmo vale se a ação vai funcionar muito bem mesmo com uma rolagem medíocre.
Exemplo: balas atravessaram uma figura sombria sem efeito. Atacar com uma lâmina feita para esse tipo de ser é mais eficaz do que com uma arma comum.`),a(o,"O diálogo antes de rolar",9,`Depois de ouvir o risco e a expectativa, o jogador sempre pode ajustar a abordagem. A rolagem só acontece quando os dois estão alinhados.
Por que importa: é esse diálogo que deixa o jogador gastar recursos, como a motivação, na medida certa. Ele pode querer gastar mais ou menos depois de entender o que é possível.
Exemplo: um Jornalista quer passar por guardas. O mestre avisa que, mesmo com sucesso, ele entraria escoltado. O jogador marca o equipamento credencial de imprensa, o mestre aceita que assim ele entra sozinho, e só então o jogador decide gastar 2 de Astúcia.`),a(o,"Passo a passo da rolagem de ação",10,`É a principal mecânica do sistema Illuminated Worlds. O mestre pede a rolagem quando há dúvida se a ação dá certo e as consequências importam.
1. O mestre diz qual ação usar, o risco e a expectativa. Aqui você ainda pode mudar a abordagem.
2. Você pega um número de d6 igual ao valor da ação. Se a ação for dourada, troca um deles por um dado dourado.
3. Se quiser, gasta um ou mais pontos da motivação daquela ação para somar dados.
4. Vê se alguma habilidade sua se aplica: ela pode deixar mais dados dourados, dar um dado a mais ou outro benefício.
5. Rola tudo e diz ao mestre o resultado mais alto. Se houver dado dourado, pode usar o resultado dele, mesmo menor, para recuperar motivação.`),a(o,"Resultados da rolagem",10,`Vale o dado mais alto do conjunto.
1 a 3, falha: em geral você não consegue o que queria, e há consequências.
4 ou 5, sucesso misto: você consegue o que queria, com um custo.
6, sucesso completo: você consegue o que queria, sem complicações.
Mais de um 6, sucesso crítico: você consegue o que queria e ganha algo a mais.`),a(o,"Valor de ação zero",11,`Com valor 0 na ação e sem gastar motivação, você ainda pode tentar.
Como rolar: role dois dados e fique com o menor.
Sem crítico: essa rolagem não dá sucesso crítico, mesmo com dois 6.
Com dado dourado: você não pode escolher o dourado como resultado. Se ele for o menor dos dois, você recupera a motivação.
Saída: gastar motivação para somar dados sempre é possível, e ajuda muito nessas rolagens.`),a(o,"A regra de seis",11,"Nenhuma rolagem de ação usa mais de seis dados de uma vez. Não importa quantos dados venham de assistência, de habilidades ou de motivação."),a(o,"Ajudar um aliado",11,`Descreva como o seu personagem ajuda dentro da ficção e gaste 1 ponto da sua motivação que contém a ação que o aliado está usando. Ele recebe +1d na rolagem.
Limite: você não pode gastar mais de 1 ponto para dar mais de um dado.
Risco: ao entrar na situação, o seu PJ também fica exposto aos perigos e às consequências se a rolagem for ruim.
Espírito da regra: ajudar é dar destaque à ação do outro, não tomar a cena.`),a(o,"Rolagem em grupo",11,`Serve quando mais de um PJ quer ajudar alguém, ou quando vários querem fazer a ação juntos.
Líder: um PJ lidera, com o próprio valor de ação e a motivação que quiser gastar.
Os outros: cada participante pode gastar 1 ponto de motivação para dar mais um dado ao conjunto.
Limite: a rolagem continua com no máximo seis dados.
Sem gastar: nem todo mundo que participa precisa gastar motivação. O mestre avalia como a ação fica mais eficaz com a contribuição do grupo e ajusta a expectativa.`),a(m,"Jogadas do mestre",12,`Em uma falha ou em um sucesso misto, o mestre apresenta uma consequência. Isso se chama fazer uma jogada.
Tipos: algumas jogadas vêm de uma ameaça específica, como um monstro ou vilão. Outras são mais sutis, ligadas à narrativa.
Regra de ouro: seja qual for a jogada, a ficção muda. A cena precisa andar.
Oponentes poderosos: o mestre pode usar mais de uma consequência, o que costuma aparecer no risco definido para a rolagem.`),a(m,"Consequências do sucesso misto",12,`Você consegue o que queria, com uma consequência ou um custo. É o resultado mais comum do jogo: a história avança e a tensão sobe. A jogada do mestre pode ser uma destas.
Dano: você faz o que queria e sofre dano em troca. Combina com ações fisicamente perigosas.
Complicações: você faz o que queria, com um efeito colateral. Passa sem ser visto, mas deixa uma trilha ou faz um barulho.
Concessão: você cumpre só parte do objetivo, ou esbarra em um obstáculo no meio do caminho. Pode virar uma escolha forçada: uma coisa ou outra, não as duas.
Custo: você faz o que queria, mas paga algo. O guarda deixa entrar por tempo limitado, o NPC pede um favor, a fechadura demora mais.
Problema à vista: um aviso de problema futuro, como passos na esquina ou o rugido de algo chegando.
Oportunidade perdida: algo que era possível deixa de ser, ou passa a pedir mais do que você imaginava.
Risco mais alto: você consegue o que queria e fica em apuros.
Limite: o sucesso misto não pode negar a premissa da ação. Um sucesso misto ao se esgueirar não faz você ser pego.`),a(m,"Consequências da falha",13,`O resultado não sai como esperado. Às vezes o mestre deixa você conseguir o que quer, com uma consequência pesada.
Não é incompetência: a falha não precisa ser culpa do personagem. O inimigo pode ter se preparado, ou o ambiente pode ter atrapalhado. A jogada do mestre pode ser uma destas.
Dano: você não consegue o que queria e sofre bastante dano.
Complicações: o objetivo não sai como desejado, e algo complica a cena, como um alarme disparado.
Problema à vista: a falha revela problemas que vêm pela frente.
Oportunidade perdida: algo que era possível deixa de ser. A rota de fuga agora tem guardas.
Risco mais alto: o risco da cena sobe, e a próxima rolagem terá consequências ainda piores.`),a(n,"Pontos de resistência",13,`Para cada 3 pontos no máximo de uma motivação, você tem 1 ponto de resistência nessa motivação.
Depende do máximo: gastar motivação não mexe na resistência. Com máximo 3 em Vigor e só 1 ponto disponível, você continua com a resistência de Vigor.
Recuperação: as resistências voltam sozinhas quando o círculo usa o recurso Renovar, entre tarefas (p. 41).`),a(n,"Rolagem de resistência",13,`Quando não gostar do resultado de uma rolagem, você pode apagar 1 ponto de resistência da motivação daquela ação e rolar de novo.
Quantos dados: só o valor da ação. Dados de motivação gasta e de assistência da primeira rolagem não entram.
Dourada: se a ação for dourada, você ainda rola um dado dourado.
Valor 0: role dois dados e fique com o menor.
Resultado: você precisa aceitar a nova rolagem, a não ser que gaste outro ponto de resistência para rolar mais uma vez.`),a(t,"Como o equipamento funciona",14,`O jogo é narrativo, e o equipamento é simples. Em geral, o personagem tem as ferramentas e o dinheiro para fazer o que precisa.
Efetividade: o equipamento costuma melhorar o que a rolagem rende. Atacar com uma faca rende mais do que com os punhos.
Permissão: às vezes ele é o que permite rolar. Sem equipamento de escalada, é difícil subir a parede de um prédio de vidro.
Três por tarefa: cada PJ tem acesso a três equipamentos da ficha em cada tarefa, e não precisa escolher antes. Durante o jogo, você declara que tem um equipamento listado na ficha e o marca.
Mais detalhes: p. 52.`),a(e,"Os três tipos de marca",14,`Marcas são os ferimentos sofridos nas investigações.
Corpo: dano físico, como cortes, mordidas e ossos quebrados.
Mente: desgaste mental, como a exaustão de uma conversa tensa, a ansiedade de quase ser pego ou o estresse de um ataque.
Sangria: corrupção mágicka, como o toque de um fantasma, o veneno de um monstro ou a energia de um artefato.
Limite: o personagem aguenta 3 marcas de cada tipo.`),a(e,"Absorver e curar marcas",14,`Absorver: alguns equipamentos e habilidades absorvem marcas. A marca absorvida não causa dano. Sofrendo várias de uma vez, você absorve o que o equipamento ou a habilidade permite e sofre o resto.
Curar: só com os recursos da Candela Obscura, entre tarefas, ou com habilidades e equipamentos específicos.`),a(e,"Cicatrizes",14,`Ao sofrer uma marca em um tipo que já tem 3, você fica incapacitado e a quarta marca vira uma cicatriz, uma mudança permanente na mecânica e na história.
1. Apague todas as marcas daquele tipo.
2. Pense em uma cicatriz que mostre o efeito duradouro do dano e escreva em um espaço de cicatriz livre.
3. Passe 1 ponto de um valor de ação para outro, para mostrar como a cicatriz muda o jeito de o personagem lidar com o mundo.
Volta ao jogo: assim que o círculo levar o personagem a um lugar seguro.
Marcas a mais: as que passarem da quarta são transferidas. Com 3 marcas de Corpo, sofrendo mais 2, você apaga as três, anota a cicatriz e fica com 1 marca de Corpo.`),a(e,"Exemplos de cicatrizes",15,`Cada exemplo traz o evento, a cicatriz e a troca de pontos.
Corpo, ácido cuspido no rosto: cego. -1 em Esconder, +1 em Atacar.
Corpo, braço esmagado por um monstro: braço direito perdido. -1 em Avaliar, +1 em Atacar.
Corpo, empurrado de um dirigível atracado: lesão vertebral. -1 em Atacar, +1 em Influenciar.
Mente, não conseguiu salvar um amigo: não consegue dormir. -1 em Sentir, +1 em Mover.
Mente, preso em um prédio em chamas: medo de espaços fechados. -1 em Focar, +1 em Avaliar.
Sangria, puxado para dentro de um espelho: a aparência muda o tempo todo. -1 em Ler, +1 em Esconder.
Sangria, criatura mágicka enterrada na pele: corpo cheio de bocas. -1 em Controlar, +1 em Focar.
Sangria, possuído pelo espírito de um alquimista: fantasma preso no corpo. -1 em Influenciar, +1 em Sentir.`),a(e,"Cuidado ao narrar feridas",16,`O livro pede que marcas e cicatrizes sirvam à história, e não a estereótipos do terror sobre ferimentos e deficiências.
A escolha é do jogador: a mesma cicatriz pode levar a trocas opostas. Quem passou a mancar pode tirar de Mover e pôr em Avaliar, porque anda devagar e presta mais atenção. Ou tirar de Avaliar e pôr em Mover, porque tem medo de se ferir de novo e aprendeu a ser rápido.
Marcas da Mente: representam estresse mental e emocional, não doença mental.
Cicatrizes de Sangria: pedem o mesmo cuidado. A mágicka não deve copiar símbolos e ritos sagrados de culturas reais como se fossem coisa estranha.`),a(e,"Curar cicatrizes",17,`As cicatrizes são permanentes, com poucas exceções.
Pela regra: a única forma mecânica de curar uma cicatriz é a habilidade Cuidados Médicos, do Médico.
Pela história: você pode jogar com outro personagem por um tempo e voltar ao primeiro depois que ele se recuperar. Combine com o mestre quais cicatrizes saram nesse afastamento.`),a(r,"Regras do mundo",3,`O livro diz que poucas coisas não devem mudar, e estas são as do mundo.
O mundo parece o nosso: o cidadão comum não sabe nada da mágicka e não acredita nela.
O Clarão: é a barreira entre este mundo e o além.
Desbastes: são os lugares onde o Clarão está fraco. Por eles a mágicka, uma energia metafísica, vaza.
Mitos e folclore: são histórias que as pessoas comuns criaram para explicar fenômenos mágickos reais.`),a(r,"Regras da mágicka",3,`Fenômeno: a mágicka pode impregnar objetos, lugares e seres, e os muda para sempre. Por um desbaste grande, criaturas do além também atravessam. Tudo o que foi afetado pela mágicka ou por outro mundo é um fenômeno.
Sangria: é a força que corrompe, deixada por mágickas poderosas. Ela irradia dos fenômenos.
Exposição: quem se expõe a sangria demais pode ser tomado por essas forças, se corromper ou morrer. Como isso aparece depende do fenômeno.
Artefatos: pessoas que herdam mágicka são raras. Muitos membros da Candela Obscura lidam com ela por artefatos poderosos, que também reduzem, contêm ou eliminam sangria.`),a(r,"Regras da Candela Obscura",3,`O que é: uma sociedade secreta de investigadores do sobrenatural, que protege o mundo prendendo e estudando esses perigos.
Guardiões da luz: formam o conselho que administra os recursos da organização.
Círculo e tarefa: o círculo é o pequeno grupo que um guardião da luz envia para investigar um fenômeno. A missão é a tarefa.
Capítulos: são enclaves locais, com muitos membros. Cada um tem um acesso, por um desbaste, ao cofre da organização.
O Quarto Pharos: é a quarta versão de uma fortaleza-farol dentro do Clarão. Guarda em cofres os livros, artefatos e fenômenos mais poderosos, protegidos por astrolábios mágickos em movimento constante.`),a(r,"O cenário em poucas linhas",4,`As Terras de Faire são um vale fértil no país de Hale, em recuperação depois de uma guerra de seis anos. A capital, Novafaire, tem tecnologia parecida com a da nossa virada do século XX e foi erguida sobre as ruínas de Velhafaire, uma civilização antiga e alquímica.
O que os jogadores enfrentam: os horrores que vêm do Clarão e as grandes forças que governam o mundo comum.`)];export{f as C,h as R,q as r};
