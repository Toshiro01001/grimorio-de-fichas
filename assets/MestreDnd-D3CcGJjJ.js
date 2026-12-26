import{r as I,j as d,T as ja,R as ha}from"./index-7SHHXWMt.js";import{L as Aa}from"./ListaLonga-B3p3WmOA.js";import{F as xa,S as Na}from"./FonteDnd-B42QszlO.js";const ua=o=>o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,""),Pa="Livro do Mestre",a=(o,r,i,n,t,q=[])=>({id:ua(o+" "+i),cat:o,sub:r,nome:i,livro:Pa,fonte:"principal",pagina:n,texto:t,errata:q}),M="Tesouro",ca="Itens mágicos aleatórios",b="Armadilhas",$="Doenças",W="Venenos",k="Loucura",ra="Propriedades e despesas",x="Tempo livre",ta="Criar e vender itens mágicos",y="Objetos",T="Perseguições",la="Armas de cerco",C="Combate do mestre",f="Opções de combate",Y=[M,ca,b,$,W,k,ra,x,ta,y,T,la,C,f],Sa="Guia de Xanathar para Todas as Coisas",e=(o,r,i,n,t,q=[])=>({id:ua(o+" "+i),cat:o,sub:r,nome:i,livro:Sa,fonte:"complemento",pagina:n,texto:t,errata:q}),N="Regras opcionais (Xanathar)",w="Conjuração (Xanathar)",m="Ferramentas (Xanathar)",P="Encontros (Xanathar)",p="Armadilhas (Xanathar)",v="Tempo livre (Xanathar)";Y.push(N,w,m,P,p,v);const Ra="Caldeirão de Tudo da Tasha",s=(o,r,i,n,t,q=[])=>({id:ua(o+" "+i),cat:o,sub:r,nome:i,livro:Ra,fonte:"complemento",pagina:n,texto:t,errata:q}),F="Sessão zero (Tasha)",K="Ajudantes (Tasha)",ma="Negociar com monstros (Tasha)";Y.push(F,K,ma);const c="Perigos do ambiente (Tasha)";Y.push(c);const A="Patronos de grupo (Tasha)";Y.push(A);const G=(o,r,i,n,t,q)=>a(la,"Armas",o,r,"Tamanho: objeto "+i+`.
Classe de Armadura: `+n+`.
Pontos de vida: `+t+`.
Imunidade a dano: veneno e psíquico.
`+q),Q=o=>o.map(([r,i])=>r+": "+i+".").join(`
`),h=(o,r,i,n)=>a(W,"Venenos: "+r.toLowerCase(),o,263,"Tipo: "+r.toLowerCase()+`.
Preço por dose: `+i+` po.
`+n),R=o=>o.map(([r,i])=>"Resultado "+r+": "+i+".").join(`
`),E=(o,r,i,n,t)=>a(ca,"Tabelas de A a I","Tabela de itens mágicos "+o,r,"O que traz: "+i+`.
Sorteio: role 1d100.
`+n.map(([q,D])=>"Resultado "+q+": "+D+".").join(`
`),t),B=(o,r)=>r.map((i,n)=>[String(o+n===100?"00":o+n).padStart(2,"0"),i]),na=(o,r)=>r.map((i,n)=>[String(o+2*n).padStart(2,"0")+" a "+String(o+2*n+1===100?"00":o+2*n+1).padStart(2,"0"),i]),qa=o=>o.map((r,i)=>"Resultado "+(i+1)+": "+r+".").join(`
`),U=(o,r,i,n)=>a(M,"Gemas","Gemas de "+o+" po",134,"Sorteio: role "+r+`. Vale rolar uma vez para todas as gemas do tesouro ou uma vez para cada uma.
`+qa(i),n),_=(o,r,i,n,t)=>a(M,"Objetos de arte","Objetos de arte de "+o+" po",i,"Sorteio: role "+r+` uma vez para cada objeto de arte do tesouro. O mesmo objeto pode sair mais de uma vez.
`+qa(n),t),aa=(o,r)=>a(M,"Tesouro individual","Tesouro individual: desafio "+o,136,`Uso: role 1d100 para saber as moedas que a criatura carrega. O número entre parênteses é a média, para quem prefere não rolar.
`+r.map(([i,n])=>"Resultado "+i+": "+n+".").join(`
`)),ea=(o,r,i,n,t)=>a(M,"Pilha de tesouro","Pilha de tesouro: desafio "+o,r,"Moedas: "+i+`.
Sorteio: role 1d100 uma vez. O mesmo resultado diz as gemas ou os objetos de arte e os itens mágicos. O número entre parênteses é a média.
`+n.map(([q,D,L])=>"Resultado "+q+": "+(D||"nada")+(L?", e "+L:"")+".").join(`
`),t),l=(o,r)=>"role "+o+" na tabela de itens mágicos "+r,oa="2d6 (7) gemas de 10 po",H="2d6 (7) gemas de 50 po",j="2d4 (5) objetos de arte de 25 po",X="3d6 (10) gemas de 50 po",O="3d6 (10) gemas de 100 po",S="2d4 (5) objetos de arte de 250 po",Ca="2d4 (5) objetos de arte de 750 po",Da="3d6 (10) gemas de 500 po",pa="3d6 (10) gemas de 1.000 po",Ea="1d10 (5) objetos de arte de 2.500 po",Ma="1d4 (2) objetos de arte de 7.500 po",Oa="1d8 (4) gemas de 5.000 po",Ta="role 1d4 vezes na tabela de itens mágicos A e 1d6 vezes na tabela B",Fa="role 1d4 vezes na tabela de itens mágicos F e 1d4 vezes na tabela G",u=(o,r,i)=>o.map((n,t)=>[n,r[t],i]),V=[S,Ca,Da,pa],J=[pa,Ea,Ma,Oa],ba="Faixas do d100: no livro em português, várias faixas desta tabela saem com números errados ou sobrepostos. As faixas acima são as da regra original, que somam de 01 a 00 sem falha.",ga=[a(M,"Tipos e uso das tabelas","Tipos de tesouro",133,`Moedas: o tesouro mais básico é o dinheiro, em peças de cobre (pc), de prata (pp), de electro (pe), de ouro (po) e de platina (pl). Cem moedas de qualquer tipo pesam 1 quilo.
Gemas: pequenas, leves e fáceis de guardar, comparadas ao mesmo valor em moedas.
Objetos de arte: ídolos de ouro maciço, colares cravejados, pinturas de reis antigos, baixelas com joias e muito mais.
Itens mágicos: armaduras, poções, pergaminhos, anéis, bastões, cajados, varinhas, armas e itens maravilhosos, cada um com a sua raridade.
Monstros e itens mágicos: os monstros inteligentes costumam usar os itens mágicos que têm, e outros os escondem para não perdê-los. Em uma tribo de hobgoblins com uma espada longa +1 e um jarro de alquimia, o líder empunha a espada e o jarro fica guardado.
Onde pôr o tesouro: a distribuição fica a critério do mestre. O que importa é os jogadores se sentirem recompensados por jogar, e os personagens, por vencerem desafios perigosos.`),a(M,"Tipos e uso das tabelas","Tabelas de tesouro: como funcionam",133,`Por nível de desafio: o tesouro pode ser sorteado conforme o nível de desafio do monstro. Há tabelas para desafio 0 a 4, 5 a 10, 11 a 16 e 17 ou mais.
Dois tipos: as tabelas de tesouro individual dizem quanto dinheiro um monstro carrega. As de pilha de tesouro dizem a riqueza de um grande acúmulo.
Ao longo da campanha: em uma campanha típica, o grupo acha pilhas de tesouro equivalentes a sete rolagens na tabela de desafio 0 a 4, dezoito na de 5 a 10, doze na de 11 a 16 e oito na de 17 ou mais.
Liberdade do mestre: você pode dar tanto ou tão pouco tesouro quanto quiser.`),a(M,"Tipos e uso das tabelas","Usando as tabelas de tesouro individual",133,`Para que servem: sortear o tesouro que uma criatura leva consigo. Se o monstro não junta tesouro, a tabela serve para o que ficou das vítimas dele.
Como usar: escolha a tabela do nível de desafio do monstro, role 1d100 e leia quantas moedas de cada tipo ele carrega. A média entre parênteses poupa a segunda rolagem.
Grupo de criaturas iguais: para poupar tempo, role uma vez e multiplique pelo número de criaturas.
Trocar por gemas ou arte: se não faz sentido o monstro carregar uma pilha de moedas, converta o valor em gemas ou objetos de arte.`),a(M,"Tipos e uso das tabelas","Usando as tabelas de pilha de tesouro",133,`Para que servem: sortear o conteúdo de um grande baú, a riqueza de um grupo numeroso, como uma tribo orc ou um exército hobgoblin, o tesouro de uma criatura poderosa que gosta de acumular, como um dragão, ou a recompensa dada por um benfeitor. A pilha também pode ser dividida, para o grupo não achar tudo de uma vez.
Qual tabela: para a pilha de um monstro, a do nível de desafio dele. Para a de um grupo grande, a do desafio do líder. Para a pilha sem dono, a do desafio do monstro que manda na masmorra ou no covil. Para o presente de um benfeitor, um nível de desafio igual ao nível médio do grupo.
Como usar: cada pilha tem uma quantidade sorteada de moedas, no alto da tabela. Role 1d100 para saber as gemas ou os objetos de arte, se houver. A mesma rolagem diz se há itens mágicos.
Médias: como nas tabelas individuais, a média vem entre parênteses e pode ser usada no lugar do dado.
Pilha pequena demais: role mais de uma vez na tabela, para monstros que adoram acumular. As criaturas lendárias que juntam tesouro são mais ricas: role sempre pelo menos duas vezes e some os resultados.`),U("10","1d12",["azurita, azul-escuro manchado, opaca","ágata listrada, translúcida, em faixas de marrom, azul, branco ou vermelho","quartzo azul, azul-claro transparente","ágata ocular, translúcida, em círculos de cinza, branco, marrom, azul ou verde","hematita, preto-acinzentado, opaca","lápis-lazúli, azul-claro e azul-escuro com pontos amarelos, opaco","malaquita, verde-claro e verde-escuro em estrias, opaca","ágata musgo, translúcida, rosa ou branco-amarelado com marcas cinza ou verdes como musgo","obsidiana, preta, opaca","rodocrosita, rosa-claro, opaca","olho de tigre, marrom com centro dourado, translúcido","turquesa, azul-esverdeado claro, opaca"],["Rodocrosita: o livro em português a descreve como azul-claro. Na regra original, é rosa-claro."]),U("50","1d12",["pedra de sangue, cinza-escuro com pontos vermelhos, opaca","cornalina, do laranja ao marrom-avermelhado, opaca","calcedônia, branca, opaca","crisoprásio, verde, translúcido","citrino, amarelo-claro amarronzado, transparente","jaspe, azul, preto ou marrom, opaco","pedra da lua, branca com brilho azul-claro, translúcida","ônix, em faixas de preto e branco, ou todo preto ou todo branco, opaco","quartzo, branco, cinza-esfumaçado ou amarelo, transparente","sardônica, em faixas de vermelho e branco, opaca","quartzo rosa estrela, rosado com centro branco em forma de estrela, translúcido","zircão, azul-esverdeado claro, transparente"]),U("100","1d10",["âmbar, do dourado aguado ao dourado vivo, transparente","ametista, roxo profundo, transparente","crisoberilo, do amarelo-esverdeado ao verde-claro, transparente","coral, carmesim, opaco","granada, vermelha, marrom-esverdeada ou violeta, transparente","jade, verde-claro, verde-escuro ou branco, translúcido","azeviche, preto profundo, opaco","pérola, branca, amarela ou rosa, lustrosa e opaca","espinélio, vermelho, marrom-avermelhado ou verde-escuro, transparente","turmalina, verde-claro, azul, marrom ou vermelha, transparente"],["Granada: o livro em português traz vermelho, marrom esverdeado ou branco. Na regra original, a terceira cor é violeta.",'Azeviche: o livro em português traduz a pedra como "jato".']),U("500","1d6",["alexandrita, verde-escuro, transparente","água-marinha, azul-esverdeado claro, transparente","pérola negra, preto puro, opaca","espinélio azul, azul-escuro, transparente","peridoto, verde-oliva vivo, transparente","topázio, amarelo-ouro, transparente"]),U("1.000","1d8",["opala negra, verde-escuro com manchas pretas e pontos dourados, translúcida","safira azul, do azul-claro ao azul médio, transparente","esmeralda, verde-escuro brilhante, transparente","opala de fogo, vermelho-fogo, translúcida","opala, azul-claro com manchas verdes e douradas, translúcida","rubi estrela, rubi com centro branco em forma de estrela, translúcido","safira estrela, safira azul com centro branco em forma de estrela, translúcida","safira amarela, amarelo-fogo ou amarelo-esverdeado, transparente"]),U("5.000","1d4",["safira negra, preto lustroso com reflexos brilhantes, translúcida","diamante, branco-azulado, amarelo-canário, rosa, marrom ou azul, transparente","jacinto, laranja-fogo, transparente","rubi, do vermelho-claro ao carmesim profundo, transparente"],["Safira negra: o livro em português a descreve como transparente. Na regra original, é translúcida."]),_("25","1d10",134,["jarro de prata","estatueta entalhada em osso","bracelete pequeno de ouro","vestes de tecido de ouro","máscara de veludo preto bordada com fio de prata","cálice de cobre com filigrana de prata","par de dados de osso gravados","espelho pequeno em moldura de madeira pintada","lenço de seda bordado","medalhão de ouro com um retrato pintado dentro"]),_("250","1d10",135,["anel de ouro cravejado de pedras de sangue","estatueta entalhada em marfim","bracelete largo de ouro","colar de prata com pingente de pedra preciosa","coroa de bronze","robe de seda com bordado de ouro","tapeçaria grande e bem-feita","caneca de latão com incrustação de jade","caixa com estatuetas de animais em turquesa","gaiola de ouro com filigrana de electro"]),_("750","1d10",135,["cálice de prata cravejado de pedras da lua","espada longa de aço banhada em prata, com azeviche no cabo","harpa de madeira exótica, com incrustação de marfim e gemas de zircão","ídolo pequeno de ouro","pente de ouro em forma de dragão, com granadas vermelhas nos olhos","rolha de garrafa gravada com folha de ouro e cravejada de ametistas","adaga cerimonial de electro, com uma pérola negra no pomo","broche de prata e ouro","estatueta de obsidiana com guarnições e incrustações de ouro","máscara de guerra de ouro, pintada"]),_("2.500","1d10",135,["corrente fina de ouro com uma opala de fogo","pintura antiga, obra-prima","manto de seda e veludo bordado, cravejado de várias pedras da lua","bracelete de platina com uma safira","luva bordada, cravejada de lascas de joias","tornozeleira cravejada de joias","caixa de música de ouro","tiara de ouro com quatro águas-marinhas","tapa-olho com um olho falso de safira azul e pedra da lua","colar de pequenas pérolas rosadas"],['Resultado 6: o livro em português traz "peúga cheia de joias". Na regra original, é uma tornozeleira cravejada de joias.']),_("7.500","1d8",135,["coroa de ouro cravejada de joias","anel de platina cravejado de joias","estatueta pequena de ouro cravejada de rubis","taça de ouro cravejada de esmeraldas","caixa de joias de ouro com filigrana de platina","sarcófago infantil de ouro, pintado","tabuleiro de jogo de jade com peças de ouro maciço","chifre de beber de marfim, cravejado de joias, com filigrana de ouro"]),aa("0 a 4",[["01 a 30","5d6 (17) pc"],["31 a 60","4d6 (14) pp"],["61 a 70","3d6 (10) pe"],["71 a 95","3d6 (10) po"],["96 a 00","1d6 (3) pl"]]),aa("5 a 10",[["01 a 30","4d6 x 100 (1.400) pc e 1d6 x 10 (35) pe"],["31 a 60","6d6 x 10 (210) pp e 2d6 x 10 (70) po"],["61 a 70","3d6 x 10 (105) pe e 2d6 x 10 (70) po"],["71 a 95","4d6 x 10 (140) po"],["96 a 00","2d6 x 10 (70) po e 3d6 (10) pl"]]),aa("11 a 16",[["01 a 20","4d6 x 100 (1.400) pp e 1d6 x 100 (350) po"],["21 a 35","1d6 x 100 (350) pe e 1d6 x 100 (350) po"],["36 a 75","2d6 x 100 (700) po e 1d6 x 10 (35) pl"],["76 a 00","2d6 x 100 (700) po e 2d6 x 10 (70) pl"]]),aa("17 ou mais",[["01 a 15","2d6 x 1.000 (7.000) pe e 8d6 x 100 (2.800) po"],["16 a 55","1d6 x 1.000 (3.500) po e 1d6 x 100 (350) pl"],["56 a 00","1d6 x 1.000 (3.500) po e 2d6 x 100 (700) pl"]]),ea("0 a 4",137,"6d6 x 100 (2.100) pc, 3d6 x 100 (1.050) pp e 2d6 x 10 (70) po",[["01 a 06","",""],["07 a 16",oa,""],["17 a 26",j,""],["27 a 36",H,""],...u(["37 a 44","45 a 52","53 a 60"],[oa,j,H],l("1d6 vezes","A")),...u(["61 a 65","66 a 70","71 a 75"],[oa,j,H],l("1d4 vezes","B")),...u(["76 a 78","79 a 80","81 a 85"],[oa,j,H],l("1d4 vezes","C")),...u(["86 a 92","93 a 97"],[j,H],l("1d4 vezes","F")),...u(["98 a 99","00"],[j,H],l("uma vez","G"))]),ea("5 a 10",137,"2d6 x 100 (700) pc, 2d6 x 1.000 (7.000) pp, 6d6 x 100 (2.100) po e 3d6 x 10 (105) pl",[["01 a 04","",""],["05 a 10",j,""],["11 a 16",X,""],["17 a 22",O,""],["23 a 28",S,""],...u(["29 a 32","33 a 36","37 a 40","41 a 44"],[j,X,O,S],l("1d6 vezes","A")),...u(["45 a 49","50 a 54","55 a 59","60 a 63"],[j,X,O,S],l("1d4 vezes","B")),...u(["64 a 66","67 a 69","70 a 72","73 a 74"],[j,X,O,S],l("1d4 vezes","C")),...u(["75 a 76","77 a 78","79","80"],[j,X,O,S],l("uma vez","D")),...u(["81 a 84","85 a 88","89 a 91","92 a 94"],[j,X,O,S],l("1d4 vezes","F")),...u(["95 a 96","97 a 98"],[O,S],l("1d4 vezes","G")),...u(["99","00"],[O,S],l("uma vez","H"))]),ea("11 a 16",138,"4d6 x 1.000 (14.000) po e 5d6 x 100 (1.750) pl",[["01 a 03","",""],["04 a 06",S,""],["07 a 10",Ca,""],["11 a 12",Da,""],["13 a 15",pa,""],...u(["16 a 19","20 a 23","24 a 26","27 a 29"],V,Ta),...u(["30 a 35","36 a 40","41 a 45","46 a 50"],V,l("1d6 vezes","C")),...u(["51 a 54","55 a 58","59 a 62","63 a 66"],V,l("1d4 vezes","D")),...u(["67 a 68","69 a 70","71 a 72","73 a 74"],V,l("uma vez","E")),...u(["75 a 76","77 a 78","79 a 80","81 a 82"],V,Fa),...u(["83 a 85","86 a 88","89 a 90","91 a 92"],V,l("1d4 vezes","H")),...u(["93 a 94","95 a 96","97 a 98","99 a 00"],V,l("uma vez","I"))],[ba]),ea("17 ou mais",139,"12d6 x 1.000 (42.000) po e 8d6 x 1.000 (28.000) pl",[["01 a 02","",""],...u(["03 a 05","06 a 08","09 a 11","12 a 14"],J,l("1d8 vezes","C")),...u(["15 a 22","23 a 30","31 a 38","39 a 46"],J,l("1d6 vezes","D")),...u(["47 a 52","53 a 58","59 a 63","64 a 68"],J,l("1d6 vezes","E")),...u(["69","70","71","72"],J,l("1d4 vezes","G")),...u(["73 a 74","75 a 76","77 a 78","79 a 80"],J,l("1d4 vezes","H")),...u(["81 a 85","86 a 90","91 a 95","96 a 00"],J,l("1d4 vezes","I"))],[ba,"Platina: o livro em português traz 8d6 x 100 (2.800) pl. Na regra original, são 8d6 x 1.000 (28.000) pl."]),a(ca,"Tabelas de A a I","Itens mágicos aleatórios: como usar",144,`Quando usar: ao sortear uma pilha de tesouro, se o resultado indica um ou mais itens mágicos, o item específico sai da tabela de letra indicada, de A a I.
O que cada tabela reúne: A, B, C, D e E trazem itens menores, quase todos consumíveis, em ordem crescente de raridade. F, G, H e I trazem itens maiores e permanentes, também em ordem crescente.
Várias rolagens: quando a pilha manda rolar mais de uma vez, cada rolagem dá um item, e o mesmo item pode sair de novo.
Nomes: os itens aparecem com o nome usado na consulta de itens mágicos deste site.`),E("A",144,"itens menores comuns e incomuns",[["01 a 50","Poção de Cura"],["51 a 60","Pergaminho de Magia (truque)"],["61 a 70","Poção de Escalar"],["71 a 90","Pergaminho de Magia (1º nível)"],["91 a 94","Pergaminho de Magia (2º nível)"],["95 a 98","Poção de Cura Maior"],["99","Mochila de Carga"],["00","Globo de Fluxo"]]),E("B",144,"itens menores incomuns",[["01 a 15","Poção de Cura Maior"],["16 a 22","Poção de Sopro de Fogo"],["23 a 29","Poção de Resistência"],["30 a 34","Munição +1"],["35 a 39","Poção de Amizade Animal"],["40 a 44","Poção de Força do Gigante da Colina"],["45 a 49","Poção de Aumentar"],["50 a 54","Poção de Respirar na Água"],["55 a 59","Pergaminho de Magia (2º nível)"],["60 a 64","Pergaminho de Magia (3º nível)"],["65 a 67","Mochila de Carga"],["68 a 70","Unguento de Keoghtom"],["71 a 73","Óleo Escorregadio"],["74 a 75","Pó do Desaparecimento"],["76 a 77","Pó da Seca"],["78 a 79","Pó de Espirrar e Tossir"],["80 a 81","Gema Elemental"],["82 a 83","Filtro do Amor"],...B(84,["Jarro de Alquimia","Capa de Respirar na Água","Manto da Arraia","Globo de Fluxo","Óculos Noturnos","Elmo de Compreensão de Idiomas","Bastão Imóvel","Lanterna de Revelação","Armadura do Marinheiro","Armadura de Mitral","Poção de Envenenamento","Anel de Natação","Robe dos Itens Úteis","Corda de Escalada","Sela do Cavaleiro","Varinha de Detectar Magia","Varinha de Segredos"])],["Mochila de Carga: o livro em português traz a faixa 65 a 69, que se sobrepõe à seguinte. Na regra original, é 65 a 67."]),E("C",145,"itens menores raros",[["01 a 15","Poção de Cura Superior"],["16 a 22","Pergaminho de Magia (4º nível)"],["23 a 27","Munição +2"],["28 a 32","Poção de Clarividência"],["33 a 37","Poção de Encolher"],["38 a 42","Poção de Forma Gasosa"],["43 a 47","Poção de Força do Gigante do Gelo"],["48 a 52","Poção de Força do Gigante de Pedra"],["53 a 57","Poção de Heroísmo"],["58 a 62","Poção de Invulnerabilidade"],["63 a 67","Poção de Ler Mentes"],["68 a 72","Pergaminho de Magia (5º nível)"],["73 a 75","Elixir de Saúde"],["76 a 78","Óleo de Forma Etérea"],["79 a 81","Poção de Força do Gigante do Fogo"],["82 a 84","Pena de Quaal"],["85 a 87","Pergaminho de Proteção"],["88 a 89","Saco de Feijões"],["90 a 91","Contas de Força"],...B(92,["Carrilhão de Abertura","Decantador de Água Infinita","Olhos de Visão Momentânea","Barco Dobrável","Sacola Prestativa de Heward","Ferraduras da Velocidade","Colar de Bolas de Fogo","Periapto de Saúde","Pedras de Mensagem"])],["Resultado 01 a 15: o livro em português traz Poção de Cura Maior. Na regra original, é a Poção de Cura Superior, que é rara como o resto da tabela.","Faixas: o livro em português traz 28 a 34, 33 a 39 e 38 a 44, que se sobrepõem, e ainda 82 a 74 e dois resultados 98. As faixas acima são as da regra original."]),E("D",145,"itens menores muito raros",[["01 a 20","Poção de Cura Suprema"],["21 a 30","Poção de Invisibilidade"],["31 a 40","Poção de Velocidade"],["41 a 50","Pergaminho de Magia (6º nível)"],["51 a 57","Pergaminho de Magia (7º nível)"],["58 a 62","Munição +3"],["63 a 67","Óleo de Precisão"],["68 a 72","Poção de Voo"],["73 a 77","Poção de Força do Gigante das Nuvens"],["78 a 82","Poção de Longevidade"],["83 a 87","Poção de Vitalidade"],["88 a 92","Pergaminho de Magia (8º nível)"],["93 a 95","Ferraduras do Zéfiro"],["96 a 98","Pigmentos Maravilhosos de Nolzur"],["99","Bolsa Devoradora"],["00","Buraco Portátil"]]),E("E",145,"itens menores lendários",[["01 a 30","Pergaminho de Magia (8º nível)"],["31 a 55","Poção de Força do Gigante da Tempestade"],["56 a 70","Poção de Cura Suprema"],["71 a 85","Pergaminho de Magia (9º nível)"],["86 a 93","Solvente Universal"],["94 a 98","Flecha Assassina"],["99 a 00","Cola Soberana"]]),E("F",146,"itens maiores incomuns",[["01 a 15","Arma +1"],["16 a 18","Escudo +1"],["19 a 21","Escudo Sentinela"],...na(22,["Amuleto de Proteção contra Detecção e Localização","Botas Élficas","Botas de Caminhar e Saltar","Braçadeiras de Arquearia","Broche do Escudo","Vassoura Voadora","Manto Élfico","Manto de Proteção","Manoplas de Força do Ogro","Chapéu de Disfarce","Azagaia de Relâmpago","Pérola do Poder","Bastão Guardião de Pactos +1","Sandálias de Patas de Aranha","Cajado da Víbora","Cajado da Píton","Espada da Vingança","Tridente de Comandar Peixes","Varinha de Mísseis Mágicos","Varinha do Arcano de Guerra +1","Varinha de Teia","Arma de Alerta"]),...B(66,["Armadura de Adamante (cota de malha)","Armadura de Adamante (camisão de malha)","Armadura de Adamante (brunea)","Bolsa de Truques (cinza)","Bolsa de Truques (ferrugem)","Bolsa de Truques (bronze)","Botas do Inverno","Diadema da Destruição","Baralho das Ilusões","Garrafa de Fumaça Eterna","Olhos do Encantamento","Olhos de Águia","Estátua de Poderes Incríveis (Corvo de Prata)","Gema da Luminosidade","Luvas de Apanhar Projéteis","Luvas de Nadar e Escalar","Luvas do Ladrão","Tiara do Intelecto","Elmo de Telepatia","Instrumento dos Bardos (Alaúde de Doss)","Instrumento dos Bardos (Bandolim de Fochlucan)","Instrumento dos Bardos (Cítara de Mac-Fuirmidh)","Medalhão de Pensamentos","Colar de Adaptação","Periapto de Cicatrização","Flauta Assombrada","Flauta dos Esgotos","Anel de Saltar","Anel de Escudo Mental","Anel de Calor","Anel de Andar na Água","Aljava de Ehlonna","Pedra da Boa Sorte","Leque do Vento","Botas Aladas"])]),E("G",147,"itens maiores raros",[["01 a 11","Arma +2"],["12 a 14","Estátua de Poderes Incríveis, sorteada em 1d8: 1 Grifo de Bronze, 2 Mosca de Ébano, 3 Leões Dourados, 4 Bodes de Marfim, 5 Elefante de Mármore, 6 a 7 Cachorro de Ônix, 8 Coruja de Serpentina"],...B(15,["Armadura de Adamante (peitoral)","Armadura de Adamante (cota de talas)","Amuleto de Saúde","Armadura de Vulnerabilidade","Escudo Apanhador de Flechas","Cinto dos Anões","Cinturão de Força do Gigante da Colina","Machado Furioso","Botas de Levitação","Botas de Velocidade","Bacia de Comandar Elementais da Água","Braceletes de Defesa","Braseiro de Comandar Elementais do Fogo","Capa do Saltimbanco","Incensório de Comandar Elementais do Ar","Cota de malha +1","Armadura de Resistência (cota de malha)","Camisão de malha +1","Armadura de Resistência (camisão de malha)","Manto de Deslocamento","Manto do Morcego","Cubo de Força","Fortaleza Instantânea de Daern","Adaga de Envenenamento","Algemas Dimensionais","Matadora de Dragões","Malha Élfica","Língua Flamejante","Gema de Visão","Matador de Gigantes","Couro Batido Encantador","Elmo de Teletransporte","Trombeta da Destruição","Trombeta do Valhalla (de prata ou de latão)","Instrumento dos Bardos (Mandolim de Canaith)","Instrumento dos Bardos (Lira de Cli)","Pedra Iônica (Prontidão)","Pedra Iônica (Proteção)","Pedra Iônica (Armazenamento)","Pedra Iônica (Sustento)","Faixas de Ferro de Bilarro","Armadura de couro +1","Armadura de Resistência (couro)","Maça do Rompimento","Maça da Destruição","Maça do Terror","Manto de Resistência à Magia","Corrente de Contas de Oração","Periapto de Proteção contra Veneno","Anel de Cativar Animais","Anel de Evasão","Anel de Queda Suave","Anel de Ação Livre","Anel de Proteção","Anel de Resistência","Anel de Armazenar Magia","Anel do Aríete","Anel de Visão de Raio-X","Robe dos Olhos","Bastão de Obediência","Bastão Guardião de Pactos +2","Corda de Estrangulamento","Brunea +1","Armadura de Resistência (brunea)","Escudo +2","Escudo de Atração de Projéteis","Cajado de Enfeitiçar","Cajado de Cura","Cajado de Enxame de Insetos","Cajado das Florestas","Cajado de Definhamento","Pedra de Comandar Elementais da Terra","Lâmina do Sol","Espada do Furto de Vidas","Espada do Sangramento","Bastão do Tentáculo","Arma Viciosa","Varinha de Obrigação","Varinha de Detecção de Inimigos","Varinha de Medo","Varinha de Bolas de Fogo","Varinha de Relâmpagos","Varinha de Paralisia","Varinha do Arcano de Guerra +2","Varinha das Maravilhas","Asas Voadoras"])]),E("H",148,"itens maiores muito raros",[["01 a 10","Arma +3"],...na(11,["Amuleto dos Planos","Tapete Voador","Bola de Cristal, na versão muito rara","Anel de Regeneração","Anel de Estrelas Cadentes","Anel de Telecinésia","Robe das Cores Cintilantes","Robe das Estrelas","Bastão de Absorção","Bastão de Prontidão","Bastão de Segurança","Bastão Guardião de Pactos +3","Cimitarra de Velocidade","Escudo +3","Cajado do Fogo","Cajado do Frio","Cajado do Poder","Cajado de Ataque","Cajado de Trovão e Relâmpago","Espada Decepadora","Varinha de Metamorfose","Varinha do Arcano de Guerra +3"]),...B(55,["Armadura de Adamante (meia-armadura)","Armadura de Adamante (placas)","Escudo Animado","Cinturão de Força do Gigante do Fogo","Cinturão de Força do Gigante do Gelo ou de Pedra","Peitoral +1","Armadura de Resistência (peitoral)","Vela de Invocação","Cota de malha +2","Camisão de malha +2","Manto da Aranha","Espada Dançarina","Armadura Demoníaca","Brunea de Escamas de Dragão","Armadura Anã","Arremessador Anão","Garrafa do Efreeti","Estátua de Poderes Incríveis (Corcel de Obsidiana)","Marca Congelante","Elmo Brilhante","Trombeta do Valhalla (de bronze)","Instrumento dos Bardos (Harpa de Anstruth)","Pedra Iônica (Absorção)","Pedra Iônica (Agilidade)","Pedra Iônica (Fortitude)","Pedra Iônica (Intuição)","Pedra Iônica (Intelecto)","Pedra Iônica (Liderança)","Pedra Iônica (Força)","Armadura de couro +2","Manual de Saúde Corporal","Manual do Bom Exercício","Manual dos Golens","Manual de Rapidez de Movimentos","Espelho do Aprisionamento","Ladra das Nove Vidas","Arco do Juramento","Brunea +2","Escudo de Proteção contra Magia","Cota de talas +1","Armadura de Resistência (cota de talas)","Armadura de couro batido +1","Armadura de Resistência (couro batido)","Tomo dos Grandes Pensamentos","Tomo de Liderança e Influência","Tomo da Compreensão"])]),E("I",149,"itens maiores lendários",[["01 a 05","Defensora"],["06 a 10","Martelo dos Trovões"],["11 a 15","Lâmina da Sorte"],["16 a 20","Espada da Retaliação"],["21 a 23","Vingadora Sagrada"],["24 a 26","Anel de Invocação de Djinni"],["27 a 29","Anel de Invisibilidade"],["30 a 32","Anel de Refletir Magias"],["33 a 35","Bastão do Grande Poder"],["36 a 38","Cajado do Arcano"],["39 a 41","Espada Vorpal"],...na(42,["Cinturão de Força do Gigante das Nuvens","Peitoral +2","Cota de malha +3","Camisão de malha +3","Manto de Invisibilidade","Bola de Cristal, em uma das versões lendárias","Meia-armadura +1","Frasco de Ferro","Armadura de couro +3","Armadura de placas +1","Robe do Arquimago","Bastão de Ressurreição","Brunea +1","Escaravelho de Proteção","Cota de talas +2","Armadura de couro batido +2","Poço dos Muitos Mundos"]),["76","armadura mágica, sorteada em 1d12: 1 a 2 meia-armadura +2, 3 a 4 armadura de placas +2, 5 a 6 couro batido +3, 7 a 8 peitoral +3, 9 a 10 cota de talas +3, 11 meia-armadura +3, 12 armadura de placas +3"],...B(77,["Dispositivo de Kwalish","Armadura de Invulnerabilidade","Cinturão de Força do Gigante da Tempestade","Cubo do Portal","Baralho das Surpresas","Malha do Efreeti","Armadura de Resistência (meia-armadura)","Trombeta do Valhalla (de ferro)","Instrumento dos Bardos (Harpa de Ollamh)","Pedra Iônica (Grande Absorção)","Pedra Iônica (Maestria)","Pedra Iônica (Regeneração)","Armadura de Placas da Forma Etérea","Armadura de Placas de Resistência","Anel de Comandar Elementais do Ar","Anel de Comandar Elementais da Terra","Anel de Comandar Elementais do Fogo","Anel dos Três Desejos","Anel de Comandar Elementais da Água","Esfera de Aniquilação","Talismã da Bondade Pura","Talismã da Esfera","Talismã do Mal Absoluto","Tomo da Língua Quieta"])],["Resultado 66 a 67: o livro em português traz Brunea +1. Na regra original, é Brunea +3, lendária como o resto da tabela."]),a(b,"Regras","Armadilhas",120,`Onde aparecem: em quase todo lugar. Um passo em falso em uma tumba dispara lâminas, as trepadeiras na entrada de uma gruta agarram e sufocam, uma rede escondida nas árvores cai sobre quem passa.
Mecânicas: fossos, armadilhas de flechas, blocos que caem, salas que enchem de água, lâminas giratórias e tudo o que depende de um mecanismo.
Mágicas: são dispositivos mágicos, que disparam o efeito de uma magia quando ativados, ou magias que funcionam como armadilha, como Glifo de Vigilância e Símbolo.
O que o mestre precisa saber: como a armadilha é acionada, o que ela faz e como os personagens podem detectá-la, desarmá-la ou evitá-la.`),a(b,"Regras","Acionando uma armadilha",120,`Gatilho: a maioria dispara quando uma criatura vai aonde, ou toca o que, o criador queria proteger.
Gatilhos comuns: pisar em uma placa de pressão ou em um trecho falso do piso, puxar um fio esticado, girar uma maçaneta, usar a chave errada em uma fechadura.
Armadilhas mágicas: costumam disparar quando uma criatura entra em uma área ou toca um objeto. Algumas, como Glifo de Vigilância, têm condições mais complicadas, inclusive uma senha que impede o disparo.`),a(b,"Regras","Detectando e desarmando uma armadilha",120,`Sinais: em geral, parte da armadilha fica visível a quem examina com cuidado, como um ladrilho desnivelado sobre a placa de pressão, o brilho de um fio esticado ou furinhos na parede por onde sai o fogo.
Procurar: quem procura ativamente faz um teste de Sabedoria (Percepção) contra a CD da armadilha. O mestre também pode comparar essa CD com a Sabedoria (Percepção) passiva de cada personagem, para saber se alguém nota de passagem.
Desarmar: detectada antes de disparar, a armadilha pode ser desarmada, para sempre ou só pelo tempo de passar. O mestre pode pedir um teste de Inteligência (Investigação) para deduzir o que fazer e depois um teste de Destreza com ferramentas de ladrão para a sabotagem.
Armadilhas mágicas: qualquer personagem pode fazer um teste de Inteligência (Arcanismo) para detectar ou desarmar, além dos testes da descrição, com as mesmas CDs. A magia Dissipar Magia também tem chance de desativar a maioria, e a descrição dá a CD desse teste.
Bom senso: a descrição costuma bastar para julgar se uma ação acha ou frustra a armadilha. Um dado não deve tomar o lugar de uma jogada esperta e de um bom plano.
Sem teste: se a ação revela claramente a armadilha, o personagem a descobre sem rolar. Quem levanta o tapete que cobre a placa de pressão achou o gatilho.
Frustrar sem desarmar: um baú dispara agulhas se é aberto sem puxar as duas alças. Os personagens põem um escudo na frente e o abrem de longe, com uma vara de ferro. A armadilha dispara, mas as agulhas batem no escudo.
Passagem segura: muitas armadilhas têm um meio de serem desligadas ou contornadas, porque quem as montou precisa passar. Pode ser uma alavanca escondida ou uma porta secreta com um caminho por fora.`),a(b,"Regras","Efeitos de armadilha: CD, ataque e dano",121,`Gravidade: a armadilha pode ser inconveniente, perigosa ou mortal. A inconveniente dificilmente mata ou fere gravemente personagens dos níveis indicados. A perigosa provavelmente fere gravemente e pode matar. A mortal provavelmente mata.
Inconveniente: CD de resistência 10 a 11 e bônus de ataque +3 a +5.
Perigosa: CD de resistência 12 a 15 e bônus de ataque +6 a +8.
Mortal: CD de resistência 16 a 20 e bônus de ataque +9 a +12.
Dano do 1º ao 4º nível: inconveniente 1d10, perigosa 2d10, mortal 4d10.
Dano do 5º ao 10º nível: inconveniente 2d10, perigosa 4d10, mortal 10d10.
Dano do 11º ao 16º nível: inconveniente 4d10, perigosa 10d10, mortal 18d10.
Dano do 17º ao 20º nível: inconveniente 10d10, perigosa 18d10, mortal 24d10.`),a(b,"Regras","Armadilhas complexas",121,`O que muda: funciona como a armadilha comum, mas, depois de ativada, executa uma série de ações a cada rodada. Lidar com ela fica parecido com um combate.
Iniciativa: quando dispara, a armadilha rola iniciativa, com o bônus dado na descrição. No turno dela, age de novo: ataca os intrusos em sequência, cria um efeito que muda com o tempo ou impõe outro desafio.
Detectar e desarmar: pelos meios de sempre.
Exemplo: uma sala que enche de água aos poucos. No turno da armadilha, o nível sobe. Depois de várias rodadas, a sala está toda inundada.`),a(b,"Exemplos de armadilhas","Agulha envenenada",122,`Tipo: armadilha mecânica.
Onde fica: escondida na fechadura de um baú trancado, ou de outra coisa que se possa abrir. Abrir sem a chave certa faz a agulha saltar, com uma dose de veneno.
Efeito: a agulha avança 7,5 centímetros para fora da fechadura. A criatura ao alcance sofre 1 de dano perfurante e 2d10 de dano de veneno, e faz um teste de resistência de Constituição CD 15 ou fica envenenada por 1 hora.
Detectar: um teste de Inteligência (Investigação) CD 20 deduz a armadilha pelas alterações feitas na fechadura para alojar a agulha.
Desarmar: um teste de Destreza CD 15 com ferramentas de ladrão tira a agulha da fechadura. A tentativa fracassada de abrir a fechadura dispara a armadilha.`),a(b,"Exemplos de armadilhas","Dardos envenenados",122,`Tipo: armadilha mecânica.
Gatilho: uma placa de pressão escondida. Com mais de 10 quilos sobre ela, molas ou tubos embutidos nas paredes disparam 4 dardos. Uma área pode ter várias placas, cada uma com os seus dardos.
Detectar os furos: os furinhos nas paredes ficam cobertos de pó e teias, ou disfarçados em relevos e pinturas. A CD para notá-los é 15.
Detectar a placa: um teste de Inteligência (Investigação) CD 15 deduz a placa pelas diferenças na argamassa e na pedra, comparadas ao piso em volta.
Evitar: calçar a placa com um cravo de ferro ou outro objeto impede o disparo. Tapar os furos com pano ou cera impede a saída dos dardos.
Ataque: cada dardo faz uma jogada de ataque à distância com +8 contra um alvo sorteado a até 3 metros da placa. A visão não importa para essa jogada. Sem alvos na área, os dardos não acertam nada.
Dano: o alvo sofre 1d4 de dano perfurante e faz um teste de resistência de Constituição CD 15. Sofre 2d10 de dano de veneno se falhar, ou metade se passar.`),a(b,"Exemplos de armadilhas","Esfera de aniquilação (armadilha)",122,`Tipo: armadilha mágica.
Aparência: uma escuridão mágica e impenetrável enche a boca aberta de um rosto de pedra esculpido na parede. A boca é mais ou menos redonda, com 60 centímetros de diâmetro. Não sai som dela, nenhuma luz ilumina o interior, e tudo o que entra é destruído na hora.
Identificar: um teste de Inteligência (Arcanismo) CD 20 revela que a boca contém uma Esfera de Aniquilação que não pode ser controlada nem movida. No resto, é igual à esfera comum.
Atração: em algumas versões, um encantamento no rosto de pedra faz criaturas específicas sentirem uma vontade irresistível de se aproximar e rastejar para dentro da boca, como no efeito de simpatia da magia Antipatia/Simpatia. Dissipar Magia, com CD 18, remove o encantamento.`),a(b,"Exemplos de armadilhas","Esfera rolante",122,`Tipo: armadilha mecânica.
Gatilho: com 10 quilos ou mais sobre a placa de pressão, um alçapão escondido no teto se abre e solta uma esfera de rocha maciça de 3 metros de diâmetro.
Detectar: um teste de Sabedoria (Percepção) CD 15 nota o alçapão e a placa. Examinar o piso com um teste de Inteligência (Investigação) CD 15 revela a placa pelas diferenças na argamassa e na pedra. O mesmo teste, feito no teto, revela o alçapão.
Evitar: calçar a placa com um cravo de ferro ou outro objeto impede o disparo.
A esfera em jogo: ao ser solta, todas as criaturas rolam iniciativa, e a esfera também, com +8. No turno dela, anda 18 metros em linha reta. Ela passa pelo espaço das criaturas, e as criaturas passam pelo dela, tratando-o como terreno difícil.
Dano: sempre que a esfera entra no espaço de uma criatura, ou uma criatura entra no espaço da esfera em movimento, a criatura faz um teste de resistência de Destreza CD 15 ou sofre 10d10 de dano de concussão e cai no chão.
Parar: a esfera para ao bater em uma parede ou barreira parecida. Não vira esquinas, mas bons construtores fazem curvas suaves nos corredores para ela seguir rolando.
Frear: com uma ação, a criatura a até 1,5 metro da esfera faz um teste de Força CD 20. Se passa, o deslocamento da esfera cai em 4,5 metros. Chegando a 0, ela para e deixa de ser ameaça.`,["Iniciativa: o livro em português não traz o bônus de iniciativa da esfera. Na regra original, ela rola iniciativa com +8."]),a(b,"Exemplos de armadilhas","Estátua cuspindo fogo",122,`Tipo: armadilha mágica.
Gatilho: uma placa de pressão escondida. Com mais de 10 quilos sobre ela, uma estátua próxima solta um cone de fogo de 9 metros. A estátua pode ser de qualquer coisa, como um dragão ou um mago conjurando.
Detectar: a CD é 15 para notar a placa e também as marcas leves de queimado no chão e nas paredes. Magia que percebe magia, como Detectar Magia, revela uma aura de evocação em volta da estátua.
Dano: cada criatura no cone faz um teste de resistência de Destreza CD 13. Sofre 4d10 de dano de fogo se falhar, ou metade se passar.
Evitar: calçar a placa com um cravo de ferro ou outro objeto impede o disparo. Dissipar Magia, com CD 13, conjurada na estátua, destrói a armadilha.`),a(b,"Exemplos de armadilhas","Fossos",123,`Tipo: armadilha mecânica, em quatro versões.
Fosso simples: um buraco no chão, coberto por um pano grande preso nas bordas e disfarçado com terra e detritos. A CD para notá-lo é 10. Quem pisa no pano cai e o leva junto, sofrendo dano pela profundidade, em geral 3 metros, às vezes mais.
Fosso escondido: a tampa é feita do mesmo material do piso em volta. Um teste de Sabedoria (Percepção) CD 15 nota a falta de pegadas sobre ela. Um teste de Inteligência (Investigação) CD 15 confirma que o trecho é a tampa de um fosso. Pisada, a tampa se abre como alçapão. O fosso costuma ter de 3 a 6 metros, às vezes mais.
Travar a tampa: detectado o fosso, um cravo de ferro ou objeto parecido, calçado entre a tampa e o piso, impede que ela se abra. A tampa também pode ser selada com Tranca Arcana ou magia parecida.
Fosso trancado: igual ao escondido, mas a tampa tem molas e se fecha depois da queda, prendendo a vítima. Forçá-la exige um teste de Força CD 20. Ela também pode ser arrebentada. De dentro, o personagem pode desarmar as molas com um teste de Destreza CD 15 com ferramentas de ladrão, se alcança e vê o mecanismo. Às vezes há um mecanismo que abre o fosso, em geral atrás de uma porta secreta próxima.
Fosso com estacas: um fosso simples, escondido ou trancado, com estacas afiadas de madeira ou ferro no fundo. Quem cai sofre 2d10 de dano perfurante das estacas, além do dano de queda.
Estacas envenenadas: nas versões piores, quem sofre dano das estacas faz um teste de resistência de Constituição CD 13. Sofre 4d10 de dano de veneno se falhar, ou metade se passar.`),a(b,"Exemplos de armadilhas","Rede caindo",123,`Tipo: armadilha mecânica.
Gatilho: um fio esticado a 7,5 centímetros do chão, entre duas colunas ou árvores, solta uma rede presa no teto e escondida por teias ou folhagem.
Detectar: a CD para notar o fio e a rede é 10.
Desarmar: um teste de Destreza CD 15 com ferramentas de ladrão corta o fio sem disparar. Sem as ferramentas, dá para tentar com desvantagem, usando qualquer arma ou ferramenta de lâmina. Se falha, a armadilha dispara.
Efeito: a rede cai e cobre um quadrado de 3 metros de lado. Quem está na área fica preso sob a rede e impedido. Quem falha em um teste de resistência de Força CD 10 também cai no chão.
Soltar-se: com uma ação, a criatura faz um teste de Força CD 10 e, se passa, solta a si mesma ou outra criatura ao alcance.
Cortar a rede: a rede tem CA 10 e 20 pontos de vida. Causar 5 de dano cortante destrói um quadrado de 1,5 metro de lado e solta quem estava preso nesse trecho.`,["Áreas: o livro em português fala em 3 metros quadrados e 1,5 metro quadrado. Na regra original, são quadrados de 10 e de 5 pés de lado, ou 3 metros e 1,5 metro de lado."]),a(b,"Exemplos de armadilhas","Teto desmoronando",123,`Tipo: armadilha mecânica.
Gatilho: um fio esticado a 7,5 centímetros do chão, entre duas vigas de apoio, derruba os suportes de um trecho instável do teto.
Detectar: a CD para notar o fio é 10. Quem examina as vigas vê com facilidade que elas estão só encaixadas no lugar. O teto acima do fio está em mau estado, e quem o vê percebe o risco de desabar.
Desarmar: um teste de Destreza CD 15 com ferramentas de ladrão desarma o fio sem disparar. Sem as ferramentas, dá para tentar com desvantagem, usando qualquer arma ou ferramenta de lâmina. Se falha, a armadilha dispara. Com uma ação, um personagem também pode derrubar uma viga, o que dispara a armadilha.
Efeito: o teto desaba. Cada criatura sob o trecho instável faz um teste de resistência de Destreza CD 15. Sofre 4d10 de dano de concussão se falhar, ou metade se passar.
Depois: o chão da área fica cheio de entulho e vira terreno difícil.`),a($,"Regras","Doenças",261,`Na história: uma praga assola o reino e põe os aventureiros atrás da cura. Alguém sai de uma tumba fechada há séculos e adoece. Um bruxo ofende um poder sombrio e contrai um mal que se espalha a cada magia.
Surto simples: custa só um pouco dos recursos do grupo e se cura com uma Restauração Menor.
Surto complicado: pode sustentar uma ou mais aventuras, com a busca da cura, a contenção do contágio e as consequências.
Sem regra única: as regras descrevem os efeitos e a cura de cada doença, mas o funcionamento não segue um padrão fixo. Uma doença pode afetar qualquer criatura, passar ou não de uma raça a outra, atingir só constructos ou mortos-vivos, ou varrer um bairro halfling e poupar o resto.
Ajustes: o mestre pode mudar a CD dos testes, o tempo de incubação, os sintomas e o que mais quiser nas doenças de exemplo.`),a($,"Exemplos de doenças","Febre tagarelante",262,`Quem pega: humanoides. Os gnomos são estranhamente imunes.
Sintomas: aparecem 1d4 horas depois da infecção, com febre e desorientação. A criatura ganha um nível de exaustão, que não sai enquanto a doença não é curada.
Risada insana: todo evento de grande tensão, como entrar em combate, sofrer dano, sentir medo ou ter um pesadelo, obriga a um teste de resistência de Constituição CD 13. Se falha, a criatura sofre 1d10 de dano psíquico e fica incapacitada, rindo sem controle, por 1 minuto. Repete o teste no fim de cada turno e encerra a risada se passar.
Contágio: o humanoide que começa o turno a até 3 metros da criatura infectada, durante a risada, faz um teste de resistência de Constituição CD 10 ou também é infectado. Quem passa fica imune à febre dessa criatura por 24 horas.
Recuperação: no fim de cada descanso longo, a criatura infectada faz um teste de resistência de Constituição CD 13. Se passa, a CD desse teste e a do teste contra a risada caem 1d6. Quando a CD chega a 0, a criatura está curada.
Piora: quem falha em três desses testes ganha uma forma de loucura permanente, sorteada.`),a($,"Exemplos de doenças","Praga do esgoto",262,`O que é: nome genérico de vários males que se incubam em esgotos, monturos e pântanos parados, às vezes transmitidos por criaturas desses lugares, como ratos e otyughs.
Infecção: o humanoide mordido por uma criatura portadora, ou que toca lixo ou dejetos contaminados, faz um teste de resistência de Constituição CD 11 ou é infectado.
Sintomas: aparecem em 1d4 dias, com fadiga e cãibras. A criatura sofre um nível de exaustão, recupera só metade dos pontos de vida ao gastar Dados de Vida e não recupera pontos de vida ao terminar um descanso longo.
Evolução: no fim de cada descanso longo, a criatura infectada faz um teste de resistência de Constituição CD 11. Se falha, ganha um nível de exaustão. Se passa, perde um nível de exaustão.
Cura: quando um teste bem-sucedido leva a exaustão abaixo de 1, a criatura está curada.`),a($,"Exemplos de doenças","Decomposição ocular",262,`O que é: uma infecção dolorosa, que faz os olhos sangrarem e acaba cegando a vítima.
Infecção: a besta ou o humanoide que bebe água contaminada faz um teste de resistência de Constituição CD 15 ou é infectado.
Sintomas: um dia depois, a visão começa a embaçar. A criatura sofre -1 nas jogadas de ataque e nos testes de habilidade que dependem da visão.
Piora: no fim de cada descanso longo depois dos sintomas, a penalidade piora em 1. Ao chegar a -5, a vítima fica cega, até a visão ser restaurada por magia como Restauração Menor ou Cura Completa.
Cura: uma flor rara, a eufrásia, que cresce em alguns pântanos. Em uma hora, quem tem proficiência com kit de herbalismo transforma a flor em uma dose de pomada. Aplicada nos olhos antes de um descanso longo, a dose impede a piora depois desse descanso. Com três doses, a doença está curada.`,["Sintomas: o livro em português fala em penalidade nas jogadas de ataque e nos testes de resistência. Na regra original, é nas jogadas de ataque e nos testes de habilidade que dependem da visão."]),a(W,"Regras","Venenos: os quatro tipos",262,`Na sociedade: por serem traiçoeiros e letais, os venenos são ilegais na maior parte das sociedades, mas são a ferramenta preferida de assassinos, drow e outras criaturas malignas.
Contato: age em quem toca o veneno com a pele exposta.
Ferimento: age em quem sofre dano cortante ou perfurante de uma arma ou munição coberta com ele.
Inalação: pó ou gás que age ao ser inalado. Uma dose enche um cubo de 1,5 metro de lado.
Ingestão: a criatura precisa engolir a dose inteira. O mestre pode decidir que uma dose parcial tem efeito menor, como vantagem no teste ou metade do dano em caso de falha.`),a(W,"Regras","Comprando veneno",263,`Lei: em alguns cenários, leis duras proíbem ter e usar veneno. Mesmo assim, um negociante do mercado negro ou um boticário sem escrúpulos pode ter um estoque escondido.
Quem consegue: personagens com contatos no crime compram veneno com relativa facilidade. Os outros podem ter de gastar em investigações e propinas até achar o que procuram.
Preços: cada veneno de exemplo traz o preço sugerido de uma dose.`),a(W,"Regras","Criando e extraindo veneno",263,`Criar: no tempo livre entre aventuras, o personagem com proficiência em kit de venenos usa as regras de fabricação do Livro do Jogador para criar veneno básico. A critério do mestre, pode criar outros tipos. Nem todo ingrediente está à venda, e conseguir alguns pode render uma aventura inteira.
Extrair: o personagem pode tirar o veneno de uma criatura peçonhenta, como uma serpente, um wyvern ou um verme da carniça. A criatura precisa estar incapacitada ou morta.
Teste: a extração leva 1d6 minutos e pede um teste de Inteligência (Natureza) CD 20. Quem não tem proficiência em Natureza pode usar a do kit de venenos.
Resultado: se passa, extrai veneno para uma dose. Se falha, não extrai nada. Se falha por 5 ou mais, sofre o veneno da criatura.`),h("Essência de éter","Inalação","300",`Efeito: a criatura faz um teste de resistência de Constituição CD 15 ou fica envenenada por 8 horas. Envenenada assim, fica inconsciente.
Acordar: a criatura acorda se sofre dano, ou se outra criatura usa uma ação para sacudi-la.`),h("Lágrimas da meia-noite","Ingestão","1.500","Efeito: nada acontece até a meia-noite. Se o veneno não é neutralizado antes, a criatura faz um teste de resistência de Constituição CD 17. Sofre 9d6 de dano de veneno se falhar, ou metade se passar."),h("Malícia","Inalação","250","Efeito: a criatura faz um teste de resistência de Constituição CD 15 ou fica envenenada por 1 hora. Envenenada assim, fica cega."),h("Muco de verme da carniça","Contato","200",`Origem: precisa ser colhido de um verme da carniça morto ou incapacitado.
Efeito: a criatura faz um teste de resistência de Constituição CD 13 ou fica envenenada por 1 minuto. Envenenada assim, fica paralisada.
Resistir: repete o teste no fim de cada turno e encerra o efeito se passar.`),h("Óleo de taggit","Contato","400",`Efeito: a criatura faz um teste de resistência de Constituição CD 13 ou fica envenenada por 24 horas. Envenenada assim, fica inconsciente.
Acordar: a criatura acorda se sofre dano.`),h("Sangue de assassino","Ingestão","150","Efeito: a criatura faz um teste de resistência de Constituição CD 10. Se falha, sofre 1d12 de dano de veneno e fica envenenada por 24 horas. Se passa, sofre metade do dano e não fica envenenada."),h("Sérum da verdade","Ingestão","150","Efeito: a criatura faz um teste de resistência de Constituição CD 11 ou fica envenenada por 1 hora. Envenenada assim, não consegue mentir de propósito, como sob a magia Zona da Verdade."),h("Tintura pálida","Ingestão","250",`Efeito: a criatura faz um teste de resistência de Constituição CD 16 ou sofre 1d6 de dano de veneno e fica envenenada.
A cada 24 horas: a criatura envenenada repete o teste e sofre 1d6 de dano de veneno se falha.
Sem cura: enquanto o veneno dura, o dano que ele causa não pode ser curado por meio nenhum.
Fim: depois de sete testes bem-sucedidos, o efeito acaba e a criatura pode se curar normalmente.`),h("Torpor","Ingestão","600","Efeito: a criatura faz um teste de resistência de Constituição CD 15 ou fica envenenada por 4d6 horas. Envenenada assim, fica incapacitada."),h("Vapores causticantes de othur","Inalação","500",`Efeito: a criatura faz um teste de resistência de Constituição CD 13 ou sofre 3d6 de dano de veneno e passa a repetir o teste no começo de cada turno.
A cada falha seguinte: sofre 1d6 de dano de veneno.
Fim: depois de três testes bem-sucedidos, o veneno acaba.`),h("Veneno de serpente","Ferimento","200",`Origem: precisa ser colhido de uma serpente venenosa gigante morta ou incapacitada.
Efeito: a criatura faz um teste de resistência de Constituição CD 11. Sofre 3d6 de dano de veneno se falhar, ou metade se passar.`),h("Veneno de verme púrpura","Ferimento","2.000",`Origem: precisa ser colhido de um verme púrpura morto ou incapacitado.
Efeito: a criatura faz um teste de resistência de Constituição CD 19. Sofre 12d6 de dano de veneno se falhar, ou metade se passar.`),h("Veneno de wyvern","Ferimento","1.200",`Origem: precisa ser colhido de um wyvern morto ou incapacitado.
Efeito: a criatura faz um teste de resistência de Constituição CD 15. Sofre 7d6 de dano de veneno se falhar, ou metade se passar.`),h("Veneno drow","Ferimento","200",`Origem: em geral, só os drow o fabricam, e só em lugar bem longe da luz do sol.
Efeito: a criatura faz um teste de resistência de Constituição CD 13 ou fica envenenada por 1 hora.
Falha por 5 ou mais: a criatura também fica inconsciente enquanto está envenenada assim. Acorda se sofre dano, ou se outra criatura usa uma ação para sacudi-la.`),a(k,"Regras","Loucura",264,`Quando usar: em uma campanha típica, os personagens não enlouquecem com os horrores que enfrentam. Em uma campanha de horror, a loucura reforça o tema e mostra o quanto as ameaças são medonhas.
O que causa: certas magias, como Contato Extraplanar e Símbolo, e o mestre pode usar estas regras no lugar do efeito descrito na magia. Também doenças, venenos, efeitos planares, como o vento psíquico ou os ventos uivantes do Pandemônio, e alguns artefatos.
Resistir: em geral, com um teste de resistência de Sabedoria ou de Carisma. Se a mesa usa o valor opcional de Sanidade, o teste é de Sanidade.
Três durações: a loucura pode ser de curta duração, de longa duração ou permanente. Efeitos mais comuns causam a de curta duração. Efeitos mais terríveis, ou acumulados, causam as outras.
Curta duração: o personagem sofre um efeito da tabela por 1d10 minutos.
Longa duração: o personagem sofre um efeito da tabela por 1d10 x 10 horas.
Permanente: o personagem ganha um defeito de personalidade da tabela, que dura até ser curado.`),a(k,"Tabelas","Loucura de curta duração",264,`Duração: 1d10 minutos. Role 1d100.
`+R([["01 a 20","o personagem se fecha na própria mente e fica paralisado. O efeito acaba se ele sofre dano"],["21 a 30","fica incapacitado e passa o tempo gritando, rindo ou chorando"],["31 a 40","fica amedrontado e tem de usar a ação e o movimento, a cada rodada, para fugir da fonte do medo"],["41 a 50","começa a balbuciar e não consegue falar normalmente nem conjurar magias"],["51 a 60","tem de usar a ação, a cada rodada, para atacar a criatura mais próxima"],["61 a 70","tem alucinações vívidas e desvantagem nos testes de habilidade"],["71 a 75","faz tudo o que mandam, desde que não seja claramente autodestrutivo"],["76 a 80","sente uma vontade irresistível de comer coisas estranhas, como terra, lodo ou restos"],["81 a 90","fica atordoado"],["91 a 00","cai inconsciente"]])),a(k,"Tabelas","Loucura de longa duração",265,`Duração: 1d10 x 10 horas. Role 1d100.
`+R([["01 a 10","o personagem se sente obrigado a repetir sem parar uma atividade, como lavar as mãos, tocar em coisas, rezar ou contar moedas"],["11 a 20","tem alucinações vívidas e desvantagem nos testes de habilidade"],["21 a 30","sofre de paranoia extrema e tem desvantagem nos testes de Sabedoria e de Carisma"],["31 a 40","sente repulsa intensa por algo, em geral a fonte da loucura, como no efeito de antipatia da magia Antipatia/Simpatia"],["41 a 45","tem um delírio poderoso. O mestre escolhe uma poção, e o personagem imagina estar sob o efeito dela"],["46 a 55","apega-se a um amuleto da sorte, pessoa ou objeto, e tem desvantagem nas jogadas de ataque, nos testes de habilidade e nos testes de resistência a mais de 9 metros dele"],["56 a 65","fica cego, com 25 por cento de chance, ou surdo, com 75 por cento"],["66 a 75","tem tremores ou tiques sem controle, com desvantagem nas jogadas de ataque, nos testes de habilidade e nos testes de resistência que usam Força ou Destreza"],["76 a 85","sofre amnésia parcial. Sabe quem é e mantém os traços raciais e as características de classe, mas não reconhece as pessoas nem lembra de nada anterior à loucura"],["86 a 90","sempre que sofre dano, faz um teste de resistência de Sabedoria CD 15 ou é afetado como se tivesse falhado contra a magia Confusão, por 1 minuto"],["91 a 95","perde a fala"],["96 a 00","cai inconsciente, e nem sacudidas nem dano o acordam"]])),a(k,"Tabelas","Loucura permanente",265,`Duração: até ser curada. O personagem ganha um defeito de personalidade. Role 1d100.
`+R([["01 a 15","só a bebida o mantém são"],["16 a 25","guarda tudo o que encontra"],["26 a 30","tenta ficar parecido com alguém que conhece, adotando as roupas, os modos e o nome da pessoa"],["31 a 35","precisa distorcer a verdade, exagerar ou mentir para parecer interessante"],["36 a 45","só o próprio objetivo importa, e ele ignora todo o resto para alcançá-lo"],["46 a 50","tem dificuldade de se importar com o que acontece em volta"],["51 a 55","incomoda-se com o modo como as pessoas o julgam o tempo todo"],["56 a 70","considera-se a pessoa mais esperta, sábia, forte, rápida e bela que conhece"],["71 a 80","está convencido de que inimigos poderosos o caçam, com agentes por toda parte, e de que é vigiado o tempo todo"],["81 a 85","só confia em uma pessoa, um amigo especial que só ele vê"],["86 a 95","não leva nada a sério. Quanto mais grave a situação, mais graça acha"],["96 a 00","descobriu que gosta muito de matar"]])),a(k,"Regras","Curando a loucura",265,`Suprimir: a magia Acalmar Emoções suprime os efeitos da loucura.
Curta e longa duração: a magia Restauração Menor livra o personagem. Conforme a origem da loucura, Remover Maldição ou Dissipar o Bem e o Mal também podem funcionar.
Permanente: exige Restauração Maior ou magia mais poderosa.`),a(ra,"Regras","Despesas recorrentes",126,`O que são: além do estilo de vida, o aventureiro que tem propriedade, negócio ou serviçais contratados paga as despesas que vêm com isso.
Como se consegue uma propriedade: comprando com o tesouro, tomando à força, tirando a carta certa de um Baralho das Surpresas ou por outro meio. É comum depois do 10º nível.
Pagamento: o custo de manutenção é pago a cada 30 dias. Como o grupo passa a maior parte do tempo fora, o quadro inclui um mordomo que faz os pagamentos na ausência dele.
O que o custo inclui: tudo o que mantém a propriedade em ordem, com o salário dos serviçais. Se a propriedade rende algo que abate a despesa, como taxas, dízimos, doações ou vendas, isso já está descontado na tabela.
Residência comum: não entra na tabela, porque já faz parte do estilo de vida do Livro do Jogador.
Serviçais: a diferença entre treinado e destreinado está no Livro do Jogador.`),a(ra,"Tabelas","Custos de manutenção",127,`Como ler: custo total por dia, serviçais treinados e serviçais destreinados.
`+Q([["Abadia","20 po por dia, 5 treinados e 25 destreinados"],["Cabana de caça","5 pp por dia, 1 treinado e nenhum destreinado"],["Estalagem de beira de estrada","10 po por dia, 5 treinados e 10 destreinados"],["Estalagem de cidade ou metrópole","5 po por dia, 1 treinado e 5 destreinados"],["Fazenda","5 pp por dia, 1 treinado e 2 destreinados"],["Fortaleza ou castelo pequeno","100 po por dia, 50 treinados e 50 destreinados"],["Loja","2 po por dia, 1 treinado e nenhum destreinado"],["Palácio ou castelo grande","400 po por dia, 200 treinados e 100 destreinados"],["Posto comercial","10 po por dia, 4 treinados e 2 destreinados"],["Posto avançado ou forte","50 po por dia, 20 treinados e 40 destreinados"],["Residência nobre","10 po por dia, 3 treinados e 15 destreinados"],["Salão de guilda de cidade ou metrópole","5 po por dia, 5 treinados e 3 destreinados"],["Templo grande","25 po por dia, 10 treinados e 10 destreinados"],["Templo pequeno","1 po por dia, 2 treinados e nenhum destreinado"],["Torre fortificada","25 po por dia, 10 treinados e nenhum destreinado"]])),a(ra,"Regras","Negócios e tropas",127,`Negócios: o negócio de um aventureiro pode render o bastante para pagar a própria manutenção. O dono precisa cuidar dele de tempos em tempos, entre as aventuras, com a atividade Conduzindo um negócio.
Castelos e fortalezas: contratam soldados, com as estatísticas de veterano e de guarda do Manual dos Monstros.
Outras propriedades: estalagens de estrada, postos avançados, fortes, palácios e templos contam com defensores menos experientes, com as estatísticas de guarda.
Na tabela: esses combatentes são a maior parte dos serviçais treinados da propriedade.`),a(x,"Regras","Tempo livre na campanha",127,`Para que serve: dias, semanas ou meses entre as aventuras alongam a campanha no tempo e seguram o ritmo de ganho de níveis, para o grupo não ficar poderoso depressa demais.
Ligação com o mundo: quem tem uma taverna na vila, ou passa o tempo com os moradores, reage mais às ameaças contra o lugar.
Conforme o nível sobe: os personagens ficam mais influentes e assumem projetos longos, como erguer uma fortaleza. Em níveis baixos passam dias ou semanas entre as aventuras. Em níveis altos, meses ou anos.
Atividades: as do Livro do Jogador continuam valendo. O mestre libera, das atividades extras, as que combinam com a campanha e com os personagens.`),a(x,"Atividades","Construindo uma fortaleza",128,`Terreno: antes da obra, o personagem precisa de um lote de terra. Dentro de um reino, precisa de um alvará régio, que autoriza a administrar a terra em nome da coroa, de uma concessão de terras, que dá a custódia enquanto durar a lealdade à coroa, ou de uma escritura, que prova a posse. A terra também pode vir por herança ou por outro meio.
Como se obtém: alvarás e concessões costumam ser recompensa por serviços prestados, mas podem ser comprados. Escrituras podem ser compradas ou herdadas.
Preço da terra: uma propriedade pequena sai por 100 a 1.000 po. Uma grande custa 5.000 po ou mais, quando está à venda.
Obra: com a terra garantida, o personagem precisa de material e de mão de obra. O custo da tabela já inclui os dois, e o tempo supõe que ele usa o tempo livre para supervisionar.
Ausência: a obra continua sem o personagem, mas cada dia de ausência soma 3 dias ao tempo de construção.
`+Q([["Abadia","50.000 po e 400 dias"],["Forte ou castelo pequeno","50.000 po e 400 dias"],["Palácio ou castelo grande","500.000 po e 1.200 dias"],["Posto comercial","5.000 po e 60 dias"],["Posto avançado ou forte","15.000 po e 100 dias"],["Residência nobre com feudo","25.000 po e 150 dias"],["Salão de guilda de cidade ou metrópole","5.000 po e 60 dias"],["Templo","50.000 po e 400 dias"],["Torre fortificada","15.000 po e 100 dias"]])),a(x,"Atividades","Farreando",128,`O que é: festas, bebedeiras, jogos de azar e o que mais ajudar a esquecer os perigos das aventuras.
Custo: o personagem gasta como se mantivesse um estilo de vida rico.
Resultado: no fim do período, o jogador rola 1d100, soma o nível do personagem e consulta a tabela. O mestre também pode escolher o resultado.
`+R([["01 a 10","você fica preso por 1d4 dias no fim do período, por desordem e perturbação da paz. Pode pagar uma multa de 10 po para não ficar preso, ou tentar resistir à prisão"],["11 a 20","você acorda em um lugar estranho, sem lembrar como chegou, e foi roubado em 3d6 x 5 po"],["21 a 30","você faz um inimigo. Uma pessoa, um negócio ou uma organização passa a ser hostil a você. O mestre define quem é, e você decide como o ofendeu"],["31 a 40","você se envolve em um romance relâmpago. Role 1d20. De 1 a 5, o romance acaba mal. De 6 a 10, acaba em bons termos. De 11 a 20, continua. Você define quem é a pessoa, com aprovação do mestre. Se acaba mal, você pode ganhar um defeito novo. Se acaba bem ou continua, a pessoa pode virar um vínculo novo"],["41 a 80","você ganha um pouco no jogo e recupera o que gastou com o estilo de vida no período"],["81 a 90","você ganha um pouco no jogo, recupera o que gastou com o estilo de vida no período e ainda fica com 1d20 x 4 po"],["91 ou mais","você faz uma pequena fortuna no jogo, recupera o que gastou com o estilo de vida no período e ganha 4d6 x 10 po. A farra vira lenda no lugar"]])),a(x,"Atividades","Realizando rituais sagrados",129,`Quem pode: um personagem religioso, em um templo ligado ao deus que venera. Entre um ritual e outro, ele medita e reza.
Como participa: o sacerdote do templo conduz os ritos, que podem incluir casamentos, funerais e ordenações. O leigo oferece sacrifícios ou ajuda um sacerdote.
Benefício: quem passa pelo menos 10 dias nessa atividade ganha inspiração no começo de cada dia, pelos 2d6 dias seguintes.`),a(x,"Atividades","Conduzindo um negócio",129,`Quando acontece: o personagem herda uma ferraria, ou o grupo recebe terras de cultivo ou uma taverna como recompensa, e decide manter o negócio.
Resultado: o jogador rola 1d100, soma os dias gastos na atividade, até o máximo de 30, e consulta a tabela.
Dívida: se o resultado manda pagar e o personagem não paga, o negócio começa a afundar. Cada dívida não paga dá -10 nas próximas jogadas nesta tabela.
`+R([["01 a 20","você paga uma vez e meia o custo de manutenção do negócio por cada um dos dias"],["21 a 30","você paga o custo de manutenção inteiro por cada um dos dias"],["31 a 40","você paga metade do custo de manutenção por cada um dos dias. O lucro cobre a outra metade"],["41 a 60","o negócio cobre o próprio custo de manutenção por cada um dos dias"],["61 a 80","o negócio cobre o próprio custo por cada um dos dias e dá lucro de 1d6 x 5 po"],["81 a 90","o negócio cobre o próprio custo por cada um dos dias e dá lucro de 2d8 x 5 po"],["91 ou mais","o negócio cobre o próprio custo por cada um dos dias e dá lucro de 3d10 x 5 po"]])),a(x,"Atividades","Ganhando renome",129,`O que é: o personagem melhora o renome em uma organização, fazendo pequenos serviços para ela e convivendo com os membros entre as aventuras.
Tempo: depois de um número de dias igual ao renome atual multiplicado por 10, o renome sobe 1.`),a(x,"Atividades","Espalhando boatos",131,`Para que serve: mexer com a opinião pública para derrubar um vilão ou levantar um aliado. O boato bem feito melhora a posição de alguém na comunidade ou o joga em um escândalo.
Boato bom: simples, concreto, difícil de desmentir e de acordo com o que o povo quer acreditar sobre o alvo.
Tempo: 2d6 dias em uma vila, 4d6 dias em uma cidade e 6d6 dias em uma metrópole.
Sem interrupção: na cidade e na metrópole, o tempo precisa ser contínuo. Se o personagem para por alguns dias para se aventurar, o boato morre sem efeito.
Custo: 1 po por dia, com bebida, presença em eventos e gastos do tipo.
Teste: no fim do período, Carisma (Enganação ou Persuasão) CD 15. Se passa, a atitude geral da comunidade em relação ao alvo muda um passo para amigável ou para hostil, à escolha do personagem. Se falha, o boato não pega, e novas tentativas de espalhá-lo fracassam.
Limite: mudar a atitude geral não muda a de todos. Cada um pode manter a própria opinião, ainda mais quem já lidou pessoalmente com o alvo.`),a(x,"Regras","Criando atividades em tempo livre",131,`Aventura em primeiro lugar: a atividade nunca deve tirar dos personagens a necessidade ou a vontade de sair em aventura.
Custo em dinheiro: atividade que custa ouro dá ao grupo onde gastar o tesouro.
Ganchos: atividade que revela ganchos de aventura e fatos novos da campanha ajuda a antecipar eventos e conflitos.
Tabela: para a atividade que será repetida com resultados variados, vale montar uma tabela de efeitos aleatórios nos moldes das deste capítulo.
Bônus: se a classe, uma proficiência ou o antecedente do personagem combina com a atividade, o mestre pode dar bônus nos testes de habilidade feitos para concluí-la.`),a(x,"Regra variante","Treinando para ganhar níveis",131,`Variante: o mestre pode exigir tempo livre de treino ou de estudo antes de o personagem receber os benefícios de um nível novo.
Como funciona: com a experiência suficiente, o personagem treina pelo número de dias da tabela antes de ganhar as características de classe do nível. O custo vale pelo treino inteiro.
`+Q([["Do 2º ao 4º nível","10 dias e 20 po"],["Do 5º ao 10º nível","20 dias e 40 po"],["Do 11º ao 16º nível","30 dias e 60 po"],["Do 17º ao 20º nível","40 dias e 80 po"]])),a(ta,"Criar","Construindo itens mágicos",128,`Opcional: os itens mágicos são decisão do mestre. Ele pode permitir que os personagens fabriquem os próprios.
Requisitos: uma fórmula que descreve a fabricação do item. Ser conjurador com espaços de magia. Ser capaz de conjurar toda magia que o item produz. Ter o nível mínimo da raridade.
Exemplo: um personagem de 3º nível com espaços de magia e a magia Mísseis Mágicos pode fazer uma Varinha de Mísseis Mágicos, item incomum. O mesmo personagem pode fazer uma arma +1, também incomum, sem precisar de magia nenhuma.
Material e lugar: o mestre pode exigir materiais ou locais especiais, como suprimentos de alquimista para uma poção, ou lava para forjar uma Língua Flamejante.
`+Q([["Comum","100 po, nível mínimo 3"],["Incomum","500 po, nível mínimo 3"],["Raro","5.000 po, nível mínimo 6"],["Muito raro","50.000 po, nível mínimo 11"],["Lendário","500.000 po, nível mínimo 17"]])+`
Ritmo: o trabalho avança 25 po por dia, com 8 horas de trabalho, até o custo inteiro estar pago. Um item incomum leva 20 dias e custa 500 po. O mestre pode ajustar os custos.
Magia do item: se o item produz uma magia, o criador gasta um espaço de magia do nível dela em cada dia de trabalho, com os componentes materiais em mãos.
Componentes consumidos: se a magia consome componentes, a fabricação também consome. Uma vez só, se o item produz a magia uma única vez, como um Pergaminho de Magia. Uma vez por dia de trabalho, nos outros casos.
Trabalho em grupo: vários personagens podem fabricar juntos, se cada um tem o nível exigido. Juntam magias, espaços de magia e componentes, desde que todos participem do processo inteiro. Cada um soma 25 po de trabalho por dia.
Quais itens: em regra, os do capítulo de tesouro. O mestre pode deixar o jogador projetar um item próprio.
Estilo de vida: enquanto fabrica, o personagem mantém um estilo de vida modesto sem pagar o 1 po por dia, ou um confortável pela metade do custo.`,["Nível mínimo: a tabela do livro em português traz 3º, 5º, 9º, 13º e 17º. Na regra original os níveis são 3º, 3º, 6º, 11º e 17º, e o próprio exemplo do livro, de um personagem de 3º nível fazendo um item incomum, só funciona com eles."]),a(ta,"Vender","Vendendo itens mágicos",129,`Quem compra: pouca gente pode pagar por um item mágico, e menos gente ainda sabe onde achar um. Os aventureiros são exceção.
O que pode ser vendido: itens comuns, incomuns, raros e muito raros. Itens lendários e artefatos não têm preço e não são vendidos no tempo livre: achar comprador para eles rende uma aventura.
Onde: só em uma metrópole, ou em outro lugar com gente rica interessada em itens mágicos.
Procurar comprador: para cada item, um teste de Inteligência (Investigação) CD 20. Outro personagem pode gastar o próprio tempo livre ajudando, o que dá vantagem.
Se falha: nenhum comprador aparece depois de 10 dias de busca.
Se passa: o comprador aparece depois do número de dias da raridade.
Vários itens: o personagem pode procurar compradores para vários itens de uma vez, com um teste para cada um. As buscas correm ao mesmo tempo e os dias não se somam. Vale a mais demorada.
`+Q([["Comum","preço base 100 po, comprador em 1d4 dias, +10 na jogada da oferta"],["Incomum","preço base 500 po, comprador em 1d6 dias, sem modificador"],["Raro","preço base 5.000 po, comprador em 1d8 dias, -10 na jogada da oferta"],["Muito raro","preço base 50.000 po, comprador em 1d10 dias, -20 na jogada da oferta"]])+`
Oferta: para cada item, o jogador rola 1d100, aplica o modificador da raridade e soma o resultado de um teste de Carisma (Persuasão).
`+R([["20 ou menos","um comprador oferece um décimo do preço base"],["21 a 40","um comprador oferece um quarto do preço base, e um comprador suspeito oferece metade"],["41 a 80","um comprador oferece metade do preço base, e um comprador suspeito oferece o preço base inteiro"],["81 a 90","um comprador oferece o preço base inteiro"],["91 ou mais","um comprador suspeito oferece uma vez e meia o preço base, sem fazer perguntas"]])+`
Quem é o comprador: o mestre decide. Compradores de itens raros e muito raros às vezes usam intermediários para ficar anônimos. Se o comprador é suspeito, o mestre decide se a venda traz problemas com a lei mais tarde.`,['Exemplo de vários itens: o livro em português fala em dois itens "comuns". No original, o segundo é um item incomum. A regra não muda.']),a(y,"Regras","Quebrando objetos",251,`Regra prática: com tempo e com as ferramentas certas, os personagens destroem qualquer objeto que possa ser destruído.
Bom senso: o mestre decide se o dano faz sentido. Uma espada não abre um trecho de parede de pedra, porque quebra antes.
O que conta como objeto: um item separado e inanimado, como janela, porta, espada, livro, mesa, cadeira ou rocha. Uma construção ou um veículo, feitos de vários objetos, não contam.
Quando usar números: se o tempo importa, o mestre dá Classe de Armadura e pontos de vida ao objeto, e pode dar imunidades, resistências e vulnerabilidades a tipos de dano.`),a(y,"Tabelas","Classe de Armadura de objeto",251,`O que mede: o quanto é difícil causar dano ao objeto quando ele é atingido, já que ele não sai da frente.
`+Q([["Tecido, papel, corda","CA 11"],["Cristal, vidro, gelo","CA 13"],["Madeira, osso","CA 15"],["Pedra","CA 17"],["Ferro, aço","CA 19"],["Mitral","CA 21"],["Adamante","CA 23"]])),a(y,"Tabelas","Pontos de vida de objeto",252,`O que medem: quanto dano o objeto aguenta antes de perder a integridade. Objetos resistentes têm mais que os frágeis, e os grandes tendem a ter mais que os pequenos, salvo quando quebrar um pedaço pequeno resolve tanto quanto quebrar tudo.
Miúdo (garrafa, fechadura): frágil 1d4, resistente 2d4.
Pequeno (baú, alaúde): frágil 1d6, resistente 3d6.
Médio (barril, lustre): frágil 1d8, resistente 4d8.
Grande (carroça, janela de 3 por 3 metros): frágil 1d10, resistente 5d10.
Médias: frágil 2, 3, 4 e 5. Resistente 5, 10, 18 e 27, do Miúdo ao Grande.`),a(y,"Regras","Objetos Enormes e Imensos",252,`Armas comuns: servem pouco contra uma estátua colossal, uma coluna de pedra gigante ou um rochedo. Ainda assim, uma tocha queima uma tapeçaria Enorme, e a magia Terremoto reduz um colosso a escombros.
Duas formas de resolver: contar os pontos de vida, ou só decidir por quanto tempo o objeto aguenta a arma ou a força usada contra ele.
Por seções: se contar pontos de vida, o mestre divide o objeto em seções Grandes ou menores e conta cada uma em separado. Destruir uma seção pode arruinar o todo: uma estátua Imensa pode desabar quando uma perna Grande chega a 0 pontos de vida.`),a(y,"Regras","Objetos, tipos de dano e limite de dano",252,`Imunidades: objetos são imunes a dano de veneno e psíquico.
Tipos de dano: o mestre decide que tipo funciona melhor contra cada objeto ou material. Concussão serve para esmagar, mas não para cortar corda ou couro. Papel e tecido podem ser vulneráveis a fogo e a eletricidade. Uma picareta lasca pedra, mas não derruba bem uma árvore.
Limite de dano: objetos grandes, como muralhas de castelo, costumam ter um limite de dano. O objeto é imune a todo dano, a menos que sofra de uma só vez um valor igual ou maior que o limite. Nesse caso, sofre o dano normalmente.
Dano superficial: o dano que não alcança o limite não reduz os pontos de vida do objeto.`),a(T,"Regras","Começando e conduzindo uma perseguição",257,`Por que usar: só com as regras de movimento, o mais rápido sempre alcança o mais lento, e quem tem o mesmo deslocamento nunca muda a distância. Estas regras põem o acaso na cena.
Quem participa: uma presa e pelo menos um perseguidor. Quem ainda não está na ordem de iniciativa rola iniciativa.
No turno: como no combate, cada participante tem uma ação e o movimento.
Distância: o mestre define a distância inicial e a acompanha. O perseguidor mais perto da presa é o líder, e o líder pode mudar de uma rodada para outra.
Ritmo: todos têm bons motivos para usar Disparada em toda rodada. O perseguidor que para a fim de atacar ou conjurar arrisca perder a presa, e a presa que faz o mesmo tende a ser alcançada.`),a(T,"Regras","Disparada, magias e ataques na perseguição",257,`Disparada livre: cada participante usa a ação Disparada, sem custo, um número de vezes igual a 3 + o modificador de Constituição.
Disparada extra: cada uso além desse pede um teste de Constituição CD 10 no fim do turno. Se falha, a criatura ganha um nível de exaustão.
Fora da perseguição: quem chega ao nível 5 de exaustão sai, porque o deslocamento vira 0.
Recuperação: a exaustão ganha na perseguição sai ao terminar um descanso curto ou longo.
Ataques e magias: valem contra criaturas dentro do alcance, com as regras normais de cobertura, terreno e o resto.
Ataques de oportunidade: os participantes não fazem ataques de oportunidade uns contra os outros, porque todos correm na mesma direção. Criaturas de fora da perseguição podem fazer contra eles, como uma gangue em um beco por onde o grupo passa.`),a(T,"Regras","Terminando uma perseguição",258,`Quando acaba: um dos lados para, a presa escapa, ou os perseguidores chegam perto o bastante para pegá-la.
Teste de fuga: se ninguém desiste, a presa faz um teste de Destreza (Furtividade) no fim de cada rodada, depois do turno de todos. O resultado é comparado à Sabedoria (Percepção) passiva dos perseguidores. Se a presa é um grupo, todos fazem o teste.
Sempre à vista: se a presa nunca sai da visão do perseguidor líder, o teste falha automaticamente.
Resultado: se o teste supera a maior Percepção passiva, a presa escapa. Se não, a perseguição segue por mais uma rodada.
Vantagem para a presa: há muita coisa atrás da qual se esconder, ou a área é cheia de gente ou barulhenta.
Desvantagem para a presa: há pouca coisa atrás da qual se esconder, a área é vazia ou silenciosa, ou o perseguidor líder é um patrulheiro ou tem proficiência em Sobrevivência.
Os dois ao mesmo tempo: vantagem e desvantagem se anulam, como sempre.
Outros fatores: a critério do mestre. A presa sob a magia Fogo das Fadas, por exemplo, tem desvantagem.
Escapar: nem sempre é correr mais. Na cidade, pode ser sumir na multidão ou dobrar uma esquina sem deixar pista.`),a(T,"Regras","Complicações: como funcionam",258,`Quando rolar: cada participante rola 1d20 no fim do próprio turno e consulta a tabela do ambiente.
Quem sofre: a complicação atinge o próximo participante na ordem de iniciativa, não quem rolou o dado.
Inspiração: quem rolou, ou quem foi atingido, pode gastar inspiração para anular a complicação.
Complicações criadas: os personagens podem criar as próprias para atrapalhar os perseguidores, como conjurar Teia em um beco estreito. O mestre julga o efeito.
Outros ambientes: as duas tabelas não cobrem tudo. Uma perseguição em esgotos ou em becos subterrâneos pede uma tabela própria.`),a(T,"Tabelas","Complicações em perseguição urbana",259,`Role 1d20 no fim do turno.
`+R([["1","um obstáculo grande, como um cavalo ou uma carroça, fecha o caminho. Teste de Destreza (Acrobacia) CD 15 para passar. Se falha, o obstáculo conta como 3 metros de terreno difícil"],["2","uma multidão fecha o caminho. Teste de Força (Atletismo) ou Destreza (Acrobacia) CD 10, à sua escolha. Se falha, a multidão conta como 3 metros de terreno difícil"],["3","um grande vitral ou barreira parecida fecha o caminho. Teste de resistência de Força CD 10 para atravessar quebrando. Se falha, você bate, volta e cai no chão"],["4","um labirinto de barris, caixotes ou coisas do tipo. Teste de Destreza (Acrobacia) ou de Inteligência CD 10, à sua escolha. Se falha, o labirinto conta como 3 metros de terreno difícil"],["5","o chão está escorregadio de chuva, óleo ou outro líquido. Teste de resistência de Destreza CD 10. Se falha, você cai no chão"],["6","uma matilha de cães briga por comida. Teste de Destreza (Acrobacia) CD 10 para passar. Se falha, você é mordido, sofre 1d4 de dano perfurante, e os cães contam como 1,5 metro de terreno difícil"],["7","você dá de cara com uma briga em andamento. Teste de Força (Atletismo), Destreza (Acrobacia) ou Carisma (Intimidação) CD 15, à sua escolha. Se falha, sofre 2d4 de dano de concussão, e os brigões contam como 3 metros de terreno difícil"],["8","um mendigo fecha o caminho. Teste de Força (Atletismo), Destreza (Acrobacia) ou Carisma (Intimidação) CD 10, à sua escolha. Jogar uma moeda para ele é sucesso automático. Se falha, o mendigo conta como 1,5 metro de terreno difícil"],["9","um guarda zeloso demais confunde você com outra pessoa. Se você se move 6 metros ou mais no turno, ele faz um ataque de oportunidade com lança, +3 para acertar, 1d6+1 de dano perfurante"],["10","você precisa fazer uma curva fechada para não bater em algo intransponível. Teste de resistência de Destreza CD 10. Se falha, bate em algo duro e sofre 1d4 de dano de concussão"],["11 a 20","sem complicação"]]),["Resultado 7: o livro em português traz CD 10 para a briga. Na regra original a CD é 15.",'Resultado 6: o livro em português chama a falha de "resistência", mas o teste é de Destreza (Acrobacia).']),a(T,"Tabelas","Complicações em perseguição na natureza",259,`Role 1d20 no fim do turno.
`+R([["1","o caminho passa por um matagal fechado. Teste de Força (Atletismo) ou Destreza (Acrobacia) CD 10, à sua escolha. Se falha, o mato conta como 1,5 metro de terreno difícil"],["2","terreno irregular ameaça atrasar você. Teste de Destreza (Acrobacia) CD 10. Se falha, o chão conta como 3 metros de terreno difícil"],["3","você atravessa um enxame de insetos, do tipo que o mestre escolher. O enxame faz um ataque de oportunidade, +3 para acertar, 4d4 de dano perfurante"],["4","um córrego, uma ravina ou um leito de pedras fecha o caminho. Teste de Força (Atletismo) ou Destreza (Acrobacia) CD 10, à sua escolha. Se falha, o obstáculo conta como 3 metros de terreno difícil"],["5","teste de resistência de Constituição CD 10. Se falha, uma rajada de areia, poeira, cinza, neve ou pólen cega você até o fim do seu turno. Cego assim, seu deslocamento cai pela metade"],["6","um desnível repentino pega você de surpresa. Teste de resistência de Destreza CD 10. Se falha, você cai 1d4 x 1,5 metro, sofre 1d6 de dano de concussão a cada 3 metros de queda e fica caído"],["7","você dá em uma armadilha de caçador. Teste de resistência de Destreza CD 15. Se falha, uma rede prende você, que fica impedido. Para sair, valem as regras da rede no Livro do Jogador"],["8","você é colhido por um estouro de animais assustados. Teste de resistência de Destreza CD 10. Se falha, é atropelado e sofre 1d4 de dano de concussão e 1d4 de dano perfurante"],["9","o caminho passa por um trecho de vinha-navalha. Teste de resistência de Destreza CD 15, ou gaste 3 metros de movimento, à sua escolha, para evitar. Se falha no teste, sofre 1d10 de dano cortante"],["10","uma criatura da região passa a perseguir você. O mestre escolhe uma que combine com o terreno"],["11 a 20","sem complicação"]])),a(T,"Regras","Separação, mapa e inversão de papéis",259,`Separar-se: a presa pode se dividir em grupos menores. Os perseguidores também se dividem, ou deixam parte da presa escapar.
Várias perseguições: cada uma é resolvida em separado. O mestre joga uma rodada de uma, depois uma rodada da outra, e acompanha as distâncias de cada grupo.
Mapa: se dá para planejar, vale desenhar um mapa simples da rota, com obstáculos em pontos certos, de preferência os que pedem testes para não atrasar ou parar. Sem planejamento, o mestre improvisa ou usa uma tabela de complicações.
Complicações como oportunidade: perseguidos por bugbears na floresta, os personagens podem parar para derrubar um ninho de vespas e criar um obstáculo para quem vem atrás.
Forma do mapa: linear ou com ramificações. Carrinhos de mina quase não têm desvios. Esgotos têm muitos.
Inversão de papéis: os perseguidores podem virar presa. Quem persegue um ladrão no mercado pode atrair a guilda dele. O mestre rola iniciativa para os recém-chegados e conduz as duas perseguições ao mesmo tempo.`),a(la,"Regras","Armas de cerco",260,`Para que servem: atacar castelos e outras fortificações muradas. Aparecem muito em campanhas de guerra.
Operação: a maioria não anda sozinha pelo campo de batalha. Precisa de criaturas para mover, carregar, mirar e disparar.`),G("Aríete",260,"Grande",15,100,`O que é: uma plataforma móvel coberta, com um tronco pesado de ponta de ferro pendurado em correntes, para bater em portões e barricadas.
Operadores: pelo menos quatro criaturas Médias. O teto dá a eles cobertura total contra ataques vindos de cima.
Batida: ataque corpo a corpo com arma, +8 para acertar, alcance 1,5 metro, um objeto. Dano de concussão 3d10.`),G("Balestra",260,"Grande",15,50,`O que é: uma besta enorme, que dispara setas pesadas.
Uso: uma ação para carregar, uma para mirar e uma para disparar.
Seta: ataque à distância com arma, +6 para acertar, alcance 36/144 metros, um alvo. Dano perfurante 3d10.`),G("Caldeirão suspenso",260,"Grande",19,20,`O que é: um pote de ferro pendurado de modo a virar com facilidade e despejar o conteúdo. Depois de esvaziado, precisa ser enchido de novo, e em geral o conteúdo precisa ser reaquecido.
Uso: três ações para encher e uma para virar.
Outros líquidos: ácido ou limo verde, por exemplo, com efeitos diferentes.
Óleo fervente: cai em um quadrado de 3 metros de lado logo abaixo do caldeirão. Cada criatura na área faz um teste de resistência de Destreza CD 15. Sofre 3d6 de dano de fogo se falhar, ou metade se passar.`),G("Canhão",260,"Grande",19,75,`O que é: usa pólvora para lançar bolas de ferro fundido. Em campanha sem pólvora, pode ser um engenho arcano de gnomos ou de magos engenheiros. Em geral fica em uma armação de madeira com rodas.
Uso: uma ação para carregar, uma para mirar e uma para disparar.
Bola de canhão: ataque à distância com arma, +6 para acertar, alcance 180/720 metros, um alvo. Dano de concussão 8d10.`),G("Manganela",260,"Grande",15,100,`O que é: uma catapulta que lança projéteis pesados em arco alto, capaz de atingir alvos atrás de cobertura.
Uso: duas ações para carregar, duas para mirar e uma para disparar.
Munição: em geral uma pedra pesada. Outros projéteis têm efeitos diferentes.
Pedra de manganela: ataque à distância com arma, +5 para acertar, alcance 60/240 metros, um alvo. Não atinge alvos a menos de 18 metros dela. Dano de concussão 5d10.`),G("Torre de cerco",260,"Imenso",15,200,`O que é: uma estrutura móvel de madeira, com vigas e paredes de ripas. Rodas ou rolos grandes permitem que soldados ou animais de carga a empurrem ou puxem.
Uso: criaturas Médias ou menores sobem por ela até o alto de muralhas de até 12 metros.
Proteção: quem está dentro tem cobertura total contra ataques vindos de fora.`),G("Trabuco",261,"Enorme",15,150,`O que é: uma catapulta poderosa, que lança a carga em arco alto e atinge alvos atrás de cobertura.
Uso: duas ações para carregar, duas para mirar e uma para disparar.
Munição: em geral uma pedra pesada. Pode lançar barris de óleo ou de dejetos, com efeitos diferentes.
Pedra de trabuco: ataque à distância com arma, +5 para acertar, alcance 90/360 metros, um alvo. Não atinge alvos a menos de 18 metros dele. Dano de concussão 8d10.`),a(C,"Conduzindo","Controlando a iniciativa",252,`Lista escondida: a ordem fica em um papel atrás do escudo do mestre ou em uma planilha. Esconde os combatentes que ainda não apareceram e serve para anotar pontos de vida e lembretes. O custo é ter de avisar cada jogador, rodada após rodada, que chegou a vez dele.
Lista visível: a ordem vai para um quadro, da maior para a menor, com espaço entre os nomes. Os monstros entram de uma vez, ou no primeiro turno de cada um. Ímãs ou cartões com os nomes ajudam. Todos veem a ordem e planejam a ação com antecedência, e ninguém tem dúvida de quando os monstros agem.
Um jogador cuida: variação da lista visível, em que um jogador controla a iniciativa. O mestre tem uma coisa a menos para acompanhar.
Fichas de índice: cada personagem e cada grupo de monstros iguais tem uma ficha com a iniciativa. O mestre ordena a pilha da maior para a menor, chama quem está no topo, avisa quem é o próximo e passa a ficha para baixo. No começo os jogadores não conhecem a ordem, nem a posição dos monstros até eles agirem.`),a(C,"Conduzindo","Pontos de vida dos monstros e condições",252,`Dano em segredo: a maioria dos mestres anota o dano sem mostrar, e os jogadores não sabem quanto falta. Mostrar ou não é escolha do mestre. O que importa é contar os pontos de vida de cada monstro em separado.
Diferenciar os monstros: sem miniaturas, cada um ganha uma marca, como o ogro da cicatriz e o ogro do elmo de chifres. Com miniaturas iguais, adesivos de cores, letras ou números resolvem.
Anotação: o mestre escreve o total de cada monstro e vai descontando o dano, como em Ogro A: 59, 53, 45.
Como ele está: o mestre não precisa dizer o número. Com metade dos pontos de vida, é justo dizer que o monstro tem ferimentos visíveis e parece abatido. Chamá-lo de ensanguentado dá aos jogadores a noção de progresso e ajuda a decidir a hora dos recursos mais fortes.
Condições: muitas regras dizem com clareza quando aplicam uma condição, e o mestre também pode aplicar na hora, pelo bom senso. Quem dorme está inconsciente. Quem tropeçou está caído.
Controle das condições: as dos monstros ficam junto da iniciativa. As dos personagens também podem ir para o quadro, porque o jogador tem motivo para esquecer o que o prejudica. Fichas com a condição e o efeito, entregues ao jogador, também funcionam.`),a(C,"Conduzindo","Monstros e acertos críticos",253,`Regra: o monstro segue as mesmas regras de acerto crítico de um personagem.
Com dano médio: se o mestre usa o dano médio em vez de rolar, no acerto crítico ele rola os dados de dano do ataque e soma o resultado ao dano médio.
Exemplo: o goblin que causa 5 (1d6+2) de dano cortante causa, no crítico, 5 + 1d6.`,['Exemplo: o livro em português escreve "5 + 1d6 + 2". Na regra original o crítico do goblin é 5 + 1d6, porque o +2 já está dentro do dano médio.']),a(C,"Conduzindo","Improvisando dano",254,`Quando usar: o monstro ou o efeito costuma dizer o dano que causa. Quando não diz, o mestre decide na hora.
Dano 1d10: queimar-se em brasas, ser atingido por uma estante que cai, levar a picada de uma agulha envenenada.
Dano 2d10: ser atingido por um raio, cair em uma fogueira.
Dano 4d10: ser atingido por escombros em um túnel que desaba, cair em um tanque de ácido.
Dano 10d10: ser esmagado por paredes que se fecham, ser atingido por lâminas giratórias, atravessar um rio de lava.
Dano 18d10: afundar em lava, ser atingido por uma fortaleza voadora que cai.
Dano 24d10: cair em um vórtice de fogo no Plano Elemental do Fogo, ser esmagado nas mandíbulas de uma criatura quase divina ou de um monstro do tamanho da lua.
Gravidade do 1º ao 4º nível: contratempo 1d10, perigoso 2d10, mortal 4d10.
Gravidade do 5º ao 10º nível: contratempo 2d10, perigoso 4d10, mortal 10d10.
Gravidade do 11º ao 16º nível: contratempo 4d10, perigoso 10d10, mortal 18d10.
Gravidade do 17º ao 20º nível: contratempo 10d10, perigoso 18d10, mortal 24d10.
Contratempo: raramente mata um personagem do nível indicado, mas derruba quem já está muito ferido.
Perigoso: ameaça séria para quem está ferido, e pode matar quem já perdeu muitos pontos de vida.
Mortal: basta para levar um personagem do nível indicado a 0 pontos de vida, e pode matar na hora quem já está ferido.`),a(C,"Conduzindo","Áreas de efeito sem miniaturas",254,`Quando usar: sem miniaturas, pode ser difícil saber quem está dentro de um cone ou de uma esfera. O mais simples é o mestre decidir pelo que parece certo. A tabela ajuda quem quer um critério.
Como usar: imagine os combatentes próximos uns dos outros e leia o número de alvos. Some ou subtraia alvos conforme a distância entre eles, rolando 1d3 se quiser.
Cone: tamanho dividido por 3, arredondado para cima.
Cubo ou quadrado: tamanho dividido por 1,5, arredondado para cima.
Cilindro: raio dividido por 1,5, arredondado para cima.
Linha: comprimento dividido por 9, arredondado para cima.
Esfera ou círculo: raio dividido por 1,5, arredondado para cima.
Exemplos: Mãos Flamejantes, cone de 4,5 metros, pega 2 orcs. Relâmpago, linha de 30 metros, pega 4 monstros.
Limite: o método troca precisão por simplicidade. Quem quer mais tática usa miniaturas.`),a(C,"Conduzindo","Ataques de turba",254,`Para que serve: com dezenas de monstros, o mestre troca as jogadas de ataque por uma média de acertos do grupo.
Passo 1: ache o número mínimo no d20 para o monstro acertar, tirando o bônus de ataque dele da CA do alvo. Anote, porque vai usar a luta inteira.
Passo 2: veja quantos atacantes são necessários para um deles acertar.
Mínimo de 1 a 5: 1 atacante.
Mínimo de 6 a 12: 2 atacantes.
Mínimo de 13 a 14: 3 atacantes.
Mínimo de 15 a 16: 4 atacantes.
Mínimo de 17 a 18: 5 atacantes.
Mínimo de 19: 10 atacantes.
Mínimo de 20: 20 atacantes.
Exemplo: oito orcs com +5 cercam um guerreiro de CA 19. Precisam de 14, então a cada três orcs um acerta. São dois acertos, e os dois orcs que sobram erram.
Danos diferentes: o acerto é da criatura que causa mais dano.
Ataques múltiplos: se quem acertou tem vários ataques com o mesmo bônus, acerta uma vez com cada um. Com bônus diferentes, cada ataque é resolvido em separado.
Limites: o método ignora acertos críticos. Quando restam poucos combatentes, o mestre volta às jogadas individuais, para não haver lado sem chance de acertar.`),a(C,"Miniaturas","Mapas táticos e tamanho das criaturas",255,`Mapa: a unidade mais comum é o quadrado de 1,5 metro. O mestre também pode medir com fita, barbante ou régua, sem grade, ou usar hexágonos, que contam fácil e dão mais liberdade de movimento, mas não se ajustam bem a corredores retos.
Miúdo: 4 criaturas por quadrado ou por hexágono.
Pequeno: 1 quadrado ou 1 hexágono.
Médio: 1 quadrado ou 1 hexágono.
Grande: 4 quadrados (2 por 2) ou 3 hexágonos.
Enorme: 9 quadrados (3 por 3) ou 7 hexágonos.
Imenso: 16 quadrados (4 por 4) ou mais, ou 12 hexágonos ou mais.
Miniatura de outro tamanho: pode usar, mas vale o tamanho oficial do monstro para todas as regras, como agarrar.`),a(C,"Miniaturas","Área de efeito, linha de visão e cobertura na grade",256,`Área de efeito: o ponto de origem é uma interseção de quadrados ou de hexágonos, e o resto segue a regra normal. A área circular afeta o quadrado do qual cobre pelo menos metade.
Linha de visão: escolha um canto de um espaço e trace uma linha até qualquer parte do outro espaço. Se pelo menos uma linha não passa por algo que bloqueia a visão, como parede de pedra, cortina grossa ou névoa densa, nem encosta nisso, há linha de visão.
Cobertura em quadrados: escolha um canto do espaço do atacante, ou do ponto de origem do efeito, e trace linhas até cada canto de um quadrado ocupado pelo alvo. Uma ou duas linhas bloqueadas por um obstáculo, inclusive outra criatura, dão meia cobertura. Três ou quatro bloqueadas, com o ataque ainda podendo chegar ao alvo, como por uma seteira, dão cobertura de três quartos.
Cobertura em hexágonos: mesmo processo, entre os cantos dos hexágonos. Até três linhas bloqueadas dão meia cobertura. Quatro ou mais, com o ataque ainda podendo chegar, dão três quartos.`),a(C,"Regras opcionais","Flanquear",256,`Opcional: para mesas que usam miniaturas sempre. Dá um jeito simples de ganhar vantagem contra um inimigo em comum.
Limites: a criatura não flanqueia um inimigo que não vê, nem flanqueia enquanto está incapacitada.
Alvo Grande ou maior: está flanqueado se pelo menos um quadrado ou hexágono do espaço dele serve para o flanqueamento.
Em quadrados: a criatura e pelo menos um aliado, adjacentes ao inimigo e em lados ou cantos opostos do espaço dele, flanqueiam. Cada um tem vantagem nas jogadas de ataque corpo a corpo contra ele.
Na dúvida: trace uma linha entre os centros dos espaços dos dois. Se ela passa por lados ou cantos opostos do espaço do inimigo, ele está flanqueado.
Em hexágonos: a criatura e pelo menos um aliado, adjacentes ao inimigo e em lados opostos do espaço dele, flanqueiam e têm vantagem nas jogadas de ataque contra ele. Conte os hexágonos em volta do inimigo, de um aliado ao outro.
Contagem em hexágonos: 2 hexágonos entre os aliados contra alvo Médio ou menor. 4 contra alvo Grande. 5 contra alvo Enorme. Pelo menos 6 contra alvo Imenso.`,['Contagem em hexágonos: o livro em português junta as duas últimas linhas e diz "pelo menos 6" para criatura Enorme. Na regra original são 5 para Enorme e pelo menos 6 para Imenso.']),a(C,"Regras opcionais","Diagonais",256,`Regra básica: o Livro do Jogador conta todo quadrado como 1,5 metro, mesmo na diagonal. É rápido, mas fica impreciso em distâncias longas.
Opcional: ao medir alcance ou movimento na diagonal, o primeiro quadrado diagonal conta 1,5 metro e o segundo conta 3 metros. O padrão de 1,5 e depois 3 continua sempre que se conta na diagonal, mesmo com trechos retos no meio.
Exemplo: uma diagonal (1,5 metro), três quadrados retos (4,5 metros) e outra diagonal (3 metros) somam 9 metros.`),a(C,"Regras opcionais","Direção para onde a criatura olha",257,`Opcional: para quem quer saber para onde cada criatura está virada.
Mudar a direção: ao terminar o movimento, a criatura escolhe para onde fica virada. Também pode mudar como reação, quando outra criatura se move.
Arcos: frontal, lateral esquerdo, lateral direito e traseiro.
O que ela alcança: em regra, só afeta criaturas nos arcos frontal e laterais. Não enxerga o arco traseiro, e por isso quem ataca dali tem vantagem nas jogadas de ataque contra ela.
Escudo: o bônus na CA só vale contra ataques vindos do arco frontal ou do arco lateral do lado do escudo. Escudo no braço esquerdo protege a frente e a esquerda.
Corpos diferentes: o mestre pode decidir que nem toda criatura tem todos os arcos. Uma gosma amorfa pode ter só arcos frontais. Uma hidra, três frontais e um traseiro.
Em quadrados: escolha um lado do espaço da criatura como frente e trace uma diagonal a partir de cada canto desse lado. Os quadrados entre elas são o arco frontal. O lado oposto define o arco traseiro do mesmo jeito, e o que sobra de cada lado são os arcos laterais.
Em hexágonos: escolha um lado do espaço, abra uma cunha a partir dele para o arco frontal e outra do lado oposto para o traseiro. O que sobra são os laterais.
Espaço dividido: o quadrado ou hexágono com mais da metade em um arco pertence a esse arco. Dividido bem ao meio, é do arco frontal se metade está nele, e é de um arco lateral se está entre um lateral e o traseiro.`),a(C,"Conduzindo","Momento das reações",257,`Reações comuns: a maioria dos combatentes usa a reação em ataques de oportunidade e na ação Preparar. Magias e características criam outras, e às vezes o momento exato gera dúvida.
Regra: vale o momento que a descrição da reação indica. O ataque de oportunidade e a magia Escudo Arcano deixam claro que interrompem o gatilho.
Sem momento indicado: se a reação não diz quando acontece, ou não é clara, ela acontece depois de o gatilho terminar, como na ação Preparar.`),a(f,"Iniciativa","Valor de iniciativa",275,`Opcional: ninguém rola iniciativa no começo do combate. Cada criatura tem um valor fixo, que é um teste passivo de Destreza: 10 + o modificador de Destreza.
Ganho e custo: sem rolar, pedir e anotar resultados, o jogo anda bem mais rápido. A ordem fica muitas vezes previsível.`),a(f,"Iniciativa","Iniciativa de grupo",275,`Opcional: para combates mais rápidos, com o risco de ficarem desequilibrados.
Como funciona: os jogadores rolam 1d20 pelo lado deles e o mestre rola 1d20 pelo dele, sem modificador nenhum. Quem tira mais age primeiro. Empate, rola de novo.
No turno do lado: os membros agem na ordem que quiserem. Quando todos usaram o turno, o outro lado age. A rodada acaba quando os dois lados terminaram.
Mais de dois lados: cada lado rola, e eles agem do maior resultado para o menor.
Ganho e custo: incentiva o trabalho em equipe e facilita coordenar os monstros. Em troca, o lado que vence pode se juntar contra os inimigos e derrubá-los antes de eles agirem.`),a(f,"Iniciativa","Fator de velocidade",275,`Opcional: traz incerteza ao combate, ao custo do ritmo do jogo. Evita que os jogadores decidam com base em uma ordem que já conhecem.
Como funciona: todos rolam iniciativa a cada rodada. Antes de rolar, cada personagem e cada monstro escolhe a ação que vai fazer.
Conjuração: subtraia o nível da magia.
Corpo a corpo com arma pesada: -2.
Corpo a corpo com arma leve ou de acuidade: +2.
Corpo a corpo com arma de duas mãos: -2.
À distância com arma de recarga: -5.
Tamanho da criatura: Miúdo +5, Pequeno +2, Médio +0, Grande -2, Enorme -5, Imenso -8.
Sem modificador listado: a ação não mexe na iniciativa.
Mais de um modificador: aplicam-se todos, como arma pesada e de duas mãos. O mesmo modificador nunca entra duas vezes no turno: duas adagas dão +2 uma vez só, e de várias magias vale só a de nível mais alto.
Ação bônus: os modificadores dela também entram. O paladino que conjura uma magia de 2º nível com ação bônus e ataca com espada curta fica com -2 e +2, total 0.
Outras ações: a tabela é ponto de partida. Ação rápida e fácil dá bônus, ação lenta e difícil dá penalidade, em regra de 2 ou de 5. Girar a manivela de uma ponte levadiça pode valer -5.
Rolagem: depois de escolher a ação, todos rolam, aplicam os modificadores e guardam o resultado. O mestre conta a partir de 30, para baixo. No empate, age primeiro quem tem a Destreza mais alta. Se ainda empata, rola-se para decidir.
No turno: a criatura se move normalmente, mas faz a ação que escolheu ou não faz nenhuma. Depois que todos agiram, tudo se repete.`),a(f,"Opções de ação","Escalar uma criatura maior",276,`Agarrar: é o jeito padrão de subir em outra criatura. Uma criatura Pequena ou Média quase não tem chance de agarrar uma Enorme ou Imensa sem força mágica.
Alternativa: o oponente grande o bastante é tratado como terreno, para saltar nas costas dele ou subir por um membro.
Teste: depois dos testes necessários para chegar à posição, a criatura menor usa a ação em um teste de Força (Atletismo) ou Destreza (Acrobacia), contra um teste de Destreza (Acrobacia) do alvo.
Se vence: entra no espaço do alvo e se prende ao corpo dele. Enquanto está ali, move-se junto com o alvo e tem vantagem nas jogadas de ataque contra ele.
Movimento: a criatura menor pode se mover pelo espaço da maior, que conta como terreno difícil.
Ataques da criatura maior: se ela consegue atacar a menor depende de onde a menor está, a critério do mestre.
Desalojar: a criatura maior usa a ação para derrubar, raspar contra uma parede ou agarrar e arremessar a menor, com um teste de Força (Atletismo) contra Força (Atletismo) ou Destreza (Acrobacia) da menor, à escolha dela.`),a(f,"Opções de ação","Desarmar",276,`O que faz: a criatura usa um ataque com arma para derrubar a arma ou outro item que o alvo segura.
Teste: a jogada de ataque contra um teste de Força (Atletismo) ou Destreza (Acrobacia) do alvo.
Se o atacante vence: o ataque não causa dano nem outro efeito nocivo, mas o defensor deixa o item cair.
Item em duas mãos: o atacante tem desvantagem na jogada de ataque se o alvo segura o item com duas ou mais mãos.
Tamanho: o alvo tem vantagem no teste se é maior que o atacante, e desvantagem se é menor.`,['Teste: o livro em português escreve "Força (Acrobacia)". O certo é Força (Atletismo) ou Destreza (Acrobacia).']),a(f,"Opções de ação","Marcar",276,`Para que serve: facilita que combatentes corpo a corpo façam ataques de oportunidade uns contra os outros.
Como funciona: ao fazer um ataque corpo a corpo, a criatura também pode marcar o alvo. Até o fim do próximo turno dela, o ataque de oportunidade que ela faz contra o alvo marcado tem vantagem.
Reação: esse ataque de oportunidade não gasta a reação. Mesmo assim, não pode ser feito se algo a impede de usar reações, como a condição incapacitado ou a magia Toque Chocante.
Limite: um ataque de oportunidade por turno.`),a(f,"Opções de ação","Atropelar",276,`O que faz: a criatura tenta abrir caminho pelo espaço de uma criatura hostil.
Teste: com uma ação ou uma ação bônus, Força (Atletismo) contra Força (Atletismo) da criatura hostil.
Tamanho: quem atropela tem vantagem se é maior que a hostil, e desvantagem se é menor.
Se vence: pode atravessar o espaço da criatura hostil uma vez, neste turno.`),a(f,"Opções de ação","Empurrar para o lado",277,`O que faz: a criatura usa o ataque especial de empurrar, do Livro do Jogador, para tirar o alvo para o lado em vez de para trás.
Teste: o atacante tem desvantagem no teste de Força (Atletismo).
Se passa: move o alvo 1,5 metro para outro espaço dentro do próprio alcance.`),a(f,"Opções de ação","Cambalhota",277,`O que faz: a criatura tenta atravessar o espaço de uma criatura hostil se esquivando e rolando.
Teste: com uma ação ou uma ação bônus, Destreza (Acrobacia) contra Destreza (Acrobacia) da criatura hostil.
Se vence: pode atravessar o espaço da criatura hostil uma vez, neste turno.`),a(f,"Outras opções","Atingindo a cobertura",277,`Quando usar: um ataque à distância erra um alvo que tem cobertura, e o mestre quer saber se acertou a cobertura.
Como decidir: veja se a jogada teria acertado o alvo sem a cobertura. Se foi baixa demais para acertar com a cobertura e alta o bastante para acertar sem ela, o objeto usado como cobertura é atingido.
Criatura como cobertura: se quem dá a cobertura é uma criatura e a jogada supera a CA dela, ela é atingida.`),a(f,"Outras opções","Trespassando criaturas",277,`Para que serve: acelera lutas contra hordas de monstros fracos.
Como funciona: quando um ataque corpo a corpo leva a 0 pontos de vida uma criatura que estava ilesa, o dano que sobra pode passar para outra criatura próxima.
Novo alvo: o atacante escolhe outra criatura dentro do alcance. Se a jogada de ataque original também acerta essa criatura, ela sofre o dano restante.
Repetição: se essa criatura estava ilesa e também cai a 0, o processo continua, até não haver mais alvo válido ou até o dano não derrubar uma criatura ilesa.`),a(f,"Outras opções","Ferimentos persistentes",277,`Opcional: o dano normalmente não deixa sequela. Esta opção cria ferimentos de longo prazo, e o mestre decide quando verificar.
Gatilhos possíveis: sofrer um acerto crítico. Cair a 0 pontos de vida sem morrer na hora. Falhar em um teste de resistência contra a morte por 5 ou mais.
Tabela: role 1d20. Ela supõe um corpo humanoide, e o mestre adapta para outros.
Como defeito: em vez do efeito, o personagem pode ganhar um defeito com o nome do ferimento. O jogador interpreta e pode ganhar inspiração quando o ferimento pesa de verdade.
Resultado 1, perde um olho: desvantagem nos testes de Sabedoria (Percepção) que dependem da visão e nas jogadas de ataque à distância. Magia como Regeneração restaura o olho. Sem nenhum olho, você fica cego.
Resultado 2, perde um braço ou a mão: não segura mais nada com as duas mãos e só segura um objeto por vez. Magia como Regeneração restaura o membro.
Resultado 3, perde um pé ou a perna: o deslocamento de caminhada cai pela metade, e você precisa de bengala ou muleta, salvo se tem perna de pau ou outra prótese. Cai depois de usar Disparada. Tem desvantagem nos testes de Destreza para se equilibrar. Magia como Regeneração restaura o membro.
Resultado 4, manco: o deslocamento de caminhada cai 1,5 metro. Depois de usar Disparada, faz um teste de resistência de Destreza CD 10 ou cai. Cura mágica remove.
Resultado 5 a 7, ferimento interno: sempre que tenta uma ação em combate, faz um teste de resistência de Constituição CD 15. Se falha, perde a ação e não usa reações até o começo do próximo turno. Cura com cura mágica, ou com dez dias só de descanso.
Resultado 8 a 10, costelas quebradas: igual ao ferimento interno, com CD 10.
Resultado 11 a 13, cicatriz horrenda: a marca não se esconde com facilidade. Desvantagem nos testes de Carisma (Persuasão) e vantagem nos de Carisma (Intimidação). Cura mágica de 6º nível ou mais, como Cura Completa e Regeneração, remove.
Resultado 14 a 16, ferida infeccionada: o máximo de pontos de vida cai 1 a cada 24 horas. Se chega a 0, você morre. Cura mágica resolve. Outra saída é alguém tratar a ferida com um teste de Sabedoria (Medicina) CD 15, uma vez a cada 24 horas. Com dez sucessos, a ferida fecha.
Resultado 17 a 20, cicatriz leve: nenhum efeito negativo. Cura mágica de 6º nível ou mais remove.`),a(f,"Outras opções","Dano maciço",278,`Opcional: torna mais fácil derrubar uma criatura com um golpe enorme.
Gatilho: a criatura sofre, de uma única fonte, dano igual ou maior que metade do máximo de pontos de vida dela. Com máximo de 30, o gatilho é 15 de dano.
Teste: resistência de Constituição CD 15. Se falha, role 1d10 na tabela de choque.
`+R([["1","a criatura cai a 0 pontos de vida"],["2 a 3","a criatura cai a 0 pontos de vida, mas fica estável"],["4 a 5","a criatura fica atordoada até o fim do próximo turno dela"],["6 a 7","a criatura não usa reações e tem desvantagem nas jogadas de ataque e nos testes de habilidade até o fim do próximo turno dela"],["8 a 10","a criatura não usa reações até o fim do próximo turno dela"]])),a(f,"Outras opções","Moral",278,`Opcional: ajuda a decidir quando monstros e personagens do mestre fogem.
Uma criatura pode fugir quando: é surpreendida. Chega pela primeira vez na luta a metade dos pontos de vida ou menos. Não tem como ferir o outro lado no próprio turno.
Um grupo pode fugir quando: todos são surpreendidos. O líder cai a 0 pontos de vida, fica incapacitado, é preso ou sai da luta. O grupo cai à metade do tamanho inicial sem que o outro lado tenha perdas.
Teste: resistência de Sabedoria CD 10, feito pela criatura ou pelo líder do grupo. Contra oposição esmagadora, o teste tem desvantagem, ou o mestre decide que falha.
Sem líder: se o líder não pode fazer o teste, faz a criatura do grupo com o Carisma mais alto depois dele.
Se falha: a criatura ou o grupo foge pelo caminho mais rápido. Sem saída, rende-se.
Rendição atacada: se quem se rendeu é atacado, a luta recomeça, e é difícil que tente fugir ou se render de novo.
Nem sempre ajuda o grupo: o ogro que foge pode alertar o resto da masmorra, ou levar o tesouro que os personagens queriam.`),e(N,"Efeitos e queda","Efeitos simultâneos",77,`Quando vale: duas ou mais coisas acontecem ao mesmo tempo no turno de uma criatura, o que é mais comum no começo ou no fim do turno.
Quem decide: a pessoa que controla essa criatura, jogador ou mestre, escolhe a ordem em que as coisas acontecem.
Exemplo: se dois efeitos terminam no fim do turno do seu personagem, é você quem diz qual termina primeiro.`),e(N,"Efeitos e queda","Taxa de queda",77,`Opcional: a regra do Livro do Jogador faz a criatura descer toda a distância na hora. Esta opção serve para quedas de grande altitude, como das costas de um grifo ou de uma aeronave.
No turno da queda: a criatura desce 150 metros de imediato.
Nos turnos seguintes: se ainda está caindo no próximo turno dela, desce mais 150 metros no fim desse turno. Isso se repete até ela chegar ao chão ou a queda ser interrompida.
Dano: continua o do Livro do Jogador, 1d6 de concussão para cada 3 metros, até o máximo de 20d6, e a criatura fica caída se sofrer dano.`),e(N,"Efeitos e queda","Criaturas voadoras em queda",77,`Quando cai: a criatura em voo cai se é derrubada, se o deslocamento dela vai a 0 ou se perde de outro modo a capacidade de se mover, a não ser que consiga flutuar ou esteja sustentada por magia, como Voo.
Opcional, queda mais branda: antes de calcular o dano, subtraia da distância caída o deslocamento de voo atual da criatura. Serve para a criatura derrubada que continua consciente e com deslocamento de voo acima de 0, e representa o bater de asas para frear a descida.
Com a taxa de queda: a criatura voadora também desce 150 metros no turno em que cai. Se começa um turno seguinte ainda caindo e caída, pode parar a queda nesse turno gastando metade do deslocamento de voo para desfazer a condição caído, como se ficasse de pé no ar.`),e(N,"Sono","Acordar alguém",77,`Condição: enquanto dorme, a criatura está inconsciente.
Sono natural: a criatura acorda se sofre qualquer dano ou se alguém usa uma ação para sacudi-la ou dar um tapa. Um barulho alto e repentino, como um grito, um trovão ou um sino, também acorda.
Sussurros: só incomodam quem tem Sabedoria (Percepção) passiva 20 ou mais, e apenas se são ditos a até 3 metros de quem dorme.
Fala em volume normal: acorda quem tem Sabedoria (Percepção) passiva 15 ou mais, desde que o resto do ambiente esteja em silêncio, sem vento, pássaros, grilos ou ruído de rua.
Sono mágico ou químico: essas regras não valem. Segue o que diz a magia ou a substância.`),e(N,"Sono","Dormir de armadura",77,`Armadura leve: dormir com ela não traz problema.
Armadura média ou pesada: ao terminar um descanso longo em que dormiu assim, você recupera só um quarto dos Dados de Vida gastos, com mínimo de 1 dado.
Exaustão: se você tem algum nível de exaustão, esse descanso não reduz o nível.`),e(N,"Sono","Seguir sem descanso longo",78,`Opcional: o descanso longo nunca é obrigatório, mas ficar sem dormir cobra um preço.
Teste: ao fim de cada período de 24 horas sem terminar um descanso longo, faça um teste de resistência de Constituição CD 10. Se falhar, sofre um nível de exaustão.
Dias seguidos: depois das primeiras 24 horas, a CD sobe 5 a cada novo período de 24 horas sem descanso longo.
Volta ao normal: a CD retorna a 10 quando você termina um descanso longo.`),e(N,"Equipamento","Armas de adamante",78,`O que é: o adamante é um metal duríssimo, achado em meteoritos e em veios raros. Além de armaduras, serve para armas.
Efeito: sempre que uma arma corpo a corpo ou uma munição de adamante acerta um objeto, o acerto é crítico.
Preço: a versão de adamante de uma arma corpo a corpo, ou de dez peças de munição, custa 500 po a mais que a versão comum. Vale tanto para a peça feita do metal quanto para a revestida com ele.`),e(N,"Equipamento","Dar nós",78,`Opcional: serve para as cenas em que a firmeza do nó decide alguma coisa.
Quem amarra: faz um teste de Inteligência (Prestidigitação). O resultado vira a CD do nó.
Desamarrar: teste de Inteligência (Prestidigitação) contra essa CD.
Escapar do nó: teste de Destreza (Acrobacia) contra essa CD.
Por que Inteligência: a regra junta de propósito a perícia Prestidigitação com Inteligência, no lugar de Destreza. É um exemplo da variação de perícias com habilidades diferentes, do capítulo 7 do Livro do Jogador.`),e(N,"Equipamento","Ferramentas e perícias em conjunto",78,`Para que serve: deixa a proficiência com ferramentas tão interessante quanto a proficiência com perícias. São dois métodos, e o mestre pode usar os dois.
Vantagem: se uma ferramenta e uma perícia se aplicam ao mesmo teste e o personagem é proficiente nas duas, o mestre pode deixar o teste ser feito com vantagem.
Benefício adicional: o personagem proficiente na perícia e na ferramenta pode ganhar algo a mais em um teste bem-sucedido, como informação mais detalhada ou o efeito de um segundo teste que nem precisa ser rolado.
Exemplo: alguém proficiente com ferramentas de pedreiro passa em um teste de Sabedoria (Percepção) e acha uma porta secreta em uma parede de pedra. O mestre pode decidir que ele também descobre como abri-la, sem rolar Inteligência (Investigação).
Só com proficiência: os benefícios valem para quem é proficiente com a ferramenta, não para quem apenas a carrega.`),e(w,"","Perceber um conjurador em ação",85,`Regra de base: você só sabe que uma magia foi conjurada se ela produz um efeito que dá para notar.
O ato de conjurar: é perceptível quando a magia exige componente verbal, somático ou material. Não importa a forma do componente material: o objeto descrito na magia, uma bolsa de componentes ou um foco de conjuração.
Sem componentes: se uma habilidade especial tira a necessidade de componentes, como a Magia Sutil do feiticeiro ou a Conjuração Inata de muitas criaturas, a conjuração é imperceptível.
Efeito visível de conjuração invisível: em geral é impossível dizer quem conjurou a magia sem outra evidência.`),e(w,"","Identificar uma magia",85,`Durante a conjuração: use sua reação para identificar a magia que alguém está conjurando.
Depois da conjuração: use uma ação no seu turno para identificar a magia pelo efeito dela.
Requisito: você precisa perceber a conjuração, o efeito ou os dois.
Teste: Inteligência (Arcanismo) com CD 15 + o nível da magia.
Vantagem: se a magia foi conjurada como magia de uma classe e você é membro dessa classe. Um clérigo tem vantagem para identificar a magia conjurada por outro clérigo. Algumas magias não pertencem a classe nenhuma, como as da Conjuração Inata de um monstro.
Sempre Inteligência: o teste é o mesmo para quem conjura com Sabedoria ou Carisma. Saber conjurar não basta para entender o que outro conjurador está fazendo.`),e(w,"","Alvos inválidos de magias",85,`Quando vale: você conjura uma magia em algo que ela não pode afetar, como Enfeitiçar Pessoa em um vampiro que você pensava ser humanoide.
Efeito: nada acontece com o alvo. Se você gastou um espaço de magia, ele continua gasto.
Magia com teste de resistência que anula tudo: o alvo inválido parece ter passado no teste, mesmo sem ter feito teste nenhum. Assim você não ganha pista de que o alvo era inválido.
Nos outros casos: você percebe que a magia não fez nada com o alvo.`),e(w,"Áreas de efeito em mapas","Método do modelo",86,`Regra do Livro do Mestre: escolha uma interseção de quadrados como ponto de origem e siga as regras da área. A área circular que cobre pelo menos metade de um quadrado afeta o quadrado inteiro. Os dois métodos do Xanathar são alternativas a essa regra e não devem ser misturados, porque podem dar resultados diferentes.
O que é: recortes de papel ou cartolina no formato de cada área, na escala do mapa.
Escala: cada 1,5 metro da área vale 2,5 centímetros no modelo. A Bola de Fogo, com raio de 6 metros e diâmetro de 12, vira um círculo de 20 centímetros de diâmetro.
Uso: ponha o modelo sobre o mapa, ou segure acima dele se o terreno não é plano. O quadrado coberto no todo ou em parte entra na área, e a criatura que está nele é afetada. Só encostar na borda do modelo não basta.
Sem mapa quadriculado: a criatura entra na área se qualquer parte da miniatura fica debaixo do modelo.
Posição: valem as regras do Livro do Jogador. O cone ou a linha que nasce do conjurador sai da frente dele, na direção que ele escolher.`),e(w,"Áreas de efeito em mapas","Método do ícone",87,`O que é: cada quadrado de 1,5 metro da área vira um dado ou outra ficha posta no mapa. A ficha fica dentro do quadrado, nunca em uma interseção. Quadrado com ficha está na área.
Círculos: tudo vira quadrado, seja círculo, cilindro ou esfera. A Coluna de Chamas, com raio de 3 metros e diâmetro de 6, vira um quadrado de 6 metros de lado.
Cones, quantas fileiras: divida o comprimento do cone por 1,5 metro. Um cone de 9 metros tem seis fileiras.
Cones, como montar: a primeira fileira é uma ficha só, em um quadrado vizinho ao ponto de origem, pelo lado ou pela diagonal. Cada fileira seguinte tem uma ficha a mais que a anterior, e cada ficha encosta um lado em uma ficha da fileira de trás. Quando o cone começa pelo lado, sobra uma ficha em cada fileira: ponha em uma das pontas, à sua escolha.
Linhas: a linha pode seguir reta ou na diagonal dos quadrados.`),e(m,"Ferramentas de artesão","Suprimentos de alquimista",79,`Para que serve: produzir combinações alquímicas úteis, como ácido e fogo alquímico.
Componentes: dois béqueres de vidro, um suporte de metal para manter o béquer sobre a chama, uma vareta de vidro, um almofariz pequeno com pilão e uma bolsa de ingredientes comuns, como sal, ferro em pó e água purificada.
Com Arcanismo: você tira mais informação de um teste que envolva poções e materiais parecidos.
Com Investigação: ao vasculhar uma área, você descobre mais sobre os produtos químicos e as outras substâncias usadas ali.
Criar itens alquímicos: você compra matéria-prima, que pesa 0,5 kg para cada 50 po gastos. Como parte de um descanso longo, faz uma dose de ácido, fogo alquímico, antitoxina, óleo, perfume ou sabão. Desconte metade do valor do item criado do total em po de matéria-prima que você carrega.
CD 10: Criar uma baforada de fumaça espessa.
CD 10: Identificar um veneno.
CD 15: Identificar uma substância.
CD 15: Acender um fogo.
CD 20: Neutralizar ácido.`),e(m,"Ferramentas de artesão","Suprimentos de cervejeiro",79,`Para que serve: fazer cerveja. O processo também purifica a água. A fermentação leva semanas, mas o trabalho em si são poucas horas.
Componentes: um jarro grande de vidro, uma porção de lúpulo, um sifão e vários metros de tubo.
Com História: você sabe mais sobre fatos em que a bebida alcoólica teve papel importante.
Com Medicina: você cuida melhor de quem está sob efeito do álcool e sabe usar o álcool para amortecer a dor.
Com Persuasão: uma dose na medida certa amolece o humor de quem você quer convencer.
Água potável: como parte de um descanso longo, você purifica até 20 litros de água que não serviria para beber. Como parte de um descanso curto, purifica 4 litros.
CD 10: Achar veneno ou impureza em uma bebida.
CD 15: Identificar um tipo de álcool.
CD 20: Ignorar os efeitos do álcool.`),e(m,"Ferramentas de artesão","Suprimentos de caligrafia",79,`Para que serve: escrever com arte, em um estilo difícil de imitar, e examinar textos para saber se são legítimos.
Componentes: tinta, uma dúzia de folhas de pergaminho e três penas.
Com Arcanismo: a caligrafia ajuda pouco a decifrar um texto mágico, mas ajuda a descobrir quem o escreveu.
Com História: você tira mais de um teste para analisar escritos antigos, pergaminhos, runas gravadas em pedra e mensagens em murais.
Decifrar mapa do tesouro: você faz um teste de Inteligência para saber a idade do mapa, se ele traz mensagem escondida e fatos parecidos.
CD 10: Identificar quem escreveu um texto não mágico.
CD 15: Perceber o estado de espírito de quem escreveu.
CD 15: Notar um texto falsificado.
CD 20: Falsificar uma assinatura.`),e(m,"Ferramentas de artesão","Ferramentas de carpinteiro",80,`Para que serve: construir estruturas de madeira, como uma casa, um barracão ou um armário.
Componentes: serra, martelo, pregos, machadinha, esquadro, régua, plaina e formão.
Com História: você identifica o uso e a origem de construções e de outros objetos grandes de madeira.
Com Investigação: você tira mais informação ao examinar o interior de construções de madeira, porque conhece os truques usados para esconder espaços.
Com Percepção: você nota irregularidades em paredes e pisos de madeira e acha alçapões e passagens secretas com mais facilidade.
Com Furtividade: você avalia depressa os pontos fracos de um piso de madeira e evita as tábuas que rangem.
Fortificar: com 1 minuto de trabalho e matéria-prima, você deixa uma porta ou janela mais difícil de forçar. A CD para abrir sobe 5.
Abrigo temporário: como parte de um descanso longo, você ergue um abrigo simples que mantém o grupo seco e escondido durante o descanso. Feito às pressas com a madeira que havia, ele desaba 1d3 dias depois.
CD 10: Construir uma estrutura simples de madeira.
CD 15: Projetar uma estrutura complexa de madeira.
CD 15: Achar o ponto fraco de uma parede de madeira.
CD 20: Arrombar uma porta com alavanca.`),e(m,"Ferramentas de artesão","Ferramentas de cartógrafo",80,`Para que serve: desenhar mapas precisos, da cadeia de montanhas inteira ao andar de uma masmorra.
Componentes: pena, tinta, pergaminho, um par de compassos, paquímetro e régua.
Com Arcanismo, História ou Religião: você entende mapas ligados a esses assuntos e tira deles mais informação.
Com Natureza: conhecer a geografia física facilita responder perguntas e resolver problemas ligados ao terreno em volta.
Com Sobrevivência: você acha com mais facilidade o caminho para a civilização, prevê onde ficam vilas e cidades e evita se perder.
Criar um mapa: durante a viagem, você desenha o mapa além de fazer outra atividade.
CD 10: Descobrir a idade e a origem de um mapa.
CD 15: Estimar a direção e a distância até um local.
CD 15: Perceber que um mapa é falso.
CD 20: Completar a parte que falta em um mapa.`,["Componentes e perícias: o texto em português não lista o paquímetro e a régua nem o parágrafo de Arcanismo, História e Religião, cortados na virada de página. Completei pela regra original, como eu a conheço. Não achei segunda fonte para esses dois pontos."]),e(m,"Ferramentas de artesão","Ferramentas de sapateiro",80,`Para que serve: fazer e consertar calçados. Um bom par de botas vale muito em terreno ruim.
Componentes: martelo, sovela, faca, forma de sapato, tesoura, couro de reserva e linha.
Com Arcanismo ou História: você identifica as propriedades mágicas de botas encantadas e a história desses itens.
Com Investigação: examinando roupas e a sujeira dos sapatos, você descobre por onde a pessoa andou. Também reconhece de onde veio o dano de um calçado.
Manter os sapatos: como parte de um descanso longo, você conserta os sapatos dos companheiros. Pelas 24 horas seguintes, até seis criaturas à sua escolha, calçadas com eles, viajam até 10 horas por dia sem fazer teste de resistência contra exaustão.
Compartimento secreto: com 8 horas de trabalho, você abre um compartimento escondido em um par de sapatos. Cabe um objeto de até 7 centímetros de comprimento e 2 de largura e de profundidade. Seu teste de Inteligência com a ferramenta define a CD do teste de Inteligência (Investigação) para achá-lo.
CD 10: Descobrir a idade e a origem de um sapato.
CD 15: Achar um compartimento secreto no salto de uma bota.`),e(m,"Ferramentas de artesão","Utensílios de cozinheiro",81,`Para que serve: cozinhar na estrada refeições bem melhores que carne seca com fruta desidratada.
Componentes: panela de metal, facas, garfos, colher de mexer e concha.
Com História: você avalia os costumes sociais ligados aos hábitos de comer de cada cultura.
Com Medicina: você transforma um remédio amargo ou azedo em algo agradável de tomar.
Com Sobrevivência: ao forragear, você aproveita ingredientes que outros não saberiam transformar em refeição nutritiva.
Preparar refeições: como parte de um descanso curto, você prepara uma refeição saborosa. Você e até cinco criaturas à sua escolha recuperam 1 ponto de vida a mais por Dado de Vida gasto nesse descanso, desde que haja utensílios e comida suficiente.
CD 10: Fazer uma refeição comum.
CD 10: Reproduzir uma refeição.
CD 15: Achar veneno ou impureza na comida.
CD 15: Fazer uma refeição requintada.`,["Refeição requintada: o livro em português traz CD 20. Na regra original é CD 15."]),e(m,"Kits e outras ferramentas","Kit de disfarce",81,`Para que serve: assumir uma identidade falsa.
Componentes: maquiagem, tintura de cabelo, pequenos adereços e algumas peças de roupa.
Com Enganação: em certas situações, o disfarce reforça uma mentira.
Com Intimidação: o disfarce certo deixa você mais assustador, seja como vítima de peste, seja como valentão.
Com Performance: um disfarce bem pensado faz o público apreciar mais a apresentação.
Com Persuasão: as pessoas confiam em quem veste uniforme. Disfarçado de autoridade, você convence melhor.
Criar disfarce: como parte de um descanso longo, você monta um disfarce, que leva 1 minuto para vestir depois de pronto. Você só carrega um por vez sem chamar atenção, a não ser que tenha uma mochila de carga ou outro jeito de escondê-los. Cada disfarce pesa 0,5 kg.
Fora do descanso: leva 10 minutos montar um disfarce com mudanças moderadas na aparência e 30 minutos um que peça mudanças maiores.
CD 10: Cobrir ferimentos ou marcas que identificam.
CD 15: Notar o disfarce de outra pessoa.
CD 20: Copiar a aparência de um humanoide.`),e(m,"Kits e outras ferramentas","Kit de falsificação",81,`Para que serve: duplicar documentos e copiar o selo ou a assinatura de alguém.
Componentes: tintas de vários tipos, pergaminhos e papéis variados, penas, selos e cera de lacre, folha de ouro e de prata e pequenas ferramentas para esculpir a cera derretida imitando um selo.
Com Arcanismo: você avalia se um item mágico é verdadeiro ou falso.
Com Enganação: uma boa falsificação, como papéis de nobreza ou um salvo-conduto, dá crédito à sua mentira.
Com História: você cria documentos históricos falsos e sabe dizer se um documento antigo é autêntico.
Com Investigação: ao examinar um objeto, você descobre como ele foi feito e se é genuíno.
Com outras ferramentas: conhecer outra ferramenta deixa a falsificação mais convincente. Com ferramentas de cartógrafo, por exemplo, dá para fazer um mapa falso.
Falsificação rápida: como parte de um descanso curto, você produz um documento falso de até uma página. Como parte de um descanso longo, um de até quatro páginas. Seu teste de Inteligência com o kit define a CD do teste de Inteligência (Investigação) de quem tentar notar a fraude.
CD 15: Imitar uma caligrafia.
CD 20: Duplicar um selo de cera.`),e(m,"Kits e outras ferramentas","Kit de jogo",81,`Para que serve: a proficiência vale para um tipo de jogo, como o Jogo dos Três Dragões ou os jogos de dados.
Componentes: todas as peças de um jogo ou de um tipo de jogo, como um baralho completo ou um tabuleiro com as peças.
Com História: você conhece a história do jogo, os fatos importantes ligados a ele e as figuras famosas que o jogaram.
Com Intuição: jogar com alguém é um bom jeito de conhecer a personalidade da pessoa. Você separa melhor as mentiras das verdades e lê o humor dela.
Com Prestidigitação: serve para trapacear, trocando peças, escondendo cartas ou mexendo no resultado dos dados. Envolver alguém em um jogo de mãos rápidas também é ótima distração para bater a carteira.
CD 15: Pegar um jogador trapaceando.
CD 15: Entender a personalidade de um adversário.`),e(m,"Ferramentas de artesão","Ferramentas de vidreiro",82,`Para que serve: dar forma ao vidro. A proficiência também traz o conhecimento dos métodos de fabricação.
Componentes: cano de sopro, um pequeno marvete, blocos e pinças. Você precisa de uma fonte de calor para trabalhar o vidro.
Com Arcanismo ou História: você examina melhor objetos de vidro, como frascos de poção. Dá para estudar como o conteúdo alterou o vidro, por resíduo, deformação ou mancha, e deduzir o efeito da poção.
Com Investigação: você aproveita as pistas quando há vidro quebrado ou objetos de vidro na cena.
Identificar fraqueza: com 1 minuto de estudo, você acha os pontos fracos de um objeto de vidro. Todo dano causado ao acertar um ponto fraco é dobrado.
CD 10: Identificar a origem do vidro.
CD 20: Descobrir o que um objeto de vidro já conteve.`,["Descobrir o que o vidro conteve: o livro em português traz CD 15. Na regra original é CD 20."]),e(m,"Kits e outras ferramentas","Kit de herbalismo",82,`Para que serve: identificar plantas e colher com segurança o que elas têm de útil.
Componentes: bolsas para guardar ervas, tesoura de poda e luvas de couro para a colheita, almofariz com pilão e vários frascos de vidro.
Com Arcanismo: você acrescenta informação aos estudos mágicos que envolvem plantas e às tentativas de identificar poções.
Com Investigação: em uma área tomada por vegetação, você colhe detalhes e pistas que os outros não notam.
Com Medicina: você trata melhor doenças e ferimentos, reforçando o cuidado com plantas medicinais.
Com Natureza ou Sobrevivência: em viagem pelo ermo, você identifica plantas e acha fontes de comida que passariam despercebidas.
Identificar plantas: basta um exame rápido da aparência e do cheiro para identificar a maioria das plantas.
CD 15: Achar plantas.
CD 20: Identificar veneno.`),e(m,"Ferramentas de artesão","Ferramentas de joalheiro",82,`Para que serve: lapidar e embelezar gemas. A proficiência também faz de você um especialista em identificar pedras preciosas.
Componentes: uma serra pequena, um martelo, limas, alicates e pinças.
Com Arcanismo: você conhece os usos místicos atribuídos às gemas, o que ajuda em testes sobre gemas e itens cravejados.
Com Investigação: ao examinar objetos cravejados, você colhe as pistas que eles guardam.
Identificar gemas: você identifica uma gema e avalia o valor dela em pouco tempo.
CD 15: Mudar a aparência de uma gema.
CD 20: Descobrir a história de uma gema.`,["Tabela de CD: o livro em português repete aqui a tabela do kit de herbalismo (achar plantas, identificar veneno). Na regra original, as linhas são mudar a aparência de uma gema, CD 15, e descobrir a história de uma gema, CD 20."]),e(m,"Kits e outras ferramentas","Veículos terrestres e aquáticos",82,`O que cobre: a proficiência em veículos terrestres vale para carruagens, liteiras, carroças e charretes. A de veículos aquáticos vale para qualquer embarcação.
O que você sabe: conduzir veículos daquele tipo e fazer os reparos e a manutenção. Com veículos aquáticos, você também sabe o que todo marinheiro sabe: o mar e as ilhas, dar nós e ler o tempo e as condições da água.
Com Arcanismo: ao estudar um veículo mágico, você descobre informações sobre ele ou como ele funciona.
Com Investigação ou Percepção: ao vistoriar um veículo atrás de pistas ou de algo escondido, você nota o que os outros deixariam passar.
Conduzir o veículo: enquanto pilota, você soma seu bônus de proficiência à CA e aos testes de resistência do veículo.
CD 10: Conduzir por terreno ou águas difíceis.
CD 15: Avaliar o estado de um veículo.
CD 20: Fazer uma curva fechada em alta velocidade.`),e(m,"Ferramentas de artesão","Ferramentas de coureiro",82,`Para que serve: trabalhar o couro. A proficiência inclui conhecer as peles, as propriedades delas, as armaduras de couro e bens parecidos.
Componentes: faca, um malho pequeno, vazador, furador, linha e retalhos de couro.
Com Arcanismo: você tira mais informação ao examinar itens mágicos de couro, como botas e alguns mantos.
Com Investigação: ao analisar itens de couro ou pistas ligadas a eles, você colhe detalhes que os outros ignoram.
Identificar peles: olhando uma pele ou um item de couro, você diz de que animal veio o couro e que técnica especial foi usada para tratá-lo. Você nota, por exemplo, a diferença entre o couro trabalhado à moda dos anões e o trabalhado à moda dos halflings.
CD 10: Mudar a aparência de um item de couro.
CD 20: Descobrir a história de um item de couro.`),e(m,"Ferramentas de artesão","Ferramentas de pedreiro",83,`Para que serve: erguer estruturas de pedra, como paredes e construções de tijolo.
Componentes: colher de pedreiro, martelo, cinzel, broxas e esquadro.
Com História: você identifica a época e a finalidade de uma construção de pedra e quem pode tê-la erguido.
Com Investigação: você tira mais informação ao examinar o interior de construções de pedra.
Com Percepção: você nota irregularidades em paredes e pisos de pedra e acha alçapões e passagens secretas com mais facilidade.
Demolição: você conhece os pontos fracos de uma parede de tijolos. Seus ataques com arma causam dano dobrado a essas estruturas.
CD 10: Abrir um pequeno buraco em uma parede de pedra.
CD 15: Achar o ponto fraco de uma parede de pedra.`),e(m,"Kits e outras ferramentas","Instrumentos musicais",83,`O que cobre: a proficiência vale para um instrumento. Você domina as técnicas para tocá-lo e conhece as canções mais comuns.
Com História: você se lembra de fatos ligados ao seu instrumento.
Com Performance: a apresentação rende mais quando você põe o instrumento no número.
Compor uma canção: como parte de um descanso longo, você compõe música e letra novas para o instrumento. Serve para impressionar um nobre ou para espalhar um boato com um refrão que gruda.
CD 10: Reconhecer uma melodia.
CD 20: Improvisar uma melodia.`),e(m,"Kits e outras ferramentas","Ferramentas de navegação",83,`Para que serve: traçar o rumo certo pela observação das estrelas e ler cartas e mapas com mais proveito.
Componentes: sextante, compasso, paquímetro, régua, pergaminho, tinta e pena.
Com Sobrevivência: você evita se perder e tem melhor noção do caminho mais provável até estradas e povoados.
Marcar a posição: tirando medidas com cuidado, você descobre sua posição em uma carta náutica e a hora do dia.
CD 10: Traçar um rumo.
CD 15: Achar sua posição em uma carta náutica.`),e(m,"Ferramentas de artesão","Ferramentas de pintor",83,`Para que serve: pintar e desenhar. A proficiência também traz noção de história da arte, útil para examinar obras.
Componentes: cavalete, tela, tintas, pincéis, bastões de carvão e paleta.
Com Arcanismo, História ou Religião: você descobre informação ligada a obras de arte, como as propriedades mágicas de um quadro ou a origem de um mural estranho achado em uma masmorra.
Com Investigação ou Percepção: ao examinar uma pintura ou obra parecida, conhecer as práticas de quem cria rende informação a mais.
Pintar e desenhar: como parte de um descanso curto ou longo, você produz uma obra simples. Falta precisão, mas dá para registrar uma imagem ou uma cena, ou fazer uma cópia rápida de uma obra que você viu.
CD 10: Pintar um retrato fiel.
CD 20: Criar uma pintura com mensagem escondida.`,["Pintura com mensagem escondida: o livro em português traz CD 15. Na regra original é CD 20."]),e(m,"Kits e outras ferramentas","Kit de venenos",83,`Para que serve: aplicar venenos e criá-los a partir de vários materiais. O conhecimento também ajuda a tratar envenenados.
Componentes: frascos de vidro, almofariz com pilão, produtos químicos e uma vareta de vidro.
Com História: você se lembra de fatos sobre envenenamentos famosos.
Com Investigação ou Percepção: acostumado a lidar com essas substâncias, você se sai melhor ao examinar objetos envenenados e ao tirar pistas de casos que envolvem veneno.
Com Medicina: ao tratar a vítima, você sabe mais sobre o melhor cuidado a dar.
Com Natureza ou Sobrevivência: você sabe quais plantas e animais são venenosos.
Manusear veneno: você manuseia e aplica um veneno sem risco de se expor ao efeito dele.
CD 10: Notar um objeto envenenado.
CD 20: Descobrir os efeitos de um veneno.`,["Descobrir os efeitos de um veneno: o livro em português traz CD 15. Na regra original é CD 20."]),e(m,"Ferramentas de artesão","Ferramentas de oleiro",84,`Para que serve: fazer objetos de cerâmica, em geral potes e recipientes.
Componentes: agulhas de oleiro, estecas, raspador, faca e paquímetro.
Com História: você identifica objetos de cerâmica, a época em que foram feitos e o lugar ou a cultura de origem.
Com Investigação ou Percepção: ao examinar cerâmica, pequenas irregularidades entregam pistas que os outros não veriam.
Reconstituição: examinando os cacos, você descobre a forma original do objeto inteiro e para que ele provavelmente servia.
CD 10: Descobrir o que um recipiente já conteve.
CD 15: Fazer um pote que dê para usar.
CD 20: Achar o ponto fraco de um objeto de cerâmica.`),e(m,"Ferramentas de artesão","Ferramentas de ferreiro",84,`Para que serve: trabalhar o metal a quente: moldar, consertar e transformar lingotes brutos em itens úteis.
Componentes: martelos, tenazes, carvão, retalhos de metal e pedra de amolar.
Com Arcanismo ou História: você tira mais informação ao examinar objetos de metal, como armas.
Com Investigação: quando o caso envolve armaduras, armas ou outras peças de metal, você acha pistas e faz deduções que os outros não fazem.
Reparar: com as ferramentas e uma chama quente o bastante para amolecer o metal, você restaura 10 pontos de vida de um objeto de metal danificado a cada hora de trabalho.
CD 10: Afiar uma lâmina cega.
CD 15: Consertar uma armadura.
CD 15: Partir um objeto de metal não mágico.`),e(m,"Kits e outras ferramentas","Ferramentas de ladrão",84,`Para que serve: abrir fechaduras e desarmar armadilhas. A proficiência também traz conhecimento geral sobre as duas coisas.
Componentes: uma lima pequena, um jogo de gazuas, um espelhinho com cabo de metal, uma tesoura de lâminas estreitas e um alicate.
Com História: você responde melhor a perguntas sobre lugares famosos pelas armadilhas.
Com Investigação ou Percepção: você conhece os sinais mais comuns que denunciam uma armadilha e procura por elas com faro apurado.
Montar armadilha: assim como desarma, você arma. Como parte de um descanso curto, monta uma armadilha com o que houver à mão. O total do seu teste é a CD para alguém achar ou desarmar a armadilha. O dano é o do material usado, como um veneno ou uma arma, ou igual à metade do total do seu teste, o que o mestre achar mais adequado.
CD variável: abrir uma fechadura e desarmar uma armadilha têm a CD da fechadura ou da armadilha em questão.`),e(m,"Ferramentas de artesão","Ferramentas de funileiro",84,`Para que serve: consertar objetos comuns. Não dá para criar muita coisa com elas, mas dá para remendar roupa rasgada, afiar espada gasta e arrumar cota de malha esfarrapada.
Componentes: ferramentas de mão variadas, linha, agulhas, pedra de amolar, retalhos de pano e de couro e um potinho de cola.
Com História: você descobre a idade e a origem de um objeto, mesmo que só restem alguns pedaços dele.
Com Investigação: ao examinar um objeto danificado, você descobre como e há quanto tempo o dano aconteceu.
Reparar: você restaura 10 pontos de vida de um objeto danificado a cada hora de trabalho. Precisa da matéria-prima do objeto. Para metal, precisa também de uma chama quente o bastante para deixá-lo maleável.
CD 10: Consertar por um tempo um mecanismo desativado.
CD 15: Consertar um item na metade do tempo.
CD 20: Improvisar um item temporário com sucata.`),e(m,"Ferramentas de artesão","Ferramentas de costureiro",85,`Para que serve: trabalhar tecido para criar e ajustar roupas.
Componentes: linha, agulhas e retalhos de tecido. Você sabe usar um tear, mas ele é grande demais para levar na viagem.
Com Arcanismo ou História: você tira mais informação ao examinar tecidos, inclusive mantos e robes.
Com Investigação: ao examinar tapeçarias, estofados, roupas e outros itens de tecido, você acha pistas e faz deduções que escapam aos outros.
Reparar: como parte de um descanso curto, você conserta um objeto simples de tecido que esteja danificado.
Criar roupas: com tecido e linha suficientes, você faz um traje para uma criatura como parte de um descanso longo.
CD 10: Reaproveitar um tecido.
CD 10: Remendar um buraco em uma peça de tecido.
CD 15: Costurar um traje sob medida.`),e(m,"Ferramentas de artesão","Ferramentas de entalhador",85,`Para que serve: esculpir objetos delicados de madeira, como símbolos e flechas.
Componentes: faca, goiva e uma serra pequena.
Com Arcanismo ou História: você tira mais informação ao examinar objetos de madeira, como estatuetas e flechas.
Com Natureza: conhecer a madeira trabalhada ajuda você a examinar árvores.
Reparar: como parte de um descanso curto, você conserta um objeto simples de madeira que esteja danificado.
Criar flechas: como parte de um descanso curto, você faz até cinco flechas. Como parte de um descanso longo, até vinte. Precisa ter madeira suficiente à mão.
CD 10: Esculpir uma estatueta pequena de madeira.
CD 15: Entalhar um padrão intrincado na madeira.`,["Tabela de CD: no livro em português a tabela aparece sem as linhas. Usei as da regra original."]),e(P,"Construir encontros","Os cinco passos",88,`Para que serve: é uma alternativa às regras de criar encontros do Livro do Mestre. A matemática é a mesma, apresentada de um jeito mais flexível.
Passo 1, avaliar os personagens: anote o nível de cada um. Olhe também os pontos de vida máximos, os modificadores de teste de resistência e quanto dano os mais fortes causam em um único ataque.
Passo 2, escolher o tamanho: decida se a luta é contra uma criatura só ou contra várias. Para uma só, a melhor escolha é uma criatura lendária. Para várias, tenha uma ideia de quantas.
Passo 3, definir quantidade e ND: use a tabela de monstro solo ou as tabelas de vários monstros.
Passo 4, escolher os monstros: compare o dano de cada monstro com os pontos de vida máximos dos personagens e cuidado com o que derruba um personagem em um golpe. Compare também os pontos de vida dos monstros com o dano do grupo: muitos inimigos caindo nas primeiras rodadas deixam a luta fácil demais. Veja se as habilidades mais perigosas pedem o teste de resistência em que o grupo é fraco. Se nada no ND certo combina, volte ao passo 3.
Passo 5, deixar interessante: pense na personalidade e nas relações dos monstros, no terreno, nas armadilhas e em eventos que aconteceriam ali mesmo sem os personagens, como troca de guarda, ventania ou tremor.`),e(P,"Construir encontros","Monstro solo",88,`Uso: ND da criatura lendária que dá uma luta satisfatória e difícil para grupos de quatro a seis personagens.
Mais perigosa: use uma criatura lendária com ND 1 ou 2 acima do indicado.
Mais fácil: use uma com ND 3 ou mais abaixo do indicado.
Grupo de 1º nível: ND 2 com seis personagens, ND 2 com cinco, ND 1 com quatro.
Grupo de 2º nível: ND 4 com seis personagens, ND 3 com cinco, ND 2 com quatro.
Grupo de 3º nível: ND 5 com seis personagens, ND 4 com cinco, ND 3 com quatro.
Grupo de 4º nível: ND 6 com seis personagens, ND 5 com cinco, ND 4 com quatro.
Grupo de 5º nível: ND 9 com seis personagens, ND 8 com cinco, ND 7 com quatro.
Grupo de 6º nível: ND 10 com seis personagens, ND 9 com cinco, ND 8 com quatro.
Grupo de 7º nível: ND 11 com seis personagens, ND 10 com cinco, ND 9 com quatro.
Grupo de 8º nível: ND 12 com seis personagens, ND 11 com cinco, ND 10 com quatro.
Grupo de 9º nível: ND 13 com seis personagens, ND 12 com cinco, ND 11 com quatro.
Grupo de 10º nível: ND 14 com seis personagens, ND 13 com cinco, ND 12 com quatro.
Grupo de 11º nível: ND 15 com seis personagens, ND 14 com cinco, ND 13 com quatro.
Grupo de 12º nível: ND 17 com seis personagens, ND 16 com cinco, ND 15 com quatro.
Grupo de 13º nível: ND 18 com seis personagens, ND 17 com cinco, ND 16 com quatro.
Grupo de 14º nível: ND 19 com seis personagens, ND 18 com cinco, ND 17 com quatro.
Grupo de 15º nível: ND 20 com seis personagens, ND 19 com cinco, ND 18 com quatro.
Grupo de 16º nível: ND 21 com seis personagens, ND 20 com cinco, ND 19 com quatro.
Grupo de 17º nível: ND 22 com seis personagens, ND 21 com cinco, ND 20 com quatro.
Grupo de 18º nível: ND 22 com seis personagens, ND 21 com cinco, ND 20 com quatro.
Grupo de 19º nível: ND 23 com seis personagens, ND 22 com cinco, ND 21 com quatro.
Grupo de 20º nível: ND 24 com seis personagens, ND 23 com cinco, ND 22 com quatro.`),e(P,"Construir encontros","Vários monstros: como usar",89,`Como ler: o primeiro número são personagens e o segundo são monstros. 1:2 quer dizer que um personagem vale dois monstros daquele ND. 3:1 quer dizer que são precisos três personagens para um monstro daquele ND.
Montagem: ache na tabela da faixa certa o nível de cada personagem e vá "pagando" os monstros com personagens. Para quatro personagens de 3º nível: um monstro de ND 1 ocupa dois deles, dois monstros de ND 1/4 ocupam o terceiro e um de ND 1/2 ocupa o quarto.
Exemplo de 1º nível: um personagem de 1º nível vale dois monstros de ND 1/8 ou um de ND 1/4. Já um monstro de ND 1/2 pede três personagens de 1º nível, e um de ND 1 pede cinco.
Níveis diferentes no grupo: ou você agrupa os personagens de mesmo nível, monta os monstros de cada grupo e junta tudo em um encontro, ou usa o nível médio do grupo para todos.
Encontro mais fácil: monte como se o grupo fosse um terço menor. Para cinco personagens, use monstros que seriam luta dura para três.
Encontro quase mortal: monte como se o grupo fosse até metade maior. Quatro personagens enfrentando o encontro feito para seis.
Monstros fracos, personagens fortes: os ND baixos que não aparecem nas tabelas de nível alto valem 1:12, ou seja, doze criaturas daquele ND por personagem.`),e(P,"Construir encontros","Vários monstros: 1º ao 5º nível",89,`Como ler: o primeiro número são personagens e o segundo são monstros. 1:2 quer dizer que um personagem vale dois monstros daquele ND. 3:1 quer dizer que são precisos três personagens para um monstro daquele ND.
1º nível: ND 1/8, 1:2. ND 1/4, 1:1. ND 1/2, 3:1. ND 1, 5:1.
2º nível: ND 1/8, 1:3. ND 1/4, 1:2. ND 1/2, 1:1. ND 1, 3:1. ND 2, 6:1.
3º nível: ND 1/8, 1:5. ND 1/4, 1:2. ND 1/2, 1:1. ND 1, 2:1. ND 2, 4:1. ND 3, 6:1.
4º nível: ND 1/8, 1:8. ND 1/4, 1:4. ND 1/2, 1:2. ND 1, 1:1. ND 2, 2:1. ND 3, 4:1. ND 4, 6:1.
5º nível: ND 1/8, 1:12. ND 1/4, 1:8. ND 1/2, 1:4. ND 1, 1:2. ND 2, 1:1. ND 3, 2:1. ND 4, 3:1. ND 5, 5:1. ND 6, 6:1.`),e(P,"Construir encontros","Vários monstros: 6º ao 10º nível",90,`Como ler: o primeiro número são personagens e o segundo são monstros. 1:2 quer dizer que um personagem vale dois monstros daquele ND. 3:1 quer dizer que são precisos três personagens para um monstro daquele ND.
6º nível: ND 1/8, 1:12. ND 1/4, 1:9. ND 1/2, 1:5. ND 1, 1:2. ND 2, 1:1. ND 3, 2:1. ND 4, 2:1. ND 5, 4:1. ND 6, 5:1. ND 7, 6:1.
7º nível: ND 1/8, 1:12. ND 1/4, 1:12. ND 1/2, 1:6. ND 1, 1:3. ND 2, 1:1. ND 3, 1:1. ND 4, 2:1. ND 5, 3:1. ND 6, 4:1. ND 7, 5:1.
8º nível: ND 1/8, 1:12. ND 1/4, 1:12. ND 1/2, 1:7. ND 1, 1:4. ND 2, 1:2. ND 3, 1:1. ND 4, 2:1. ND 5, 3:1. ND 6, 3:1. ND 7, 4:1. ND 8, 6:1.
9º nível: ND 1/8, 1:12. ND 1/4, 1:12. ND 1/2, 1:8. ND 1, 1:4. ND 2, 1:2. ND 3, 1:1. ND 4, 1:1. ND 5, 2:1. ND 6, 3:1. ND 7, 4:1. ND 8, 5:1. ND 9, 6:1.
10º nível: ND 1/8, 1:12. ND 1/4, 1:12. ND 1/2, 1:10. ND 1, 1:5. ND 2, 1:2. ND 3, 1:1. ND 4, 1:1. ND 5, 2:1. ND 6, 2:1. ND 7, 3:1. ND 8, 4:1. ND 9, 5:1. ND 10, 6:1.`),e(P,"Construir encontros","Vários monstros: 11º ao 15º nível",90,`Como ler: o primeiro número são personagens e o segundo são monstros. 1:2 quer dizer que um personagem vale dois monstros daquele ND. 3:1 quer dizer que são precisos três personagens para um monstro daquele ND.
11º nível: ND 1, 1:6. ND 2, 1:3. ND 3, 1:2. ND 4, 1:1. ND 5, 2:1. ND 6, 2:1. ND 7, 2:1. ND 8, 3:1. ND 9, 4:1. ND 10, 5:1. ND 11, 6:1.
12º nível: ND 1, 1:8. ND 2, 1:3. ND 3, 1:2. ND 4, 1:1. ND 5, 1:1. ND 6, 2:1. ND 7, 2:1. ND 8, 3:1. ND 9, 3:1. ND 10, 4:1. ND 11, 5:1. ND 12, 6:1.
13º nível: ND 1, 1:9. ND 2, 1:4. ND 3, 1:2. ND 4, 1:2. ND 5, 1:1. ND 6, 1:1. ND 7, 2:1. ND 8, 2:1. ND 9, 3:1. ND 10, 3:1. ND 11, 4:1. ND 12, 5:1. ND 13, 6:1.
14º nível: ND 1, 1:10. ND 2, 1:4. ND 3, 1:3. ND 4, 1:2. ND 5, 1:1. ND 6, 1:1. ND 7, 2:1. ND 8, 2:1. ND 9, 3:1. ND 10, 3:1. ND 11, 4:1. ND 12, 4:1. ND 13, 5:1. ND 14, 6:1.
15º nível: ND 1, 1:12. ND 2, 1:5. ND 3, 1:3. ND 4, 1:2. ND 5, 1:1. ND 6, 1:1. ND 7, 1:1. ND 8, 2:1. ND 9, 2:1. ND 10, 3:1. ND 11, 3:1. ND 12, 4:1. ND 13, 5:1. ND 14, 5:1. ND 15, 6:1.`,["Título: o livro em português chama esta tabela de 10º ao 15º nível. As linhas vão do 11º ao 15º, como na regra original."]),e(P,"Construir encontros","Vários monstros: 16º ao 20º nível",90,`Como ler: o primeiro número são personagens e o segundo são monstros. 1:2 quer dizer que um personagem vale dois monstros daquele ND. 3:1 quer dizer que são precisos três personagens para um monstro daquele ND.
16º nível: ND 2, 1:5. ND 3, 1:3. ND 4, 1:2. ND 5, 1:1. ND 6, 1:1. ND 7, 1:1. ND 8, 2:1. ND 9, 2:1. ND 10, 2:1. ND 11, 3:1. ND 12, 4:1. ND 13, 4:1. ND 14, 5:1. ND 15, 5:1. ND 16, 6:1.
17º nível: ND 2, 1:7. ND 3, 1:4. ND 4, 1:3. ND 5, 1:2. ND 6, 1:1. ND 7, 1:1. ND 8, 1:1. ND 9, 2:1. ND 10, 2:1. ND 11, 2:1. ND 12, 3:1. ND 13, 3:1. ND 14, 4:1. ND 15, 4:1. ND 16, 5:1. ND 17, 6:1.
18º nível: ND 2, 1:7. ND 3, 1:5. ND 4, 1:3. ND 5, 1:2. ND 6, 1:1. ND 7, 1:1. ND 8, 1:1. ND 9, 2:1. ND 10, 2:1. ND 11, 2:1. ND 12, 3:1. ND 13, 3:1. ND 14, 4:1. ND 15, 4:1. ND 16, 5:1. ND 17, 6:1. ND 18, 6:1.
19º nível: ND 2, 1:8. ND 3, 1:5. ND 4, 1:3. ND 5, 1:2. ND 6, 1:2. ND 7, 1:1. ND 8, 1:1. ND 9, 1:1. ND 10, 2:1. ND 11, 2:1. ND 12, 2:1. ND 13, 3:1. ND 14, 4:1. ND 15, 4:1. ND 16, 4:1. ND 17, 5:1. ND 18, 6:1. ND 19, 6:1.
20º nível: ND 2, 1:9. ND 3, 1:6. ND 4, 1:4. ND 5, 1:2. ND 6, 1:2. ND 7, 1:1. ND 8, 1:1. ND 9, 1:1. ND 10, 1:1. ND 11, 2:1. ND 12, 2:1. ND 13, 2:1. ND 14, 3:1. ND 15, 3:1. ND 16, 4:1. ND 17, 4:1. ND 18, 5:1. ND 19, 5:1. ND 20, 6:1.`),e(P,"Construir encontros","Personalidade e relações dos monstros",91,`Uso: role ou escolha para dar comportamento aos monstros. Vale dar o mesmo traço a um bando inteiro.
Personalidade, role 1d8: 1, covarde, quer se render. 2, ganancioso, quer tesouro. 3, fanfarrão, posa de valente e foge do perigo. 4, fanático, pronto para morrer lutando. 5, medroso, mal treinado e fácil de abalar. 6, bravo, mantém a posição. 7, piadista, provoca os inimigos. 8, valentão, não aceita que pode perder.
Relação, role 1d6: 1, tem um rival e quer ver um aliado aleatório sofrer. 2, é maltratado pelos outros, guarda rancor e trai na primeira chance. 3, é adorado e os aliados morrem por ele. 4, é excluído pelo grupo e os aliados o ignoram. 5, é excluído por escolha e só pensa em si. 6, é visto como valentão e os aliados querem vê-lo derrotado.`),e(P,"Construir encontros","Encontros rápidos",91,`Uso: alternativa mais simples e menos precisa, para quando falta tempo. A linha mostra o que equivale a um personagem daquele nível.
Exemplo: no 3º nível, um monstro de ND 1/2 equivale a um personagem, assim como dois de ND 1/4 ou quatro de ND 1/8.
Personagem de 1º nível: um monstro de ND 1/4, ou dois de ND 1/8.
Personagem de 2º nível: um monstro de ND 1/2, ou dois de ND 1/4.
Personagem de 3º nível: um monstro de ND 1/2, ou dois de ND 1/4, ou quatro de ND 1/8.
Personagem de 4º nível: um monstro de ND 1, ou dois de ND 1/2, ou quatro de ND 1/4.
Personagem de 5º nível: um monstro de ND 2, ou dois de ND 1, ou quatro de ND 1/2.
Personagem de 6º nível: um monstro de ND 2, ou dois de ND 1, ou quatro de ND 1/2.
Personagem de 7º nível: um monstro de ND 3, ou dois de ND 1, ou quatro de ND 1/2.
Personagem de 8º nível: um monstro de ND 3, ou dois de ND 2, ou quatro de ND 1.
Personagem de 9º nível: um monstro de ND 4, ou dois de ND 2, ou quatro de ND 1.
Personagem de 10º nível: um monstro de ND 4, ou dois de ND 2, ou quatro de ND 1.
Personagem de 11º nível: um monstro de ND 4, ou dois de ND 3, ou quatro de ND 2.
Personagem de 12º nível: um monstro de ND 5, ou dois de ND 3, ou quatro de ND 2.
Personagem de 13º nível: um monstro de ND 6, ou dois de ND 4, ou quatro de ND 2.
Personagem de 14º nível: um monstro de ND 6, ou dois de ND 4, ou quatro de ND 2.
Personagem de 15º nível: um monstro de ND 7, ou dois de ND 4, ou quatro de ND 3.
Personagem de 16º nível: um monstro de ND 7, ou dois de ND 4, ou quatro de ND 3.
Personagem de 17º nível: um monstro de ND 8, ou dois de ND 5, ou quatro de ND 3.
Personagem de 18º nível: um monstro de ND 8, ou dois de ND 5, ou quatro de ND 3.
Personagem de 19º nível: um monstro de ND 9, ou dois de ND 6, ou quatro de ND 4.
Personagem de 20º nível: um monstro de ND 10, ou dois de ND 6, ou quatro de ND 4.`,["Cabeçalho: o livro em português nomeia as colunas como 2, 3 e 4 monstros. Na regra original são 1, 2 e 4 monstros, que é o que o exemplo do próprio texto mostra.","Linhas do 18º ao 20º nível: no livro em português a tabela está cortada. Completei com a regra original, como eu a conheço. Não achei segunda fonte para confirmar."]),e(p,"Regras","Armadilhas simples: como funcionam",113,`Simples e complexas: o Xanathar deixa de separar armadilhas em mecânicas e mágicas e passa a separar em simples e complexas.
Armadilha simples: é ativada uma vez e depois fica inofensiva ou fácil de evitar. Um fosso escondido, uma agulha na fechadura e uma besta ligada a uma placa de pressão são exemplos.
Nível e ameaça: a faixa de nível diz para que personagens ela serve, e a ameaça diz se é moderada, perigosa ou mortal.
Gatilho: o que ativa a armadilha e onde isso acontece.
Efeito: o que acontece depois: o alvo, o bônus de ataque ou o teste de resistência e o resultado no acerto e na falha.
Contramedidas: como perceber e neutralizar a armadilha, com testes ou magias, e o que acontece se a tentativa falha.
Na mesa: anote antes a Percepção passiva dos personagens, para não entregar o perigo perguntando na hora. Se os jogadores acham a armadilha, peça que digam onde estão e o que fazem. Só pedir para rolar um teste não basta. A descrição é ponto de partida, e outras ideias podem funcionar.
Sem exagero: armadilha funciona quando surpreende. Com armadilha em todo canto, o grupo passa a vasculhar cada centímetro e o jogo trava.`),e(p,"Armadilhas simples","Armadilha de urso",114,`Tipo: armadilha simples, níveis 1 a 4, ameaça perigosa.
O que é: mandíbulas de ferro presas ao chão, que se fecham na perna de quem pisa.
Gatilho: uma criatura pisa na armadilha.
Efeito: a armadilha ataca a criatura com +8 para acertar e causa 1d10 de dano perfurante. O ataque não recebe vantagem nem desvantagem. A criatura atingida fica com deslocamento 0 e não se move até se soltar com um teste de Força CD 15, feito por ela ou por outra criatura ao lado da armadilha.
Contramedidas: Sabedoria (Percepção) CD 10 revela a armadilha. Destreza CD 10 com ferramentas de ladrão desarma.`),e(p,"Armadilhas simples","Armadilha de besta",114,`Tipo: armadilha simples, níveis 1 a 4, ameaça perigosa.
O que é: um fio atravessado no corredor, ligado a duas bestas pesadas escondidas. É a preferida dos kobolds.
Gatilho: uma criatura passa pelo fio.
Efeito: a armadilha faz dois ataques contra a criatura, cada um com +8 para acertar e 1d10 de dano perfurante. Os ataques não recebem vantagem nem desvantagem.
Contramedidas: Sabedoria (Percepção) CD 15 revela o fio. Destreza CD 15 com ferramentas de ladrão desarma o fio, mas um total de 5 ou menos dispara a armadilha.`),e(p,"Armadilhas simples","Queda de rastrilho",114,`Tipo: armadilha simples, níveis 1 a 4, ameaça moderada.
O que é: uma placa de pressão no fundo da masmorra solta um rastrilho na entrada, a centenas de metros dali. O grupo só descobre que está preso quando tenta sair.
Gatilho: uma criatura pisa na placa de pressão.
Efeito: os contrapesos se soltam e a grade de ferro desce do teto ao chão, fechando a saída.
Contramedidas: Sabedoria (Percepção) CD 20 revela a placa. Destreza CD 20 com ferramentas de ladrão desarma, mas um total de 5 ou menos dispara a armadilha.`),e(p,"Armadilhas simples","Explosão ardente",114,`Tipo: armadilha simples, níveis 5 a 10, ameaça perigosa.
O que é: um mosaico no chão do santuário de um deus do fogo, que castiga quem vem roubar as opalas do templo.
Gatilho: alguém pisa no mosaico. Quem usa à mostra o símbolo sagrado do deus não ativa a armadilha.
Efeito: um cubo de fogo de 4,5 metros cobre a placa e a área em volta. Cada criatura na área faz um teste de resistência de Destreza CD 15. Sofre 7d6 de dano de fogo se falhar, ou metade se passar.
Contramedidas: Sabedoria (Percepção) CD 15 revela cinzas e marcas leves de queimado no formato da área. Inteligência (Religião) CD 15 deixa a criatura destruir a armadilha riscando uma runa do mosaico que esteja ao alcance. Se esse teste falha, a armadilha dispara. Dissipar Magia (CD 15) nas runas destrói a armadilha.`),e(p,"Armadilhas simples","Armadilha de rede",115,`Tipo: armadilha simples, níveis 1 a 4, ameaça perigosa.
O que é: um fio no corredor ligado a uma rede grande e a um sino de ferro, que avisa os guardas.
Gatilho: o fio é rompido.
Efeito: uma rede de 3 por 3 metros, centrada no fio, cai e o sino toca. Cada criatura na área faz um teste de resistência de Destreza CD 15 ou fica impedida. Com uma ação, uma criatura faz um teste de Força CD 10 para soltar a si mesma ou outra criatura da rede. Causar 5 de dano cortante à rede (CA 10, 20 pontos de vida) também solta uma criatura sem feri-la.
Contramedidas: Sabedoria (Percepção) CD 15 revela o fio e a rede. Destreza CD 15 com ferramentas de ladrão desarma o fio sem derrubar a rede nem tocar o sino. Falhar nesse teste dispara a armadilha.`,["Condição: o livro em português diz que a criatura fica agarrada. Na regra original, como eu a conheço, ela fica impedida. Não achei segunda fonte para confirmar."]),e(p,"Armadilhas simples","Armadilha de fosso",115,`Tipo: armadilha simples, níveis 1 a 4, ameaça moderada.
O que é: um poço de 3 metros de fundura coberto por uma lona velha com folhas e terra por cima. Costuma ter bordas estreitas para quem conhece passar.
Gatilho: alguém pisa na lona.
Efeito: a criatura faz um teste de resistência de Destreza CD 10. Se passa, agarra a borda ou recua por instinto. Se falha, cai e sofre 1d6 de dano de concussão.
Contramedidas: Sabedoria (Percepção) CD 10 revela a lona e as bordas de 30 centímetros de largura, por onde dá para passar em segurança.`),e(p,"Armadilhas simples","Agulha venenosa",115,`Tipo: armadilha simples, níveis 1 a 4, ameaça mortal.
O que é: uma agulha envenenada escondida na fechadura de um baú ou da porta de uma sala do tesouro.
Gatilho: alguém tenta arrombar ou abrir a fechadura.
Efeito: a criatura faz um teste de resistência de Constituição CD 20. Se falha, sofre 4d6 de dano de veneno e fica envenenada por 10 minutos, paralisada enquanto durar esse veneno. Se passa, sofre metade do dano e não fica envenenada.
Contramedidas: Sabedoria (Percepção) CD 20 revela a agulha, mas só para quem examina a fechadura. Destreza CD 20 com ferramentas de ladrão desarma a agulha, mas um total de 10 ou menos dispara a armadilha.`),e(p,"Armadilhas simples","Lâmina ceifadora",115,`Tipo: armadilha simples, níveis 5 a 10, ameaça perigosa.
O que é: lâminas móveis que varrem a sala, acionadas por uma alavanca ou outro dispositivo simples. Os kobolds adoram, porque derruba criaturas maiores que eles.
Gatilho: alguém puxa a alavanca.
Efeito: cada criatura Média ou maior em uma área de 1,5 metro de largura por 6 de comprimento faz um teste de resistência de Destreza CD 15. Sofre 4d6 de dano cortante se falhar, ou metade se passar.
Contramedidas: a alavanca não fica escondida. Sabedoria (Percepção) CD 15 revela riscos e manchas de sangue no chão e nas paredes da área. Destreza CD 15 com ferramentas de ladrão inutiliza a alavanca.`),e(p,"Armadilhas simples","Sono das eras",115,`Tipo: armadilha simples, níveis 11 a 16, ameaça mortal.
O que é: uma placa de pressão que lança uma magia de sono sobre os intrusos, para os guardiões da masmorra darem conta deles depois.
Gatilho: alguém pisa na placa de pressão.
Efeito: a armadilha conjura Sono centrada na placa, com um espaço de magia de 9º nível.
Contramedidas: Sabedoria (Percepção) CD 20 revela a placa. Inteligência (Arcanismo) CD 20, feito a até 1,5 metro da placa, desarma, mas um total de 10 ou menos dispara a armadilha. Dissipar Magia (CD 19) na placa destrói a armadilha.`),e(p,"Criar armadilhas simples","Objetivo da armadilha",115,`Antes de tudo: pense em quem construiu, por quê e o que o lugar protege. Isso define a natureza e o efeito.
Alarme: avisa os moradores. Costuma tocar um sino ou um gongo e quase nunca pede teste de resistência, porque o alarme não se evita depois de disparado.
Atrasar: ganha tempo para os moradores montarem a defesa ou fugirem. Fosso escondido, parede que desaba, rastrilho, porta que se tranca. Quando tem partes móveis que ameaçam alguém, costuma pedir teste de resistência de Destreza.
Prender: mantém a vítima no lugar, de preferência perto de uma ronda de guardas. Costuma pedir teste de resistência de Força, mas algumas não dão teste. Depois, um teste de Força contra a mesma CD ou dano na armadilha liberta a criatura. Armadilha de urso, jaula que cai, rede.
Matar: elimina o intruso. Agulha envenenada, explosão de fogo, gás venenoso. O teste de resistência, em geral de Destreza ou Constituição, evita ou reduz o efeito.`),e(p,"Criar armadilhas simples","Nível e letalidade",116,`Faixas de nível: 1 a 4, 5 a 10, 11 a 16 e 17 a 20.
Moderada: dificilmente mata um personagem.
Perigosa: causa dano suficiente para o atingido precisar de cura.
Mortal: pode levar uma criatura a 0 pontos de vida de uma vez e deixa a maioria dos atingidos precisando de um descanso curto ou longo.
CD e ataque, moderada: CD 10 e +5 para acertar.
CD e ataque, perigosa: CD 15 e +8 para acertar.
CD e ataque, mortal: CD 20 e +12 para acertar.
Uso da CD: ela vale para o teste de resistência e é o número padrão de qualquer teste para lidar com a armadilha.
Dano, níveis 1 a 4: moderada 1d10, perigosa 2d10, mortal 4d10.
Dano, níveis 5 a 10: moderada 2d10, perigosa 4d10, mortal 10d10.
Dano, níveis 11 a 16: moderada 4d10, perigosa 10d10, mortal 18d10.
Dano, níveis 17 a 20: moderada 10d10, perigosa 18d10, mortal 24d10.
Dado do dano: os valores acima supõem uma criatura atingida por vez. Para a armadilha que pega mais de uma criatura, troque os d10 por d6.
Magia equivalente, níveis 1 a 4: moderada truque, perigosa 1º nível, mortal 2º nível.
Magia equivalente, níveis 5 a 10: moderada 1º nível, perigosa 3º nível, mortal 6º nível.
Magia equivalente, níveis 11 a 16: moderada 3º nível, perigosa 6º nível, mortal 9º nível.
Magia equivalente, níveis 17 a 20: moderada 6º nível, perigosa 9º nível, mortal 9º nível somado a 5º nível.
Mortal no topo: junte duas magias ou some os efeitos de uma magia com espaços de 9º e de 5º nível. Bola de Fogo assim causa 24d6 no teste de Destreza falho.`,["Dado do dano: o livro em português diz para usar d6 quando a armadilha atinge uma criatura e d10 quando atinge várias. Na regra original é o contrário, e a própria tabela, toda em d10, é a de uma criatura por vez. Não achei segunda fonte para confirmar.","Magia equivalente: no livro em português a tabela está cortada. Completei com a regra original, como eu a conheço."]),e(p,"Criar armadilhas simples","Gatilhos, efeitos e como desarmar",117,`Gatilhos comuns: placa de pressão, fio esticado, maçaneta girada para o lado errado, porta ou baú que dispara ao abrir. O gatilho precisa estar escondido para funcionar.
Achar o gatilho: em geral é um teste de Sabedoria (Percepção). Armadilhas sutis, como a maçaneta de dois lados, pedem Inteligência (Investigação): o gatilho está à vista, o difícil é entender o que ele faz.
CD para perceber: a maioria tem CD 20. A malfeita ou montada às pressas tem CD 15. A excepcionalmente traiçoeira tem CD 25.
O que o teste revela: quase sempre a própria armadilha. Às vezes só pistas, e ainda é preciso deduzir. Dá para passar no teste e disparar a armadilha por não entender o que foi achado.
Efeitos: use as tabelas de CD, ataque e dano. Para efeitos mais elaborados, parta da tabela de magia equivalente e ajuste a magia, trocando o tipo de dano ou o teste de resistência.
Ferramentas de ladrão: um teste de Destreza com elas serve para qualquer armadilha com parte mecânica: fio, placa de pressão, mecanismo de agulha, válvula de gás.
Força: serve para o que dá para quebrar ou segurar na força bruta: partir uma lâmina, escorar um teto, rasgar uma rede.
Arcanismo: um teste de Inteligência (Arcanismo) mostra como a armadilha mágica funciona e como cortar a magia dela.
Detectada, resolvida: algumas armadilhas, como o fosso coberto, deixam de ser problema assim que são vistas.
Falha: decida o custo de errar. Em geral a armadilha dispara. Outra saída é fixar um total mínimo: quem tira aquele valor ou menos dispara a armadilha.
Onde colocar: alarmes e armadilhas de prender ficam bem em cruzamentos e passagens estreitas que levam a lugares importantes. As mortais guardam baús, cofres e portas de tesouro. Alarmes servem até em áreas usadas pelos moradores, que sabem evitá-los.`),e(p,"Armadilhas complexas","Como funcionam",118,`O que é: a armadilha complexa segue perigosa rodada após rodada, até o grupo sair dela ou neutralizá-la. Algumas pioram com o tempo.
Desarmar: um teste só não basta. É uma série de testes que vai desligando cada componente, e o efeito diminui a cada sucesso. A maioria só pode ser desarmada por quem já está dentro dela.
Iniciativa: a armadilha age em contagens fixas, sem rolar. Lenta age na contagem 10. Rápida age na 20. Muito rápida age duas vezes, na 20 e na 10. Sempre depois das criaturas com a mesma contagem.
Elementos ativos: o que a armadilha faz no turno dela. Podem ser vários, uma tabela para rolar ou opções para o mestre escolher.
Elementos dinâmicos: o que muda na armadilha ao longo da luta. São conferidos depois dos elementos ativos ou em resposta ao que os personagens fazem contra ela.
Elementos constantes: o perigo que existe fora do turno da armadilha. São conferidos no fim do turno de cada criatura, em geral com um ataque ou um teste de resistência para quem termina o turno em certas áreas.
Contramedidas: como perceber e desligar. Em geral são três testes bem-sucedidos por elemento, e cada sucesso já enfraquece a armadilha.
XP, níveis 1 a 4: 650 pontos de experiência.
XP, níveis 5 a 10: 3.850 pontos de experiência.
XP, níveis 11 a 16: 11.100 pontos de experiência.
XP, níveis 17 a 20: 21.500 pontos de experiência.
Quando dar o XP: se o grupo neutraliza a armadilha ou passa pelos efeitos dela e sobrevive.`,["XP dos níveis 11 a 16: o livro em português traz 11.000. Na regra original, como eu a conheço, são 11.100. Não achei segunda fonte para confirmar."]),e(p,"Armadilhas complexas","Caminho de lâminas",118,`Tipo: armadilha complexa, níveis 1 a 4, ameaça perigosa.
O lugar: corredor bem iluminado de 6 metros de largura e 48 de comprimento, que leva a uma tumba real. Depois dos primeiros 24 metros o chão está rachado e é terreno difícil até a marca de 39 metros.
Gatilho: uma criatura que não seja morta-viva entra no corredor. A armadilha fica ativa enquanto houver alguma lá dentro.
Iniciativa: age na contagem 20 e de novo na 10.
Lâminas giratórias (contagem 20): as lâminas atacam cada criatura nos primeiros 24 metros do corredor, com +5 para acertar e 2d10 de dano cortante.
Pilares esmagadores (contagem 10): cada criatura no trecho de 15 metros depois dos primeiros 24 faz um teste de resistência de Destreza CD 15. Sofre 2d10 de dano de concussão e cai se falhar, ou metade do dano, sem cair, se passar.
Runa do medo (contagem 10): cada criatura no trecho de 9 metros depois dos pilares faz um teste de resistência de Sabedoria CD 15. Se falha, fica amedrontada pela runa e precisa usar a reação na hora para se mover o deslocamento dela em direção aos pilares. Amedrontada, não se aproxima do fim do corredor até usar uma ação para repetir o teste e passar, o que encerra a condição.
Dinâmico, lâminas aceleram: cada vez que as lâminas erram um ataque, o bônus de ataque delas sobe 2 e o dano sobe 1d6. Isso dura até elas acertarem um alvo.
Dinâmico, defesa da runa: cada teste falho para desligar a runa aumenta em 1d10 o dano das lâminas e dos pilares e em 1 a CD da runa.
Constante, lâminas: a criatura que termina o turno na área das lâminas sofre um ataque com +5 para acertar e 1d10 de dano cortante.
Constante, runa: a criatura que termina o turno a até 9 metros do fim do corredor faz o teste de resistência contra a runa do medo.
Contra as lâminas, observar: com uma ação, quem enxerga as lâminas faz um teste de Inteligência (Investigação) CD 15. Se passa, aprende o ritmo delas, e os ataques das lâminas contra essa criatura têm desvantagem enquanto ela não estiver incapacitada.
Contra as lâminas, atacar: uma criatura na área pode preparar um ataque para quando uma lâmina passar. A lâmina ataca primeiro, com vantagem, e depois a criatura ataca. Cada lâmina tem CA 15 e 15 pontos de vida. Destruir uma lâmina reduz em 2 o bônus de ataque das lâminas.
Contra as lâminas, sabotar: um teste de Destreza CD 15 com ferramentas de ladrão, feito na área das lâminas, reduz em 2 o bônus de ataque delas.
Contra os pilares: não há contramedida eficaz.
Contra a runa: três testes bem-sucedidos de Inteligência (Arcanismo) CD 15, uma ação cada, feitos no fim do corredor por uma criatura de cada vez. Depois de uma tentativa, ninguém mais tenta até o fim do próximo turno de quem tentou. Três Dissipar Magia (CD 13) na runa também resolvem.`,["Texto que falta: no livro em português somem, na virada de página, o começo das lâminas giratórias e a contramedida de observar as lâminas. Escrevi os dois pela regra original, como eu a conheço. A busca só confirmou de forma indireta que existe um teste de Inteligência para ler o padrão das lâminas.","Medidas: o livro em português arredonda as marcas do corredor para 25 e 40 metros. Usei 24 e 39, que são a conversão exata de 80 e 130 pés e batem com os trechos de 15 e 9 metros."]),e(p,"Armadilhas complexas","Esfera de esmagamento mortal",119,`Tipo: armadilha complexa, níveis 5 a 10, ameaça mortal.
O lugar: corredor de 3 metros de largura e 45 de comprimento, em descida forte de norte a sul. A porta da tumba fica no fim da descida, na ponta sul.
Gatilho: a porta da tumba é aberta. Um portal mágico surge na ponta norte e solta uma esfera enorme de aço, que desce rolando. No fim da descida, um segundo portal aparece e leva a esfera de volta ao topo.
Iniciativa: age na contagem 10, até o elemento dinâmico mudar isso.
Elemento ativo: a esfera ocupa quase toda a largura do corredor. Cada criatura no corredor faz um teste de resistência de Força CD 20. Sofre 4d10 de dano de concussão e cai se falhar, ou metade do dano, sem cair, se passar. Objetos que barram a esfera, como uma muralha conjurada, sofrem o dano máximo.
Dinâmico, velocidade letal: depois de cada turno da esfera, o dano dela sobe 2d10. Quando chega a 10d10, ela passa a agir nas contagens 20 e 10.
Parar a esfera: é o jeito mais simples. Uma Muralha de Energia segura a esfera, e também qualquer objeto com pontos de vida para aguentar o dano sem ser destruído.
Desligar os portais: cada portal cai com três testes bem-sucedidos de Inteligência (Arcanismo) CD 20. As runas ficam no teto e no chão das duas pontas do corredor. A criatura usa uma ação para examinar um conjunto de runas e outra ação, depois, para tentar estragá-lo. Cada sucesso reduz em 2d10 o dano da esfera. Três Dissipar Magia (CD 19) em um conjunto de runas também o desligam.
Portal sul destruído: a esfera bate na parede do fundo e para. Ela bloqueia a porta da tumba, mas o grupo consegue sair.`,["Iniciativa acelerada: o livro em português diz que a esfera passa a agir na contagem 20 em vez da 10. Na regra original, como eu a conheço, ela passa a agir na 20 e na 10. Não achei segunda fonte para confirmar."]),e(p,"Armadilhas complexas","Tempestade venenosa",120,`Tipo: armadilha complexa, níveis 11 a 16, ameaça mortal.
O lugar: sala quadrada de 18 metros de lado em um templo yuan-ti, com uma porta de pedra de 1,5 metro de largura no meio de cada parede. Em cada canto há uma estátua de serpente de 3 metros de altura, com rubis de 200 po nos olhos.
Gatilho: alguém arranca um rubi. A boca de cada estátua se abre e mostra um cano de 30 centímetros de largura.
Iniciativa: age na contagem 20 e de novo na 10.
Portas trancadas (contagem 20): as quatro portas batem e ficam trancadas por magia. Só acontece na primeira ativação.
Gás venenoso (contagem 20): cada criatura na sala faz um teste de resistência de Constituição CD 20. Sofre 6d10 de dano de veneno se falhar, ou metade se passar.
Tempestade (contagem 10): role 1d6 para saber o efeito da rodada.
Tempestade 1, gás alucinógeno: os testes de Inteligência e de Sabedoria feitos na sala têm desvantagem até a tempestade agir de novo.
Tempestade 2, gás explosivo: se alguém segura uma chama acesa, há uma explosão. Todos na sala fazem um teste de resistência de Destreza CD 20 e sofrem 4d10 de dano de fogo se falharem, ou metade se passarem. As chamas se apagam.
Tempestade 3, gás enfraquecedor: os testes de Força e de Destreza feitos na sala têm desvantagem até a tempestade agir de novo.
Tempestade 4, ventania: todos na sala fazem um teste de resistência de Força CD 20 ou caem.
Tempestade 5, fumaça: a visibilidade cai para 30 centímetros até a tempestade agir de novo.
Tempestade 6, veneno: todos repetem o teste do gás venenoso.
Dinâmico, potência crescente: o dano do gás venenoso sobe 2d10 a cada rodada depois da ativação, até o máximo de 10d10.
Abrir as portas: são quatro testes, uma ação cada. Sabedoria (Percepção) CD 20 acha o mecanismo da tranca. Inteligência (Arcanismo) CD 20 desfaz a esfera de força em volta da fechadura, e Dissipar Magia não funciona contra ela. Destreza CD 20 com ferramentas de ladrão abre a fechadura. Força (Atletismo) CD 20 empurra a porta.
Tampar as estátuas: um teste de Destreza CD 20 com ferramentas de ladrão, ou de Força CD 15 para tampar a boca com um manto ou algo parecido, reduz em 1d10 o dano do veneno. Alguém precisa ficar ao lado da estátua para mantê-la tampada. Com as quatro tampadas, a armadilha desliga.
Quebrar a estátua é má ideia: levar uma estátua a 0 pontos de vida (CA 17, 20 pontos de vida, resistência a fogo, perfurante e cortante, imunidade a veneno e psíquico) ou passar em um teste de Força CD 20 para parti-la deixa o cano aberto e aumenta em 1d10 o dano do gás venenoso.`),e(p,"Criar armadilhas complexas","Projeto da armadilha",121,`Propósito: em geral proteger uma área matando ou incapacitando intrusos. Pense em quem fez, o que ela guarda e se mira só certos intrusos.
Nível e letalidade: valem as mesmas faixas, CDs, bônus de ataque e danos das armadilhas simples.
Mapa: desenhe a área em papel quadriculado, com 1,5 metro por quadrado, e inclua as passagens e salas vizinhas. Portas que se fecham, barreiras que caem, terreno e mobília fazem parte da armadilha.
Elementos ativos: funcionam como o efeito de uma armadilha simples, só que a cada rodada. Garanta que o mecanismo possa se repetir: bestas precisam de algo que as recarregue. É melhor ter vários efeitos perigosos, cada um em uma área, que um único mortal. Varie: dano, imobilizar, separar o grupo.
Elementos constantes: afetam quem termina o turno na área. Como regra, mantenha a CD ou o bônus de ataque do elemento ativo e corte o dano pela metade. Não cubra a sala inteira: achar onde é seguro faz parte do desafio.
Elementos dinâmicos: lâminas que aceleram, gás que engrossa, água que sobe. Podem seguir um cronograma ou reagir ao grupo, como a runa que explode ao ser desligada. Várias ameaças que mudam de rodada para rodada evitam que a armadilha fique previsível.
Gatilhos: devem ser quase impossíveis de evitar e disparar depois que o grupo já entrou. A armadilha simples quer manter o intruso fora. A complexa quer atraí-lo para dentro. Testes de Percepção e Investigação podem não achar o gatilho, mas dão pistas, como sangue, cinzas e riscos no chão.
Iniciativa 10: para a armadilha que demora a agir ou trabalha junto com guardas, que ganham tempo para sair da área.
Iniciativa 20: é o padrão. Age antes da maioria, mas personagens rápidos ainda conseguem sair.
Iniciativa 20 e 10: para a armadilha tão veloz que quase não dá para reagir. Elementos diferentes também podem agir em contagens diferentes.`),e(p,"Criar armadilhas complexas","Como o grupo derrota a armadilha",123,`Nunca um teste só: cada sucesso tira uma parte da armadilha ou reduz o desempenho dela. Cada elemento é vencido em separado.
Posição: em regra, o personagem precisa estar perto ou ao lado do elemento. O elemento pode se proteger: para quebrar a lâmina giratória, o guerreiro chega perto o bastante para a lâmina atacá-lo.
Testes: os mesmos das armadilhas simples: ferramentas de ladrão, Força e Arcanismo.
Três sucessos: em geral são precisos três testes bem-sucedidos para desligar um elemento.
Uma tentativa por vez: depois que um personagem tenta um teste para desligar um elemento, outro personagem só tenta o mesmo teste no mesmo elemento depois do fim do próximo turno do primeiro.
Outras ajudas: nem tudo precisa desligar a armadilha. Um teste de Inteligência (Religião) lê as imagens da sala e mostra aos outros onde agir. Alguém com escudo fica na frente dos dardos enquanto o colega trabalha no mecanismo.`),e(v,"Como funciona","O sistema de tempo livre",123,`Para que serve: dá pausas à campanha entre as aventuras, deixa o mundo andar por semanas ou anos e cria formas de os personagens gastarem o tesouro. É alternativa às regras do Livro do Jogador e do Livro do Mestre.
Duas partes: os adversários, que agem enquanto o grupo descansa, e a lista de atividades.
Semana de trabalho: a maioria das atividades leva uma semana de trabalho, que são 5 dias. Algumas contam em dias, em semanas de 7 dias ou em meses de 30 dias.
Dia que conta: o personagem precisa dedicar pelo menos 8 horas do dia à atividade.
Dias espalhados: os dias não precisam ser seguidos. Se o período passar do dobro do tempo exigido, o mestre deve trazer complicações extras e pode dobrar o custo.
Como resolver: o jogador escolhe a atividade e paga o custo em tempo e dinheiro. O mestre aplica a regra dela e conta o resultado e as complicações. Dá para resolver fora da mesa, por mensagem, entre as sessões.
Complicações: cada atividade traz uma tabela. O mestre rola, escolhe ou inventa. Uma complicação pode virar uma aventura inteira.
Disponibilidade: o mestre decide quais atividades existem no lugar onde o grupo está.`),e(v,"Adversários","Adversários",123,`O que são: personagens do mestre que se opõem ao grupo e se fazem notar sempre que há tempo livre. Pode ser um vilão, mas também gente boa ou neutra com objetivo oposto ou simples antipatia.
Quantos: dois ou três ao mesmo tempo funcionam bem, cada um com a própria agenda. Pelo menos um deve ser vilão. Com os outros, o conflito pode ser social ou político.
Ligação pessoal: os melhores nascem do antecedente dos personagens ou de aventuras recentes. O melhor problema é o que o próprio grupo criou.
Objetivos: o que ele quer, por que os personagens estão no caminho e como o conflito poderia acabar.
Recursos: dinheiro para suborno ou mercenários, influência sobre guildas, templos e outros grupos.
Planos: anote três ou quatro tipos de ação. Cada vez que o grupo resolve uma ou mais semanas de tempo livre, escolha um avanço dos planos e ponha no jogo. Pode ser um ataque direto, jogado na sessão, ou um fato de fundo que muda a campanha.
Eventos: parte do plano pode depender de acontecimentos que o adversário não controla, mas sabe aproveitar.
Exemplos, role 1d20: 1, cobrador de impostos convencido de que o grupo sonega. 2, político que acha que o grupo causa mais problema do que resolve. 3, sumo sacerdote que vê o grupo diminuindo o prestígio do templo. 4, mago que culpa o grupo por um problema recente. 5, grupo de aventureiros rival. 6, bardo que adora um escândalo a ponto de provocar um. 7, rival de infância ou membro de clã rival. 8, irmão ou pai desprezado. 9, mercador que culpa o grupo por todo revés nos negócios. 10, recém-chegado querendo fazer nome. 11, irmão ou aliado de um inimigo derrotado. 12, oficial tentando limpar a reputação. 13, inimigo mortal disfarçado de rival social. 14, corruptor tentando levar o grupo para o mal. 15, interesse amoroso rejeitado. 16, oportunista político atrás de um bode expiatório. 17, nobre traidor querendo fomentar uma revolução. 18, aspirante a tirano que não tolera oposição. 19, nobre exilado em busca de vingança. 20, oficial corrupto com medo de ver seus crimes revelados.`),e(v,"Atividades","Comprar um item mágico",126,`Custo: pelo menos uma semana de trabalho e 100 po de despesas, que incluem viver com estilo rico para impressionar os vendedores.
Teste: Carisma (Persuasão). Some 1 para cada semana de trabalho além da primeira e 1 para cada 100 po a mais, até o máximo de +10.
Campanha: o mestre pode aplicar -10 em campanhas de pouca magia, e dobrar os preços, ou +10 em campanhas de muita magia.
Total 1 a 5: role 1d6 vezes na tabela de itens mágicos A.
Total 6 a 10: role 1d4 vezes na tabela B.
Total 11 a 15: role 1d4 vezes na tabela C.
Total 16 a 20: role 1d4 vezes na tabela D.
Total 21 a 25: role 1d4 vezes na tabela E.
Total 26 a 30: role 1d4 vezes na tabela F.
Total 31 a 35: role 1d4 vezes na tabela G.
Total 36 a 40: role 1d4 vezes na tabela H.
Total 41 ou mais: role 1d4 vezes na tabela I.
Tabelas menores: o mestre também pode rolar em qualquer tabela ligada a um total mais baixo.
Item específico: se o mestre aceita o item na campanha, ele aparece à venda com total 10 ou mais se é comum, 15 se é incomum, 20 se é raro, 25 se é muito raro e 30 se é lendário.
Preço pedido, comum: (1d6+1) x 10 po.
Preço pedido, incomum: 1d6 x 100 po.
Preço pedido, raro: 2d10 x 1.000 po.
Preço pedido, muito raro: (1d4+1) x 10.000 po.
Preço pedido, lendário: 2d6 x 25.000 po.
Consumíveis: poção, pergaminho e outros itens de uso único custam metade.
Palavra final: o mestre decide o que está à venda e por quanto, digam o que disserem as tabelas.
Complicações, role 1d12: 1, o item é falso, plantado por um inimigo*. 2, o item é roubado pelos inimigos do grupo*. 3, o item foi amaldiçoado por um deus. 4, o dono original mata para reaver o item, e os inimigos do grupo espalham a notícia da venda*. 5, o item está no centro de uma profecia sombria. 6, o vendedor é assassinado antes da venda*. 7, o vendedor é um diabo querendo fechar um pacto. 8, o item é a chave para libertar uma entidade maligna. 9, um grupo rival de aventureiros entra no leilão e dobra o preço*. 10, o item é uma entidade inteligente escravizada. 11, o item está ligado a um culto. 12, os inimigos do grupo espalham que o item é um artefato do mal*.
Asterisco: as opções com asterisco podem envolver um adversário.`,["Preço pedido: no livro em português as linhas de raro e de muito raro estão com os nomes trocados. Na regra original, raro é 2d10 x 1.000 po e muito raro é (1d4+1) x 10.000 po."]),e(v,"Atividades","Festejar",126,`Custo: uma semana de trabalho de boa comida, bebida forte e convívio. Custa 10 po com a classe baixa, 50 po com a classe média e 250 po com a classe alta.
Classe alta: exige acesso à nobreza local. Quem tem o antecedente nobre se mistura sem problema. Os outros só se o mestre julgar que têm contatos suficientes, ou usando um kit de disfarce e Enganação para se passar por nobre de fora.
Teste: Carisma (Persuasão).
Total 1 a 5: um contato hostil.
Total 6 a 10: nenhum contato novo.
Total 11 a 15: um contato aliado.
Total 16 a 20: dois contatos aliados.
Total 21 ou mais: três contatos aliados.
Contato aliado: é um amigo que presta ajuda, mas não arrisca a vida. Ajuda uma vez só. Depois continua amigável, sem garantia de novo favor, até o personagem festejar de novo.
Contato hostil: trabalha contra o personagem e cria obstáculos, mas não chega a cometer crime nem violência.
Quem são: classe baixa: criminosos, trabalhadores, mercenários, a guarda e os frequentadores das tavernas mais baratas. Classe média: membros de guilda, conjuradores e funcionários da cidade. Classe alta: nobres e seus servidores pessoais.
Contato em aberto: o mestre pode nomear os contatos ou deixar o jogador gastar um contato aliado depois, apontando um personagem do mestre da classe certa e explicando a relação. Misturar os dois jeitos funciona bem.
Limite: o personagem guarda contatos aliados em aberto até 1 + o modificador de Carisma, mínimo 1. Contatos já nomeados não contam.
Chance de complicação: 10% por semana de trabalho festejando.
Classe baixa, role 1d8: 1, um batedor de carteiras leva 1d10 x 5 po seus*. 2, uma briga de bar deixa uma cicatriz*. 3, você tem lembrança vaga de ter feito algo muito ilegal, mas não sabe o quê. 4, você é banido de uma taverna por mau comportamento*. 5, depois de uns copos, você jurou na praça cumprir uma missão perigosa. 6, surpresa, você está casado. 7, andar pelado pela rua pareceu ótima ideia na hora. 8, todo mundo passou a chamar você por um apelido esquisito e ninguém diz por quê*.
Classe média, role 1d8: 1, você insultou sem querer um mestre de guilda, e só um pedido público de desculpas deixa você negociar ali de novo*. 2, você jurou cumprir uma missão em nome de um templo ou guilda. 3, uma gafe social fez de você o assunto da cidade*. 4, uma pessoa especialmente detestável ficou apaixonada por você*. 5, você fez de um conjurador local seu inimigo*. 6, você foi recrutado para ajudar a organizar uma festa, peça ou evento parecido. 7, você fez um brinde bêbado que escandalizou os moradores. 8, você gastou 100 po a mais tentando impressionar as pessoas.
Classe alta, role 1d8: 1, uma família nobre insistente quer casar um dos filhos com você*. 2, você tropeçou e caiu durante uma dança, e ninguém para de falar disso. 3, você aceitou assumir as dívidas de um nobre. 4, um cavaleiro desafiou você para uma justa*. 5, você fez de um nobre local seu inimigo*. 6, um nobre maçante faz questão de visitar você todo dia para expor teorias longas e tediosas de magia. 7, você virou alvo de vários boatos constrangedores*. 8, você gastou 500 po a mais tentando impressionar as pessoas.
Asterisco: as opções com asterisco podem envolver um adversário.`,["Classe média, resultado 8: no livro em português a linha não aparece, por corte de página. Usei a regra original, como eu a conheço. Não achei segunda fonte para confirmar."]),e(v,"Atividades","Criar um item",128,`Item comum, requisitos: as ferramentas certas, proficiência com elas e matéria-prima no valor de metade do preço de venda do item.
Item comum, tempo: divida o preço do item por 50 po para saber as semanas de trabalho. Dá para fazer vários itens na mesma semana se o preço somado não passa de 50 po. Item mais caro pode ser feito aos poucos, guardado em lugar seguro.
Trabalho em grupo: divida o tempo pelo número de personagens. O mestre decide quantos cabem: um anel aceita um ou dois, um item grande e complexo aceita quatro ou mais.
Exemplos de ferramenta: kit de herbalismo faz antitoxina e poção de cura. Ferramentas de coureiro fazem armadura de couro e botas. Ferramentas de ferreiro fazem armaduras e armas. Ferramentas de costureiro fazem mantos e robes.
Venda: o item pronto pode ser vendido pelo preço de tabela.
Item mágico, fórmula: é preciso uma fórmula, que funciona como receita: lista os materiais e os passos.
Item mágico, material exótico: todo item pede um, obtido em aventura. O ND da criatura a enfrentar é 1 a 3 para item comum, 4 a 8 para incomum, 9 a 12 para raro, 13 a 18 para muito raro e 19 ou mais para lendário. Enfrentar não significa tirar algo do cadáver: a criatura pode só guardar o lugar ou o recurso.
Item mágico, comum: 1 semana de trabalho e 50 po.
Item mágico, incomum: 2 semanas de trabalho e 200 po.
Item mágico, raro: 10 semanas de trabalho e 2.000 po.
Item mágico, muito raro: 25 semanas de trabalho e 20.000 po.
Item mágico, lendário: 50 semanas de trabalho e 100.000 po.
Consumíveis: poções, pergaminhos e outros itens de uso único levam metade do tempo e do custo.
Item mágico, proficiência: a ferramenta adequada, como em qualquer criação, ou proficiência em Arcanismo.
Poção de cura: quem é proficiente com kit de herbalismo faz, sem fórmula nem material exótico. Cura: 1 dia e 25 po. Cura maior: 1 semana de trabalho e 100 po. Cura superior: 3 semanas e 1.000 po. Cura suprema: 4 semanas e 10.000 po.
Chance de complicação: 10% a cada cinco semanas de trabalho na criação. Fica mais interessante quando o item é mágico.
Complicações, role 1d6: 1, corre o boato de que o que você está fazendo é instável e ameaça a comunidade*. 2, suas ferramentas são roubadas, e você precisa comprar outras*. 3, um mago local se interessa muito pelo trabalho e faz questão de assistir. 4, um nobre poderoso oferece um preço alto pelo item e não está acostumado a ouvir não*. 5, um clã de anões acusa você de roubar o saber secreto deles*. 6, um concorrente espalha que seu trabalho é malfeito e vive dando defeito*.
Asterisco: as opções com asterisco podem envolver um adversário.`,["Complicação 6: no livro em português a linha não aparece. Usei a regra original, como eu a conheço. Não achei segunda fonte para confirmar."]),e(v,"Atividades","Crime",130,`Custo: uma semana e pelo menos 25 po, para levantar informação sobre os alvos e cometer o crime.
CD e lucro: o jogador escolhe a CD, que vale para os três testes. CD 10, 50 po, roubo a um mercador em dificuldade. CD 15, 100 po, roubo a um mercador próspero. CD 20, 200 po, roubo a um nobre. CD 25, 1.000 po, roubo a uma das figuras mais ricas da cidade.
Os três testes: Destreza (Furtividade), Destreza com ferramentas de ladrão e, à escolha do jogador, Inteligência (Investigação), Sabedoria (Percepção) ou Carisma (Enganação).
Nenhum sucesso: o personagem é pego e preso. Paga multa igual ao lucro que o crime daria e fica uma semana na cadeia para cada 25 po da multa.
Um sucesso: o golpe falha, mas o personagem escapa.
Dois sucessos: sucesso parcial, com metade do lucro.
Três sucessos: lucro completo.
Quando há complicação: role se o personagem teve só um sucesso. Se um adversário está envolvido no crime ou na investigação, role também com só dois sucessos.
Complicações, role 1d8: 1, oferecem recompensa igual ao seu lucro por informação sobre o crime*. 2, um desconhecido procura você e ameaça revelar o crime se você não fizer um serviço*. 3, a vítima fica arruinada pelo seu crime. 4, alguém que sabe do seu crime foi preso por outro motivo*. 5, o lucro é um único item, fácil de reconhecer, que você não consegue vender na região. 6, você roubou alguém protegido por um chefe do crime local, que agora quer vingança. 7, a vítima cobra um favor de um guarda, e o esforço para resolver o caso dobra. 8, a vítima pede a um dos seus companheiros de aventura que resolva o crime.
Asterisco: as opções com asterisco podem envolver um adversário.`,["Terceiro teste: o livro em português traz Carisma (Atuação). Na regra original é Carisma (Enganação)."]),e(v,"Atividades","Jogos de azar",130,`Custo: uma semana de trabalho e uma aposta de 10 po a 1.000 po. O mestre pode aceitar apostas maiores se o jogo for grande.
Os três testes: Sabedoria (Intuição), Carisma (Enganação) e Carisma (Intimidação). A proficiência com o kit de jogo adequado pode substituir a perícia em qualquer um deles.
CD: 5 + 2d10, rolada em separado para cada teste. Você nunca sabe quem vai sentar à mesa.
Nenhum sucesso: perde tudo o que apostou e ainda fica devendo o mesmo valor.
Um sucesso: perde metade do que apostou.
Dois sucessos: ganha o que apostou e mais metade.
Três sucessos: ganha o dobro do que apostou.
Chance de complicação: 10% por semana de trabalho jogando.
Complicações, role 1d6: 1, você é acusado de trapacear, e decide se trapaceou mesmo ou se armaram para você*. 2, a guarda invade a casa de jogo e joga você na cadeia*. 3, um nobre da cidade perde feio para você e jura vingança*. 4, você ganhou de um membro miúdo da guilda dos ladrões, e a guilda quer o dinheiro de volta. 5, um chefe do crime local faz questão de que você passe a frequentar a casa de jogo dele, e só ela. 6, um apostador de alto cacife chega à cidade e faz questão de jogar com você.
Asterisco: as opções com asterisco podem envolver um adversário.`,["Segundo teste: o livro em português traz Carisma (Atuação). Na regra original é Carisma (Enganação)."]),e(v,"Atividades","Arena de combate",131,`O que cobre: boxe, luta livre e outras lutas não letais. Arena até a morte usa as regras normais de combate.
Custo: uma semana de trabalho.
Os três testes: Força (Atletismo), Destreza (Acrobacia) e um teste especial de Constituição, com bônus igual a uma rolagem do maior Dado de Vida do personagem. Essa rolagem não gasta o dado.
Troca: o personagem pode trocar um dos testes de perícia por uma jogada de ataque com uma das armas dele.
CD: 5 + 2d10, rolada em separado para cada teste.
Nenhum sucesso: perde as lutas e não ganha nada.
Um sucesso: ganha 50 po.
Dois sucessos: ganha 100 po.
Três sucessos: ganha 200 po.
Chance de complicação: 10% por semana de trabalho na arena.
Complicações, role 1d6: 1, um lutador adversário jura vingança*. 2, um chefe do crime oferece dinheiro para você perder algumas lutas de propósito*. 3, você derrota um campeão querido do público e atrai a ira da torcida. 4, você derrota o servidor de um nobre e atrai a ira da casa dele*. 5, você é acusado de trapacear, e sua reputação fica manchada, seja verdade ou não*. 6, você fere um adversário quase de morte, sem querer.
Asterisco: as opções com asterisco podem envolver um adversário.`),e(v,"Atividades","Relaxar",131,`Custo: uma semana, mantendo pelo menos o estilo de vida modesto.
Doenças e venenos: enquanto relaxa, você tem vantagem nos testes de resistência para se recuperar de doenças e venenos de longa duração.
No fim da semana: você encerra um efeito que impede você de recuperar pontos de vida, ou restaura um valor de habilidade que foi reduzido abaixo do normal.
Exceção: não vale se o efeito nocivo vem de uma magia ou de outro efeito mágico que ainda está em curso.
Complicações: quase nunca. Se quiser movimentar, o mestre traz uma ação ou um evento ligado a um adversário.
Para quem serve: também é a opção de quem não quer usar o sistema de tempo livre.`),e(v,"Atividades","Serviço religioso",131,`Custo: uma semana de trabalho, sem gasto em ouro. Exige acesso a um templo cujas crenças combinem com o personagem.
Teste: Inteligência (Religião) ou Carisma (Persuasão), à escolha.
Total 1 a 10: sem efeito. Você não deixa impressão duradoura.
Total 11 a 20: você ganha um favor.
Total 21 ou mais: você ganha dois favores.
Favor: é uma promessa de ajuda futura de um representante do templo. Serve para pedir auxílio em um problema específico, para obter apoio político ou social ou para cortar pela metade o custo da conjuração de um clérigo.
Intervenção divina: o favor também pode ser um presságio, uma visão ou um pequeno milagre na hora certa. Esse tipo é o mestre quem gasta e quem decide como aparece.
Limite: você guarda favores sem usar até 1 + seu modificador de Carisma, mínimo 1.
Chance de complicação: 10% por semana de trabalho em serviço religioso.
Complicações, role 1d6: 1, você ofendeu um sacerdote com palavras ou atos*. 2, blasfêmia é blasfêmia, mesmo sem querer. 3, uma seita secreta dentro do templo convida você a entrar. 4, um templo rival tenta recrutar você como espião*. 5, os anciãos do templo imploram que você assuma uma missão sagrada. 6, você descobre sem querer que uma pessoa importante do templo adora diabos.
Asterisco: as opções com asterisco podem envolver um adversário.`),e(v,"Atividades","Pesquisa",132,`Custo: uma semana de trabalho e pelo menos 50 po em materiais, subornos e presentes. Em geral exige acesso a uma biblioteca ou a um sábio.
Foco: o personagem declara o alvo da pesquisa: uma pessoa, um lugar ou uma coisa.
Teste: Inteligência, com +1 para cada 100 po gastos além dos 100 po iniciais, até o máximo de +6.
Vantagem: com acesso a uma biblioteca muito bem abastecida ou a sábios entendidos.
Total 1 a 5: sem efeito.
Total 6 a 10: você aprende uma informação.
Total 11 a 20: você aprende duas informações.
Total 21 ou mais: você aprende três informações.
O que é uma informação: uma afirmação verdadeira sobre o alvo: as resistências de uma criatura, a senha de um nível lacrado da masmorra, as magias que uma ordem de magos costuma preparar. O mestre decide o que exatamente é revelado.
Risco: informação falsa. Um adversário estudioso pode plantar pistas erradas, subornar sábios ou roubar o que faltava para chegar à verdade.
Chance de complicação: 10% por semana de trabalho pesquisando.
Complicações, role 1d6: 1, você estraga sem querer um livro raro. 2, você ofende um sábio, que exige um presente extravagante*. 3, se soubesse que o livro era amaldiçoado, você nunca o teria aberto. 4, um sábio obcecado por teorias estranhas sobre a realidade resolve convencer você delas*. 5, você é banido de uma biblioteca até reparar o que fez*. 6, você achou a informação, mas só depois de prometer cumprir uma tarefa perigosa em troca.
Asterisco: as opções com asterisco podem envolver um adversário.`,["Custo inicial: o texto pede pelo menos 50 po e depois conta o bônus a partir de 100 po. A regra original traz a mesma diferença, e deixei como está no livro."]),e(v,"Atividades","Escrever um pergaminho mágico",133,`Requisitos: proficiência em Arcanismo, a magia preparada ou entre as magias conhecidas e os componentes materiais que a magia exige.
Truque: 1 dia e 15 po. No pergaminho, o truque funciona como se o conjurador fosse de 1º nível.
1º nível: 1 dia e 25 po.
2º nível: 3 dias e 250 po.
3º nível: 1 semana de trabalho e 500 po.
4º nível: 2 semanas de trabalho e 2.500 po.
5º nível: 4 semanas de trabalho e 5.000 po.
6º nível: 8 semanas de trabalho e 15.000 po.
7º nível: 16 semanas de trabalho e 25.000 po.
8º nível: 32 semanas de trabalho e 50.000 po.
9º nível: 48 semanas de trabalho e 250.000 po.
Chance de complicação: 10% por semana de trabalho escrevendo.
Complicações, role 1d6: 1, você comprou toda a tinta rara da cidade e irritou um mago. 2, o sacerdote de um templo do bem acusa você de mexer com magia negra*. 3, um mago que quer a magia no próprio grimório pressiona você a vender o pergaminho. 4, por um erro estranho, o pergaminho sai com uma magia aleatória do mesmo nível. 5, o papiro raro que você comprou tem um mapa quase apagado. 6, um ladrão tenta invadir sua oficina*.
Asterisco: as opções com asterisco podem envolver um adversário.`),e(v,"Atividades","Vender um item mágico",133,`Custo: uma semana de trabalho e 25 po para espalhar a notícia da venda. Vende-se um item de cada vez.
Teste: Carisma (Persuasão). O personagem pode recusar a oferta e tentar de novo depois, perdendo a semana.
Preço base: comum 100 po, incomum 400 po, raro 4.000 po, muito raro 40.000 po, lendário 200.000 po. Consumíveis valem metade.
Total 1 a 10: a oferta é de 50% do preço base.
Total 11 a 20: a oferta é de 100% do preço base.
Total 21 ou mais: a oferta é de 150% do preço base.
Chance de complicação: 10% por semana de trabalho tentando vender.
Complicações, role 1d6: 1, os inimigos do grupo dão um jeito de comprar o item em segredo para usá-lo contra vocês*. 2, a guilda dos ladrões fica sabendo da venda e tenta roubar o item*. 3, um adversário espalha que o item é falso*. 4, um feiticeiro diz que o item é dele por direito de nascença e exige a entrega. 5, o antigo dono, ou os aliados que sobraram, prometem retomá-lo à força. 6, o comprador é assassinado antes da venda*.
Asterisco: as opções com asterisco podem envolver um adversário.`),e(v,"Atividades","Treinamento",134,`O que dá: um idioma novo ou a proficiência com uma ferramenta, com um instrutor.
Tempo: 10 semanas de trabalho, menos um número de semanas igual ao modificador de Inteligência do personagem. Modificador negativo não aumenta o tempo.
Custo: 25 po por semana de trabalho.
Chance de complicação: 10% a cada dez semanas de trabalho em treinamento.
Complicações, role 1d6: 1, o instrutor some, e você perde uma semana de trabalho achando outro*. 2, o professor ensina métodos raros e arcaicos, que rendem comentários dos outros. 3, o professor é um espião enviado para descobrir seus planos*. 4, o professor é um criminoso procurado. 5, o professor é um mestre cruel. 6, o professor procura você pedindo ajuda contra uma ameaça.
Asterisco: as opções com asterisco podem envolver um adversário.`),e(v,"Atividades","Trabalho",134,`Custo: uma semana de trabalho.
Teste: à escolha, Força (Atletismo), Destreza (Acrobacia), Inteligência com um conjunto de ferramentas, Carisma (Atuação) ou Carisma com um instrumento musical.
Total 9 ou menos: estilo de vida pobre durante a semana.
Total 10 a 14: estilo de vida modesto durante a semana.
Total 15 a 20: estilo de vida confortável durante a semana.
Total 21 ou mais: estilo de vida confortável durante a semana e mais 25 po.
Chance de complicação: 10% por semana de trabalho.
Complicações, role 1d6: 1, um cliente difícil ou uma briga com um colega rebaixa em uma categoria o estilo de vida que você ganha*. 2, o patrão está em aperto financeiro e não paga você*. 3, um colega ligado a uma família importante da cidade pega antipatia por você*. 4, o patrão está metido com um culto sombrio ou um negócio criminoso. 5, uma quadrilha escolhe o seu local de trabalho para extorquir*. 6, você ganha fama de preguiçoso, justa ou não, e tem desvantagem nos testes desta atividade nas próximas seis semanas de trabalho dedicadas a ela*.
Asterisco: as opções com asterisco podem envolver um adversário.`),s(F,"Começo da campanha","O que é a sessão zero",137,`O que é: uma sessão especial, feita antes de criar os personagens ou de jogar. Mestre e jogadores alinham expectativas, combinam os termos de um contrato social e apresentam as regras da casa. Combinar isso e cumprir ajuda a manter o jogo divertido para todos.
Personagens juntos: é comum criar os personagens nessa sessão. O mestre acompanha a criação e sugere opções que sirvam à aventura ou à campanha que vem aí.
Opções de personagem: cada jogador escolhe raça, classe e antecedente. O mestre pode vetar opções que não cabem na campanha.
Classes variadas: com vários jogadores, vale incentivar classes diferentes, para o grupo ter capacidades variadas. Antecedentes variados importam menos. Às vezes é divertido jogar com um grupo só de soldados ou com uma trupe de artistas.
Ganchos do antecedente: o antecedente diz quem o personagem era antes de virar aventureiro e traz ideais, vínculos e defeitos, que o mestre precisa conhecer.
Exemplo: se o criminoso tem como vínculo uma dívida antiga com um benfeitor generoso, mestre e jogador decidem juntos quem é esse benfeitor e encaixam histórias sobre ele na campanha.`,[]),s(F,"Começo da campanha","Formação do grupo",137,`Papel do mestre: deixar os jogadores montarem os personagens que querem e ajudar a explicar como eles se juntaram em um grupo de aventureiros. Ajuda supor que os personagens já se conhecem e têm alguma história em comum, por curta que seja.
Pergunta 1: algum personagem é parente de outro?
Pergunta 2: o que mantém os personagens juntos como grupo?
Pergunta 3: o que cada personagem mais gosta em cada um dos outros?
Pergunta 4: o grupo tem um patrono? O capítulo 2 do livro traz exemplos de patronos de grupo.
Sem ideia: os jogadores escolhem uma origem na tabela abaixo ou rolam 1d6. Depois, o mestre usa parte da sessão para fechar os detalhes. Se foi um inimigo comum, é preciso decidir quem ele é. Se foi um funeral, quem morreu e o que essa pessoa era para cada personagem.
Origem 1: os personagens cresceram no mesmo lugar e se conhecem há anos.
Origem 2: os personagens se uniram para vencer um inimigo comum.
Origem 3: um benfeitor em comum reuniu os personagens e quer patrocinar as aventuras deles.
Origem 4: um funeral reuniu os personagens.
Origem 5: um festival reuniu os personagens.
Origem 6: os personagens se viram presos juntos.`,[]),s(F,"Começo da campanha","Mestrar para um jogador",138,`Na sessão zero: o mestre trabalha com o jogador a história do personagem e deixa que ele decida se quer um ajudante. As regras de ajudante estão nesta consulta.
Primeiras sessões: o mestre pode ter de ajudar o jogador a conduzir o ajudante e precisa garantir que ele entenda o papel e os limites dele.
O que o ajudante faz: é um companheiro resistente, que cumpre tarefas dentro e fora do combate, como montar o acampamento e carregar equipamento.
Combinação ideal: as capacidades do ajudante completam as do personagem principal. Um conjurador, por exemplo, combina bem com um guerreiro ou um ladino.`,[]),s(F,"Combinados","Contrato social",138,`Por que existe: o jogo é feito para ser divertido para todos. Se alguém não está se divertindo, o jogo não dura. A sessão zero é a hora de conversar sobre a experiência que cada um quer e sobre temas e comportamentos que o grupo considera inadequados.
Conversa direta: às vezes o contrato se forma sozinho, mas é boa prática falar dele abertamente na sessão zero, para fixar limites e expectativas.
O mestre: respeita os jogadores e conduz um jogo divertido, justo e feito para eles. Deixa cada jogador contribuir com a história e dá a cada personagem a sua hora de brilhar. Quando um jogador fala, o mestre escuta.
Os jogadores com o mestre: respeitam o mestre e o trabalho que dá criar um jogo divertido para todos. Deixam o mestre conduzir a campanha, arbitrar as regras e resolver discussões. Quando o mestre fala, os jogadores escutam.
Os jogadores entre si: respeitam, escutam e apoiam uns aos outros e fazem o possível para manter o grupo de aventureiros unido.
Quem quebra o contrato: se o mestre ou um jogador desrespeita os outros ou viola o contrato de outra forma, o grupo pode dispensar essa pessoa da mesa.
Termos a mais: isso cobre o básico. Cada grupo pode combinar outros termos, e o contrato costuma mudar à medida que as pessoas se conhecem melhor.`,[]),s(F,"Combinados","Limites suaves e rígidos",139,`Quando conversar: depois que todos aceitam o contrato social. Há muitos jeitos de conduzir essa conversa, e vale pesquisar um que funcione para o grupo.
Limite suave: uma linha que pede pensar duas vezes antes de cruzar, porque tende a causar ansiedade, medo e desconforto de verdade.
Limite rígido: uma linha que nunca deve ser cruzada.
De quem são: cada pessoa da mesa tem os seus limites, e cabe a todos saber quais são. Todos precisam estar à vontade com o jeito de conduzir a conversa.
Em particular: nem todo jogador quer falar dos seus limites em voz alta, ainda mais quem é novo no RPG ou conhece pouco os outros. Uma saída é cada um contar os seus limites só ao mestre, que os apresenta ao grupo sem dizer de quem são. Os jogadores podem, por exemplo, escrever em cartões para o mestre ler.
Lista: seja qual for o jeito, ajuda que o mestre ou um jogador reúna os limites em uma lista que todo o grupo possa consultar.
Cuidado: até contar os próprios limites pode ser doloroso. A conversa pede respeito.
Limites comuns no jogo: temas ou cenas de sexo, exploração, discriminação racial, escravidão, violência contra crianças e animais, palavrões gratuitos e romance entre personagens do grupo.
Limites comuns fora do jogo: contato físico indesejado, pegar os dados dos outros, arremessar dados, gritaria, vulgaridade, advogar regras, distração com celular e comportamento desrespeitoso em geral.
Fobias e gatilhos: mestre e jogadores podem ter fobias ou gatilhos que os outros não conhecem. Tema que faz alguém da mesa se sentir inseguro ou desconfortável deve ser evitado. Se o tema deixa alguém nervoso, mas a pessoa aceita que ele entre, ele é tratado com cuidado, e o mestre fica pronto para sair dele depressa.
Não acaba na sessão zero: alguém pode cruzar uma linha e precisar ser lembrado. Alguém pode ter esquecido de citar um limite. Novos limites podem aparecer com a campanha. Combine momentos para conferir se a lista continua atual e lembre a todos de revê-la com frequência.`,['Limites fora do jogo: o livro em português traz "compartilhamento de dados, lançamento de dados". O sentido é pegar os dados de rolar de outra pessoa e arremessar dados.']),s(F,"Combinados","Personalizar o jogo",139,`A ideia: além de moldar o jogo aos personagens, o mestre o ajusta ao gosto dos jogadores. A introdução do Livro do Mestre, na parte sobre conhecer os jogadores, dá orientação com base nos perfis de jogador mais comuns.
Pergunta 1: qual dos três pilares da aventura interessa mais a você: combate, exploração ou interação social?
Pergunta 2: quanto humor você gosta no jogo?
Pergunta 3: que nível de tecnologia você prefere?
Pergunta 4: você gosta de resolver enigmas e quebra-cabeças no jogo?
Pergunta 5: você gosta de contar pontos de experiência ou prefere subir de nível quando o mestre avisar?`,[]),s(F,"Combinados","Regras da casa",140,`O que são: as regras opcionais, como as do capítulo 9 do Livro do Mestre, e as regras que o próprio mestre cria.
Quando apresentar: a sessão zero é um bom momento para explicar essas regras aos jogadores e pedir a opinião deles.
Como experiência: a regra da casa funciona melhor apresentada como teste. O tempo diz se ela faz bem ao jogo.
Se der errado: se a regra atrapalha a diversão, o mestre a descarta ou revisa. Não há motivo para se sentir mal por isso. O objetivo é todos se divertirem.`,[]),s(K,"Regras gerais","Ajudantes: o que são e como criar",140,`O que é: um personagem do mestre especial, que entra para o grupo de aventureiros. A regra pega uma criatura de nível de desafio baixo e dá a ela níveis em uma de três classes simples: Especialista, Conjurador ou Combatente. No original, o nome é sidekick.
Quando entra: no começo da campanha ou no meio dela. Os personagens podem, por exemplo, conhecer um aldeão, um animal ou outra criatura, fazer amizade e chamá-lo para as aventuras.
Para o mestre: as mesmas regras servem para personalizar um monstro de uso do próprio mestre.
Quem pode ser: qualquer tipo de criatura com ficha no Livro dos Monstros ou em outro livro de D&D, desde que o nível de desafio da ficha seja 1/2 ou menor. Você parte dessa ficha e soma a ela o que a classe de ajudante dá.
Amizade: para se juntar ao grupo, o ajudante precisa ser amigo de pelo menos um dos aventureiros. A amizade pode vir da história do personagem ou do que aconteceu em jogo: um amigo de infância, um bicho de estimação, uma criatura que o grupo salvou. O mestre decide se já existe confiança suficiente.
Quem joga, opção 1: um jogador conduz o ajudante como segundo personagem. É o ideal com só um ou dois jogadores.
Quem joga, opção 2: um jogador conduz o ajudante como único personagem. É o ideal para quem quer algo mais simples que um personagem de jogador comum.
Quem joga, opção 3: os jogadores conduzem o ajudante juntos.
Quem joga, opção 4: o mestre conduz o ajudante.
Quantos: não há limite de ajudantes no grupo, mas mais de um por personagem de jogador deixa o jogo visivelmente lento.
Dificuldade dos encontros: ao estimar a dificuldade, conte cada ajudante como um personagem.
Escolher a classe: ao criar o ajudante, você escolhe a classe que ele terá pelo resto da carreira. Se a classe traz uma escolha, o mestre a faz ou deixa os jogadores fazerem.
Nível inicial: é igual ao nível médio do grupo. Em um grupo de 1º nível, o ajudante começa no 1º. Chamado por um grupo de 10º nível, começa no 10º.`,['Nome: o livro em português chama de "ajudante". Em outras traduções aparece como parceiro ou companheiro.']),s(K,"Regras gerais","Ajudantes: subir de nível",140,`Quando sobe: toda vez que o nível médio do grupo sobe, o ajudante ganha um nível. Não importa de quantas aventuras recentes ele participou. Ele sobe pela soma das aventuras que dividiu com o grupo e do próprio treino.
Pontos de vida: a cada nível, o ajudante ganha um Dado de Vida e o máximo de pontos de vida aumenta. Role o Dado de Vida, do tipo que aparece na ficha dele, e some o modificador de Constituição. O ganho mínimo é de 1 ponto de vida por nível.
A 0 pontos de vida: se não morre na hora, o ajudante cai inconsciente e passa a fazer testes de resistência contra a morte, como um personagem de jogador.
Bônus de proficiência: é o da tabela da classe, conforme o nível. Toda vez que o bônus sobe 1, some 1 ao modificador de acerto de todos os ataques da ficha e some 1 às CDs da ficha.
Aumento de habilidade: quando o ajudante ganha o Incremento no Valor de Habilidade, ajuste tudo o que na ficha depende do modificador que subiu. Se ele tem um ataque que usa Força e o modificador de Força aumenta, sobem o acerto e o dano desse ataque.
Força ou Destreza: se não está claro qual das duas um ataque corpo a corpo da ficha usa, ele pode usar qualquer uma.`,[]),s(K,"Classes de ajudante","Ajudante: Especialista",141,`Quem é: o mestre em certas tarefas ou saberes, que prefere a esperteza à força. Pode ser um batedor, um músico, um bibliotecário, um menino de rua esperto, um comerciante astuto ou um gatuno.
Requisito: a criatura precisa ter na ficha pelo menos um idioma que consiga falar.
Bônus de proficiência por nível: +2 do 1º ao 4º, +3 do 5º ao 8º, +4 do 9º ao 12º, +5 do 13º ao 16º e +6 do 17º ao 20º.
Proficiências adicionais (1º nível): um teste de resistência à escolha entre Destreza, Inteligência e Carisma. Cinco perícias à escolha. Armaduras leves. Se é humanoide ou tem na ficha uma arma simples ou marcial, ganha também todas as armas simples e duas ferramentas à escolha.
Prestativo (1º nível): o ajudante pode fazer a ação Ajudar como ação bônus.
Ação ardilosa (2º nível): no turno dele em combate, o ajudante pode fazer a ação Disparada, Desengajar ou Esconder como ação bônus.
Especialização (3º nível): escolha duas perícias em que o ajudante é proficiente. O bônus de proficiência dele dobra em qualquer teste de habilidade que use uma delas. No 15º nível, escolha mais duas.
Incremento no Valor de Habilidade: no 4º nível e de novo no 8º, 10º, 12º, 16º e 19º nível, o ajudante aumenta um valor de habilidade em 2 ou dois valores em 1, à escolha. Nenhum valor passa de 20 por esta característica.
Golpe coordenado (6º nível): quando o ajudante usa o Prestativo para ajudar um aliado a atacar uma criatura, o alvo pode estar a até 9 metros do ajudante. Além disso, o ajudante causa 2d6 de dano extra a esse alvo na próxima vez que o acertar com uma jogada de ataque antes do fim do turno atual. O dano extra é do mesmo tipo do ataque.
Evasão (7º nível): diante de um efeito que permite um teste de resistência de Destreza para sofrer só metade do dano, o ajudante não sofre dano se passa e sofre só metade se falha. Não vale enquanto ele está incapacitado.
Ajuda inspiradora (11º nível): quando o ajudante faz a ação Ajudar, a criatura ajudada soma 1d6 à jogada de d20. Se é uma jogada de ataque, ela pode deixar de somar o bônus ao ataque e, se acertar, somá-lo à jogada de dano contra um alvo. No 20º nível, o bônus passa a 2d6.
Talento confiável (14º nível): em todo teste de habilidade em que soma o bônus de proficiência inteiro, o ajudante pode tratar um resultado de 9 ou menos no d20 como 10.
Mente afiada (18º nível): o ajudante ganha proficiência em um teste de resistência à escolha entre Inteligência, Sabedoria e Carisma.
Níveis sem característica nova: 5º, 9º, 13º e 17º.`,["Ação ardilosa: no livro em português os nomes das ações ficaram em inglês (Dash, Disengage, Hide). São Disparada, Desengajar e Esconder.","Tabela: a tabela do livro põe a segunda Especialização em um nível diferente do texto. Vale o texto, 15º nível, como na regra original."]),s(K,"Classes de ajudante","Ajudante: Conjurador",142,`Quem é: o ajudante que segue os caminhos da magia. Pode ser um mago, um sacerdote, um adivinho, um artista mágico ou alguém com magia nas veias.
Requisito: a criatura precisa ter na ficha pelo menos um idioma que consiga falar.
Bônus de proficiência por nível: +2 do 1º ao 4º, +3 do 5º ao 8º, +4 do 9º ao 12º, +5 do 13º ao 16º e +6 do 17º ao 20º.
Proficiências adicionais (1º nível): um teste de resistência à escolha entre Sabedoria, Inteligência e Carisma. Duas perícias à escolha entre Arcanismo, Atuação, História, Intuição, Investigação, Medicina, Persuasão e Religião. Armaduras leves. Se é humanoide ou tem na ficha uma arma simples ou marcial, ganha também todas as armas simples.
Conjuração (1º nível): o ajudante ganha a capacidade de conjurar magias. Se a criatura já tinha a característica Conjuração, esta a substitui. Escolha o papel: Mago, Curandeiro ou Prodígio. O papel define a lista de magias e a habilidade de conjuração.
Papel Mago: lista de magias de mago. Habilidade de conjuração: Inteligência. Foco: foco arcano.
Papel Curandeiro: listas de magias de clérigo e de druida. Habilidade de conjuração: Sabedoria. Foco: símbolo sagrado.
Papel Prodígio: listas de magias de bardo e de bruxo. Habilidade de conjuração: Carisma. Foco: foco arcano ou instrumento musical.
Espaços de magia: a tabela mostra quantos espaços o ajudante tem para as magias de 1º nível ou maior. Para conjurar, ele gasta um espaço do nível da magia ou maior. Recupera todos os espaços ao terminar um descanso longo.
Magias conhecidas no 1º nível: dois truques e uma magia de 1º nível, da lista dele. Sugestão para o Mago: Mãos Mágicas, Raio de Gelo e Onda Trovejante. Para o Curandeiro: Orientação, Chama Sagrada e Curar Ferimentos. Para o Prodígio: Rajada Mística, Luz e Palavra Curativa.
Aprender mais: a tabela mostra quando o ajudante aprende novos truques e magias. Cada magia nova precisa ser de um nível para o qual ele tem espaço. Ao chegar ao 5º nível, por exemplo, ele pode aprender uma magia de 1º ou de 2º nível.
Trocar magia: sempre que o ajudante ganha um nível nesta classe, você pode trocar uma magia que ele conhece por outra da lista dele. A nova precisa ser um truque ou de um nível para o qual ele tem espaço.
CD das magias: 8 + bônus de proficiência do ajudante + modificador da habilidade de conjuração.
Ataque de magia: bônus de proficiência do ajudante + modificador da habilidade de conjuração.
Incremento no Valor de Habilidade: no 4º nível e de novo no 8º, 12º, 16º e 18º nível, o ajudante aumenta um valor de habilidade em 2 ou dois valores em 1, à escolha. Nenhum valor passa de 20 por esta característica.
Truques potentes (6º nível): o ajudante soma o modificador da habilidade de conjuração ao dano que causa com qualquer truque.
Magias potencializadas (14º nível): escolha uma escola de magia. Sempre que o ajudante conjura uma magia dessa escola gastando um espaço de magia, pode somar o modificador da habilidade de conjuração à jogada de dano ou de cura da magia, se houver.
Conjuração focada (20º nível): sofrer dano não quebra a concentração do ajudante em uma magia.
Nível 1: 2 truques, 1 magia conhecida. Espaços do 1º nível em diante: 2.
Nível 2: 2 truques, 2 magias conhecidas. Espaços do 1º nível em diante: 2.
Nível 3: 2 truques, 3 magias conhecidas. Espaços do 1º nível em diante: 3.
Nível 4: 3 truques, 3 magias conhecidas. Espaços do 1º nível em diante: 3.
Nível 5: 3 truques, 4 magias conhecidas. Espaços do 1º nível em diante: 4 e 2.
Nível 6: 3 truques, 4 magias conhecidas. Espaços do 1º nível em diante: 4 e 2.
Nível 7: 3 truques, 5 magias conhecidas. Espaços do 1º nível em diante: 4 e 3.
Nível 8: 3 truques, 5 magias conhecidas. Espaços do 1º nível em diante: 4 e 3.
Nível 9: 3 truques, 6 magias conhecidas. Espaços do 1º nível em diante: 4, 3 e 2.
Nível 10: 4 truques, 6 magias conhecidas. Espaços do 1º nível em diante: 4, 3 e 2.
Nível 11: 4 truques, 7 magias conhecidas. Espaços do 1º nível em diante: 4, 3 e 3.
Nível 12: 4 truques, 7 magias conhecidas. Espaços do 1º nível em diante: 4, 3 e 3.
Nível 13: 4 truques, 8 magias conhecidas. Espaços do 1º nível em diante: 4, 3, 3 e 1.
Nível 14: 4 truques, 8 magias conhecidas. Espaços do 1º nível em diante: 4, 3, 3 e 1.
Nível 15: 4 truques, 9 magias conhecidas. Espaços do 1º nível em diante: 4, 3, 3 e 2.
Nível 16: 4 truques, 9 magias conhecidas. Espaços do 1º nível em diante: 4, 3, 3 e 2.
Nível 17: 4 truques, 10 magias conhecidas. Espaços do 1º nível em diante: 4, 3, 3, 3 e 1.
Nível 18: 4 truques, 10 magias conhecidas. Espaços do 1º nível em diante: 4, 3, 3, 3 e 1.
Nível 19: 4 truques, 11 magias conhecidas. Espaços do 1º nível em diante: 4, 3, 3, 3 e 2.
Nível 20: 4 truques, 11 magias conhecidas. Espaços do 1º nível em diante: 4, 3, 3, 3 e 2.`,["Bônus de proficiência: a tabela do livro em português repete +2 em todos os níveis. Na regra original ele sobe como nas outras classes, de +2 a +6.","Incremento no Valor de Habilidade: o texto do livro lista 8º, 10º, 12º, 16º e 19º, copiado do Especialista. A tabela do próprio livro e a regra original dão 4º, 8º, 12º, 16º e 18º.",'Foco do Curandeiro: o livro diz "um Clérigo pode usar um símbolo sagrado". O papel se chama Curandeiro.']),s(K,"Classes de ajudante","Ajudante: Combatente",144,`Quem é: o ajudante que cresce em perícia marcial lutando ao lado do grupo. Pode ser um soldado, um guarda da cidade, uma fera treinada para a batalha ou qualquer outra criatura afiada no combate.
Requisito: nenhum. É a única classe de ajudante que não exige idioma falado.
Bônus de proficiência por nível: +2 do 1º ao 4º, +3 do 5º ao 8º, +4 do 9º ao 12º, +5 do 13º ao 16º e +6 do 17º ao 20º.
Proficiências adicionais (1º nível): um teste de resistência à escolha entre Força, Destreza e Constituição. Duas perícias à escolha entre Acrobacia, Adestrar Animais, Atletismo, Intimidação, Natureza, Percepção e Sobrevivência. Todas as armaduras. Se é humanoide ou tem na ficha uma arma simples ou marcial, ganha também escudos e todas as armas simples e marciais.
Papel marcial (1º nível): escolha Atacante ou Defensor.
Atacante: o ajudante ganha +2 em todas as jogadas de ataque.
Defensor: o ajudante pode usar a reação para impor desvantagem na jogada de ataque de uma criatura a até 1,5 metro dele, quando o alvo do ataque não é o próprio ajudante. Ele precisa conseguir ver o atacante.
Retomar o fôlego (2º nível): com uma ação bônus no turno dele, o ajudante recupera 1d10 + o nível dele nesta classe em pontos de vida. Depois, só de novo após um descanso curto ou longo. No 20º nível, pode usar duas vezes entre descansos.
Crítico aprimorado (3º nível): as jogadas de ataque do ajudante fazem acerto crítico com 19 ou 20 no d20.
Incremento no Valor de Habilidade: no 4º nível e de novo no 8º, 12º, 14º, 16º e 19º nível, o ajudante aumenta um valor de habilidade em 2 ou dois valores em 1, à escolha. Nenhum valor passa de 20 por esta característica.
Ataque extra (6º nível): o ajudante ataca duas vezes, em vez de uma, sempre que faz a ação Atacar no turno dele. No 15º nível, passa a três ataques. Se ele tem a ação Ataques Múltiplos, usa em cada turno o Ataque extra ou os Ataques Múltiplos, nunca os dois.
Prontidão para a batalha (7º nível): o ajudante tem vantagem nas jogadas de iniciativa.
Defesa aprimorada (10º nível): a Classe de Armadura do ajudante aumenta em 1.
Indomável (11º nível): o ajudante pode rolar de novo um teste de resistência em que falhou e precisa ficar com o novo resultado. Depois, só de novo após um descanso longo. No 18º nível, pode usar duas vezes entre descansos longos.
Níveis sem característica nova: 5º, 9º, 13º e 17º.`,["Incremento no Valor de Habilidade: o texto do livro em português lista 8º, 10º, 12º, 16º e 19º, copiado do Especialista. A tabela do próprio livro e a regra original dão 4º, 8º, 12º, 14º, 16º e 19º."]),s(ma,"Conversar em vez de lutar","Negociar com monstros",146,`A ideia: encontrar um monstro não precisa virar briga. Uma oferta, como comida, acalma alguns monstros hostis, e criaturas inteligentes muitas vezes preferem conversar a sacar armas.
Como conduzir: se os aventureiros tentam negociar, o mestre improvisa o encontro ou usa as regras de interação social do Livro do Mestre.
Vantagem: vale dar vantagem aos personagens em qualquer teste de habilidade feito para se comunicar com a criatura, se eles oferecem algo que ela deseja.
Pesquisar o monstro: os aventureiros podem pesquisar o que a criatura provavelmente deseja. A perícia depende do tipo da criatura. A CD do teste é 10 + o nível de desafio dela.
Aberração: Arcanismo.
Besta: Adestrar Animais, Natureza ou Sobrevivência.
Celestial: Arcanismo ou Religião.
Constructo: Arcanismo.
Corruptor: Arcanismo ou Religião.
Dragão: Arcanismo, História ou Natureza.
Elemental: Arcanismo ou Natureza.
Fada: Arcanismo ou Natureza.
Gigante: História.
Humanoide: História.
Limo: Arcanismo ou Sobrevivência.
Monstruosidade: Natureza ou Sobrevivência.
Morto-vivo: Arcanismo ou Religião.
Planta: Natureza ou Sobrevivência.`,['Tipos: o livro em português chama a besta de "fera", o corruptor de "demônio" e o limo de "cubo gelatinoso". Aqui estão os nomes de tipo do Livro dos Monstros.']),s(ma,"Conversar em vez de lutar","Desejos dos monstros",146,`Como usar: cada tipo de criatura tem quatro ofertas que costumam agradar. O mestre escolhe uma ou rola 1d4.
Aberração: 1, o cérebro ou outros órgãos de uma criatura rara. 2, bajulação e subserviência. 3, segredos ou saberes que ela ainda não conhece. 4, aceitar no próprio corpo um enxerto orgânico estranho.
Besta: 1, carne fresca. 2, uma melodia que acalma. 3, contas, panos, penas ou cordões de cores vivas. 4, um bicho de pelúcia velho ou outra bugiganga macia.
Celestial: 1, o relato dos feitos de uma figura heroica. 2, o juramento de fazer três atos de caridade antes do amanhecer. 3, a coroa de um tirano derrotado. 4, uma relíquia sagrada ou uma herança de família muito estimada.
Constructo: 1, óleo para passar nas juntas dele. 2, um item mágico com cargas, para servir de combustível. 3, um recipiente imbuído de poder elemental. 4, peças de adamante ou de mitral.
Corruptor: 1, a sua alma. 2, um objeto sagrado profanado. 3, sangue de um ente querido vivo ou morto há pouco. 4, quebrar uma promessa sagrada na presença do corruptor.
Dragão: 1, ouro ou gemas. 2, qualquer coisa do tesouro de um dragão rival. 3, uma antiguidade passada por pelo menos três gerações. 4, um retrato artístico e lisonjeiro do dragão.
Elemental: 1, uma gema de pelo menos 50 po, que a criatura come. 2, uma amostra puríssima do elemento que ela prefere. 3, um jeito de devolver o elemental ao plano de origem. 4, executar uma dança do plano de origem do elemental.
Fada: 1, a lembrança do seu primeiro beijo. 2, a cor dos seus olhos. 3, um objeto de profundo valor sentimental para você. 4, recitar um poema sublime.
Gigante: 1, um anão admitir que a obra dos gigantes é superior à dos anões. 2, um animal de trabalho forte. 3, vários barris de cerveja. 4, tesouro roubado de um gigante rival.
Humanoide: 1, prometer achar um item perdido de grande importância para a cultura dele. 2, desafiá-lo para uma disputa amistosa, como dança, canto ou bebida. 3, recuperar algo que ele perdeu. 4, informação sobre os segredos ou as fraquezas de um inimigo.
Limo: 1, um frasco de líquidos podres. 2, um pano de cheiro repugnante. 3, ossos ou metal, que o limo absorve com gosto. 4, uns 4 litros de qualquer líquido efervescente.
Monstruosidade: 1, soltar os restos da última refeição presos na criatura. 2, a comida favorita da criatura. 3, expulsar o rival da criatura. 4, fazer movimentos que imitam a dança de acasalamento do monstro.
Morto-vivo: 1, um frasco de sangue. 2, uma lembrança pessoal do passado da criatura. 3, materiais, ferramentas ou mão de obra para deixar à prova de sol um mausoléu em ruínas. 4, terminar uma tarefa que a criatura não conseguiu concluir em vida.
Planta: 1, meio quilo de adubo. 2, água de uma nascente imbuída da energia do Feywild. 3, tirar a vegetação invasora do território da criatura. 4, destruir todos os machados e apetrechos de fazer fogo que o grupo carrega.`,['Dragão, opção 2: o livro em português diz "qualquer coisa de um tabuleiro de rivais dracônicos". É o tesouro de um dragão rival.','Tipos: o livro chama a besta de "fera", o corruptor de "demônio" e o limo de "cubo gelatinoso".','Morto-vivo, opção 3: o livro fala em mausoléu "estrondoso". É um mausoléu em ruínas.']),s(c,"Regiões sobrenaturais","Regiões sobrenaturais: como usar",148,`O que é: uma região tomada por uma força sobrenatural, do tamanho que o mestre quiser. Magia, intrusos de outros planos ou tragédias mudam o caráter do lugar. A flora, a fauna, as construções e os moradores podem continuar os mesmos, mas a terra ganha qualidades novas.
Como funciona: dentro da área, certos efeitos e encontros curtos reforçam o tema da região. Eles acontecem enquanto os personagens atravessam o lugar ou dão interesse a um ponto específico.
Cada região traz: um resumo, uma tabela de 1d100 com os efeitos possíveis e os gatilhos sugeridos para rolar um efeito. O mestre pode adaptar os efeitos à aventura.
Criaturas das tabelas: quando a tabela cita uma criatura, a ficha dela está no Livro dos Monstros.
Quando o efeito acontece: quando o mestre quiser, nos gatilhos de cada região ou em um dos gatilhos gerais abaixo.
Gatilho geral 1: logo depois de o grupo entrar na região pela primeira vez.
Gatilho geral 2: uma criatura perde mais da metade dos pontos de vida.
Gatilho geral 3: uma criatura conjura uma magia de 1º nível ou maior.
Gatilho geral 4: uma criatura ativa um item mágico.
Gatilho geral 5: uma criatura faz um barulho excepcionalmente alto ou chama atenção de outro jeito.
Gatilho geral 6: o grupo passa pelo menos 30 minutos na mesma região.
As sete regiões: Esplendor abençoado, Reino Distante, Assombrada, Infestada, Zona espelhada, Ressonância psíquica e Magia em desfazimento.`,[]),s(c,"Regiões sobrenaturais","Região: Esplendor abençoado",148,`O que é: a graça dos Planos Superiores toca esta região.
Gatilho 1: uma criatura passa em um teste de resistência imposto por uma capacidade de um corruptor ou de um morto-vivo.
Gatilho 2: uma criatura é alvo de uma magia de clérigo ou de paladino de 3º nível ou maior.
Gatilho 3: uma criatura faz um acerto crítico contra um corruptor ou um morto-vivo.
Gatilho 4: uma criatura vive uma epifania ou um triunfo inspirador a serviço da justiça ou em desafio à maldade.
Resultado 01 a 06: uma luz dourada enche um cilindro de 6 metros de raio e 12 metros de altura, centrado em um personagem da região, e depois se apaga. Esse personagem e os amigos dele que estão no cilindro ganham os benefícios da magia Ajuda por 1 hora.
Resultado 07 a 12: energia radiante irrompe em uma esfera de 3 metros de raio, centrada em uma criatura ao acaso. Cada criatura na esfera que não é morto-vivo recupera 3d6 pontos de vida. Cada morto-vivo na esfera sofre 3d6 de dano radiante.
Resultado 13 a 18: aberrações, corruptores e mortos-vivos na região têm desvantagem em jogadas de ataque e testes de habilidade pelas próximas 24 horas.
Resultado 19 a 24: cada criatura que carrega o símbolo sagrado de uma divindade de um plano não maligno tem vantagem em testes de resistência pelas próximas 24 horas, enquanto está na região.
Resultado 25 a 30: um personagem da região se enche de poder celestial. Por 1 minuto, os ataques corpo a corpo dele causam 2d6 de dano radiante extra quando acertam.
Resultado 31 a 36: uma arma simples ou marcial, não mágica, carregada por um personagem da região ganha as propriedades de uma Maça da Destruição por 24 horas.
Resultado 37 a 42: uma espada voadora reluzente, com a ficha da espada voadora, aparece a até 18 metros de uma aberração, um corruptor ou um morto-vivo, que vira o alvo dela. A espada causa dano radiante em vez de cortante e sabe o lugar exato do alvo enquanto ele está na região. Ela some quando ela ou o alvo chega a 0 pontos de vida.
Resultado 43 a 48: um personagem da região ouve sussurros de seres celestiais ou trechos de coros do céu. Ele pode fazer uma pergunta a essas vozes, como se usasse a magia Comunhão.
Resultado 49 a 54: aberrações, corruptores e mortos-vivos na região emitem um brilho carmesim por 1 minuto. Eles emitem penumbra em um raio de 3 metros, os ataques contra eles têm vantagem se o atacante os vê, e eles não se beneficiam de estar invisíveis.
Resultado 55 a 60: poder celestial explode em uma esfera de luz divina de 9 metros de raio, centrada em uma aberração, um corruptor ou um morto-vivo da região. Cada criatura na esfera faz um teste de resistência de Constituição, CD 15. Se falha, sofre 4d6 de dano radiante e fica cega. Se passa, sofre metade e não fica cega.
Resultado 61 a 66: um personagem da região sente um propósito profundo e ganha o benefício da magia Bênção por 1 minuto. Ele pode escolher outras duas criaturas que consiga ver para ganharem o benefício também.
Resultado 67 a 72: uma voz estrondosa troveja em Celestial e é ouvida na região inteira. Cada criatura na região faz um teste de resistência de Constituição, CD 15. Se passa, ganha 2d10 pontos de vida temporários. Se falha, fica surda por 1 minuto.
Resultado 73 a 78: um personagem da região ganha a capacidade de curar aflições por 1 hora. Com uma ação, ele conjura Restauração Menor ou Restauração Maior sem gastar espaço de magia e sem componentes materiais.
Resultado 79 a 84: os efeitos da magia Consagrar (CD 17), com um dos efeitos extras dela à escolha do mestre, se instalam na região por 24 horas.
Resultado 85 a 90: uma voz angelical ressoa pela região. Cada criatura precisa passar em um teste de resistência de Sabedoria, CD 15, ou cumprir a opção de se prostrar da magia Comando.
Resultado 91 a 95: um personagem da região ganha, de forma permanente, resistência a dano necrótico. Role de novo se este efeito já saiu.
Resultado 96 a 00: um personagem da região ganha a capacidade de usar a característica de clérigo Intervenção Divina, com sucesso automático. Ele só pode usá-la assim uma vez e precisa fazer isso em até 7 dias. Role de novo se este efeito já saiu.`,['Tipos de criatura: o livro em português fala em "demônios". A regra vale para os corruptores em geral.','Resultado 01 a 06: o livro chama a magia de "Auxílio Divino". Usei a magia Ajuda, que é como esta consulta chama a magia de 2º nível que aumenta os pontos de vida.','Resultado 79 a 84: o livro traz "um feitiço sagrado (exceto CD 17)". É a magia Consagrar, com CD 17.','Resultado 85 a 90: o livro diz "opção de rastejar". É a opção de se prostrar, da magia Comando.']),s(c,"Regiões sobrenaturais","Região: Reino Distante",149,`O que é: depois da morte, as almas seguem para o Plano Astral ou para um dos Planos Exteriores. Algumas entidades acham um jeito de ir além dos Planos Exteriores e morar no Reino Distante. Lá, ao longo de eras, viram abominações ou males antigos, em uma realidade com leis próprias. Tudo o que fica no Reino Distante acaba transformado em formas alienígenas.
Como chega aqui: a influência do Reino Distante costuma ser sutil. Ela vaza para o Plano Material por pontos finos da realidade ou como pensamentos invasivos que levam a vida a se espalhar por caminhos estranhos.
Gatilho 1: um bruxo cujo patrono é o Grande Antigo tira 1 ou 20 no d20 em um teste de habilidade, uma jogada de ataque ou um teste de resistência.
Gatilho 2: os personagens fazem um descanso curto ou longo na região.
Gatilho 3: uma criatura passa mais de uma hora lendo um livro sobrenatural, escrito por quem viu o Reino Distante ou teve contato com ele.
Resultado 01 a 09: uma estrutura da região sussurra baixinho. Toda criatura a até 18 metros dela que consiga ouvir faz um teste de resistência de Sabedoria, CD 12. Se falha, fica enfeitiçada e precisa andar na direção do sussurro, evitando perigos óbvios. Ao chegar à fonte, fica incapacitada. A criatura repete o teste quando sofre dano e ao fim de cada hora, e o efeito acaba para ela com um sucesso.
Resultado 10 a 18: um mal antigo volta a atenção para a região e a presença dele pesa sobre o lugar. Toda criatura que termina um descanso na região faz um teste de resistência de Carisma, CD 12. Se falha, não ganha nenhum benefício do descanso. No lugar disso, encontra por perto rabiscos estranhos, pedras empilhadas ou os próprios pertences arrumados em padrões intrincados e obscuros.
Resultado 19 a 27: plantas e animais do lugar passam a dividir uma inteligência malévola. Role 1d6. Com 1 ou 2, uma magia Praga de Insetos surge centrada em uma criatura ao acaso. Com 3 ou 4, 1d4 enxames de corvos e 1d4 enxames de ratos se juntam e atacam as outras criaturas da região. Com 5 ou 6, um ente (em floresta) ou um galeb duhr (em terreno rochoso) ataca.
Resultado 28 a 36: a distância deixa de funcionar de um jeito compreensível. As criaturas fazem jogadas de ataque à distância com desvantagem, e o alcance desses ataques cai pela metade.
Resultado 37 a 45: a paisagem derrete em uma massa de carne que se contorce, com olhos e bocas cheias de presas. Em espaços desocupados do chão de carne surgem 1d4+5 abocanhadores matraqueantes, que atacam quem estiver à vista.
Resultado 46 a 54: murmúrios sem sentido ameaçam dominar a mente de uma criatura ao acaso. No começo do turno dela, a criatura faz um teste de resistência de Inteligência, CD 13. Se falha, usa a ação para fazer um ataque corpo a corpo contra a criatura mais próxima que consiga ver. Se não há criatura ao alcance, gasta a ação balbuciando.
Resultado 55 a 63: apêndices bizarros se agitam sob o chão e em volta de árvores e outras estruturas. Dezenas de membros brotam e agarram quem está em uma esfera de 9 metros em volta de uma criatura ao acaso. Cada criatura na esfera faz um teste de resistência de Destreza, CD 14. Se falha, sofre 3d6 de dano contundente e fica impedida. Toda criatura que termina o turno na área sofre 3d6 de dano contundente. Para se soltar, ou soltar alguém ao alcance, a criatura usa uma ação e passa em um teste de Força ou de Destreza, CD 14, à escolha dela.
Resultado 64 a 72: as criaturas da região não conseguem sair dela e se veem percorrendo o mesmo terreno sem parar. Quando percebem, já se passaram 2d10 horas sem nenhum avanço. O efeito acaba, e cada criatura faz um teste de resistência de Constituição, CD 10. Quem falha ganha 1 nível de exaustão.
Resultado 73 a 79: uma criatura ao acaso ouve sussurros estranhos e faz um teste de resistência de Sabedoria, CD 14. Se falha, fica enfeitiçada e se dedica a copiar os desenhos blasfemos que aparecem na mente dela, com o que tiver à mão: tinta, carvão, lama ou o próprio sangue. Se ninguém a contém, termina em 1 hora de trabalho. Ao terminar, deixa de estar enfeitiçada, e um slaad da morte aparece a até 9 metros dela e ataca quem estiver à vista.
Resultado 80 a 85: o relevo e as construções se retorcem para soletrar palavras e formar símbolos estranhos. Quem tenta ler as mensagens faz um teste de Inteligência (Arcanismo), CD 20. Se passa, ganha conhecimento como se tivesse conjurado Contato Extraplanar. Se falha, é afetada como se tivesse falhado no teste de resistência contra a magia Confusão, até o fim do próximo turno dela.
Resultado 86 a 90: nesta região, coisas circulares, como botões, bolas de cristal e o sol, parecem terrivelmente erradas. Uma criatura ao acaso que começa o turno na região faz um teste de resistência de Inteligência, CD 14. Se falha, passa o turno tentando destruir esses objetos, com estardalhaço.
Resultado 91 a 95: olhos brilhantes, que choram lágrimas viscosas, aparecem em objetos inanimados por toda a região. Eles vigiam os personagens, e as criaturas da região não podem ser surpreendidas pelos personagens enquanto os olhos existem. Um olho se fecha e some se sofre qualquer dano. Role de novo se este efeito já saiu.
Resultado 96 a 00: um rasgo na realidade abre uma fenda na região, parecida com a da magia Portal. Ela passa pelo Reino Distante e leva a um plano ao acaso. Quem entra sofre 10d10 de dano psíquico, pelos horrores do Reino Distante, e aparece em um espaço vazio perto da saída da fenda nesse outro plano. A fenda some depois de 2d10+2 horas.`,['Resultado 37 a 45: o livro em português chama as criaturas de "estranguladores". No original são gibbering mouthers, os abocanhadores matraqueantes do Livro dos Monstros.']),s(c,"Regiões sobrenaturais","Região: Assombrada",151,`O que é: casas marcadas por atos sombrios, cenários de chacinas e lugares onde gente morreu sentindo medo, tristeza ou ódio intensos. O lugar carrega ecos do passado e, como um fantasma, atormenta os visitantes. Quase nenhum lugar é assombrado sem motivo, e o mestre pode ajustar os resultados à história macabra que quer contar.
Gatilho 1: uma criatura fica com a condição amedrontado.
Gatilho 2: várias criaturas não conseguem enxergar.
Gatilho 3: uma criatura está sozinha.
Gatilho 4: chega a meia-noite ou outra hora sinistra.
Gatilho 5: um fantasma ou outra criatura ligada à história sombria da região ameaça o grupo.
Resultado 01 a 05: começa uma tempestade violenta, centrada na região. Ela só acaba quando o grupo sai.
Resultado 06 a 10: uma construção ao acaso ganha os benefícios da magia Proteger Fortaleza (CD 13) pelas próximas 24 horas.
Resultado 11 a 15: uma parte comum do cenário perto de um personagem ao acaso, como um tronco de árvore ou uma cabeça de animal empalhada, ganha vida por 1 minuto. Ela sussurra um aviso ou ameaça revelar um dos segredos do personagem.
Resultado 16 a 20: toda luz plena enfraquece e vira penumbra por 24 horas. Fontes que já davam só penumbra, como velas, deixam de iluminar.
Resultado 21 a 25: a temperatura cai 10 graus Fahrenheit, cerca de 5,5 graus Celsius, a cada hora, durante as próximas 1d6 horas. Depois volta ao normal. Se esfriar o bastante, cristais de gelo se formam em padrões sinistros.
Resultado 26 a 30: a sombra de uma criatura ao acaso age por conta própria pelas próximas 24 horas, fora de sincronia com o dono. Ela pode, por exemplo, fingir que sufoca ou tentar assassinar outra sombra.
Resultado 31 a 35: depois do próximo pôr do sol, o sol fica 36 horas sem nascer. Nesse tempo, o céu da região pode ter uma lua carmesim, ficar coberto por névoa revolta ou mostrar estrelas estranhas piscando.
Resultado 36 a 40: na noite seguinte, uma criatura adormecida ao acaso some e reaparece uns 30 centímetros abaixo de onde dormia, normalmente enterrada em terra intacta ou em um vão sob o assoalho. A própria criatura ou outra pessoa a liberta com um teste de Força (Atletismo), CD 13.
Resultado 41 a 45: uma criatura ao acaso vira alvo da magia Levitação (CD 15) por 1 minuto.
Resultado 46 a 50: um fantasma não violento, mas perturbador, aparece e segue uma criatura ao acaso por 24 horas antes de sumir. Pode ser um bicho de estimação, uma criança desastrada ou um dedão do pé decepado. Ele some se chega a 0 pontos de vida.
Resultado 51 a 55: a aparência de um personagem de jogador muda pelas próximas 24 horas para refletir a história do lugar. Ele pode, por exemplo, ganhar a cicatriz no rosto de um tirano famoso que morreu ali.
Resultado 56 a 60: pelas próximas 24 horas, todo humanoide morto na região se decompõe depressa e se levanta como esqueleto 1d10 minutos depois de morrer.
Resultado 61 a 65: pelas próximas 24 horas, sempre que uma criatura é ferida, o sangue dela, ou fluido parecido, se espalha e forma uma mensagem curta ou uma cena macabra.
Resultado 66 a 70: um espírito passa a habitar a arma simples ou marcial de um personagem. Ela vira um item mágico inteligente até o personagem sair da região. As propriedades são sorteadas pelas regras de item inteligente do Livro do Mestre, que estão na consulta Itens mágicos.
Resultado 71 a 75: uma força espectral se manifesta para um personagem, que faz uma pergunta e recebe uma resposta curta, como na magia Augúrio. A força aparece como um ponteiro andando em um tabuleiro falante, escrita em um vidro embaçado ou insetos se juntando para formar a mensagem.
Resultado 76 a 80: na noite seguinte, um personagem adormecido na região recebe uma visão, como se fosse alvo da magia Sonho. O sonho é curto e perturbador. Mostra algo da história do lugar e põe o personagem no papel de alguém que sofreu ali um destino cruel.
Resultado 81 a 85: um caixão ou outro espaço pequeno e fechado, como um baú antigo, um monte de pedras ou um toco de árvore selado, irradia uma malícia que dá para sentir. Na primeira vez que uma criatura o abre, role um dado. Com número par, ela tem uma visão terrível e fica amedrontada por todas as criaturas pelas próximas 24 horas. Com número ímpar, um avatar da morte aparece e ataca, como o invocado pela carta Caveira do Baralho das Surpresas.
Resultado 86 a 90: pelas próximas 24 horas, sempre que uma criatura da região recupera pontos de vida por uma magia, a cura deixa cicatrizes. Isso pode vir com uma purga de bile negra ou com uma força espectral saindo do corpo. As cicatrizes só são removidas por Restauração Maior ou Desejo.
Resultado 91 a 95: por 24 horas, um fio luminoso de vapor flutua sobre um cadáver ou um túmulo da região. Se ele é guardado em um recipiente, a criatura que segura o recipiente pode conjurar a magia Ressurreição uma vez, sem componentes, e o fio se apaga. A criatura que volta à vida assim passa a ter sonhos estranhos.
Resultado 96 a 00: uma névoa misteriosa sobe das sombras. Ela é densa e deixa totalmente obscurecido tudo em uma esfera de 15 metros de raio em volta de uma criatura ao acaso. Toda criatura que começa o turno na névoa faz um teste de resistência de Constituição, CD 10. Se falha, ganha 1 nível de exaustão, que não pode ser removido enquanto ela está na névoa. Através da névoa, as criaturas têm visões perturbadoras, como ruínas sinistras ou vultos silenciosos fugindo de perseguidores. Vento nenhum dispersa a névoa, mas ela some depois de 1 minuto.`,['Resultado 81 a 85: o livro em português fala em "baralho de muitas coisas". Nesta consulta o item se chama Baralho das Surpresas.',"Resultado 96 a 00: o livro deixou o raio da névoa em pés (50). São 15 metros."]),s(c,"Regiões sobrenaturais","Região: Infestada",152,`O que é: em muitos mundos, a massa dos insetos supera de longe a dos outros animais. Quase sempre eles são só um incômodo. Mas explosões de população, manipulação mágica, crescimento sobrenatural ou cruzamento com espécies de outro mundo podem fazer os insetos tomarem uma região inteira. Viram a espécie dominante, devoram plantas e animais, erguem colmeias e túneis e infestam as construções e a terra.
O que os efeitos mostram: uma região tomada por insetos ou por colônias de criaturas parecidas, em número incontável, expulsando qualquer vida que dispute espaço.
Gatilho 1: alguém perturba teias, casulos, colmeias, formigueiros ou outras moradas de insetos.
Gatilho 2: uma criatura ataca um enxame de insetos ou um inseto Pequeno ou maior, como uma centopeia gigante ou uma aranha gigante.
Gatilho 3: uma criatura começa um descanso curto ou longo.
Resultado 01 a 05: zumbidos intensos ou ruídos de mastigação enchem a região pelas próximas 24 horas. Tirando sons realmente ensurdecedores, as criaturas só ouvem fala e ruídos que nascem a até 3 metros delas.
Resultado 06 a 10: começa uma migração em massa, com ondas de insetos Miúdos rastejando por toda a região. Ninguém consegue fazer descanso curto nem longo na região pelas próximas 24 horas.
Resultado 11 a 15: um enxame de moscas bioluminescentes se junta em volta de uma criatura ao acaso. Por 1 minuto, ela emite penumbra em um raio de 3 metros, os ataques contra ela têm vantagem se o atacante a vê, e ela não se beneficia de estar invisível.
Resultado 16 a 20: uma massa fervilhante de cupins irrompe do chão, trazendo dezenas de ossos e um tesouro à escolha do mestre, pelas regras de tesouro aleatório do Livro do Mestre.
Resultado 21 a 25: uma criatura parecida com um grilo, com a ficha de um gato, pula até uma criatura ao acaso e a segue como um bicho de estimação carinhoso por 24 horas. Depois vai embora.
Resultado 26 a 30: um grupo de 1d4+2 larvas de brilho fraco aparece em um espaço desocupado a até 9 metros do grupo. Quem come uma dessas larvas suculentas ganha os benefícios de uma Poção de Cura.
Resultado 31 a 35: uma mariposa grande, de cores psicodélicas, voa por cima do grupo e polvilha os personagens com um pó estranho. Cada criatura sobrevoada faz um teste de resistência de Constituição, CD 16. Se falha, fica enfeitiçada por todas as criaturas por 1 hora.
Resultado 36 a 45: a região está tomada por teias finas, que funcionam como terreno difícil.
Resultado 46 a 50: quase toda superfície está coberta de cascas vazias, como as de cigarra, que estalam alto quando pisadas. Isso impõe desvantagem em testes de Destreza (Furtividade) feitos por quem se move sobre elas. As cascas somem depois de 1 hora.
Resultado 51 a 55: um verme enorme e inchado sai do chão a uns 3 metros do grupo e estoura, cobrindo de icor um quadrado de 3 metros de lado centrado nele. Essa área fica sob o efeito da magia Área Escorregadia (CD 13) por 1 minuto.
Resultado 56 a 60: o chão se abre sob uma criatura ao acaso e forma um poço de areia movediça, com as regras do Livro do Mestre.
Resultado 61 a 65: uma criatura ao acaso faz um teste de resistência de Constituição, CD 16. Se falha, contrai de parasitas minúsculos a doença podridão da visão, descrita no Livro do Mestre.
Resultado 66 a 70: insetos cor de estrume cobrem o chão. Quem se move com metade do deslocamento de caminhada normal pode ignorá-los. Quem se move mais depressa faz um teste de resistência de Constituição, CD 16. Se falha, fica envenenado até o começo do próximo turno e, nesse tempo, tem o deslocamento reduzido a 0, dominado pelo fedor dos insetos esmagados. Criatura que não precisa respirar passa automaticamente.
Resultado 71 a 75: um dos personagens da região faz um teste de resistência de Sabedoria, CD 15. Se falha, é transformado em uma aranha gigante, como pela magia Metamorfose. O efeito dura 1 hora ou até ser dissipado.
Resultado 76 a 80: uma criatura ao acaso faz um teste de resistência de Constituição, CD 16. Se falha, o equipamento dela fica infestado por traças vorazes. A infestação é descoberta na próxima vez que a criatura termina um descanso curto ou longo. Se ela carrega algo de papel, as traças destroem um livro ou outro item de papel não mágico, ao acaso.
Resultado 81 a 85: uma criatura ao acaso faz um teste de resistência de Constituição, CD 16. Se falha, vira hospedeira de uma tênia especialmente agressiva. A criatura afetada não ganha benefício nenhum de comer até receber um tratamento que remova doença. Criatura imune a doenças passa automaticamente.
Resultado 86 a 90: ácaros que picam infestam as roupas das criaturas da região. Toda criatura que usa armadura média ou pesada tem desvantagem em jogadas de ataque, testes de habilidade e testes de resistência pelas próximas 24 horas.
Resultado 91 a 95: aracnídeos minúsculos invadem os espaços fechados das roupas. Na próxima vez que uma criatura ao acaso veste a roupa ou a armadura depois de terminar um descanso longo, faz um teste de resistência de Constituição, CD 16. Se falha, sofre 11 (2d10) de dano venenoso.
Resultado 96 a 00: incontáveis insetos minúsculos que sugam sangue infestam a região pelas próximas 1d6 horas. A cada hora, cada criatura na região faz um teste de resistência de Constituição, CD 10. Quem falha ganha 1 nível de exaustão. Os insetos não afetam criaturas imunes a doenças.`,['Resultado 76 a 80: o livro em português traduz as traças como "peixes prateados" (silverfish).']),s(c,"Regiões sobrenaturais","Região: Zona espelhada",153,`O que é: um lugar de reflexos, onde energias planares e mágicas se cruzam. Criaturas, objetos e energia são refletidos, refratados, duplicados ou levados para outro lugar. Essas zonas nascem da intrusão de um suposto Plano dos Espelhos no Plano Material, ou de magia poderosa de transição, proteção ou adivinhação que teve resultado inesperado.
Gatilho 1: uma criatura quebra um espelho.
Gatilho 2: uma criatura usa qualquer magia de teletransporte.
Gatilho 3: uma ilusão aparece.
Gatilho 4: uma criatura se faz passar por outra.
Resultado 01 a 06: as criaturas da região passam a mostrar feições que não são as delas, pelas próximas 24 horas. Nesse tempo, têm vantagem em testes de Carisma (Enganação) e em testes de habilidade feitos para se disfarçar.
Resultado 07 a 12: a magia Terreno Alucinógeno (CD 15) afeta o terreno natural da região e o faz parecer outro tipo de terreno, à escolha do mestre.
Resultado 13 a 18: uma criatura ao acaso ganha os benefícios da magia Piscar por 1 minuto, cintilando com reflexos partidos e sobrepostos.
Resultado 19 a 24: as criaturas da região deixam de ter reflexo. Testes de Sabedoria (Intuição) feitos contra elas têm desvantagem, e elas têm desvantagem em testes de Carisma (Persuasão) feitos contra quem percebe a falta do reflexo. Ao sair da região, elas recuperam o reflexo e o efeito acaba.
Resultado 25 a 34: os reflexos de 1d4 criaturas da região saem dos espelhos e atacam. São versões achatadas e cintilantes das criaturas que os projetam. Use a ficha da sombra, mas como fada em vez de morto-vivo e com vulnerabilidade a dano contundente em vez de radiante.
Resultado 35 a 40: um personagem da região ganha o benefício da magia Reflexos. As imagens criadas às vezes se mexem ou falam por vontade própria.
Resultado 41 a 46: pelas próximas 24 horas, certos ferimentos sofridos na região atraem lascas espectrais de vidro. Toda criatura que não é constructo nem morto-vivo, ao ser atingida por um ataque que causa dano perfurante ou cortante, começa a sangrar e perde 1d4 pontos de vida no começo de cada turno dela. Se a criatura que sangra é atingida por outro ataque desses, o sangramento aumenta em 1d4. Qualquer criatura pode usar uma ação para estancar o ferimento com um teste de Sabedoria (Medicina), CD 10. O sangramento também para se o alvo recebe cura mágica.
Resultado 47 a 52: espelhos e outras superfícies muito reflexivas permitem transporte mágico enquanto estão na região. Toda criatura que toca o próprio reflexo em um objeto que ela não está vestindo nem carregando pode conjurar na hora a magia Passo Nebuloso, sem componentes.
Resultado 53 a 58: um personagem pode conjurar a magia Vidência (CD 17) uma vez nas próximas 24 horas, sem componentes, mas usando um espelho ou outra superfície reflexiva.
Resultado 59 a 64: a pele de uma criatura ao acaso fica levemente espelhada pelas próximas 24 horas. Nesse tempo, ela tem vantagem em testes de resistência contra magias, e ataques de magia contra ela têm desvantagem.
Resultado 65 a 70: uma espada longa ou espada curta, com a lâmina feita de um espelho serrilhado, aparece em um espaço desocupado a até 18 metros de uma criatura ao acaso. A arma é uma Espada do Sangramento, descrita na consulta Itens mágicos. Se quem a empunha tira 1 ou 20 em uma jogada de ataque com ela, a arma se estilhaça e é destruída depois desse ataque.
Resultado 71 a 76: pelas próximas 24 horas, quando alguém na região acerta uma criatura com uma jogada de ataque e causa dano, o atacante faz um teste de resistência de Carisma, CD 13. Se falha, sofre dano de energia igual à metade do dano que causou.
Resultado 77 a 82: dois discos de energia, verticais, cintilantes e reflexivos, aparecem em espaços desocupados da região por 1 minuto. Cada um tem 1,8 metro de diâmetro e flutua a 30 centímetros do chão. Um deles aparece a até 9 metros do grupo. Toda criatura que atravessa um disco sai na hora a até 1,5 metro do outro disco, ou no espaço desocupado mais próximo.
Resultado 83 a 88: na próxima vez que um personagem do grupo vê o próprio reflexo na região, o reflexo ganha vida e puxa conversa. Ele se oferece para responder a uma pergunta, como se a criatura tivesse conjurado a magia Adivinhação. Depois de responder, volta ao normal.
Resultado 89 a 94: cacos flutuantes de espelho quebrado giram pela região por 1 minuto, mostrando reflexos de criaturas e lugares que não estão ali, e depois somem. Na contagem de iniciativa 20 (perde todos os empates), os cacos fazem um ataque com arma à distância, com +6 para acertar, contra uma criatura ao acaso. Se acertam, o alvo sofre 10 (3d6) de dano cortante.
Resultado 95 a 00: uma duplicata de uma criatura ao acaso aparece em um espaço desocupado a até 9 metros dela. A aparência, as estatísticas de jogo e o equipamento são idênticos aos da criatura. A duplicata a ataca na hora, tentando matá-la. Se a duplicata morre, ela e todo o equipamento dela se quebram em cacos de espelho. Se não consegue matar a criatura em 1 hora, a duplicata some.`,["Medidas: nos resultados 77 a 82 e 95 a 00, o livro em português deixou a distância em pés (30). São 9 metros."]),s(c,"Regiões sobrenaturais","Região: Ressonância psíquica",154,`O que é: uma área onde a magia impõe efeitos estranhos a criaturas e objetos. As manifestações nascem de emoções fortes somadas ao uso de magia, ou da presença de criaturas psiônicas.
Gatilho 1: uma criatura passa por uma experiência emocional intensa.
Gatilho 2: uma criatura sofre dano psíquico maior que o valor de Constituição dela.
Gatilho 3: uma criatura fica enfeitiçada ou amedrontada.
Gatilho 4: uma criatura recebe comunicação telepática.
Resultado 01 a 06: uma criatura ao acaso ganha a capacidade de conjurar a magia Detectar Pensamentos (CD 13) uma vez nas próximas 24 horas, sem componentes. A habilidade de conjuração é Inteligência.
Resultado 07 a 12: uma criatura ao acaso fica sob o efeito da magia Limpar a Mente pelas próximas 24 horas.
Resultado 13 a 18: por 1 minuto, na contagem de iniciativa 20 (perde todos os empates), objetos Miúdos e Pequenos da região que ninguém está vestindo nem carregando são arremessados por uma força invisível. Uma criatura ao acaso faz um teste de resistência de Destreza, CD 15. Se falha, sofre 2d4 de dano contundente.
Resultado 19 a 24: as lembranças ficam nítidas por 1 hora. Nesse tempo, cada criatura da região soma o dobro do bônus de proficiência aos testes de Inteligência feitos para lembrar informações.
Resultado 25 a 34: dores de cabeça e sangramentos no nariz atormentam os humanoides da região e impõem desvantagem em testes de Sabedoria (Percepção) por 1 hora.
Resultado 35 a 40: poder psíquico se acumula na mente de uma criatura ao acaso. Uma vez no próximo minuto, ela pode usar uma ação bônus para atacar magicamente a mente de outra criatura que consiga ver. O alvo faz um teste de resistência de Inteligência, CD 14. Se falha, sofre 4d10 de dano psíquico.
Resultado 41 a 46: os medos escondidos viram pesadelos. Toda criatura que termina um descanso curto ou longo na região faz um teste de resistência de Sabedoria, CD 10. Se falha, não ganha nenhum benefício do descanso.
Resultado 47 a 52: por 1 hora, cada criatura da região consegue se comunicar por telepatia com qualquer criatura que veja a até 18 metros. Se o alvo entende algum idioma, pode responder por telepatia.
Resultado 53 a 58: uma criatura ao acaso sente a presença de mentes próximas por 1 hora. Nesse tempo, tem vantagem em testes de Sabedoria (Percepção) feitos para localizar outras criaturas a até 36 metros dela, mesmo as que estão atrás de cobertura total.
Resultado 59 a 64: as criaturas da região sofrem com pensamentos desconexos e dificuldade de concentração por 1 hora. Nesse tempo, têm desvantagem em testes de Inteligência e em testes de resistência de Constituição feitos para manter a concentração em magias.
Resultado 65 a 70: uma criatura ao acaso ouve sussurros estranhos na mente. São fragmentos dos pensamentos de outras criaturas próximas. Ela tem vantagem em testes de Sabedoria (Intuição) por 1 hora.
Resultado 71 a 76: uma criatura ao acaso ganha a capacidade de conjurar a magia Telecinésia (CD 15) uma vez nas próximas 24 horas, sem componentes. A habilidade de conjuração é Inteligência.
Resultado 77 a 82: os pensamentos da região atraem a energia psíquica do ambiente, que forma campos de proteção nas mentes. As criaturas da região ganham resistência a dano psíquico pela próxima hora.
Resultado 83 a 88: por 1 minuto, na contagem de iniciativa 20 (perde todos os empates), uma criatura ao acaso faz um teste de resistência de Inteligência, CD 15. Se falha, sofre 2d6 de dano psíquico.
Resultado 89 a 94: compaixão e alegria enchem a mente de uma criatura ao acaso por 1 minuto. Nesse tempo, ela tem vantagem em testes de resistência de Inteligência, Sabedoria e Carisma, e desvantagem em jogadas de ataque.
Resultado 95 a 00: a mente de todas as bestas da região é inundada de energia psíquica. O valor de Inteligência de cada besta passa a 10, se já não é maior, e ela ganha a capacidade de falar Comum e Silvestre com fluência. As mudanças são permanentes.`,['Resultado 95 a 00: o livro em português fala em "todos os animais". A regra vale para as criaturas do tipo besta.']),s(c,"Regiões sobrenaturais","Região: Magia em desfazimento",155,`O que é: a fonte da magia está danificada ou corrompida nesta região. A magia fica imprevisível, e coisas estranhas acontecem quando alguém conjura. Essas regiões surgem quando rituais potentes dão errado, ou dão certo, no caso de obras perigosas e destrutivas. Também aparecem depois de batalhas mágicas cataclísmicas ou quando um artefato é destruído.
Gatilho 1: alguém gasta cargas de um item mágico.
Gatilho 2: alguém gasta um espaço de magia de 1º nível ou maior.
Gatilho 3: morre um dragão, uma fada ou um elemental de nível de desafio 5 ou maior.
Resultado 01 a 05: todos os itens mágicos da região perdem as propriedades mágicas por 1 hora. Artefatos não são afetados. Quando os itens recuperam a magia, a sintonização das criaturas com eles volta.
Resultado 06 a 10: a região vira uma zona de magia morta por 1 hora. Nesse tempo, a região inteira fica sob o efeito da magia Campo Antimagia.
Resultado 11 a 15: uma criatura ao acaso faz um teste de resistência de Destreza, CD 15. Se falha, fica presa em uma Esfera Resiliente de Otiluke por 1 minuto.
Resultado 16 a 20: uma criatura ao acaso que tenha gastado espaços de magia recupera um espaço gasto, de um nível ao acaso.
Resultado 21 a 25: labaredas de energia mágica varrem a região por 1 minuto. A cada rodada, na contagem de iniciativa 20 (perde todos os empates), uma criatura ao acaso sofre 2d4 de dano. O tipo sai em 1d6: 1, ácido. 2, frio. 3, fogo. 4, energia. 5, elétrico. 6, trovejante.
Resultado 26 a 30: um dos personagens da região faz um teste de resistência de Sabedoria, CD 15. Se falha, é transformado em um cão teleportador, como pela magia Metamorfose. O efeito dura 1 hora ou até ser dissipado.
Resultado 31 a 35: uma criatura ao acaso que tenha espaços de magia gasta um espaço, de um nível ao acaso, em uma chuva inofensiva de faíscas e sons.
Resultado 36 a 40: todo fogo da região congela em gelo, que emite uma luz azul igual à iluminação que o fogo dava. Além disso, a região irradia frio extremo, com as regras do Livro do Mestre, por 1 dia.
Resultado 41 a 45: uma criatura ao acaso que tenha espaços de magia vira um ponto de concentração da magia do ambiente por 1 hora. No fim de cada turno dela, as outras criaturas a até 3 metros fazem um teste de resistência de Destreza contra a CD de magia dela. Quem falha sofre 1d6 de dano de energia.
Resultado 46 a 50: a magia Esfera Flamejante (CD 15) surge sozinha em um espaço desocupado a até 1,5 metro do grupo. Na contagem de iniciativa 20 (perde todos os empates), a esfera se move 9 metros na direção da criatura mais próxima. Ela some depois de 1 minuto.
Resultado 51 a 55: as armas simples e marciais não mágicas da região estalam de poder. Por 1 hora, viram armas mágicas com +1 nas jogadas de ataque e de dano.
Resultado 56 a 60: uma energia rodopiante envolve uma criatura ao acaso por 24 horas. Nesse tempo, ela ganha resistência a dano de energia e o deslocamento dela cai 3 metros.
Resultado 61 a 65: cada personagem da região aprende de repente um pouco de magia. Ele aprende um truque de mago à escolha dele e o conhece por 1d8 dias.
Resultado 66 a 70: uma criatura ao acaso estala com faíscas de luz por 1 hora. Nesse tempo, ela emite magicamente luz plena em um raio de 3 metros e penumbra por mais 3 metros. Além disso, toda criatura que ela toca sofre 1d6 de dano de energia. Se o alvo não quer ser tocado, é preciso um ataque desarmado.
Resultado 71 a 75: um relâmpago se forma em uma linha de 1,5 metro de largura entre duas criaturas da região que estão a até 9 metros uma da outra e sem cobertura total entre elas. Cada criatura na linha, as duas incluídas, faz um teste de resistência de Destreza, CD 13. Sofre 4d6 de dano elétrico se falha, ou metade se passa.
Resultado 76 a 80: a magia Inverter a Gravidade (CD 18) entra em ação por 1 minuto, centrada no chão sob uma criatura ao acaso.
Resultado 81 a 85: na contagem de iniciativa 20 (perde todos os empates), duas criaturas ao acaso fazem, cada uma, um teste de resistência de Carisma, CD 15. Se qualquer uma falha, as duas se teletransportam magicamente e trocam de lugar. Se as duas passam, nada acontece.
Resultado 86 a 90: uma criatura ao acaso passa a desfazer magias por 1 hora. Sempre que alguém a até 6 metros dela conjura uma magia, o conjurador faz um teste de resistência, CD 15, com a habilidade de conjuração dele. Se falha, a magia se dissipa sem efeito, e o espaço de magia, a carga ou o uso de característica que a alimentou é perdido.
Resultado 91 a 95: pelas próximas 24 horas, na primeira vez que uma criatura da região escolhe outra criatura como alvo de uma magia, o conjurador faz um teste de resistência, CD 11, com a habilidade de conjuração dele. Se falha, a magia tem o próprio conjurador como alvo. Se passa, funciona normalmente. Depois disso, o efeito acaba.
Resultado 96 a 00: uma criatura ao acaso pode, de repente, conjurar a magia Desejo uma vez, dentro do próximo minuto. Role de novo se este efeito saiu nas últimas 24 horas.`,['Nome: o livro em português chama a região de "Magia Estragada". No original é Unraveling Magic, a magia que se desfaz.',"Resultado 46 a 50: o livro deixou em pés (30) o movimento da esfera. São 9 metros.",'Resultado 76 a 80: o livro traz "exceto CD 18". É a CD da magia.']),s(c,"Regiões sobrenaturais","Dar vida a qualquer coisa",155,`A ideia: as lendas estão cheias de forças da natureza e objetos comuns que ganham traços de gente para guiar ou confundir os heróis. Estátuas que cantam, animais que cochicham segredos, nuvens que dizem o que pensam.
Sem ficha: monstros como elementais, galeb duhr e entes são forças da natureza com vida, mas nem toda pedra falante ou riacho esperto precisa de ficha de monstro.
Na aventura: o grupo pode chegar a uma terra onde as plantas falam à vontade, ou a um reino fechado onde almas petrificadas pedem socorro.
Liberdade do mestre: não é preciso se prender às opções do Livro dos Monstros nem aos limites da magia Animar Objetos para dar vida ao cenário. Relíquias que murmuram no covil de uma bruxa, plantas espiãs em uma floresta feérica ou coros de pássaros no templo de um deus do céu deixam o lugar memorável.
Onde buscar referência: as magias Animar Objetos, Despertar, Falar com Animais, Falar com Plantas e parecidas mostram como dar vida a criaturas e objetos comuns.`,[]),s(c,"Fenômenos mágicos","Tempestade mística: vento esfolador",157,`O que são tempestades místicas: quando correntes de magia ficam presas entre ventos e nuvens, nasce uma tempestade mística. São quatro: vento esfolador, tempestade de chamas, tempestade necrótica e uivo de Thrym.
O vento esfolador: ventos de força sobrenatural, como os de Pandemônio ou de Minethys, a terceira camada de Carceri, podem gerar um. É uma tempestade de areia intensa, que carrega pedras grandes e outros detritos além da areia.
Dentro da tempestade: a área fica totalmente obscurecida. A criatura exposta sofre 1d4 de dano cortante no começo de cada turno dela.
Proteção: só cobertura ou abrigo de verdade protege contra a areia que esfola.
O que deixa: uma camada de areia ou detritos com 4d6 pés de altura. Cada pé equivale a 30 centímetros.
Perceber antes: um teste de Inteligência (Arcanismo ou Natureza) ou de Sabedoria (Sobrevivência), CD 15, deixa o personagem reconhecer o vento esfolador 1 minuto antes de ele chegar, a tempo de procurar abrigo.
Duração: normalmente 1d4 x 10 horas.`,['Nome e medida: o livro em português alterna entre "vento de areia" e "vento de esfolamento" e diz que ele deixa "1d8 metros" de areia. No original são 4d6 pés.']),s(c,"Fenômenos mágicos","Tempestade mística: tempestade de chamas",157,`O que é: nuvens de fuligem, cortadas por relâmpagos vermelhos e alaranjados, despejam um dilúvio de gotas de fogo.
Dano: a criatura apanhada pela chuva escaldante sofre 2d6 de dano de fogo no começo de cada turno dela.
Objetos: as gotas incendeiam todo objeto inflamável que ninguém está vestindo nem carregando. Fora isso, apagam-se na hora.
Sentidos: a fumaça, a fuligem, os estalos e o ronco baixo da tempestade impõem desvantagem em testes de Sabedoria (Percepção) e em jogadas de ataque à distância.
Duração: normalmente 2d4 minutos. As nuvens que a geram podem durar dias e criar várias tempestades de chamas.`,[]),s(c,"Fenômenos mágicos","Tempestade mística: tempestade necrótica",157,`O que é: uma tempestade carregada da essência da morte. As nuvens escuras formam caveiras maldosas e soltam relâmpagos brancos como osso.
Dano: toda criatura exposta que não é constructo nem morto-vivo faz um teste de resistência de Constituição, CD 13, no fim de cada minuto. Se falha, sofre 3d6 de dano necrótico.
Quem morre: a criatura que morre na tempestade se levanta como esqueleto ou zumbi, à escolha do mestre, 1d10 minutos depois.
Duração: 1d4 horas.
Rastro: as plantações ficam murchas e a água dos poços fica intragável por 1d4 dias depois que a tempestade passa.`,[]),s(c,"Fenômenos mágicos","Tempestade mística: uivo de Thrym",157,`O que é: uma nevasca de gelar os ossos, que empurra uma muralha de vento e neve como uma geleira viva.
Frio: a tempestade impõe frio extremo, com as regras do Livro do Mestre.
Visão e mira: com o vento uivante e as partículas densas de gelo branco-azulado, a área fica totalmente obscurecida. Jogadas de ataque à distância e testes de Sabedoria (Percepção) feitos lá dentro têm desvantagem.
Dano: a criatura exposta à tempestade no começo do turno dela sofre 2d6 de dano de frio e não recupera pontos de vida até passar pelo menos 1 hora em um ambiente aquecido.
Quem morre: a criatura que morre na tempestade congela por inteiro.
Imunes: criaturas imunes a dano de frio são imunes aos efeitos da tempestade e enxergam normalmente dentro dela.
Duração: normalmente 2d10 horas.`,[]),s(c,"Fenômenos mágicos","Ecos emocionais",157,`O que é: um lugar impregnado das emoções fortes de quem viveu, trabalhou, festejou ou sofreu ali. A área costuma estar ligada a uma emoção só, como alegria ou tristeza. Pode ser pequena como um cômodo ou grande como uma floresta.
Efeito: uma vez por dia, se uma criatura na área demonstra o menor sinal da emoção dominante, a terra tenta se agarrar a ela e fazê-la produzir mais desse sentimento. A criatura vira alvo da magia Sugestão (CD 16), que a leva a ficar na área e a fazer algo ligado à emoção. O efeito dura 24 horas.
Ousadia: aparece em campos de batalha e desfiladeiros com eco. Leva as criaturas a gritar verdades escondidas e a reviver as maiores vitórias.
Dúvida: aparece em penhascos e desertos. Faz as criaturas hesitarem e desconfiarem da própria capacidade de escalar ou de sair do aperto em que estão.
Medo: aparece em cavernas e ruínas. Enche as criaturas de pavor e as leva a dizer em voz alta os medos mais fundos.
Ódio: aparece em regiões vulcânicas. Faz as criaturas gritarem e destruírem coisas.
Inspiração: aparece perto de memoriais e maravilhas naturais. Leva as criaturas a criar obras de arte no lugar e a ficar obcecadas por elas.
Alegria: aparece em vales e campos floridos. Inspira as criaturas a dançar, descansar e cantar.
Amor: aparece em praias e pomares. Leva as criaturas a declarar o amor que sentem e a listar sem parar as coisas de que mais gostam.
Tristeza: aparece em ruínas e pântanos, principalmente perto de areia movediça. Toma as criaturas de soluços e confissões de arrependimento.`,[]),s(c,"Fenômenos mágicos","Fontes encantadas",157,`O que é: uma nascente de águas milagrosas, alimentada por magia escondida sob a terra ou abençoada por seres sobrenaturais. Quem a encontra pode se banhar ou beber e ganhar, por um tempo, um pouco da magia da água.
Guardiões: protetores de todo tipo, ou guardiões gananciosos, podem rondar a fonte, afastando estranhos ou cobrando um preço à altura pelo acesso.
Fontes contaminadas: muitas fontes trazem a bênção de deuses da natureza ou de fadas, mas algumas foram poluídas há muito tempo pelo icor de uma entidade maligna. Há quem procure esses lugares para purificá-los ou para tomar o poder imundo deles.
Como ativar: conforme a fonte, é preciso beber a água, só tocá-la ou banhar-se nela por 1 minuto.
Engarrafar: a água tirada da fonte perde a magia, a não ser que vá em um frasco preparado e abençoado por aquilo que encantou a fonte.
Efeito: o mestre escolhe ou rola 1d12.
Resultado 1: a criatura que toca ou bebe a água se sente abençoada e ganha os benefícios da magia Bênção por 1 hora.
Resultado 2: o banho cobre a criatura com uma plumagem brilhante de penas douradas. Enquanto não usa armadura, as penas dão a ela +1 na CA. Elas somem depois de 1d4 dias.
Resultado 3: a criatura que toca ou bebe a água sente uma vontade irresistível de cantar. Cada frase que ela diz nas próximas 24 horas sai com esplendor lírico, o que dá vantagem em todos os testes de Carisma.
Resultado 4: o banho dá à criatura os benefícios da magia Restauração Maior. Como efeito colateral, a pele, o cabelo e os olhos dela ficam dourados e brilhantes por 1d4 dias.
Resultado 5: o banho dá à criatura os benefícios da magia Patas de Aranha por 24 horas.
Resultado 6: na criatura que toca ou bebe a água cresce a cauda do animal favorito dela. A cauda não obedece à criatura. Ela se mexe sozinha ou reage às emoções. Some depois de 24 horas.
Resultado 7: toda criatura com Inteligência 6 ou maior que toca ou bebe a água ganha vantagem em testes de Sabedoria (Intuição) e pode conjurar a magia Detectar Pensamentos uma vez, sem componentes. O efeito acaba quando a magia é usada ou depois de 24 horas, o que vier primeiro.
Resultado 8: o banho faz 1d10 flores nascerem na cabeça da criatura. Elas têm um cheiro agradável e renovam o viço e o perfume todo dia. Somem depois de 7 dias.
Resultado 9: na criatura que toca ou bebe a água nascem 1d4 olhos. Eles deixam a criatura ver em todas as direções e dão vantagem em testes de Sabedoria (Percepção) que dependem da visão. Somem depois de 1d4 dias.
Resultado 10: o banho deixa a voz da criatura sinistra. Pelas próximas 24 horas, a voz dá vantagem em testes de Carisma (Intimidação) e desvantagem em testes de Carisma (Enganação) e de Carisma (Persuasão).
Resultado 11: na criatura que toca ou bebe a água nasce um par de orelhas de burro. Elas dão vantagem em testes de Sabedoria (Percepção) que dependem da audição. Somem depois de 1d4 dias.
Resultado 12: o banho faz nascer um terceiro olho na testa da criatura. Ele dá visão verdadeira com alcance de 18 metros. Some depois de 24 horas.`,[]),s(c,"Fenômenos mágicos","Cogumelos mágicos",158,`O que é: cogumelos podem ser mortais, deliciosos ou as duas coisas. Alguns têm propriedades mágicas, principalmente os que crescem em áreas banhadas de energia mística, como o Subterrâneo e o Feywild.
Quem conhece: criaturas proficientes em Medicina, Natureza ou Sobrevivência podem entender de fungos, inclusive dos mágicos, já que os efeitos benéficos salvam vidas ou dão poderes incomuns. Diante de uma variedade desconhecida, só um especialista consegue identificá-la e descobrir o que faz.
Efeito de comer: role 1d10.
Resultado 1: a pele da criatura fica de uma cor incomum. Role 1d4: 1, roxa com manchas amarelas. 2, laranja vivo com listras de tigre. 3, verde de perereca com rabiscos vermelhos. 4, rosa-choque com pintas amarelas. A mudança é permanente, a não ser que seja removida por Restauração Maior ou magia parecida.
Resultado 2: a criatura ganha o efeito de aumentar ou de reduzir da magia Aumentar/Reduzir, com 50% de chance para cada, por 1 hora.
Resultado 3: a criatura recupera 5d8+20 pontos de vida.
Resultado 4: com a voz, a criatura só consegue cacarejar e piar como uma galinha. Ela também passa a entender as galinhas e a falar com elas. A maldição dura 1 hora, a não ser que seja encerrada por Remover Maldição ou magia parecida.
Resultado 5: a criatura entende e fala todos os idiomas por 1d4 dias.
Resultado 6: a criatura ganha os benefícios da magia Telepatia pelas próximas 24 horas.
Resultado 7: a criatura ganha os benefícios da magia Falar com Plantas por 8 horas.
Resultado 8: a criatura conjura na hora a magia Parar o Tempo, sem componentes. A habilidade de conjuração é Constituição.
Resultado 9: a criatura conjura na hora a magia Detectar Pensamentos, sem componentes. A habilidade de conjuração é Constituição.
Resultado 10: névoas mágicas jorram dos olhos e dos ouvidos da criatura. Funcionam como a magia Névoa Obscurecente por 1 hora, centrada na criatura e andando com ela.`,[]),s(c,"Fenômenos mágicos","Colônias de mímicos",159,`O que é: mímicos imitam terreno e masmorra para caçar. Espécimes raros passam a entender melhor o mundo e a se comunicar com outras criaturas. Em casos raríssimos, grupos deles se juntam em colônia e cooperam para formar objetos maiores do que um mímico sozinho conseguiria: prédios, pontes, formações de cristal, penhascos, estátuas. Uma aldeia inteira que surge do nada pode ser feita de mímicos.
Comunicação: os membros da colônia desenvolvem telepatia e fala. A até 15 quilômetros da colônia, cada mímico se comunica por telepatia com criaturas a até 36 metros dele e fala Comum e Subcomum com fluência, ou outros dois idiomas à escolha do mestre.
Filhotes: a prole da colônia nasce com essas capacidades e pode usá-las mesmo longe dela, como mostra a ficha do mímico juvenil.
Diante de uma colônia: o objetivo principal dela é sobreviver. Ameaçada por uma força que não consegue vencer, aceita barganhar. Aventureiros que ela não derrota podem ser comprados com informação sobre criaturas ou lugares próximos, com tesouro escondido, tirado da "comida" anterior, ou até com um dos próprios filhotes.
Mímico juvenil, ficha: monstruosidade Miúda (metamorfo). Classe de Armadura 11. Pontos de vida 7 (2d4+2). Deslocamento 3 metros, escalada 3 metros.
Mímico juvenil, habilidades: Força 1 (-5), Destreza 12 (+1), Constituição 13 (+1), Inteligência 10 (+0), Sabedoria 13 (+1), Carisma 10 (+0).
Mímico juvenil, perícias e sentidos: Furtividade +3. Visão no escuro 18 metros. Percepção passiva 11.
Mímico juvenil, imunidades: dano ácido. Condição caído.
Mímico juvenil, idiomas: Comum, Subcomum e telepatia 36 metros.
Mímico juvenil, desafio: 0 (10 XP). Bônus de proficiência +2.
Aparência falsa (só na forma de objeto): parado, o mímico não se distingue de um objeto comum.
Patas de aranha: o mímico escala superfícies difíceis, até de cabeça para baixo no teto, sem precisar de teste de habilidade.
Ação, Mordida: ataque corpo a corpo com arma. +3 para acertar, alcance 1,5 metro, um alvo. Acerto: 1 de dano perfurante mais 2 (1d4) de dano ácido.
Ação, Mudar forma: o mímico se transforma em um objeto ou volta à forma amorfa verdadeira. As estatísticas são as mesmas em todas as formas. O equipamento que ele veste ou carrega não se transforma. Volta à forma verdadeira se morre.
Ações de covil: se a sobrevivência da colônia está em jogo e ela acha que pode vencer a luta, usa o poder somado. Na contagem de iniciativa 20 (perde todos os empates), a colônia faz uma ação de covil. Não pode repetir o mesmo efeito em duas rodadas seguidas.
Covil, agarrar: a colônia escolhe até três criaturas a até 90 metros dela. Cada alvo faz um teste de resistência de Força, CD 15. Se falha, pedaços do ambiente o agarram e o deslocamento dele vai a 0 até a contagem de iniciativa 20 da rodada seguinte. Se falha por 5 ou mais, fica impedido por esse tempo.
Covil, ajudar: a colônia faz a ação Ajudar em favor de uma criatura à escolha dela, a até 90 metros.
Covil, saliva cáustica: a colônia escolhe até três criaturas a até 90 metros dela. Orifícios se abrem nas superfícies do ambiente e cospem saliva cáustica. Cada alvo faz um teste de resistência de Destreza, CD 15. Se falha, sofre 13 (3d8) de dano ácido.
Covil, remodelar: a colônia escolhe um cubo de material inanimado e não mágico, com até 4,5 metros de lado, que esteja em contato físico com ela, e o remodela como quiser. A transformação dura 1 hora.
Dificuldade do encontro: ao calcular a dificuldade de um encontro com uma colônia hostil, conte a colônia como uma criatura a mais, de nível de desafio 2.`,['Nomes: o livro em português alterna entre "imitador", "mímico" e "mímica". No Livro dos Monstros a criatura é o mímico.',"Distância: o livro traz 16 quilômetros. No original são 10 milhas, que na conversão usada neste site dão 15 quilômetros."]),s(c,"Fenômenos mágicos","Frutas primordiais",160,`O que é: em lugares selvagens cheios do poder da natureza, em jardins cuidados com esmero por bruxos excêntricos e em bosques tocados pela providência divina, as plantas às vezes dão frutas que transbordam de magia primordial.
Como reconhecer: os sinais são claros. As cores são mais vivas ou mudam ao acaso. A casca cintila na luz ou brilha no escuro. A fruta solta murmúrios suaves ou dá uma sensação esquisita ao toque.
Produção: uma planta frutífera impregnada de magia pode dar 1d6 frutas primordiais por semana. A fruta continua potente por 1 semana. Depois perde a magia, mas ainda serve de alimento.
Comer: com uma ação, a criatura come uma fruta e ganha o efeito. A fruta pode ser espremida em suco ou cozida em um prato sem perder a magia.
Identificar: a magia Identificação, ou magia parecida, revela o efeito benéfico da fruta antes de ela ser comida. Não revela maldição nem efeito colateral.
Efeito: o mestre escolhe ou rola 1d8.
Resultado 1: a criatura recupera 3d8+4 pontos de vida, e a pele dela emite luz plena em um raio de 1,5 metro e penumbra por mais 1,5 metro, durante 1 hora.
Resultado 2: a criatura sente uma onda de poder. Por 1 hora, tem vantagem em jogadas de ataque que usam Força, em testes de Força e em testes de resistência de Força. Quando o efeito acaba, ela ganha 1 nível de exaustão.
Resultado 3: ondas de vitalidade tomam a criatura. O máximo de pontos de vida dela aumenta em 2d10 e ela ganha o mesmo número de pontos de vida. O aumento dura até ela terminar um descanso longo. Nessa hora, ela faz um teste de resistência de Carisma, CD 15. Se falha, é amaldiçoada com uma forma de licantropia sorteada, das descritas no Livro dos Monstros.
Resultado 4: a pele da criatura formiga de leve. Por 1 hora, ela ganha resistência a um tipo de dano, escolhido pelo mestre.
Resultado 5: visões eufóricas de luz brilhante passam pela mente da criatura. Ela ganha os benefícios da magia Proteção contra a Morte por 8 horas e faz um teste de resistência de Constituição, CD 13. Se falha, fica envenenada durante todo esse tempo.
Resultado 6: um zumbido fraco soa ao fundo de tudo o que a criatura ouve, por 1 hora. Nesse tempo, ela tem vantagem em testes de resistência contra magias.
Resultado 7: a criatura não precisa de comida, bebida nem sono por 1d4 dias. Nesse tempo, ela não pode ser posta para dormir por magia, e os sonhos invadem os pensamentos dela em vigília, o que impõe desvantagem nos testes de Sabedoria (Percepção).
Resultado 8: sussurros invadem a mente da criatura por 24 horas. Nesse tempo, ela se comunica por telepatia com qualquer criatura que veja a até 36 metros. Se a outra criatura entende pelo menos um idioma, pode responder por telepatia.`,["Resultado 1: o livro em português deixou o raio de luz em pés (5). É 1,5 metro."]),s(c,"Fenômenos mágicos","Estradas sobrenaturais",160,`O que é: correntes de magia cruzam o mundo sem serem vistas, como uma rede de artérias que liga terras distantes. As maiores são caminhos estáveis, conhecidos por nomes populares ou só como estradas sobrenaturais.
Como funciona: a estrada age como um portal planar que se estende de um lugar a outro, no mesmo mundo ou em planos diferentes. As criaturas vão de um portão de entrada a um portão de saída, ou no sentido contrário.
Velocidade: o caminho funciona como um túnel comprido. Quem viaja por ele avança 30 quilômetros no tempo em que normalmente percorreria 1,5 quilômetro.
O que se vê: durante a viagem, dá para ter vislumbres do mundo de fora, em imagens borradas ou distorcidas da paisagem e dos marcos mais chamativos. Criaturas e detalhes específicos não são visíveis de dentro da estrada.
Variações: algumas estradas servem de rota de comércio ou de ligação secreta entre terras distantes. Outras mudam de lugar em datas marcantes ou conforme fenômenos de fora, como um aniversário específico ou as fases da lua. Algumas exigem um item, um ritual ou um ato para abrir os portões.
Chave para entrar: o mestre escolhe ou rola 1d6.
Resultado 1: jogar um orbe de prata através de um arco antigo.
Resultado 2: derramar cerca de meio litro de sangue de humanoide.
Resultado 3: chamar três vezes o nome de uma arquifada específica.
Resultado 4: vestir os trajes de uma dinastia real extinta.
Resultado 5: sacrificar para sempre uma lembrança de alegria.
Resultado 6: ser descendente de um herói lendário.`,["Velocidade: o livro em português traz 33 quilômetros para cada 1,6. No original são 20 milhas para cada 1 milha, que na conversão usada neste site dão 30 para cada 1,5."]),s(c,"Perigos naturais","Avalanche",161,`Para que serve: estes perigos naturais ampliam os do Livro do Mestre.
Tamanho: uma avalanche típica, ou um deslizamento de pedras, tem 90 metros de largura, 45 metros de comprimento e 9 metros de espessura.
Fugir: quem está no caminho consegue evitá-la ou escapar se está perto da borda. Correr mais do que ela é quase impossível.
Iniciativa: quando a avalanche começa, todas as criaturas próximas rolam iniciativa. Duas vezes por rodada, nas contagens de iniciativa 10 e 0, a avalanche avança 90 metros, até não poder avançar mais.
Quem é pego: quando a avalanche se move, toda criatura no espaço dela é levada junto e fica caída. Ela faz um teste de resistência de Força, CD 15. Sofre 1d10 de dano contundente se falha, ou metade se passa.
Soterramento: quando a avalanche para, a neve e os detritos se assentam e enterram as criaturas. A criatura enterrada fica cega e impedida e tem cobertura total. Ganha 1 nível de exaustão a cada 5 minutos que passa enterrada.
Sair sozinho: com uma ação, a criatura tenta um teste de Força (Atletismo), CD 15. Se passa, rompe a superfície e deixa de estar cega e impedida. Quem falha três vezes nesse teste não pode mais tentar se desenterrar.
Resgate: uma criatura que não está impedida nem incapacitada pode gastar 1 minuto para soltar uma criatura enterrada. Solta, ela deixa de estar cega e impedida pela avalanche.`,[]),s(c,"Perigos naturais","Cair na água",161,`Regra: a criatura que cai na água ou em outro líquido pode usar a reação para fazer um teste de Força (Atletismo) ou de Destreza (Acrobacia), CD 15, e entrar na superfície de cabeça ou de pé.
Se passa: o dano da queda cai pela metade.`,[]),s(c,"Perigos naturais","Cair sobre uma criatura",161,`Quando vale: uma criatura cai no espaço de uma segunda criatura, e nenhuma das duas é Miúda.
Teste: a segunda criatura faz um teste de resistência de Destreza, CD 15. Se falha, é atingida pela que cai, e o dano da queda é dividido por igual entre as duas.
Caído: a criatura atingida também fica caída, a não ser que seja dois ou mais tamanhos maior que a criatura que caiu.`,[]),s(c,"Perigos naturais","Magias como perigos naturais",161,`A ideia: muitas magias imitam a fúria da natureza. O mestre pode usar os efeitos delas para representar perigos naturais variados.
Raio globular: Orbe Cromática.
Nevasca: Cone de Frio, Tempestade de Gelo ou Nevasca.
Terremoto: Terremoto.
Queda de detritos: Conjurar Rajada ou Conjurar Saraivada.
Enchente: Controlar a Água ou Tsunami.
Neblina: Névoa Obscurecente.
Bomba de lava: Bola de Fogo ou Criar Chamas.
Raio: Convocar Relâmpagos ou Relâmpago.
Meteoro: Bola de Fogo ou Chuva de Meteoros.
Miragem: Terreno Alucinógeno.
Fluxo piroclástico: Nuvem Incendiária.
Radiação: Malogro ou Círculo da Morte.
Fumaça: Névoa Obscurecente.
Fogo de santelmo: Fogo das Fadas.
Gás do pântano: Globos de Luz.
Maremoto: Tsunami.
Erupção tóxica: Espirro Ácido.
Gás tóxico: Névoa Mortal ou Névoa Fétida.
Trovão: Onda Trovejante.
Raio vulcânico: Tempestade da Vingança.
Redemoinho: Controlar a Água.
Incêndio florestal: Tempestade de Fogo ou Muralha de Fogo.
Vendaval: Lufada de Vento.`,['Tradução: o livro em português chama o raio globular de "bola de iluminação" e o redemoinho de "hidromassagem".']),s(A,"Regras gerais","Patronos de grupo: como funcionam",85,`O que é: um indivíduo ou uma organização que une o grupo de aventureiros como equipe, a serviço de um propósito maior. O patrono ajuda a dar o tom da campanha e influencia as relações entre os personagens, as histórias deles e os perigos que enfrentam.
Quando escolher: na criação dos personagens. Em vez de montar, ou além de montar, uma rede de relações entre os personagens, os jogadores escolhem um patrono junto com o mestre.
Personalizar: cada patrono descreve um tipo de organização, as vantagens de pertencer a ela e as missões que ela pede. O mestre adapta o patrono a uma organização do mundo da campanha. A guilda, por exemplo, pode ser os Harpistas ou os Zhentarim dos Reinos Esquecidos, ou uma liga de guardas de caravana criada pela mesa.
Ajudar o grupo: ter um patrono dá ao grupo um propósito comum e melhor coordenação. Cada membro do grupo pode conceder vantagem em um teste de habilidade, uma jogada de ataque ou um teste de resistência de outro membro.
Condições da ajuda: quem concede e quem recebe precisam conseguir se ver ou se ouvir, e nenhum dos dois pode estar incapacitado.
Limite da ajuda: depois de conceder essa vantagem, o personagem só pode fazer isso de novo ao terminar um descanso longo.
Vantagens: o patrono oferece vantagens em troca do serviço. Vão de arranjos comuns, como salário fixo e uso das instalações, a benefícios fora do comum, como audiências com gente poderosa ou isenção de certas leis.
Missões: de vez em quando o patrono oferece uma missão, que serve de ponto de partida para a aventura. Cabe ao grupo decidir como responder, e recusar uma missão também pode render boa história.
Patrono mais distante: mesmo sem dar missões diretas, o patrono pode motivar o grupo. Uma academia talvez não organize expedições, mas recompensa quem traz artefatos antigos. O grupo traça o próprio caminho e ganha posição e recompensa dentro da organização.
Sorteio do patrono, role 1d8: 1, academia. 2, aristocrata. 3, força militar. 4, guilda. 5, ordem religiosa. 6, ser antigo. 7, sindicato criminoso. 8, soberano.`,[]),s(A,"Patronos","Patrono: Academia",86,`O que é: o grupo trabalha para uma instituição de estudiosos e busca desvendar os segredos da existência. Uma academia reúne gente erudita, que divide o que sabe, faz pesquisa e passa o saber adiante, e manda os membros em expedições. O foco pode ser amplo ou único, artístico ou científico, mundano ou mágico.
Tipos: o mestre escolhe ou rola 1d6.
Tipo 1 (internato): alunos e professores vivem em clima de família, em um campus isolado.
Tipo 2 (enclave arcano): reunidos pelo estudo da magia de ponta, os moradores têm fome de segredos, reagentes e cobaias.
Tipo 3 (mosteiro secreto): segredos eternos são o centro da contemplação e do treino rigoroso do lugar.
Tipo 4 (instituto de elite): uma faculdade implacável de ciências ou artes, que só aceita a nata da sociedade e do talento.
Tipo 5 (cofre de segredos): uma conspiração que se esforça para guardar, ou para apagar, todo o conhecimento sobre uma verdade específica.
Tipo 6 (museu dos sonhos): comunicação mágica ou paisagens de sonho compartilhadas ligam uma rede de especialistas variados.
Vantagens: com este patrono, o grupo ganha o que vem a seguir.
Remuneração: a academia paga pelo trabalho feito em nome dela. Em média, 1 po por dia a cada membro do grupo, o bastante para um estilo de vida modesto. Como alternativa, paga uma recompensa de pelo menos 250 po por artefato ou descoberta relevante que o grupo traz das aventuras e doa à academia.
Documentação: cada membro tem uma identificação que mostra o vínculo com a academia e pesa em círculos acadêmicos ou artísticos. A academia também providencia documentos, cartas de apresentação e papéis de viagem quando o trabalho exige. Eles dão um status especial, como acesso a regiões proibidas ou posição neutra em áreas de conflito. Nem sempre ajuda: em uma terra muito saqueada por estrangeiros, os documentos podem marcar o grupo como saqueadores de luxo.
Pesquisa: o grupo pode pedir um favor para delegar a atividade de tempo livre de pesquisa a um colega, contato, bibliotecário ou assistente. O grupo paga as despesas da pesquisa, e o mestre decide se ela dá certo.
Recursos: a academia tem bibliotecas, museus, arquivos e instalações de treino, que o grupo pode usar. Com um favor do corpo docente, o grupo acessa recursos fechados ao público, como relíquias perigosas, itens mágicos, grimórios e equipamentos. Também pode consultar os professores da academia e especialistas de vários campos.
Treinamento: ao treinar como atividade de tempo livre, o personagem paga metade do custo normal, se a academia ensina a matéria. Idiomas, instrumentos musicais e outras ferramentas ficam a critério do mestre.
Perícia pelo treinamento: pelo mesmo método, o personagem pode ganhar proficiência em Arcanismo, História, Natureza ou Religião, como se estivesse aprendendo um idioma. Cada personagem só aprende uma dessas perícias assim.
Contatos: o mestre escolhe ou rola 1d6 para saber quem faz a ponte com o patrono.
Contato 1 (funcionário atormentado): um secretário desinteressado repassa por escrito as mensagens de um professor sênior ocupadíssimo ou indiferente.
Contato 2 (instrutor famoso): apesar da multidão de assistentes ambiciosos, um pesquisador célebre trata você como pupilo.
Contato 3 (relíquia enrugada): um bibliotecário velhíssimo, que muitos julgam morto, passa as tarefas do balcão de empréstimos, de onde nunca sai.
Contato 4 (visitante apaixonado): um estudioso visitante e sedutor recebe cada relatório e cada descoberta doada como presente pessoal.
Contato 5 (fragmento espectral): uma peça assombrada do acervo obriga você a terminar a pesquisa secreta dela.
Contato 6 (observador distante): um patrocinador misterioso incentiva a pesquisa de longe, para não alertar forças nefastas infiltradas na burocracia.
Seu papel: provavelmente você faz pesquisa acadêmica ou apoia quem faz, como aluno promissor ou professor novo. A carga de aulas é pequena e resolvida nos bastidores ou em atividades de tempo livre. Outra opção é servir à academia na segurança ou no financiamento.
Função, estudante: Acólito, Artesão de Guilda, Forasteiro, Nobre, Órfão, Sábio.
Função, zelador: Charlatão, Eremita, Forasteiro, Órfão, Soldado.
Função, professor: Acólito, Artista, Herói do Povo, Nobre, Sábio.
Função, pesquisador: Acólito, Artesão de Guilda, Charlatão, Eremita, Sábio.
Função, financiador: Charlatão, Criminoso, Marinheiro, Nobre, Órfão.
Função, palestrante especialista: qualquer antecedente.
Missões: o mestre escolhe ou rola 1d6.
Missão 1 (zoologia aberrante): expedições para documentar, capturar e explicar seres contrários à ordem natural.
Missão 2 (arcanodinâmica): investigar como a magia sustenta a existência, seguir os fluxos dela e achar meios de aproveitar os pontos de encontro.
Missão 3 (história proibida): revelar as verdades perdidas das eras mais sombrias, atrás da história de tempos escondidos de propósito ou tidos como tabu.
Missão 4 (criptogeografia): procurar a prova de uma terra escondida, ou de que o mundo não é como se supõe.
Missão 5 (antiquarismo restaurador): seguir pistas até artefatos saqueados e devolvê-los aos donos legítimos.
Missão 6 (divindade evolutiva): explorar o que nenhum mortal deveria saber: a origem do divino.`,[]),s(A,"Patronos","Patrono: Aristocrata",88,`O que é: o grupo serve a um membro da nobreza, movido por dinheiro, poder e política. O patrono usa o grupo para avançar os planos dele sem sujar as mãos, ou o manda aos palácios dos inimigos como enviado de paz. Em troca de lealdade e discrição, é um aliado cujo favor vale mais que ouro.
Tipos: o mestre escolhe ou rola 1d6.
Tipo 1 (senhor local): certo de que o poder e o prestígio estão logo ali, este pequeno senhor agarra toda chance de subir.
Tipo 2 (mestre mercador): reputação, riqueza e poder são a mesma coisa para o chefe de uma família com negócios no mundo todo.
Tipo 3 (príncipe nômade): nada o atrai mais que um tesouro. A caravana mercante dele segue o palanquim até onde a vista alcança.
Tipo 4 (jogo duplo): o chefe de uma família nobre se voltou contra a própria nação e se opõe em segredo ao soberano, por ganho pessoal ou por razões éticas.
Tipo 5 (empreendedor ambicioso): herdeiro único de uma fortuna enorme, busca aliados para um negócio novo em escala internacional, mundial ou planar.
Tipo 6 (futuro governante): um jovem nobre destinado a governar, mas por ora de caprichos volúveis e perigosos.
Vantagens: com este patrono, o grupo ganha o que vem a seguir.
Despesas: o patrono reembolsa as despesas extraordinárias do trabalho. O grupo presta contas e precisa explicar gastos fora do comum. Viagem de rotina, equipamento comum e serviços básicos não chamam atenção.
Imunidade: enquanto está nas boas graças do aristocrata, o grupo fica quase imune a processo pelas leis da esfera de influência dele. Cumprindo ordens dele, o grupo tem grande liberdade no modo de agir, e a lei não atrapalha. Cometer crimes graves, sobretudo os desnecessários ou sem relação com o trabalho, é o caminho certo para perder o favor.
Luxo: como prêmio por um trabalho bem feito, o patrono hospeda o grupo na casa dele ou em outro lugar luxuoso. A estadia costuma não passar de duas semanas por ano, com estilo de vida aristocrático sem custo. O grupo defende o lugar se for preciso, mas no geral tem tempo livre. Hóspede ruim, ou destruidor, raramente é chamado de novo.
Salário: 1 po por dia, o bastante para um estilo de vida modesto. O mestre pode aumentar ou diminuir conforme o aristocrata, o tipo de trabalho e o tempo de serviço.
Contatos: o mestre escolhe ou rola 1d6 para saber quem faz a ponte com o patrono.
Contato 1 (ligação plebeia): um criado que ambiciona um título serve de intermediário.
Contato 2 (profissional): um conselheiro sensato, ou o administrador dos negócios do patrono, orienta você a manter a salvo um patrão imprudente.
Contato 3 (pacificador da família): um aristocrata ingênuo, indicado pelo patrono, quer ajuda para manter a paz entre parentes rebeldes, o que não é prioridade do patrão.
Contato 4 (ligação íntima): um confidente plebeu ou amante do patrono orienta você a criar as circunstâncias que servem aos interesses da família.
Contato 5 (informante de fora): um nobre proscrito, favorecido pelo patrono, trabalha com você para defender os interesses da família, apesar do exílio.
Contato 6 (estranho de dentro): uma entidade misteriosa manipula a sorte de uma família nobre e, por meio do patrono, emprega você para guiar a família escolhida ao longo de séculos.
Seu papel: aristocratas buscam agentes para negócios e para interesses políticos, criminosos ou pessoais. Você pode servir só pelo salário, pelo acesso a ferramentas, informação e influência, ou por ser um parente menor, obrigado a obedecer aos chefes da família.
Função, conselheiro: Acólito, Charlatão, Eremita, Herói do Povo, Sábio.
Função, guarda-costas: Criminoso, Forasteiro, Herói do Povo, Nobre, Soldado.
Função, informante: Artista, Charlatão, Criminoso, Marinheiro, Órfão.
Função, empregado da casa: Artesão de Guilda, Artista, Marinheiro, Órfão, Soldado.
Função, mensageiro: Artista, Charlatão, Forasteiro, Marinheiro, Órfão.
Função, descendente da família: qualquer antecedente.
Missões: o mestre escolhe ou rola 1d6.
Missão 1 (união nobre): trabalhar com várias facções nobres para unir famílias que são rivais sem fim.
Missão 2 (avanço nos negócios): localizar e obter uma maravilha que o patrono acredita ser a chave da fortuna dele.
Missão 3 (sabotagem do rival): invadir os negócios ou as propriedades de uma família nobre inimiga e prejudicar os planos políticos ou profissionais dela.
Missão 4 (linhagem perdida): buscar a prova de um ramo perdido de uma família nobre, ou de que certas pessoas não têm sangue nobre.
Missão 5 (origem da nobreza): revelar o motivo secreto de certas pessoas terem sido elevadas à nobreza, e como logo cumprirão esse propósito.
Missão 6 (a nova nobreza): recriar o evento notável que deu às famílias nobres de hoje a posição que têm, para que surjam novos nobres.`,[]),s(A,"Patronos","Patrono: Força militar",90,`O que é: o grupo é uma equipe de soldados dentro de uma força maior, dedicada a missões de combate ou a outras tarefas perigosas. Pode ser um bando de mercenários, uma unidade de forças especiais ou um esquadrão de infantaria comum. A força pode ser rigidamente ordenada ou uma multidão sedenta de sangue.
Tipos: o mestre escolhe ou rola 1d6.
Tipo 1 (exército permanente): o guardião disciplinado e estruturado de uma província ou de uma nação. Níveis rígidos de comando garantem a coordenação entre os ramos.
Tipo 2 (companhia de mercenários): veteranos calejados de muitos conflitos, que servem a quem paga, e não por lealdade.
Tipo 3 (força expedicionária): longe de casa, luta atrás das linhas inimigas ou em terras selvagens. Precisa ser rápida, autossuficiente e diplomática ou decisiva para sobreviver.
Tipo 4 (horda): quase uma força da natureza, que compensa em ferocidade a falta de disciplina. Não tem cadeia de comando rígida. É uma pirâmide de exércitos menores, e cada comandante deve lealdade a líderes mais fortes, até o senhor da guerra.
Tipo 5 (conscritos planares): lutam por causas cósmicas em planos distantes ou contra uma invasão extraplanar no Plano Material. Há recrutados à força para a Guerra de Sangue, bucha de canhão escravizada por mercenários yugoloths e membros de uma hoste celestial que detém uma incursão diabólica.
Tipo 6 (guerreiros do céu): criaturas aladas, tropas com voo mágico ou tripulantes de aeronaves, como uma marinha do céu. Defesas comuns não servem contra ataque aéreo, o que faz deles uma nação temida ou mercenários caros e cobiçados.
Vantagens: com este patrono, o grupo ganha o que vem a seguir.
Arsenal: o grupo compra armas e armaduras não mágicas com 20% de desconto em instalações ligadas à força militar. Itens mágicos podem estar à venda, a critério do mestre, mas sem desconto.
Cadeia de comando: o grupo faz parte de uma hierarquia que dá as ordens. Se causa problemas dentro da própria nação, responde aos oficiais dele, e não às autoridades locais.
Acesso oficial: a posição na força dá acesso a lugares vedados a civis. Com permissão do comandante, o grupo entra em campos de treino perigosos e em instalações militares, como o quartel-general regional ou um arquivo de inteligência ultrassecreto. Também pode pedir ao comandante autoridade para agir em nome dele, ou acesso a especialistas e a líderes mais altos.
Ordens: as missões são cumpridas sob a direção de um comandante, que espera obediência total. Elas têm objetivos claros e precisos. Em casos raros, o grupo recebe tarefas abertas, com margem para interpretar as ordens.
Salário: cada membro ganha um soldo regular ou parte dos espólios. O valor varia com a organização e a patente, mas garante ao menos um estilo de vida modesto. O grupo recebe 1 pp por dia mais comida e alojamento em uma base militar, ou 1 po por dia, usando esse dinheiro para se hospedar e comer. Patente maior paga mais, e um oficial mantém estilo de vida confortável.
Contatos: o mestre escolhe ou rola 1d6 para saber quem faz a ponte com o patrono.
Contato 1 (veterano calejado): um oficial marcado pela batalha, que viu horrores em combate. Depende de algo para amortecer a dor das lembranças ou dos ferimentos, da prosa de um escritor favorito a um vício perturbador.
Contato 2 (capataz): um oficial raivoso, que grita cada ordem, repreende o menor erro e espera que você fracasse em toda missão. Pode ser amor duro ou pura brutalidade.
Contato 3 (oficial protetor): um oficial gentil, que hesita em pôr você em perigo e vive pedindo cuidado.
Contato 4 (soldado amargurado): guarda rancor fundo contra os inimigos da força e aproveita qualquer chance de feri-los, mesmo que isso ponha o grupo em risco terrível.
Contato 5 (comandante esperançoso): um oficial otimista, certo de que uma nova era de paz está chegando. Basta cumprir estas últimas missões e tudo enfim acaba.
Contato 6 (líder devoto): uma pessoa de fé profunda, que acredita que o sucesso ou o fracasso está nas mãos do divino e que vocês são instrumentos dessa vontade.
Seu papel: você pode ter entrado por muitos motivos, ou a força foi atrás de você. Quem tem habilidade especializada serve em missões de infiltração, operações místicas, diplomacia e estratégia. Feitos do passado ou a vontade da família podem ter empurrado você para a farda.
Função, combatente: Criminoso, Forasteiro, Herói do Povo, Marinheiro, Soldado.
Função, estrategista: Acólito, Forasteiro, Herói do Povo, Nobre, Sábio, Soldado.
Função, médico: Acólito, Eremita, Herói do Povo, Sábio, Soldado.
Função, batedor: Eremita, Forasteiro, Marinheiro, Órfão, Soldado.
Função, provocador: Acólito, Artista, Charlatão, Criminoso, Nobre.
Função, espião: qualquer antecedente.
Missões: o mestre escolhe ou rola 1d6.
Missão 1 (força de ataque): um ataque rápido, estratégico e devastador contra uma força inimiga.
Missão 2 (operações de defesa): manter a segurança de um lugar importante, como um centro de população civil, um depósito de suprimentos, uma ponte ou um porto estratégico.
Missão 3 (forças especiais): uma operação secreta atrás das linhas inimigas. Parece o trabalho de espião ou assassino, mas com alcance maior: sabotar equipamento ou atacar alvos de alto valor.
Missão 4 (reconhecimento): reunir informação sobre o número, a posição e o movimento das tropas inimigas, ou sobre depósitos e rotas de suprimento.
Missão 5 (buscar e destruir): caçar alvos específicos, perigosos e de alto valor, como desertores, suspeitos de serem forças especiais inimigas ou máquinas de guerra mágicas fora de controle.
Missão 6 (cerco): começar o cerco a uma fortaleza inimiga ou ajudar a romper o cerco a uma fortaleza aliada.`,[]),s(A,"Patronos","Patrono: Guilda",92,`O que é: o grupo está ligado a um consórcio poderoso de profissionais que trabalham juntos para benefício mútuo. Você pode ser membro antigo, herdeiro de uma família de artesãos ou mercadores, ou alguém tentando entrar por mérito. Ferreiros, joalheiros, alfaiates, alquimistas, escribas, mercadores e estalajadeiros podem se organizar assim. Há guildas sinistras, que negociam monstros, saber perigoso ou almas.
Tipos: o mestre escolhe ou rola 1d6.
Tipo 1 (guilda de artesãos): um conglomerado de artesãos junta recursos e influência para garantir a troca constante de ouro pelo trabalho deles.
Tipo 2 (consórcio mercante): não criam o que vendem. São especialistas em ligar o produto a quem o quer. Se não têm, acham.
Tipo 3 (associação de milagreiros): artesãos de inclinação mágica, que imbuem bens materiais de efeitos mágicos. Dizem que conseguem tirar a magia de itens encantados e que compram ou trocam os espólios de aventureiros.
Tipo 4 (cambistas): negociam todo tipo de moeda. São banqueiros, agentes de empréstimo e contatos preciosos para quem lida com grandes somas. Trocam moedas por gemas e acham comprador para relíquias e obras de arte recuperadas.
Tipo 5 (facção filosófica): gente de ideias parecidas, que segue ensinamentos específicos e espalha o que sabe por meio de serviços e treino.
Tipo 6 (mercadores de identidade): negociantes enigmáticos, que compram e vendem documentos, lembranças e adereços de vidas inteiras, para quem precisa de um recomeço definitivo.
Vantagens: com este patrono, o grupo ganha o que vem a seguir.
Contribuição: as vantagens exigem uma contribuição anual de 15 po à guilda. Ela substitui o custo de 5 po por mês do antecedente Artesão de Guilda e paga os serviços e as atividades da guilda.
Acomodações: o grupo pode se hospedar na sede da guilda. Os quartos equivalem aos de uma estalagem confortável, a preço modesto: 5 pp por dia.
Equipamento: o grupo pode requisitar ferramentas especializadas, laboratórios, bibliotecas e outros espaços e equipamentos de ofício, para uso dentro da sede. Em teste de habilidade feito com ferramentas de artesão usando o equipamento da guilda, o personagem soma o dobro do bônus de proficiência normal.
Recursos: o grupo usa os contatos da guilda para achar materiais exóticos de fabricação, componentes de magia ou itens mágicos, ou compradores para eles, na atividade de tempo livre correspondente. Dá para localizar ou vender mercadoria legal pelos recursos da guilda, e o preço pende 10% a favor do grupo.
Treinamento: a guilda mantém tutores experientes nos assuntos dela. Na atividade de tempo livre de treinamento, o treino leva metade do tempo se a matéria é especialidade da guilda. O mestre decide se há tutor disponível para o tema.
Contatos: o mestre escolhe ou rola 1d6 para saber quem faz a ponte com o patrono.
Contato 1 (o perfeccionista): um criador habilidoso e obsessivo, consumido pela busca da obra perfeita que definirá a vida dele. Perde a noção de certo e errado atrás dos melhores materiais e das melhores oportunidades.
Contato 2 (supervisor atento): um representante da guilda com interesse pessoal nas tarefas do grupo. Acompanha as façanhas e sabe das aventuras antes do relatório. Apesar de saber demais, parece sinceramente animado com o trabalho de vocês.
Contato 3 (benfeitor oculto): nunca fala diretamente. Manda recados por mensageiros ou cartas. Ninguém na guilda sabe quem é, ou quem sabe não conta. Ainda assim, a informação é boa e o pagamento chega em dia.
Contato 4 (mentor exigente): por melhor que seja o desempenho, nada basta para ele. Aponta toda falha e toda chance perdida. Pode ser só amargura, ou pode ver o potencial do grupo e querer levá-lo à grandeza.
Contato 5 (guia golem): a alma de um artesão morto há muito tempo, preservada em um corpo construído. É sábio e experiente, mas tem dificuldade com a passagem do tempo e com o estado atual do mundo.
Contato 6 (musa caída): um celestial caído, arrependido ou sedento de vingança, que dá inspiração e orientação divina ao grupo e à guilda. De algum modo, vocês dão a ele esperança de ascender de novo.
Seu papel: você pode ser um profissional da especialidade da guilda, alguém cuja sorte acompanha os interesses dela ou quem presta os serviços para os quais os membros não servem, como guarda, explorador, negociador ou espião.
Função, investigador: Acólito, Artesão de Guilda, Artista, Sábio.
Função, negociador: Artesão de Guilda, Artista, Charlatão, Marinheiro, Nobre.
Função, sabotador: Artesão de Guilda, Charlatão, Criminoso, Órfão, Soldado.
Função, guarda: Criminoso, Forasteiro, Herói do Povo, Marinheiro, Soldado.
Função, explorador: Acólito, Artesão de Guilda, Forasteiro, Herói do Povo, Marinheiro.
Função, especialista: qualquer antecedente.
Missões: o mestre escolhe ou rola 1d6.
Missão 1 (entregar mercadoria): levar um pedido a um cliente ou parceiro importante da guilda, dentro de um prazo crítico, não importa quem ou o que tente impedir.
Missão 2 (obter materiais): a guilda precisa de materiais raros e difíceis, para um projeto dela ou para um cliente. O grupo os tira de um lugar perigoso ou de um dono teimoso, antes que um rival chegue ao prêmio.
Missão 3 (eliminar um rival): um concorrente humilhou a guilda vezes demais. O grupo garante que ele nunca mais manche a reputação dela, pela desgraça permanente ou por métodos mais diretos.
Missão 4 (a obra de arte): uma obra requintada, feita pela guilda ou obtida por agentes para um cliente influente, sumiu. O grupo a localiza e a protege antes que o prazo acabe e a guilda seja punida.
Missão 5 (o colecionador): a guilda precisa criar ou obter algo maravilhoso para a coleção de um cliente rico e reservado. Membros que falharam antes desapareceram. O colecionador promete devolvê-los se receber o que quer. Se o grupo falha, vira parte da coleção.
Missão 6 (hora de pagar): o mestre da guilda chegou ao posto por um pacto com algo de outro mundo. A conta venceu e ele quer escapar. O grupo derrota o que vem cobrar a dívida ou acha outro pagamento aceitável.`,[]),s(A,"Patronos","Patrono: Ordem religiosa",94,`O que é: o grupo age a serviço de uma instituição religiosa. Não basta todos seguirem a mesma religião: a administração da fé, com recursos, metas e líderes próprios, patrocina e orienta as aventuras. O grupo pode ser de devotos em busca de uma causa, ou de cínicos que tiram proveito de uma congregação rica.
Tipos: o mestre escolhe ou rola 1d6.
Tipo 1 (caçadores de mortos-vivos): estudiosos e caçadores de monstros, que pesquisam os mortos inquietos, os seguem até o covil e os põem para descansar de vez.
Tipo 2 (estudiosos devotos): valorizam o saber e os textos sobre o deus deles. Reúnem livros sagrados raros e registram a vida de profetas que fazem milagres.
Tipo 3 (coletores de relíquias): monges arqueólogos, que querem encher o templo, parecido com um museu, de relíquias sagradas históricas.
Tipo 4 (missionários da caridade): creem que a religião fortalece a civilização. Viajam muito para ajudar os oprimidos e atrair novos fiéis pelo exemplo.
Tipo 5 (inquisidores militantes): uma hierarquia rígida e dogmática, que busca eliminar toda ameaça às crenças dela.
Tipo 6 (evangelistas da ruína): acreditam que o mundo está para acabar e que, se convencerem todos disso, evitam a desgraça.
Vantagens: com este patrono, o grupo ganha o que vem a seguir.
Serviço divino: em hora de necessidade, o grupo pode pedir ajuda mágica aos sacerdotes da fé. Um clérigo ou druida do mestre, da mesma fé e de nível alto o bastante, conjura qualquer magia de até 5º nível em favor do grupo, sem cobrar. O conjurador fornece os componentes materiais caros da magia, desde que o grupo demonstre a necessidade e esteja em dia com a fé.
Equipamento: cada membro do grupo tem um símbolo sagrado ou um foco druídico, mesmo que não precise dele para conjurar. Cada um também tem um livro com as orações, os ritos e as escrituras da fé.
Proficiência: cada membro do grupo ganha proficiência na perícia Religião, se ainda não tem.
Contatos: o mestre escolhe ou rola 1d6 para saber quem faz a ponte com o patrono.
Contato 1 (língua nas sombras): um porta-voz misterioso da ordem aconselha os próximos passos, mas teme ser descoberto por uma fé rival poderosa.
Contato 2 (criador inspirado): um artesão talentoso transmite a vontade do divino em canções proféticas ou obras de arte.
Contato 3 (texto misterioso): a tradução gradual de um texto sagrado secreto aponta a próxima etapa de um destino divino.
Contato 4 (inquisidor feroz): um hierarca severo manda você limpar a maldade de uma região, da ordem ou de dentro de você.
Contato 5 (curandeiro amado): um curandeiro famoso manda você para onde é mais necessário, mesmo que o motivo só fique claro na chegada.
Contato 6 (voz da divindade): mensagens sobrenaturais mandam você em missões divinas.
Seu papel: o dever principal é ampliar o alcance do deus da ordem. Isso vai de pregar e celebrar cultos a aplicar punições divinas e recuperar relíquias perdidas. O patrono confia no grupo pelas habilidades dele ou por capricho divino.
Função, conselheiro: Acólito, Eremita, Herói do Povo, Órfão, Sábio.
Função, defensor: Acólito, Criminoso, Forasteiro, Herói do Povo, Soldado.
Função, asceta: Acólito, Artista, Eremita, Sábio, Soldado.
Função, inquisidor: Acólito, Criminoso, Marinheiro, Nobre, Soldado.
Função, emissário: Acólito, Artista, Charlatão, Marinheiro, Nobre.
Função, escolhido: qualquer antecedente.
Missões: o mestre escolhe ou rola 1d6.
Missão 1 (saída segura): um grupo de fiéis entrou em território hostil à ordem. É preciso achá-los e escoltá-los até um lugar seguro.
Missão 2 (resgate de relíquia): procurar um símbolo perdido da ordem, descoberto em um lugar perigoso ou nas mãos de um inimigo.
Missão 3 (caçada ao culto): caçar uma célula de fanáticos perigosos para a ordem ou para os mortais em geral.
Missão 4 (peregrinação desesperada): proteger membros da ordem em uma peregrinação por terras perigosas.
Missão 5 (extirpar a heresia): procurar a fonte da blasfêmia que criou raiz dentro da ordem.
Missão 6 (impedir a profecia): uma ordem rival está perto de cumprir uma profecia de consequências mortais. O grupo trabalha para minar os planos dela.`,[]),s(A,"Patronos","Patrono: Ser antigo",96,`O que é: o grupo está preso aos desígnios de um ser antigo, de poder e influência enormes. Pode ser os olhos e ouvidos da criatura no mundo, ou os agentes diretos da vontade dela. Tenha escolhido o arranjo ou caído nele por engano, o grupo conta com os recursos estranhos do benfeitor enquanto serve ao propósito dele.
Tipos: o mestre escolhe ou rola 1d6.
Tipo 1 (dragão ancião): busca saber ou poder e quer mais riqueza para o tesouro. As ambições cresceram com os anos.
Tipo 2 (lich): um conjurador morto-vivo de poder imenso emprega o grupo. Os interesses dele são estranhamente variados e parecem benignos. Talvez não seja tão mau quanto dizem os aventureiros.
Tipo 3 (corruptor aprisionado): está preso a um lugar, na forma verdadeira ou como espírito possessor. Atrás de um círculo de sigilos que não se rompe, ou selado em uma estátua gigantesca, a influência dele dirige o grupo.
Tipo 4 (guardião celestial): um anjo ou outro celestial poderoso se interessa por uma região do Plano Material e cultiva uma rede de informantes e agentes mortais.
Tipo 5 (o sem-fim): alguém que viveu muitas vidas porque não consegue morrer, ao menos não para sempre. Seja qual for a morte, ele volta. Parece vivo e mortal, mas comanda os recursos acumulados de um imortal.
Tipo 6 (manifestação primordial): a existência dela desafia a compreensão mortal. Pode ser uma força da natureza que ganhou consciência e habita a paisagem, ou um intelecto alienígena que sussurra por intermediários, presságios e ídolos.
Vantagens: com este patrono, o grupo ganha o que vem a seguir.
Equipamento: a rede do patrono tem acesso a certos itens mágicos. O grupo pode comprar itens mágicos comuns com o contato dele. O mestre define o estoque ou pede ao grupo um teste de Inteligência (Investigação) para saber se a rede acha o item desejado.
CD do teste de equipamento: 10 em uma metrópole, 15 em uma cidade e 20 em uma aldeia. Se o teste falha, é preciso esperar 1d8 dias para procurar o mesmo item naquela comunidade.
Preço do item comum: o mestre define ou sorteia 2d4 x 10 po. Item consumível, como poção ou pergaminho, custa metade.
Pesquisa: a rede de contatos, o acervo de saberes ou o ensino direto do ser antigo ajudam a achar segredos. Se consegue falar com o patrono ou com os agentes dele, o grupo faz com vantagem os testes de habilidade para pesquisar assuntos ligados aos interesses e à influência do patrono.
Santuário: os agentes do patrono têm casas seguras e outros refúgios espalhados por uma região ampla. O grupo sabe achar esses enclaves e mantém neles um estilo de vida modesto sem custo. Em troca, defende o santuário ou guarda o segredo da existência dele.
Dádivas estranhas: o patrono concede ao grupo uma pequena medida de poder esotérico. No 5º nível e de novo no 13º, o personagem ganha uma dádiva sobrenatural, das descritas no capítulo de tesouro do Livro do Mestre. O mestre decide quais estão disponíveis.
Contatos: o mestre escolhe ou rola 1d6 para saber quem faz a ponte com o patrono.
Contato 1 (empregador): um membro respeitado da sociedade local faz a ponte com o patrono e dá a fachada de um emprego legítimo. Pode ser taverneiro, lojista, funcionário ou nobre.
Contato 2 (negociantes dos fundos): uma área reservada de um estabelecimento comum, que pede senha ou sinal para entrar. Lá o grupo fala com agentes sombrios do patrono.
Contato 3 (recado mágico): mensagens gravadas por magia aparecem em lugares estranhos. O grupo sabe conferir um ponto combinado, como a rachadura de um monólito antigo ou uma sepultura específica.
Contato 4 (visões): o patrono dispensa intermediários e fala em sonhos, presságios ou visões. Aparece na mente durante o sono e toma o sonho para dar instruções difíceis de ignorar.
Contato 5 (eco efêmero): o contato nunca aparece em carne e osso. Pode ser o fantasma de um morto, uma entidade fora do fluxo do tempo ou a ilusão de um ser que nunca sai do santuário do patrono.
Contato 6 (o porta-voz): a voz do ser antigo sussurra pelos lábios de uma pessoa comum. O patrono pode possuir o corpo de um estranho ou de um membro do grupo para conversar.
Seu papel: pense nos objetivos do patrono para saber quem ele recruta. Um lich busca conjuradores ambiciosos e guerreiros para a guarda. Um dragão valoriza agentes hábeis no trato social e gente que influencia quem decide. Veja como as suas capacidades servem ao ser antigo, ou como você caiu no serviço dele sem querer.
Função, devoto: Acólito, Eremita, Forasteiro, Nobre, Sábio.
Função, infiltrado: Charlatão, Criminoso, Eremita, Órfão, Soldado.
Função, porta-voz: Artista, Charlatão, Eremita, Herói do Povo, Sábio.
Função, aprendiz: Acólito, Artesão de Guilda, Artista, Herói do Povo, Sábio.
Função, guardião: Acólito, Eremita, Forasteiro, Herói do Povo, Soldado.
Função, descendente: qualquer antecedente.
Missões: o mestre escolhe ou rola 1d6.
Missão 1 (resgate): um agente sumiu enquanto reunia informação ou materiais. O grupo descobre o que houve e recupera o agente e o que ele achou.
Missão 2 (sabotagem): destruir uma parte da organização de um rival, matando um lacaio importante ou destruindo um objeto essencial.
Missão 3 (artifício): as habilidades especializadas do grupo são essenciais para montar os componentes de um ritual poderoso ou de um objeto mágico.
Missão 4 (traição): um lacaio de destaque de outra figura poderosa está pronto para trair o mestre, em benefício do patrono. O grupo o convence a mudar de lado ou o tira de um território agora hostil.
Missão 5 (eliminação): um agente respeitado do patrono, talvez aliado ou mentor do grupo, foi comprometido. Pode estar passando para um rival ou tentando tomar o poder do ser antigo. O grupo o captura para acabar com a ameaça.
Missão 6 (roubo astral): um rival poderoso guarda os segredos em um cofre mental no Plano Astral. Por isso não pode ser enganado nem coagido a revelá-los, e os pensamentos dele não podem ser lidos. O grupo acha o cofre e percorre as lembranças do rival atrás do que o patrono quer.`,['Tipo 3: o livro em português fala em "demônio vinculado". No original é um corruptor aprisionado.','CD do equipamento: o livro traz "cidade, vila e aldeia". Usei metrópole, cidade e aldeia, que é a escala de comunidades das outras regras desta consulta.']),s(A,"Patronos","Patrono: Sindicato criminoso",98,`O que é: uma rede de criminosos emprega o grupo. Você pode ser membro de pleno direito, novato em prova ou alguém que trabalha contra a vontade, por uma dívida. O sindicato vai da guilda de ladrões local a um consórcio corrupto de príncipes mercadores. Também pode ser uma organização clandestina de gente de bom coração, que luta contra um poder perverso.
Tipos: o mestre escolhe ou rola 1d6.
Tipo 1 (guilda de ladrões): uma reunião variada de ladrões, espiões, contrabandistas e outros patifes controla o crime em uma região da cidade.
Tipo 2 (sociedade de assassinos): a vida da rede é a morte. Os membros se aperfeiçoam como assassinos, envenenadores e especialistas em sumir com corpos, por lucro ou por uma causa maior.
Tipo 3 (traficante de armas mágicas): o sindicato domina o mercado de dispositivos mágicos mortais. Vende serviços e mercadorias e consegue poder mágico impressionante para quem paga o que ele pede.
Tipo 4 (frota pirata): uma aliança de capitães piratas sob um capitão ou almirante, com um código de honra rígido. Só se reúnem diante de uma ameaça de fora.
Tipo 5 (ladrões de corpos): formado, na maioria ou no todo, por criaturas que possuem ou imitam outras pessoas. Querem trocar gente influente de toda a sociedade por membros das fileiras deles.
Tipo 6 (ladrões de pensamento): criminosos paranormais, que invadem a mente dos alvos para roubar segredos e esconder a própria existência.
Vantagens: com este patrono, o grupo ganha o que vem a seguir.
Serviços: o sindicato não paga salário. Ele passa tarefas em nome de clientes ou da organização. Quando alguém contrata o sindicato para um serviço, o grupo recebe 85% do pagamento. Quando o objetivo é enriquecer o sindicato, como em um assalto, o grupo fica com 85% do que rouba. O mestre pode fazer o sindicato ficar com mais ou com menos que os 15% dele.
Contrabando: o grupo tem acesso aos negócios do sindicato com mercadoria proibida, como venenos e narcóticos. Não há desconto, mas sempre há onde comprar.
Receptadores: membros e associados do sindicato sabem escoar mercadoria roubada, e o grupo pode usar o serviço. Serve para mercadoria ilícita e também para itens caros, como obras de arte e itens mágicos. No caso de itens mágicos, o grupo delega ao receptador a atividade de tempo livre de achar comprador. Assim não corre risco de traição nem de outro contratempo, mas o sindicato fica com 20% do preço de venda.
Casas seguras: o sindicato mantém esconderijos em uma região ampla. O grupo sabe achá-los e mantém em um deles um estilo de vida pobre sem custo. Revelar uma casa segura, de propósito ou por acidente, faz o grupo perder o favor do sindicato e pode custar o direito de usá-la.
Negócios do sindicato: o sindicato é dono de vários comércios, quase sempre fachadas para lavar dinheiro. Comprando em um deles, o grupo tem 5% de desconto. O mestre decide que bens e serviços há.
Contatos: o mestre escolhe ou rola 1d6 para saber quem faz a ponte com o patrono.
Contato 1 (mentor pessoal): um membro antigo do sindicato acolheu você quando era jovem e virou uma figura de pai ou mãe.
Contato 2 (órfão esperto): alguém que não chama atenção, talvez um mendigo ou um trabalhador braçal, conhece todas as pessoas certas e divide os contatos com você.
Contato 3 (ex-agente da lei): o contato foi, ou talvez ainda seja, da guarda local. Entende bem como a lei funciona na região e é bastante paranoico por isso.
Contato 4 (bon vivant): o chefe de um antro de jogo, narcóticos ou outros prazeres ajuda quando não está distraído com a própria devassidão.
Contato 5 (traidor): você sabe que o contato já traiu você, mas ele tem influência e trunfos demais para você enfrentá-lo. Por enquanto.
Contato 6 (realeza do crime): quase ninguém sabe, mas o contato é da nobreza ou da realeza local. Por que mantém relações com o sindicato é um mistério inquietante.
Seu papel: patife antigo ou novato ambicioso, você busca riqueza, fama e influência no sindicato, que vive de lucro e emprega todo tipo de talento. Rapidez e novidade valem para explorar oportunidades novas e para escapar da lei.
Função, assaltante: Criminoso, Forasteiro, Herói do Povo, Nobre, Órfão.
Função, músculo: Artista, Criminoso, Forasteiro, Marinheiro, Soldado.
Função, vigarista: Artista, Charlatão, Criminoso, Nobre, Órfão.
Função, faxineiro: Acólito, Artesão de Guilda, Charlatão, Nobre, Soldado.
Função, mentor: Acólito, Criminoso, Herói do Povo, Nobre, Sábio.
Função, infiltrado: qualquer antecedente.
Missões: o mestre escolhe ou rola 1d6.
Missão 1 (aquisição e recuperação): obter bens para o sindicato: roubar documentos importantes ou limpar lugares para servir de esconderijo.
Missão 2 (assaltos): planejar e executar roubos elaborados, que pedem as habilidades de toda a equipe.
Missão 3 (guerra de gangues): garantir que nenhum outro sindicato ganhe terreno no território de vocês.
Missão 4 (disciplina e execução): manter na linha os membros corruptos, teimosos e gananciosos do sindicato, conforme as metas e as regras da organização.
Missão 5 (assassinato): eliminar gente importante, do tipo que tem vários guarda-costas e segurança elaborada para contornar.
Missão 6 (derrubar os poderosos): o sindicato é criminoso e os métodos são ilegais, mas os fins são justos. O grupo ajuda quem não tem poder contra a exploração dos poderosos.`,['Receptadores: o livro em português traduz como "cercas" (fences).','Funções: na linha do vigarista, o livro lista um antecedente "Novato", que não existe. Deixei de fora.']),s(A,"Patronos","Patrono: Soberano",100,`O que é: o grupo serve a um soberano, uma figura nacional ou parecida, e trabalha pelas metas dele, como diplomata ou executor, espião ou resolvedor de problemas, portador de ajuda ou de justiça. O soberano vai do chefe de um governo ao líder de uma instituição privada poderosa. A escala também varia: espiões em intriga internacional ou braço direito do prefeito de uma cidade em apuros.
Tipos: o mestre escolhe ou rola 1d6.
Tipo 1 (ancião da aldeia): o líder idoso de uma comunidade, que oferece direção cívica e moral.
Tipo 2 (jovem nobre): um nobre ambicioso, ansioso para reformar a sociedade conforme uma visão pessoal.
Tipo 3 (governador náufrago): um líder desesperado luta para manter o povo vivo em um ermo que ninguém ali está preparado para suportar.
Tipo 4 (governante retornado): o líder reverenciado de uma tribo voltou dos mortos e quer ressuscitar as glórias do passado.
Tipo 5 (poder oculto): uma figura misteriosa manipula o líder fantoche da nação e dita os planos de verdade do governo.
Tipo 6 (regente verdadeiro): o herdeiro legítimo do trono luta para retomar o poder de um impostor perfeito.
Vantagens: com este patrono, o grupo ganha o que vem a seguir.
Acesso de elite: a serviço do soberano, o grupo tem acesso aos escalões mais altos da sociedade. Com permissão do patrono, entra nos corredores do poder, de capitais e quartéis a propriedades nobres e arquivos de segredos de Estado. Também pode pedir vantagens da posição do soberano, como convite para recepções diplomáticas ou o uso da guarda real.
Despesas: o patrono reembolsa as despesas extraordinárias do trabalho. O grupo presta contas e precisa explicar gastos fora do comum. Viagem de rotina, equipamento comum e serviços básicos não chamam atenção.
Imunidade: enquanto está nas boas graças do soberano, o grupo fica quase imune a processo pelas leis da esfera de influência dele. Cumprindo ordens dele, tem grande liberdade no modo de agir, e a lei não atrapalha. Cometer crimes graves, sobretudo os desnecessários ou sem relação com o trabalho, é o caminho certo para perder o favor.
Salário: 1 po por dia, o bastante para um estilo de vida modesto. O mestre pode aumentar ou diminuir conforme o soberano, o tipo de trabalho e o tempo de serviço.
Contatos: o mestre escolhe ou rola 1d6 para saber quem faz a ponte com o patrono.
Contato 1 (confidente íntimo): o amigo ou amante do soberano quer ajudar o companheiro de todas as formas.
Contato 2 (mestre espião): um agente de inteligência cuida do trabalho sujo da nação, para o soberano ficar de mãos limpas.
Contato 3 (administrador): um burocrata severo, que discorda de muitas políticas do soberano, mas leva a sério o serviço leal.
Contato 4 (assistente executivo): um mordomo exigente, ou outro servo da casa real, com responsabilidades muito maiores que o título.
Contato 5 (enviado): um embaixador meio aposentado e amante do sossego, que fala por sugestões e insinuações.
Contato 6 (conselho espectral): um conselho fantasmagórico dos regentes anteriores do país aparece para evitar desastres.
Seu papel: você serve por orgulho nacional, por tradição ou por razões práticas. As necessidades de um líder põem você no meio de intriga política, manobra de corte e ameaça de inimigos da nação. Você e o soberano decidem se o trabalho é público ou ultrassecreto e, nesse caso, o que acontece se ele for exposto. O contato pode ser o próprio soberano, em audiência ou reunião secreta.
Função, conselheiro: Acólito, Herói do Povo, Nobre, Sábio, Soldado.
Função, embaixador: Artesão de Guilda, Charlatão, Herói do Povo, Marinheiro, Nobre.
Função, agente secreto: Artista, Charlatão, Criminoso, Órfão, Soldado.
Função, campeão: Criminoso, Forasteiro, Nobre, Órfão, Soldado.
Função, bobo da corte: Artista, Charlatão, Criminoso, Forasteiro, Órfão.
Função, confidente: qualquer antecedente.
Missões: o mestre escolhe ou rola 1d6.
Missão 1 (espionagem internacional): roubar informação, símbolos nacionais ou superarmas de uma potência inimiga.
Missão 2 (minar um rival): enfraquecer ou tirar de cena um rival do governo do regente, como um general, um arquidruida ou um nobre com pretensão ao trono.
Missão 3 (expurgar a corrupção): ajudar o soberano a reformar o governo e arrancar os vícios da instituição.
Missão 4 (abafar o escândalo): o soberano foi pego em um caso embaraçoso. O grupo faz o caso sumir.
Missão 5 (testar o herdeiro): preparar o herdeiro do soberano para o desafio de assumir o trono.
Missão 6 (diplomacia desesperada): buscar a paz com uma força ou entidade capaz de destruir a nação.`,[]),s(A,"Regras gerais","Ser o próprio patrono",102,`A ideia: para alguns jogadores, dirigir um sindicato do crime, uma companhia de mercenários ou um coletivo de estudiosos é mais empolgante do que trabalhar para alguém. Fundar a própria organização dá mais autonomia, talvez ao custo de apoio e de trabalho garantido.
Vantagens viram despesas: quando o grupo é o chefe, as vantagens de pertencer a uma organização passam a ser gastos dele. Quem dirige a própria companhia de mercenários precisa abastecer o próprio arsenal. A organização gera receita, mas ela é gasta para manter tudo funcionando.
Regra: use a atividade de tempo livre Conduzindo um negócio, do Livro do Mestre, para representar a atividade contínua da organização. Mais de um personagem pode participar ao mesmo tempo.
Rolagem: some os dias gastos por todos os personagens para definir o desempenho do negócio, respeitando o máximo de 30.
Lucro: se o negócio dá lucro, multiplique o lucro por 4 + o número de personagens que participaram da atividade.
Contato próprio: vale adotar um personagem do mestre como contato dentro da organização do grupo. Um secretário, mordomo ou aprendiz cuida da papelada enquanto o grupo está em missão e passa informações que podem levar à próxima aventura.`,[])],sa=o=>String(o).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Ia=ga.map(o=>({p:o,nome:sa(o.nome),texto:sa([o.nome,o.cat,o.sub,o.texto].join(" "))})),Ga=o=>[...new Set(ga.filter(r=>r.cat===o&&r.sub).map(r=>r.sub))];function Va({texto:o,rotulo:r}){return d.jsx("ul",{className:"rg-linhas",children:o.split(`
`).map((i,n)=>{const t=i.match(/^([^:.]{2,48}):\s(.+)$/);return d.jsx("li",{children:t?d.jsxs(d.Fragment,{children:[d.jsxs("strong",{children:[t[1],":"]})," ",d.jsx(ha,{texto:t[2],rotulo:r})]}):d.jsx(ha,{texto:i,rotulo:r})},n)})})}function La({p:o}){return d.jsxs("details",{className:"cs-magia pd-poder",children:[d.jsxs("summary",{children:[d.jsx("span",{className:"cs-nome",children:o.nome}),d.jsx("span",{className:"cs-meta",children:o.sub?o.sub.toLowerCase():"regra"}),d.jsx(Na,{fonte:o.fonte})]}),d.jsx(Va,{texto:o.texto,rotulo:o.nome}),o.errata.length>0&&d.jsxs("div",{className:"cl-errata",children:[d.jsx("b",{children:"Diferença na edição em português"}),o.errata.map(r=>d.jsx("p",{children:r},r))]}),d.jsxs("p",{className:"cs-pagina",children:[o.livro,", p. ",o.pagina]})]})}function Ha(){const[o,r]=I.useState(""),[i,n]=I.useState(""),[t,q]=I.useState(""),[D,L]=I.useState("");I.useEffect(()=>{document.title="Regras do mestre · D&D 5e | Grimório de Fichas"},[]);const va=I.useMemo(()=>t?Ga(t):[],[t]),ia=I.useMemo(()=>{const g=sa(o).split(/\s+/).filter(Boolean),za=Ia.filter(z=>(!i||z.p.fonte===i)&&(!t||z.p.cat===t)&&(!D||z.p.sub===D)&&g.every(Z=>z.texto.includes(Z))),da=sa(o).trim(),fa=z=>da?z.nome===da?0:z.nome.startsWith(da)?1:g.every(Z=>z.nome.includes(Z))?2:3:0;return za.sort((z,Z)=>fa(z)-fa(Z)).map(z=>z.p)},[o,i,t,D]);return d.jsxs("main",{className:"pagina consulta tema-dnd5e",id:"conteudo",children:[d.jsxs("div",{className:"pg-cabeca",children:[d.jsx("p",{className:"selo",children:"D&D 5ª edição · consulta"}),d.jsx(ja,{tag:"h1",children:"Regras do mestre"}),d.jsx("p",{children:"O que o mestre consulta atrás do escudo, escrito de forma direta: tesouro, com as tabelas de gemas, objetos de arte e pilhas de tesouro por nível de desafio, as nove tabelas de itens mágicos aleatórios, as armadilhas, as doenças, os venenos, a loucura, as propriedades, o tempo livre e a criação e venda de itens mágicos. Toque em um dado para rolar."})]}),d.jsxs("div",{className:"cs-barra",children:[d.jsx("input",{type:"search",className:"cs-busca",value:o,onChange:g=>r(g.target.value),placeholder:"Buscar regra, tabela ou termo","aria-label":"Buscar regra, tabela ou termo"}),d.jsx(xa,{valor:i,mudar:n}),d.jsxs("label",{className:"pd-deus",children:[d.jsx("span",{children:"Categoria"}),d.jsxs("select",{"aria-label":"Filtrar pela categoria da regra do mestre",value:t,onChange:g=>{q(g.target.value),L("")},children:[d.jsx("option",{value:"",children:"Todas"}),Y.map(g=>d.jsx("option",{value:g,children:g},g))]})]}),va.length>1&&d.jsxs("div",{className:"cs-filtros",role:"group","aria-label":"Assunto",children:[d.jsx("button",{type:"button",className:"cs-filtro"+(D?"":" is-ativo"),"aria-pressed":!D,onClick:()=>L(""),children:"Todos"}),va.map(g=>d.jsx("button",{type:"button",className:"cs-filtro"+(D===g?" is-ativo":""),"aria-pressed":D===g,onClick:()=>L(g),children:g},g))]}),d.jsxs("p",{className:"cs-conta",role:"status",children:[ia.length," de ",ga.length," regras"]}),d.jsx("p",{className:"cs-onde",children:"Aqui ficam as regras de mesa do Livro do Mestre: tesouro, itens mágicos aleatórios, armadilhas, doenças, venenos, loucura, propriedades, tempo livre, criação e venda de itens mágicos, objetos, perseguições, armas de cerco, combate do mestre e opções de combate. Dos complementos, já entraram do Guia de Xanathar as regras opcionais, as regras de conjuração, as 26 ferramentas, a construção de encontros com as tabelas por nível, as armadilhas simples e complexas e o tempo livre revisitado, com os adversários e quinze atividades. Os itens comuns do Xanathar ficam na consulta Itens mágicos. Do Caldeirão de Tudo da Tasha, já entraram a sessão zero, os ajudantes, com as três classes, a negociação com monstros e os perigos do ambiente: as sete regiões sobrenaturais, cada uma com a tabela de 1d100, os fenômenos mágicos e os perigos naturais. Os oito patronos de grupo da Tasha também estão aqui, com vantagens, contatos, funções e missões."})]}),d.jsxs("div",{className:"cs-lista",children:[ia.length===0&&d.jsx("p",{className:"hub-vazio",children:"Nenhuma regra com esses termos."}),d.jsx(Aa,{itens:ia,cada:g=>d.jsx(La,{p:g},g.id)})]})]})}export{Ha as default};
