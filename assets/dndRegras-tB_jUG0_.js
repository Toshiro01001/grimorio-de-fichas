const S=o=>o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,""),V="Livro do Jogador",O=(o,t,v,h,z,D=[])=>({id:S(o+" "+v),cat:o,sub:t,nome:v,livro:"Caldeirão de Tudo da Tasha",fonte:"complemento",pagina:h,texto:z,errata:D}),a=(o,t,v,h,z,D=[])=>({id:S(o+" "+v),cat:o,sub:t,nome:v,livro:V,fonte:"principal",pagina:h,texto:z,errata:D}),j="Fundamentos",g="Testes de habilidade",m="As seis habilidades",E="Perícias",M="Testes de resistência",x=[j,g,m,E,M],f="Tempo e movimento",b="Viagem",u="O ambiente",C="Interação social",P="Descanso",q="Entre aventuras";x.push(f,b,u,C,P,q);const c="Combate: ordem e turno",l="Combate: movimento e posição",d="Combate: ações",i="Combate: ataques",n="Combate: dano e cura",A="Combate: montado e submerso";x.push(c,l,d,i,n,A);const s="Condições",e="Conjuração";x.push(s,e);const p="Multiclasse";x.push(p);const F=[[2],[3],[4,2],[4,3],[4,3,2],[4,3,3],[4,3,3,1],[4,3,3,2],[4,3,3,3,1],[4,3,3,3,2],[4,3,3,3,2,1],[4,3,3,3,2,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1,1],[4,3,3,3,3,1,1,1,1],[4,3,3,3,3,2,1,1,1],[4,3,3,3,3,2,2,1,1]],N=[0,300,900,2700,6500,14e3,23e3,34e3,48e3,64e3,85e3,1e5,12e4,14e4,165e3,195e3,225e3,265e3,305e3,355e3],T=o=>2+Math.floor((Math.max(1,Math.min(20,o))-1)/4),I=o=>Math.floor((o-10)/2),r=(o,t,v,h,z=[])=>a(E,o,t,v,"Habilidade: "+o+". O teste é escrito como "+o+" ("+t+`).
Com proficiência: some o bônus de proficiência ao teste. Sem proficiência, o teste é de `+o+` puro.
`+h,z),Q=[a(j,"","As seis habilidades",173,`Força: mede o poder físico.
Destreza: mede a agilidade.
Constituição: mede a resistência.
Inteligência: mede o raciocínio e a memória.
Sabedoria: mede a percepção e a intuição.
Carisma: mede a força da personalidade.
As três jogadas principais: teste de habilidade, teste de resistência e jogada de ataque. As três dependem dos seis valores de habilidade.
A regra básica: jogue um d20, some o modificador da habilidade e compare o total com um número alvo.`),a(j,"","Valores e modificadores de habilidade",173,`O valor: cada habilidade tem um valor, que mede a capacidade inata, o treino e a competência da criatura naquela habilidade.
Referências: 10 ou 11 é a média de um humano comum. 18 é o máximo que uma pessoa normalmente alcança. Aventureiros chegam a 20. Monstros e seres divinos chegam a 30.
O modificador: vai de −5 (valor 1) a +10 (valor 30). É ele que entra em quase toda jogada de ataque, teste de habilidade e teste de resistência, por isso aparece mais no jogo do que o próprio valor.
A conta: subtraia 10 do valor e divida o resultado por 2, arredondando para baixo.
Valor 1: −5
Valor 2 ou 3: −4
Valor 4 ou 5: −3
Valor 6 ou 7: −2
Valor 8 ou 9: −1
Valor 10 ou 11: +0
Valor 12 ou 13: +1
Valor 14 ou 15: +2
Valor 16 ou 17: +3
Valor 18 ou 19: +4
Valor 20 ou 21: +5
Valor 22 ou 23: +6
Valor 24 ou 25: +7
Valor 26 ou 27: +8
Valor 28 ou 29: +9
Valor 30: +10`),a(j,"","Vantagem e desvantagem",173,`Como funciona: quando uma habilidade especial ou uma magia dá vantagem ou desvantagem em um teste de habilidade, teste de resistência ou jogada de ataque, você joga um segundo d20. Com vantagem, vale o maior dos dois resultados. Com desvantagem, vale o menor.
Exemplo: com os resultados 17 e 5, a desvantagem fica com o 5 e a vantagem fica com o 17.
Não acumula: várias fontes de vantagem, ou várias de desvantagem, ainda dão um único d20 a mais.
As duas juntas se anulam: se a mesma jogada tem vantagem e desvantagem, ela não tem nenhuma das duas, e você joga um só d20. Isso vale mesmo quando há várias fontes de um lado e uma única do outro.
Rejogar um dado: se você tem vantagem ou desvantagem e algo permite rejogar o d20, como o traço Sortudo do halfling, só um dos dois dados é rejogado, e você escolhe qual. Um halfling com vantagem que tira 1 e 13 pode usar Sortudo para rejogar o 1.
De onde vem: de habilidades especiais, ações e magias. A Inspiração também dá vantagem. E o mestre pode decidir que as circunstâncias ajudam ou atrapalham a jogada e dar vantagem ou impor desvantagem.`),a(j,"","Bônus de proficiência",173,`O que é: um bônus definido pelo nível do personagem, usado em testes de habilidade, testes de resistência e jogadas de ataque. Monstros também têm, já embutido no bloco de estatísticas.
Níveis 1 a 4: +2
Níveis 5 a 8: +3
Níveis 9 a 12: +4
Níveis 13 a 16: +5
Níveis 17 a 20: +6
Uma vez só: o bônus nunca entra mais de uma vez na mesma jogada ou no mesmo número. Se duas regras mandam somar o bônus ao mesmo teste de resistência de Sabedoria, você soma uma vez.
Dobrado ou pela metade: às vezes o bônus é multiplicado ou dividido antes de ser somado, como na Especialização do ladino, que dobra o bônus em certos testes. Mesmo que mais de uma regra mande fazer isso, você soma o bônus uma vez e multiplica ou divide uma vez.
Sem proficiência, nada a dobrar: se um efeito deixa multiplicar o bônus em um teste que não recebe o bônus, você não soma nada, porque o bônus ali vale 0. Quem não tem proficiência em História não ganha nada de um efeito que dobra o bônus em testes de Inteligência (História).
Ataques e resistências: em geral, o bônus não é multiplicado em jogadas de ataque nem em testes de resistência. Se algum efeito permitir, valem as mesmas regras.`),a(g,"","Testes de habilidade",174,`Quando acontece: o mestre pede um teste de habilidade quando um personagem ou monstro tenta uma ação que não é um ataque e que pode falhar. Se o resultado é incerto, os dados decidem.
O que o mestre define: qual das seis habilidades vale para a tarefa e qual a dificuldade, a Classe de Dificuldade (CD). Quanto mais difícil, maior a CD.
Como jogar: jogue um d20 e some o modificador da habilidade. Aplique os bônus e as penalidades e compare o total com a CD.
Sucesso: o total é igual ou maior que a CD, e a criatura supera o desafio.
Fracasso: o total é menor que a CD. A criatura não avança rumo ao objetivo, ou avança, mas com um revés definido pelo mestre.`),a(g,"","Classes de Dificuldade típicas",174,`Muito fácil: CD 5
Fácil: CD 10
Moderada: CD 15
Difícil: CD 20
Muito difícil: CD 25
Quase impossível: CD 30`),a(g,"","Testes resistidos",174,`Quando acontece: quando o esforço de uma criatura se opõe diretamente ao de outra. As duas tentam a mesma coisa e só uma pode conseguir, como pegar um anel mágico caído no chão. Ou uma tenta impedir a outra, como o monstro que força uma porta que o aventureiro segura fechada.
Como jogar: cada lado faz o teste de habilidade adequado ao que está tentando, com todos os bônus e penalidades. Em vez de comparar com uma CD, os dois totais são comparados entre si. Vence o maior: esse lado consegue a ação ou impede a do outro.
Empate: a situação fica como estava antes do teste. Por isso, um dos lados pode vencer sem fazer nada. No caso do anel, ninguém o pega. No caso da porta, ela continua fechada.`),a(g,"","Perícias e proficiência",174,`O que é uma perícia: um aspecto específico de uma habilidade. Ter proficiência na perícia mostra foco nesse aspecto. As perícias iniciais do personagem são definidas na criação, e as de um monstro estão no bloco de estatísticas.
Força: Atletismo.
Destreza: Acrobacia, Furtividade e Prestidigitação.
Constituição: nenhuma perícia.
Inteligência: Arcanismo, História, Investigação, Natureza e Religião.
Sabedoria: Adestrar Animais, Intuição, Medicina, Percepção e Sobrevivência.
Carisma: Atuação, Enganação, Intimidação e Persuasão.
Como é pedido: o mestre pede o teste com a perícia entre parênteses, como Sabedoria (Percepção). O jogador também pode perguntar se uma proficiência dele vale para o teste.
Com proficiência: some o bônus de proficiência aos testes de habilidade que envolvem a perícia.
Sem proficiência: o teste é de habilidade puro. Para escalar um penhasco perigoso, o mestre pede Força (Atletismo): quem tem proficiência em Atletismo soma o bônus, e quem não tem faz só o teste de Força.`),a(g,"","Variação: perícias com habilidades diferentes",175,`Regra opcional. Normalmente, a proficiência em uma perícia vale para um tipo de teste de habilidade, como Atletismo em testes de Força.
A variação: quando faz sentido, o mestre pode pedir uma combinação incomum de habilidade e perícia, ou o jogador pode perguntar se a proficiência dele vale para um teste diferente.
Exemplo de Constituição (Atletismo): para nadar de uma ilha até o continente, o mestre pede um teste de Constituição, para ver se há fôlego para a travessia, e deixa valer a proficiência em Atletismo.
Exemplo de Força (Intimidação): um guerreiro anão que intimida o inimigo com uma demonstração de força bruta faz um teste de Força com a proficiência em Intimidação, que normalmente é de Carisma.`),a(g,"","Testes passivos",175,`O que é: um teste de habilidade sem jogada de dado. Serve para o resultado médio de uma tarefa repetida, como procurar portas secretas várias vezes, e para o mestre saber em segredo se os personagens conseguem algo, como notar um monstro escondido.
A conta: 10 + todos os modificadores que entrariam normalmente no teste.
Com vantagem: some 5.
Com desvantagem: subtraia 5.
O nome: o total do teste passivo é chamado de valor.
Exemplo: um personagem de 1º nível com Sabedoria 15 e proficiência em Percepção tem Sabedoria (Percepção) passiva 14: 10, mais 2 do modificador, mais 2 do bônus de proficiência.
Onde aparece: nas regras de se esconder e nas regras de exploração.`),a(g,"","Trabalho em equipe",175,`Como funciona: quando dois ou mais personagens se juntam em uma tarefa, quem lidera o esforço, ou quem tem o maior modificador de habilidade, faz o teste com vantagem, por causa da ajuda dos outros.
Em combate: ajudar exige a ação Ajudar.
Quem pode ajudar: só quem poderia tentar a tarefa sozinho. Abrir uma fechadura exige proficiência com ferramentas de ladrão, então quem não tem essa proficiência não ajuda.
Quando não adianta: a ajuda só vale se duas ou mais pessoas trabalhando juntas forem de fato produtivas. Enfiar a linha na agulha não fica mais fácil com ajuda.`),a(g,"","Testes em grupo",175,`Quando acontece: quando vários indivíduos tentam algo como grupo, e os mais hábeis cobrem os menos hábeis.
Como jogar: todos do grupo fazem o teste de habilidade. Se pelo menos metade passa, o grupo inteiro tem sucesso. Caso contrário, o grupo inteiro fracassa.
Quando usar: não é comum. Serve melhor quando todos vencem ou falham juntos.
Exemplo: ao atravessar um pântano, o mestre pede um teste de Sabedoria (Sobrevivência) em grupo, para ver se evitam areia movediça, buracos e outros perigos. Com metade de sucessos, os que passaram guiam os outros para fora do perigo. Sem isso, o grupo dá de cara com um dos perigos.`),a(m,"Força","Força",175,`O que mede: a potência física, o treino atlético e a força bruta que você consegue aplicar.
Testes de Força: toda tentativa de levantar, empurrar, puxar ou quebrar algo, de forçar o corpo por um espaço ou de resolver a situação na força bruta. A perícia ligada é Atletismo.
Outros testes de Força: forçar uma porta emperrada, trancada ou barrada. Soltar-se de amarras. Passar à força por um túnel pequeno demais. Segurar-se em um vagão enquanto é arrastado por ele. Tombar uma estátua. Impedir uma pedra grande de rolar.
Ataque e dano: some o modificador de Força à jogada de ataque e à de dano com arma corpo a corpo, como maça, machado de batalha ou azagaia. Algumas dessas armas podem ser arremessadas em um ataque à distância.`),a(m,"Força","Erguendo e carregando",176,`Capacidade de carga: 7,5 vezes o valor de Força, em quilos. É o peso que você carrega, alto o bastante para a maioria dos personagens não precisar se preocupar.
Puxar, arrastar e levantar: até o dobro da capacidade de carga, ou 15 vezes o valor de Força, em quilos.
Acima da capacidade: enquanto empurra ou arrasta um peso maior que a capacidade de carga, o seu deslocamento cai para 1,5 metro.
Tamanho: para cada categoria de tamanho acima de Médio, dobre a capacidade de carga e o peso que a criatura empurra, puxa ou levanta. Para uma criatura Miúda, reduza esses pesos à metade.
Na regra original: 15 vezes o valor de Força, em libras, para carregar, e 30 vezes para puxar, arrastar e levantar. O livro em português converte para quilos.`),a(m,"Força","Variação: sobrecarga",176,`Regra opcional, mais detalhada que a de erguer e carregar. Quem a usa ignora a coluna Força da tabela de armaduras.
Sobrecarga: se você carrega mais de 2,5 vezes o valor de Força, em quilos, o seu deslocamento cai 3 metros.
Sobrecarga pesada: se você carrega mais de 5 vezes o valor de Força, em quilos, até o limite da capacidade de carga (7,5 vezes), o seu deslocamento cai 6 metros e você tem desvantagem em testes de habilidade, jogadas de ataque e testes de resistência que usam Força, Destreza ou Constituição.
Na regra original: os limites são 5 e 10 vezes o valor de Força, em libras, e as reduções são de 10 e 20 pés.`),a(m,"Destreza","Destreza",176,`O que mede: a agilidade, os reflexos e o equilíbrio.
Testes de Destreza: toda tentativa de se mover com agilidade, rapidez ou silêncio, ou de não cair em terreno traiçoeiro. As perícias ligadas são Acrobacia, Furtividade e Prestidigitação.
Outros testes de Destreza: controlar uma carruagem muito carregada em uma ladeira. Fazer uma curva fechada com uma biga. Abrir uma fechadura. Desarmar uma armadilha. Amarrar um prisioneiro com segurança. Escapar de amarras. Tocar um instrumento de cordas. Criar um objeto pequeno ou detalhado.
Ataque e dano: some o modificador de Destreza à jogada de ataque e à de dano com arma à distância, como funda ou arco longo. Você também pode somá-lo com arma corpo a corpo que tem a propriedade acuidade, como adaga ou rapieira.
Classe de Armadura: conforme a armadura, você soma parte do modificador de Destreza à CA, ou ele todo.
Iniciativa: no começo de todo combate, você joga iniciativa com um teste de Destreza. Ela define a ordem dos turnos.`),a(m,"Destreza","Escondendo-se",177,`O teste: para se esconder, faça um teste de Destreza (Furtividade). Até você ser descoberto ou parar de se esconder, o total desse teste é resistido pelo teste de Sabedoria (Percepção) de toda criatura que procura ativamente sinais da sua presença. O mestre decide quando as circunstâncias permitem se esconder.
Quando não dá: você não se esconde de uma criatura que vê você claramente. Se fizer barulho, como gritar um aviso ou derrubar um vaso, você entrega a sua posição.
Criatura invisível: não pode ser vista, então sempre pode tentar se esconder. Os sinais da passagem dela ainda podem ser notados, e ela ainda precisa ficar em silêncio.
Em combate: a maioria das criaturas fica alerta ao perigo em volta. Se você sai do esconderijo e se aproxima de uma criatura, ela normalmente vê você. O mestre pode deixar você continuar escondido ao se aproximar de uma criatura distraída, o que dá vantagem em um ataque antes de você ser visto.
Percepção passiva: mesmo quem não está procurando pode notar você. O mestre compara o total do seu teste de Destreza (Furtividade) com a Sabedoria (Percepção) passiva da criatura: 10 + modificador de Sabedoria, mais os outros bônus e penalidades. Com vantagem, some 5. Com desvantagem, subtraia 5.
Exemplo: um personagem de 1º nível, com bônus de proficiência +2, Sabedoria 15 (modificador +2) e proficiência em Percepção, tem Sabedoria (Percepção) passiva 14.
O que dá para ver: um fator importante para achar uma criatura ou um objeto escondido é o quanto se enxerga na área, que pode estar levemente ou pesadamente obscurecida.`),a(m,"Constituição","Constituição",177,`O que mede: a saúde, a resistência e a força vital.
Testes de Constituição: são incomuns e não têm perícia, porque a resistência que a habilidade representa é quase toda passiva. O teste serve para a tentativa de ir além dos limites normais.
Quando o mestre pede: prender a respiração. Marchar ou trabalhar por horas sem descanso. Ficar sem dormir. Sobreviver sem comida ou água. Virar uma caneca de cerveja de uma vez.`),a(m,"Constituição","Constituição e pontos de vida",177,`A regra: o modificador de Constituição entra nos seus pontos de vida. Normalmente, você o soma a cada Dado de Vida jogado para os pontos de vida.
Se o modificador muda: o máximo de pontos de vida muda junto, como se o novo modificador valesse desde o 1º nível.
Exemplo de aumento: no 4º nível, o modificador sobe de +1 para +2. Você ganha 3 pontos de vida pelos três primeiros níveis e joga os pontos de vida do 4º nível já com o novo modificador.
Exemplo de redução: no 7º nível, um efeito reduz o valor de Constituição a ponto de baixar o modificador em 1. O máximo de pontos de vida cai 7.`),a(m,"Inteligência","Inteligência",177,`O que mede: a acuidade mental, a precisão da memória e a capacidade de raciocinar.
Testes de Inteligência: quando você precisa de lógica, estudo, memória ou raciocínio dedutivo. As perícias ligadas são Arcanismo, História, Investigação, Natureza e Religião.
Outros testes de Inteligência: comunicar-se com uma criatura sem usar palavras. Estimar o valor de um item precioso. Montar um disfarce para se passar por guarda da cidade. Falsificar um documento. Lembrar um conhecimento sobre um ofício ou profissão. Vencer um jogo de habilidade.
Habilidade de conjuração: o mago usa Inteligência para conjurar, e ela ajuda a definir a CD dos testes de resistência das magias dele.`),a(m,"Sabedoria","Sabedoria",178,`O que mede: o quanto você está em sintonia com o mundo em volta. Representa a percepção e a intuição.
Testes de Sabedoria: ler a linguagem corporal, entender os sentimentos de alguém, notar coisas no ambiente ou cuidar de um ferido. As perícias ligadas são Adestrar Animais, Intuição, Medicina, Percepção e Sobrevivência.
Outros testes de Sabedoria: ter um pressentimento sobre o que fazer. Perceber se uma criatura que parece morta ou viva é um morto-vivo.
Habilidade de conjuração: o clérigo, o druida e o patrulheiro usam Sabedoria para conjurar, e ela ajuda a definir a CD dos testes de resistência das magias deles.`,["Habilidade de conjuração: o livro em português cita só os clérigos. Na regra original, a lista é clérigos, druidas e patrulheiros."]),a(m,"Sabedoria","Encontrando um objeto escondido",178,`O teste: para procurar algo escondido, como uma porta secreta ou uma armadilha, o mestre normalmente pede um teste de Sabedoria (Percepção). O mesmo teste serve para achar detalhes escondidos e pistas que passariam despercebidas.
Diga onde procura: na maioria dos casos, você precisa descrever onde está procurando, para o mestre definir a chance de sucesso.
Exemplo: uma chave está debaixo de roupas dobradas, na gaveta de uma cômoda. Quem diz que anda pela sala olhando as paredes e os móveis não acha a chave, seja qual for o resultado do teste. É preciso dizer que abre as gavetas ou revista a cômoda para ter chance.`),a(m,"Carisma","Carisma",178,`O que mede: a capacidade de interagir bem com os outros. Inclui confiança e eloquência e pode representar uma personalidade encantadora ou dominadora.
Testes de Carisma: influenciar ou entreter, defender uma opinião, contar uma mentira convincente ou atravessar uma situação social delicada. As perícias ligadas são Atuação, Enganação, Intimidação e Persuasão.
Outros testes de Carisma: achar a melhor pessoa para saber de notícias, rumores e boatos. Misturar-se à multidão para descobrir os assuntos do momento.
Habilidade de conjuração: o bardo, o bruxo, o feiticeiro e o paladino usam Carisma para conjurar, e ele ajuda a definir a CD dos testes de resistência das magias deles.`),r("Força","Atletismo",175,`Cobre: as situações difíceis ao escalar, saltar ou nadar.
Escalar: subir um penhasco íngreme ou escorregadio, evitar perigos enquanto escala uma parede ou continuar agarrado a uma superfície quando algo tenta derrubar você.
Saltar: tentar um salto excepcionalmente longo ou uma manobra no meio do salto.
Nadar: nadar ou boiar em corredeiras traiçoeiras, ondas de tempestade ou água cheia de algas, ou quando outra criatura tenta empurrar você, puxar você para baixo d'água ou atrapalhar o seu nado.`,["Saltar: o livro em português fala em executar um salto em altura. Na regra original, o exemplo é fazer uma manobra no meio do salto."]),r("Destreza","Acrobacia",176,`Cobre: a tentativa de ficar de pé em uma situação complicada, como correr sobre gelo, equilibrar-se em uma corda bamba ou manter-se em pé no convés de um navio que balança.
Manobras: o mestre também pode pedir o teste para acrobacias como mergulhos, rolamentos, cambalhotas e saltos mortais.`),r("Destreza","Furtividade",176,`Cobre: esconder-se de inimigos, passar por guardas, escapar sem ser notado ou chegar perto de alguém sem ser visto nem ouvido.
Veja também: a regra Escondendo-se.`),r("Destreza","Prestidigitação",177,`Cobre: todo truque de mãos, como plantar algo em outra pessoa ou esconder um objeto na roupa.
Furtos: o mestre também pode pedir o teste para saber se você consegue tirar a bolsa de moedas de alguém ou pegar algo do bolso de outra pessoa.`),r("Inteligência","Arcanismo",177,"Cobre: lembrar conhecimento sobre magias, itens mágicos, símbolos sobrenaturais, tradições mágicas, os planos de existência e os habitantes desses planos."),r("Inteligência","História",177,"Cobre: lembrar conhecimento sobre eventos históricos, pessoas lendárias, reinos antigos, disputas passadas, guerras recentes e civilizações perdidas."),r("Inteligência","Investigação",178,`Cobre: procurar pistas e tirar conclusões a partir delas.
Exemplos: deduzir onde está um objeto escondido, descobrir pela aparência de um ferimento que tipo de arma o causou ou achar o ponto mais fraco de um túnel, o que poderia fazê-lo desabar.
Pesquisa: vasculhar pergaminhos antigos atrás de um fragmento de conhecimento escondido também pode pedir este teste.`),r("Inteligência","Natureza",178,"Cobre: lembrar conhecimento sobre terrenos, plantas e animais, o clima e os ciclos naturais."),r("Inteligência","Religião",178,"Cobre: lembrar conhecimento sobre divindades, ritos e orações, hierarquias religiosas, símbolos sagrados e as práticas de cultos secretos."),r("Sabedoria","Adestrar Animais",178,`Cobre: acalmar um animal domesticado, impedir que uma montaria se assuste ou perceber as intenções de um animal.
Montaria: você também faz este teste para controlar a montaria ao tentar uma manobra arriscada.`),r("Sabedoria","Intuição",178,`Cobre: descobrir as verdadeiras intenções de uma criatura, como ao procurar uma mentira ou prever o próximo movimento de alguém.
Como: juntando pistas da linguagem corporal, do jeito de falar e das mudanças de comportamento.`),r("Sabedoria","Medicina",178,"Cobre: estabilizar um companheiro que está morrendo ou diagnosticar uma doença."),r("Sabedoria","Percepção",178,`Cobre: ver, ouvir ou detectar de outro modo a presença de algo. Mede a atenção geral ao que acontece em volta e a agudeza dos sentidos.
Ouvir: escutar uma conversa atrás de uma porta fechada, bisbilhotar debaixo de uma janela aberta ou ouvir monstros que se movem furtivamente na floresta.
Notar: perceber o que está obscurecido ou passaria despercebido, como orcs de emboscada em uma estrada, bandidos escondidos nas sombras de um beco ou a luz de velas por baixo de uma porta secreta fechada.
Veja também: as regras Testes passivos e Encontrando um objeto escondido.`),r("Sabedoria","Sobrevivência",178,"Cobre: seguir rastros, caçar, guiar o grupo por terras congeladas, reconhecer sinais de que há ursos-coruja por perto, prever o tempo ou evitar areia movediça e outros perigos naturais."),r("Carisma","Atuação",178,"Cobre: o quanto você agrada uma plateia com música, dança, teatro, histórias ou outra forma de entretenimento."),r("Carisma","Enganação",178,`Cobre: esconder a verdade de modo convincente, com palavras ou com ações. Vai de confundir os outros com ambiguidade a contar mentiras descaradas.
Situações típicas: enrolar um guarda, passar a perna em um mercador, ganhar dinheiro no jogo, passar-se por outra pessoa com um disfarce, acalmar a suspeita de alguém com falsas garantias ou manter a cara séria ao contar uma mentira descarada.`),r("Carisma","Intimidação",179,`Cobre: influenciar alguém com ameaças abertas, ações hostis e violência física.
Exemplos: arrancar informação de um prisioneiro, convencer bandidos de rua a desistir de um confronto ou usar a ponta de uma garrafa quebrada para convencer um vizir sarcástico a repensar uma decisão.`),r("Carisma","Persuasão",179,`Cobre: influenciar uma pessoa ou um grupo com tato, boas maneiras ou boa índole.
Quando usar: em geral, quando você age de boa-fé, para fazer amizades, fazer pedidos cordiais ou seguir a etiqueta adequada.
Exemplos: convencer um camareiro a deixar o grupo ver o rei, negociar a paz entre tribos em guerra ou inspirar uma multidão.`),a(M,"","Testes de resistência",179,`O que é: a tentativa de resistir a uma magia, uma armadilha, um veneno, uma doença ou uma ameaça parecida. Você normalmente não escolhe fazer um: é obrigado, porque o personagem ou monstro corre risco de sofrer algum mal.
Como jogar: jogue um d20 e some o modificador da habilidade indicada. Um teste de resistência de Destreza usa o modificador de Destreza.
Modificadores: o teste pode receber um bônus ou uma penalidade da situação e pode ter vantagem ou desvantagem, conforme o mestre definir.
Proficiência: cada classe dá proficiência em pelo menos dois testes de resistência. O mago, por exemplo, tem em Inteligência e Sabedoria. Com proficiência, você soma o bônus de proficiência aos testes de resistência daquela habilidade. Alguns monstros também têm.
A CD: é definida pelo efeito que causa o teste. A CD de uma magia vem da habilidade de conjuração e do bônus de proficiência de quem a conjurou.
O resultado: o que acontece no sucesso e no fracasso também está no efeito que causou o teste. Em geral, passar significa não sofrer o mal ou sofrer um mal reduzido.`),a(f,"","O ritmo do jogo",181,`Passo 1: o mestre descreve o ambiente.
Passo 2: os jogadores dizem o que querem fazer.
Passo 3: o mestre narra o resultado das ações.
Vale para tudo: a sequência é a mesma na exploração de uma masmorra e nas relações de uma corte.`),a(f,"","Tempo",181,`Quem define: quando controlar o tempo importa, o mestre decide quanto tempo uma tarefa leva e usa a escala adequada à situação.
Masmorra, em minutos: cerca de 1 minuto para atravessar um corredor longo, mais 1 minuto para procurar armadilhas na porta do fim dele e uns 10 minutos para vasculhar a câmara seguinte atrás de algo interessante ou valioso.
Cidade ou região selvagem, em horas: um grupo que quer chegar a uma torre a 24 km cobre a distância em pouco menos de 4 horas.
Viagens longas, em dias.
Combate e situações aceleradas, em rodadas: cada rodada dura 6 segundos.`),a(f,"","Movimento e deslocamento",181,`Resumir ou medir: o mestre pode resumir o movimento sem calcular distância nem tempo exatos, inclusive dentro de uma masmorra, entre um encontro e outro. Quando importa saber quanto tempo leva, a conta depende do deslocamento, do ritmo de viagem e do terreno.
Deslocamento: cada personagem e monstro tem um deslocamento, a distância em metros que ele anda em uma rodada. O número supõe arrancadas de movimento enérgico em uma situação de risco de vida.
Prazos maiores: para saber quanto se anda em um minuto, uma hora ou um dia, use o ritmo de viagem.`),a(f,"","Terreno difícil",182,`O que é: floresta densa, pântano fundo, ruínas cheias de entulho, montanha íngreme e chão coberto de gelo. As distâncias do ritmo de viagem supõem terreno simples, como estradas, planícies abertas e corredores limpos.
A regra: você se move à metade do deslocamento. Cada 1,5 metro andado em terreno difícil gasta 3 metros de deslocamento.
Em viagem: o grupo cobre metade da distância normal em um minuto, uma hora ou um dia.`),a(f,"","Escalar, nadar e rastejar",182,`O custo: escalando, nadando ou rastejando, cada 1,5 metro de movimento custa 1,5 metro a mais. Em terreno difícil, custa 3 metros a mais.
Quem não paga: a criatura com deslocamento de escalada não paga o custo extra ao escalar, e a criatura com deslocamento de natação não paga ao nadar.
Testes: a critério do mestre, subir uma superfície vertical escorregadia ou com poucos apoios exige um teste de Força (Atletismo). Nadar qualquer distância em água agitada também pode exigir.`,["Rastejar: o texto do livro em português cita só escalar e nadar nesta frase, embora o título da seção inclua o rastejar. Na regra original, o custo extra vale para os três."]),a(f,"","Salto em distância",182,`Com corrida: se você anda pelo menos 3 metros imediatamente antes de saltar, cobre 0,3 metro por ponto do seu valor de Força.
Parado: sem os 3 metros de corrida, você cobre metade dessa distância.
Custo: cada metro saltado gasta um metro de deslocamento.
Obstáculo baixo: a regra supõe que a altura do salto não importa, como ao saltar um córrego ou um abismo. O mestre pode exigir um teste de Força (Atletismo) CD 10 para passar por cima de um obstáculo baixo, de altura até um quarto da distância do salto, como uma cerca ou um muro baixo. Se falhar, você bate no obstáculo.
Pouso em terreno difícil: faça um teste de Destreza (Acrobacia) CD 10 para cair de pé. Se falhar, você cai no chão.
A calculadora no topo da página faz a conta pelo valor de Força.`),a(f,"","Salto em altura",182,`Com corrida: se você anda pelo menos 3 metros imediatamente antes de saltar, sobe 0,3 metro vezes (3 + o seu modificador de Força), no mínimo zero.
Parado: sem os 3 metros de corrida, você sobe metade dessa altura.
Custo: cada metro saltado gasta um metro de deslocamento.
Saltar mais alto: em algumas circunstâncias, o mestre pode permitir um teste de Força (Atletismo) para você saltar mais alto que o normal.
Alcance com os braços: durante o salto, você estende os braços acima de si por metade da sua altura. O que você alcança é a altura do salto mais uma vez e meia a sua altura.
Na regra original: 3 + modificador de Força, em pés.`),a(b,"","Ritmo de viagem",181,`Em viagem, o grupo escolhe um de três ritmos, rápido, normal ou lento.
Rápido: 120 metros por minuto, 6 km por hora, 45 km por dia. Efeito: −5 no valor de Sabedoria (Percepção) passiva.
Normal: 90 metros por minuto, 4,5 km por hora, 36 km por dia. Sem efeito.
Lento: 60 metros por minuto, 3 km por hora, 27 km por dia. Efeito: o grupo pode usar furtividade.
Dia de viagem: a tabela supõe 8 horas de viagem por dia.
Na regra original: 4, 3 e 2 milhas por hora e 30, 24 e 18 milhas por dia. O livro em português converte cada milha em 1,5 km.`),a(b,"","Marcha forçada",181,`Além das 8 horas: o grupo pode viajar mais de 8 horas no dia, com risco de exaustão.
A cada hora extra: o grupo cobre a distância de uma hora do ritmo escolhido, e cada personagem faz um teste de resistência de Constituição no fim da hora.
A CD: 10 + 1 para cada hora além das 8. A primeira hora extra é CD 11, a segunda é CD 12, e assim por diante.
Se falhar: o personagem sofre um nível de exaustão.`),a(b,"","Montarias e veículos em viagem",181,`Galope: por pouco tempo, de até uma hora, muitos animais são bem mais rápidos que humanoides. Um personagem montado pode galopar por cerca de uma hora e cobrir o dobro da distância do ritmo rápido.
Troca de montaria: com uma montaria descansada a cada 12 a 15 km, o grupo mantém esse ritmo por distâncias maiores, mas isso é raro fora de regiões muito povoadas.
Veículos terrestres: quem viaja em carroça, carruagem ou outro veículo terrestre usa o ritmo normal.
Veículos aquáticos: o grupo fica limitado à velocidade da embarcação, sem a penalidade do ritmo rápido nem o benefício do ritmo lento. Conforme a embarcação e o tamanho da tripulação, dá para viajar até 24 horas por dia.
Montarias e veículos especiais: um pégaso, um grifo ou um tapete voador permitem viajar mais depressa. As regras estão no Livro do Mestre.`),a(b,"","Ordem de marcha",182,`Para que serve: definir quem é afetado por armadilhas, quem pode notar inimigos escondidos e quem está mais perto do inimigo quando o combate começa.
As linhas: cada personagem ocupa a linha de frente, uma ou mais linhas do meio ou a retaguarda. Quem está na frente e na retaguarda precisa de espaço para andar lado a lado com os outros da mesma linha. Em passagem estreita, a ordem muda, em geral com personagens indo para uma linha do meio.
Menos de três linhas: com duas linhas, há uma de frente e uma de retaguarda. Com uma só, ela conta como linha de frente.`),a(b,"","Furtividade em viagem",182,`Em ritmo lento, o grupo pode se mover furtivamente. Desde que não esteja em campo aberto, pode tentar surpreender as criaturas que encontrar ou passar por elas sem ser notado.
Veja também: a regra Escondendo-se.`),a(b,"","Percebendo ameaças",182,`O valor usado: a Sabedoria (Percepção) passiva de cada personagem define se alguém do grupo nota uma ameaça escondida.
Por linha de marcha: o mestre pode decidir que só os personagens de uma certa linha têm chance de notar. Em um labirinto de túneis, por exemplo, só a retaguarda tem chance de ouvir ou ver uma criatura furtiva que segue o grupo.
Ritmo rápido: −5 na Sabedoria (Percepção) passiva para notar ameaças escondidas.
Encontrando criaturas: se o grupo encontra outras criaturas na viagem, os dois lados decidem o que fazer: atacar, conversar, fugir ou esperar para ver o que o outro faz.
Surpresa: se o encontro é hostil, o mestre define se os aventureiros ou os inimigos são surpreendidos quando o combate começa.`),a(b,"","Outras atividades em viagem",183,`O preço: quem se dedica a outra tarefa durante a viagem não está vigiando e não contribui com a Sabedoria (Percepção) passiva para notar ameaças escondidas. Em troca, faz uma das atividades abaixo, ou outra, com a permissão do mestre.
Navegar: tentar impedir que o grupo se perca, com um teste de Sabedoria (Sobrevivência) quando o mestre pedir.
Desenhar um mapa: registrar o avanço do grupo, o que ajuda a retomar o rumo se ele se perder. Não exige teste.
Rastrear: seguir os rastros de outra criatura, com um teste de Sabedoria (Sobrevivência) quando o mestre pedir.
Forragear: ficar atento a fontes de comida e água, com um teste de Sabedoria (Sobrevivência) quando o mestre pedir.
As regras de se perder, de rastrear e de forragear estão no Livro do Mestre.`),a(b,"","Dividindo o grupo",183,`Quando faz sentido: principalmente para mandar um ou mais personagens espiar à frente. O grupo pode se dividir em vários, cada um no próprio ritmo.
Desvantagem: em um ataque, o grupo está repartido em bandos menores.
Vantagem: um grupo pequeno de personagens furtivos, em ritmo lento, pode passar por inimigos que os companheiros barulhentos alertariam.`),a(u,"","Queda",183,`Dano: ao fim da queda, a criatura sofre 1d6 de dano de concussão para cada 3 metros caídos, até o máximo de 20d6.
Caída: a criatura termina caída no chão, a menos que evite sofrer o dano da queda.`),a(u,"","Asfixia",183,`Prender a respiração: por um número de minutos igual a 1 + o modificador de Constituição, no mínimo 30 segundos.
Sem ar ou sufocando: a criatura sobrevive por um número de rodadas igual ao modificador de Constituição, no mínimo 1 rodada. No começo do turno seguinte, cai a 0 pontos de vida e está morrendo.
Sem cura: nesse estado, ela não recupera pontos de vida nem pode ser estabilizada até voltar a respirar.
Exemplo: com Constituição 14 (modificador +2), a criatura prende a respiração por 3 minutos. Quando começa a sufocar, tem 2 rodadas para alcançar o ar antes de cair a 0 pontos de vida.
A calculadora no topo da página faz a conta pelo valor de Constituição.`),a(u,"","Luz e visão",183,`Por que importa: notar o perigo, achar o que está escondido, acertar um inimigo e mirar uma magia dependem de enxergar.
Levemente obscurecida: área de penumbra, névoa esparsa ou folhagem moderada. As criaturas têm desvantagem nos testes de Sabedoria (Percepção) que dependem da visão.
Pesadamente obscurecida: área de escuridão, névoa opaca ou folhagem densa. Bloqueia a visão por completo. A criatura fica, na prática, cega ao tentar ver algo que está nessa área.
Luz plena: a maioria das criaturas enxerga normalmente. Dia nublado também é luz plena, assim como tochas, lanternas, fogueiras e outras fontes de luz, dentro do raio de cada uma.
Penumbra: também chamada de sombras, cria uma área levemente obscurecida. Costuma ser a faixa entre uma fonte de luz plena, como uma tocha, e a escuridão em volta. A luz fraca do amanhecer e do anoitecer é penumbra, e uma lua cheia bem brilhante pode banhar a terra de penumbra.
Escuridão: cria uma área pesadamente obscurecida. É o que se enfrenta ao ar livre à noite, mesmo na maioria das noites de luar, dentro de uma masmorra fechada ou de uma câmara subterrânea e em uma área de escuridão mágica.
Os nomes no livro: a edição em português chama as áreas obscurecidas de escuridão leve e escuridão densa.`),a(u,"","Percepção às cegas",183,`A criatura percebe o que está em volta sem depender da visão, dentro de um raio específico.
Quem tem: criaturas sem olhos, como limos, e criaturas com ecolocalização ou sentidos aguçados, como morcegos e dragões verdadeiros.`),a(u,"","Visão no escuro",185,`Dentro de um alcance específico, a criatura enxerga na escuridão como se fosse penumbra. Para ela, áreas de escuridão contam só como levemente obscurecidas.
Limite: na escuridão, ela não distingue cores, só tons de cinza.
Quem tem: muitas criaturas, sobretudo as que vivem no subterrâneo.`),a(u,"","Visão verdadeira",185,`Dentro de um alcance específico, a criatura:
Escuridão: enxerga na escuridão normal e na mágica.
Invisíveis: vê criaturas e objetos invisíveis.
Ilusões: detecta automaticamente ilusões visuais e passa nos testes de resistência contra elas.
Formas: percebe a forma original de um metamorfo e de uma criatura transformada por magia.
Plano Etéreo: enxerga dentro do Plano Etéreo.`),a(u,"","Comida",185,`Sem comer ou beber, o personagem sofre exaustão. A exaustão causada por falta de comida ou de água só sai depois que ele come e bebe a quantidade completa exigida.
Por dia: 0,5 kg de comida.
Meia ração: comer 0,25 kg em um dia conta como meio dia sem comida.
Limite: o personagem aguenta sem comida por um número de dias igual a 3 + o modificador de Constituição, no mínimo 1.
Passado o limite: ao fim de cada dia a mais, ele sofre automaticamente um nível de exaustão.
Zerar a conta: um dia comendo normalmente zera a contagem de dias sem comida.`),a(u,"","Água",185,`Por dia: 3 litros de água, ou 6 litros em tempo quente.
Metade da água: quem bebe só metade faz um teste de resistência de Constituição CD 15. Se falhar, sofre um nível de exaustão ao fim do dia.
Menos que a metade: sofre automaticamente um nível de exaustão ao fim do dia.
Já exausto: se o personagem já tem um ou mais níveis de exaustão, sofre dois níveis em vez de um, nos dois casos.
Na regra original: 1 galão por dia, ou 2 galões em tempo quente. O galão tem cerca de 3,8 litros, e o livro em português arredonda para 3.`),a(u,"","Interação com objetos",185,`O simples: o jogador diz o que o personagem faz, como puxar uma alavanca, e o mestre descreve o resultado, se houver.
Quando há resistência: se a alavanca está enferrujada ou emperrada, o mestre pode pedir um teste de Força e define a CD pela dificuldade.
Danificar objetos: armas e magias afetam objetos quase como afetam criaturas. O mestre define a Classe de Armadura e os pontos de vida do objeto e pode dar resistência ou imunidade a certos ataques. É difícil cortar uma corda com uma clava.
Imunidades: objetos são imunes a dano de veneno e a dano psíquico.
Testes de resistência: objetos sempre falham nos de Força e de Destreza e são imunes a efeitos que exigem outros testes de resistência.
A 0 pontos de vida: o objeto quebra.
Quebrar na força: o personagem também pode tentar um teste de Força para quebrar um objeto. O mestre define a CD.`),a(C,"","Interação social",185,`Quem fala pelos outros: o mestre interpreta todo personagem da cena que não pertence a um jogador, o personagem do mestre (PdM).
Atitude do PdM: amigável, indiferente ou hostil. O amigável tende a ajudar, o hostil tende a atrapalhar, e é mais fácil conseguir algo de um PdM amigável.`),a(C,"","Interpretação",185,`O que é: você decide como o personagem pensa, age e fala. Aparece em todo o jogo e pesa mais nas interações sociais, em que o jeito, os maneirismos e a personalidade do personagem mudam o desfecho.
Abordagem descritiva: você descreve para a mesa as palavras e as ações do personagem. Diga a atitude e a emoção dele, concentre-se na intenção e em como os outros a percebem e dê o detalhe com que se sentir à vontade. Não precisa sair perfeito.
Abordagem ativa: você fala com a voz do personagem, como um ator, e pode até repetir os gestos e a postura dele. Envolve mais, mas ainda é preciso descrever o que não dá para mostrar.
Misture: a maioria dos jogadores combina as duas abordagens.`),a(C,"","Resultados da interpretação",186,`Reação do PdM: o mestre usa as ações e a atitude do seu personagem para decidir como o PdM reage. Um covarde cede a ameaças, um teimoso não se deixa pressionar, e um vaidoso gosta de elogio.
Preste atenção: no humor, na fala e na personalidade que o mestre dá ao PdM. Você pode descobrir traços de personalidade, ideais, vínculos e defeitos dele e usá-los para mudar a atitude dele.
O que funciona: oferecer o que o PdM quer, ameaçar com o que ele teme ou apelar para as simpatias e os objetivos dele.
O que não funciona: insultar um guerreiro orgulhoso ou falar mal dos aliados de um nobre. Depois disso, tentar convencer ou enganar dificilmente dá certo.`),a(C,"","Testes de habilidade na interação social",186,`Além da interpretação, os testes de habilidade ajudam a decidir o resultado de uma interação social.
Quando o mestre pede: a interpretação pode mudar a atitude do PdM, mas pode haver acaso. O mestre pode pedir um teste de Carisma a qualquer momento da conversa, se quiser que os dados pesem na reação do PdM. Outros testes podem caber, a critério dele.
Use as suas perícias: escolha a abordagem que aproveita os seus melhores bônus. Para enganar um guarda e entrar no castelo, o ladino com proficiência em Enganação é quem deve conduzir. Para negociar a soltura de um refém, o clérigo com Persuasão fala a maior parte.`),a(P,"","Descanso curto",186,`Duração: pelo menos 1 hora sem fazer nada mais pesado que comer, beber, ler e cuidar dos ferimentos.
Dados de Vida: no fim do descanso, o personagem pode gastar um ou mais Dados de Vida, até o máximo dele, que é igual ao nível.
Cura: para cada Dado de Vida gasto, jogue o dado e some o modificador de Constituição. O personagem recupera esse total em pontos de vida.
Um por vez: depois de cada jogada, o jogador decide se gasta mais um Dado de Vida.
Recuperar os dados: parte dos Dados de Vida gastos volta no fim de um descanso longo.`),a(P,"","Descanso longo",186,`Duração: pelo menos 8 horas. O personagem dorme pelo menos 6 horas e faz no máximo 2 horas de atividade leve, como ler, conversar, comer ou ficar de vigia.
Interrupção: se o descanso é interrompido por pelo menos 1 hora de atividade extenuante, como caminhar, lutar ou conjurar magias, ele recomeça do zero para dar algum benefício.
Pontos de vida: no fim do descanso, o personagem recupera todos os pontos de vida perdidos.
Dados de Vida: recupera Dados de Vida gastos em número igual à metade do total dele, no mínimo um. Com oito Dados de Vida, recupera quatro.
Limite: só um descanso longo a cada 24 horas.
Condição: é preciso ter pelo menos 1 ponto de vida no começo do descanso para ganhar os benefícios.`,["Sono e vigia: o livro em português diz que o personagem dorme ou faz atividade leve e limita a vigia a 2 horas. A regra original, depois da errata, exige pelo menos 6 horas de sono e no máximo 2 horas de atividade leve.","Dados de Vida: o livro em português não traz o mínimo. Na regra original, o personagem recupera pelo menos um Dado de Vida."]),a(q,"","Tempo entre aventuras",186,`Para que serve: descansar, recuperar-se e preparar a próxima aventura. Muitos aventureiros usam o período para criar armas e armaduras, pesquisar ou gastar o ouro.
Como passa: o mestre pode só declarar que um tempo se passou e deixar você descrever, em linhas gerais, o que o personagem fez. Em outras ocasiões, ele controla quanto tempo passa, porque há eventos em andamento longe dos personagens.
Estilo de vida: entre aventuras, você escolhe um estilo de vida e paga o custo dele. O efeito sobre o personagem é pequeno, mas muda como pessoas e grupos reagem a você. Quem leva vida aristocrática influencia os nobres da cidade com mais facilidade do que quem vive na pobreza.`),a(q,"","Atividades em tempo livre",187,`Dias necessários: cada atividade pede um certo número de dias antes de dar benefício.
O que conta como um dia: pelo menos 8 horas dedicadas à atividade.
Não precisam ser seguidos: os dias podem ser intercalados.
Sobrou tempo: com mais dias que o mínimo, você continua na mesma atividade ou muda para outra.
Outras atividades: as que não estão nas regras são combinadas com o mestre.`),a(q,"","Construindo itens",187,`O que dá para criar: objetos não mágicos, incluindo equipamento de aventura e obras de arte.
Requisitos: proficiência com as ferramentas ligadas ao objeto, em geral ferramentas de artesão. Pode ser preciso material especial ou um local próprio, como a forja para quem usa ferramentas de ferreiro e quer fazer uma espada ou uma armadura.
Progresso: cada dia de trabalho produz um ou mais itens de valor de mercado total até 5 po.
Matéria-prima: você gasta metade do valor de mercado do item em matéria-prima.
Item caro: se vale mais de 5 po, você avança 5 po por dia até alcançar o valor. Uma armadura de placas, de 1.500 po, leva 300 dias.
Trabalho em conjunto: vários personagens podem fazer o mesmo item, desde que todos tenham a proficiência e trabalhem juntos no mesmo lugar. Cada um contribui com 5 po por dia. Três personagens fazem a armadura de placas em 100 dias, ao custo total de 750 po.
Estilo de vida: enquanto cria, você mantém um estilo de vida modesto sem pagar 1 po por dia, ou um confortável pela metade do custo.
A conta: dias = valor do item dividido por 5 e pelo número de artesãos.`),a(q,"","Exercendo uma profissão",187,`O benefício: você mantém um estilo de vida modesto sem pagar 1 po por dia, enquanto continuar trabalhando.
Membro de organização: se uma organização pode dar emprego remunerado a você, como um templo ou uma guilda de ladrões, você ganha o bastante para um estilo de vida confortável.
Com Atuação: se você tem proficiência na perícia Atuação e a usa no tempo livre, ganha o bastante para um estilo de vida rico.`),a(q,"","Recuperando-se",187,`Para que serve: recuperar-se de um ferimento incapacitante, de uma doença ou de um veneno.
O teste: depois de três dias de tempo livre em recuperação, faça um teste de resistência de Constituição CD 15. Se passar, escolha um dos resultados.
Resultado 1: encerrar um efeito que impede você de recuperar pontos de vida.
Resultado 2: pelas próximas 24 horas, ter vantagem nos testes de resistência contra uma doença ou um veneno que está afetando você.`),a(q,"","Pesquisando",187,`O que é: investigar os mistérios da campanha, em livros e pergaminhos de uma biblioteca ou pagando bebida a moradores para colher boatos.
O mestre define: se a informação existe, quantos dias de tempo livre ela pede e se há restrições, como procurar uma pessoa, um livro ou um lugar específico.
Testes: o mestre pode pedir um ou mais testes de habilidade, como Inteligência (Investigação) para achar pistas ou Carisma (Persuasão) para conseguir a ajuda de alguém.
Resultado: cumpridas as condições, você descobre a informação, se ela existir.
Custo: 1 po por dia de pesquisa, além da despesa normal de estilo de vida.`),a(q,"","Treinando",187,`O que dá para aprender: um idioma novo ou a proficiência com um conjunto de ferramentas. O mestre pode permitir outras opções.
Instrutor: primeiro, é preciso achar alguém disposto a ensinar. O mestre define quanto tempo isso leva e se há testes de habilidade.
Duração e custo: 250 dias, a 1 po por dia. No total, 250 po.
Resultado: cumpridos o tempo e o gasto, você aprende o idioma ou ganha a proficiência.`),a(c,"","A ordem de combate",189,`Rodada: o combate é um ciclo de rodadas e turnos. Uma rodada representa 6 segundos no mundo do jogo.
Turno: em cada rodada, cada participante tem um turno. A ordem é definida no começo do combate, quando todos jogam iniciativa.
Próxima rodada: depois que todos agiram, a luta segue para a rodada seguinte, se nenhum lado foi derrotado.
Para quem vale: as regras de combate valem igualmente para jogadores e mestre. O mestre controla os monstros e os personagens dele, e cada jogador controla o próprio aventureiro.`),a(c,"","Passo a passo do combate",189,`Passo 1, surpresa: o mestre define se alguém está surpreso.
Passo 2, posições: o mestre define onde estão personagens e monstros. A partir da ordem de marcha do grupo ou das posições declaradas, ele decide onde estão os adversários, a que distância e em que direção.
Passo 3, iniciativa: todos os envolvidos jogam iniciativa, o que define a ordem dos turnos.
Passo 4, turnos: cada participante age no próprio turno, na ordem da iniciativa.
Passo 5, próxima rodada: quando todos agiram, a rodada acaba. Repita o passo 4 até a luta terminar.`),a(c,"","Surpresa",189,`Quem decide: o mestre define quem pode estar surpreso.
Sem furtividade: se nenhum lado tenta ser furtivo, os dois se notam automaticamente.
Com furtividade: o mestre compara o teste de Destreza (Furtividade) de cada um que se esconde com a Sabedoria (Percepção) passiva de cada criatura do outro lado. Quem não nota a ameaça começa o encontro surpreso.
Efeito: surpreso, você não se move nem realiza ação no seu primeiro turno do combate e não usa reação até esse turno acabar.
Individual: um membro do grupo pode ser surpreendido mesmo que os outros não sejam.`),a(c,"","Iniciativa",189,`O teste: quando o combate começa, cada participante faz um teste de Destreza para definir o lugar na ordem de iniciativa.
Grupos de monstros: o mestre faz uma jogada só para um grupo de criaturas idênticas, e todas agem ao mesmo tempo.
A ordem: do maior total ao menor. Ela fica igual em todas as rodadas.
Empate: o mestre decide a ordem entre as criaturas dele, e os jogadores decidem entre os personagens deles. Entre um monstro e um personagem, o mestre decide. Como opção, ele pode mandar os empatados jogarem um d20, e o maior resultado age primeiro.`),a(c,"","Seu turno",189,`O que você faz: move-se até o seu deslocamento e realiza uma ação. Você escolhe a ordem, movimento antes ou depois da ação.
Deslocamento: o da ficha, às vezes chamado de deslocamento de caminhada.
Abrir mão: você pode não se mover, não agir ou não fazer nada no turno.
Na dúvida: se não souber o que fazer, considere a ação Esquivar ou a ação Preparar.`),a(c,"","Ação bônus",189,`O que é: uma ação a mais no turno, dada por uma característica de classe, uma magia ou outra habilidade, como a Ação Ardilosa do ladino.
Só quando a regra diz: você só tem ação bônus quando uma habilidade especial, uma magia ou outra característica diz que algo pode ser feito como ação bônus. Sem isso, não há ação bônus a usar.
Uma por turno: com mais de uma opção disponível, você escolhe qual usar.
Quando: você escolhe o momento dentro do turno, a menos que a própria ação bônus diga quando acontece.
Sem ações, sem ação bônus: tudo o que impede você de realizar ações também impede a ação bônus.`),a(c,"","Outras atividades no seu turno",190,`Falar: você se comunica como puder, com frases curtas e gestos, ao longo do turno.
Um objeto de graça: você interage com um objeto ou um elemento do ambiente sem gastar ação, durante o movimento ou a ação. Abrir uma porta enquanto avança ou sacar a arma como parte do ataque são exemplos.
Segundo objeto: para interagir com um segundo objeto no mesmo turno, use uma ação.
Itens especiais: alguns itens mágicos e objetos especiais sempre pedem uma ação, como diz a descrição de cada um.
A critério do mestre: ele pode pedir uma ação para o que exige cuidado ou apresenta um obstáculo incomum, como abrir uma porta emperrada ou girar a manivela de uma ponte levadiça.`),a(c,"","Interagindo com objetos à sua volta",190,`Exemplos do que dá para fazer de graça, junto com o movimento e a ação:
Armas e portas: sacar ou guardar uma espada. Abrir ou fechar uma porta. Girar a chave em uma fechadura.
Pegar: tirar uma poção da mochila. Pegar um machado caído. Pegar uma bugiganga de uma mesa. Tirar moedas da algibeira do cinto. Puxar uma tocha do suporte. Pegar um livro de uma prateleira ao alcance.
No corpo: tirar um anel do dedo. Pôr comida na boca. Beber todo o conteúdo de um frasco. Colocar uma máscara. Puxar o capuz do manto sobre a cabeça.
No ambiente: cravar um estandarte no chão. Baixar ou levantar uma alavanca. Apagar uma chama pequena. Encostar o ouvido em uma porta. Chutar uma pedra pequena. Tatear o piso com uma haste de 3 metros.
Entre personagens: entregar um item a outro personagem.`),a(c,"","Reações",190,`O que é: uma resposta instantânea a um gatilho, que pode acontecer no seu turno ou no de outro. Certas habilidades, magias e situações dão uma reação. A mais comum é o ataque de oportunidade.
Uma por rodada: depois de usar a reação, você só tem outra no começo do seu próximo turno.
Interrupção: se a reação interrompe o turno de outra criatura, ela continua o turno logo depois.`),a(l,"","Movimento em combate",190,`Quanto: no seu turno, você se move até o seu deslocamento, usando o quanto quiser dele.
Modos: o movimento pode incluir saltar, escalar e nadar, combinados com a caminhada ou como o movimento inteiro. Cada trecho é descontado do deslocamento, até ele acabar ou você parar.
Quebrar o movimento: você pode usar parte do deslocamento antes da ação e parte depois. Com 9 metros, dá para andar 3, agir e andar mais 6.
Entre ataques: se a ação inclui mais de um ataque com arma, você pode se mover entre eles. Um guerreiro com Ataque Extra e 7,5 metros de deslocamento anda 3 metros, ataca, anda 4,5 metros e ataca de novo.`),a(l,"","Usando deslocamentos diferentes",190,`Se você tem mais de um deslocamento, como caminhada e voo, pode alternar entre eles no mesmo movimento.
A conta: a cada troca, subtraia do novo deslocamento a distância já percorrida. O resultado é o quanto ainda dá para andar com ele. Se der 0 ou menos, você não usa o novo deslocamento neste movimento.
Exemplo: com caminhada de 9 metros e voo de 18 metros, você voa 6 metros, anda 3 e voa mais 9.`),a(l,"","Terreno difícil em combate",190,`A regra: cada 1,5 metro de movimento em terreno difícil custa 1,5 metro a mais. Vários obstáculos no mesmo espaço não aumentam o custo.
Exemplos: mobília baixa, escombros, vegetação rasteira, escada íngreme, neve e pântano raso.
Criaturas: o espaço ocupado por outra criatura, hostil ou não, também conta como terreno difícil.`),a(l,"","Estar caído",190,`Jogar-se ao chão: não gasta deslocamento.
Levantar: custa metade do seu deslocamento. Com 9 metros, levantar gasta 4,5. Você não se levanta se não tiver deslocamento bastante ou se o seu deslocamento for 0.
Mover-se caído: só rastejando ou com teletransporte. Rastejando, cada 1,5 metro custa 1,5 metro a mais. Rastejar 1,5 metro em terreno difícil custa 4,5 metros.
Veja também: a condição Caído.`),a(l,"","Movendo-se perto de outras criaturas",191,`Não hostis: você atravessa o espaço de uma criatura não hostil.
Hostis: você só atravessa o espaço de uma criatura hostil se ela for pelo menos duas categorias de tamanho maior ou menor que você.
Custo: o espaço de outra criatura é terreno difícil.
Parar: você não termina o movimento por vontade própria no espaço de outra criatura, amiga ou inimiga.
Sair do alcance: se você sai do alcance de uma criatura hostil durante o movimento, provoca um ataque de oportunidade.`),a(l,"","Movimento de voo",191,`Queda: a criatura voadora cai se for derrubada, se o deslocamento dela for reduzido a 0 ou se ela for impedida de se mover.
Exceção: ela não cai se consegue pairar ou se está suspensa por magia, como a magia Voo.`),a(l,"","Tamanho e espaço das criaturas",191,`Miúdo: 0,75 por 0,75 metro.
Pequeno: 1,5 por 1,5 metro.
Médio: 1,5 por 1,5 metro.
Grande: 3 por 3 metros.
Enorme: 4,5 por 4,5 metros.
Imenso: 6 por 6 metros ou mais.
O que é o espaço: a área que a criatura controla em combate, não o tamanho do corpo. Uma criatura Média não tem 1,5 metro de largura, mas controla esse espaço. Parada em uma porta de 1,5 metro, ela só deixa passar quem quiser.
Cerco: o espaço também é a área de que ela precisa para lutar, o que limita quantas criaturas cercam outra. Até oito criaturas Médias cabem em volta de uma criatura Média. Criaturas maiores cercam em menor número: cinco Grandes em volta de uma Média ou menor já ficam apertadas. Até vinte Médias cercam uma Imensa.
Objetos: às vezes usam as mesmas categorias de tamanho.`),a(l,"","Espremendo-se em espaços menores",192,`A regra: a criatura passa por um espaço que comporta uma criatura uma categoria de tamanho menor. Uma criatura Grande passa por uma passagem de 1,5 metro de largura.
Custo: cada 1,5 metro de movimento custa 1,5 metro a mais.
Penalidade: ela tem desvantagem nas jogadas de ataque e nos testes de resistência de Destreza.
Risco: as jogadas de ataque contra ela têm vantagem enquanto estiver no espaço apertado.`,["O livro em português diz desvantagem em testes de Destreza. Na regra original, a desvantagem é nos testes de resistência de Destreza."]),a(l,"","Variação: jogando na matriz de combate",192,`Regra opcional, para quem joga com grade, miniaturas ou marcadores.
Quadrados: cada quadrado tem 1,5 metro de lado.
Deslocamento: mova-se de quadrado em quadrado. Divida o deslocamento em metros por 1,5 para ter o número de quadrados. 9 metros são 6 quadrados.
Entrar em um quadrado: é preciso ter pelo menos 1 quadrado de movimento sobrando, mesmo na diagonal.
Quadrado caro: se o quadrado custa movimento a mais, como o de terreno difícil, é preciso ter o movimento todo para entrar. Para o terreno difícil, 2 quadrados.
Quinas: o movimento em diagonal não passa pela quina de uma parede, de uma árvore grande ou de outro elemento que preenche o espaço.
Alcance: para medir entre duas coisas, comece a contar no quadrado vizinho a uma delas e pare no espaço da outra, pelo caminho mais curto.
A calculadora no topo da página converte deslocamento em quadrados.`),a(d,"","Ações em combate",192,`Na sua ação, você escolhe uma das ações das regras, uma ação dada pela classe ou por uma característica especial, ou uma ação improvisada. Muitos monstros têm ações próprias no bloco de estatísticas.
As ações das regras: Ajudar, Atacar, Conjurar uma Magia, Desengajar, Disparada, Esconder, Esquivar, Preparar, Procurar e Usar um Objeto.`),a(d,"","Ajudar",192,`Em uma tarefa: a criatura que você ajuda tem vantagem no próximo teste de habilidade que fizer para a tarefa, desde que o faça antes do começo do seu próximo turno.
Em um ataque: você ajuda uma criatura amiga a atacar um alvo que está a até 1,5 metro de você, com uma finta, uma distração ou outro trabalho em equipe. Se o aliado atacar o alvo antes do seu próximo turno, a primeira jogada de ataque dele tem vantagem.`),a(d,"","Atacar",192,`Com esta ação, você faz um ataque corpo a corpo ou à distância. As regras estão em Realizando um ataque.
Mais de um ataque: certas características, como o Ataque Extra do guerreiro, permitem mais de um ataque com esta ação.`),a(d,"","Conjurar uma Magia",192,`Cada magia tem um tempo de conjuração, que pode ser uma ação, uma reação, minutos ou até horas. Por isso, conjurar nem sempre é uma ação.
Na prática: a maioria das magias tem tempo de conjuração de 1 ação, então o conjurador costuma gastar a ação do turno para conjurar.`),a(d,"","Desengajar",192,"Pelo resto do turno, o seu movimento não provoca ataques de oportunidade."),a(d,"","Disparada",192,`Você ganha movimento extra neste turno, igual ao seu deslocamento depois de aplicados os modificadores. Com 9 metros, você se move até 18 metros no turno.
Aumentos e reduções: o que muda o seu deslocamento muda o movimento extra na mesma medida. Com o deslocamento reduzido de 9 para 4,5 metros, a disparada permite até 9 metros no turno.`),a(d,"","Esconder",192,`Você faz um teste de Destreza (Furtividade) para tentar se esconder, pelas regras de Escondendo-se.
Se passar: você ganha os benefícios descritos em Atacantes e alvos não vistos.`),a(d,"","Esquivar",192,`Você se concentra só em evitar ataques. Até o começo do seu próximo turno:
Ataques contra você: toda jogada de ataque contra você tem desvantagem, se você consegue ver o atacante.
Destreza: você tem vantagem nos testes de resistência de Destreza.
Quando acaba: você perde o benefício se ficar incapacitado ou se o seu deslocamento cair para 0.`,["O livro em português diz vantagem em testes de Destreza. Na regra original, a vantagem é nos testes de resistência de Destreza."]),a(d,"","Preparar",193,`Para que serve: agir mais tarde na rodada, com a sua reação, quando algo acontecer.
O gatilho: escolha uma circunstância perceptível que dispara a reação.
A resposta: escolha a ação que fará em resposta, ou escolha mover-se até o seu deslocamento. Por exemplo, puxar a alavanca se o cultista pisar no alçapão, ou afastar-se se o goblin chegar perto.
Quando o gatilho acontece: você usa a reação logo depois dele ou ignora o gatilho.
Prazo: a ação preparada vale até o começo do seu próximo turno.
Uma reação por rodada: lembre que você só tem uma.
Preparar uma magia: você a conjura normalmente e segura a energia, que solta com a reação quando o gatilho acontece. A magia precisa ter tempo de conjuração de 1 ação, e segurar a energia exige concentração. Se a concentração é quebrada, a magia se dissipa sem efeito.
Exemplo: se você está concentrado em Teia e prepara Mísseis Mágicos, a Teia acaba. Se você sofre dano antes de soltar os Mísseis Mágicos, a concentração pode ser quebrada.`,["O livro em português diz uma reação por turno. Na regra original, é uma reação por rodada."]),a(d,"","Procurar",193,"Você dedica a atenção a achar algo. Conforme o que procura, o mestre pede um teste de Sabedoria (Percepção) ou de Inteligência (Investigação)."),a(d,"","Usar um Objeto",193,`Normalmente, você interage com um objeto enquanto faz outra coisa, como sacar a espada ao atacar. Quando o objeto exige a sua ação para ser usado, você realiza esta ação.
Mais de um objeto: ela também serve para interagir com mais de um objeto no mesmo turno.`),a(d,"","Improvisando uma ação",193,`O personagem pode tentar o que as ações das regras não cobrem, como arrombar uma porta, intimidar inimigos, sentir uma fraqueza em defesas mágicas ou pedir trégua. O limite é a imaginação e os valores de habilidade do personagem.
Como resolver: o mestre diz se a ação é possível e que jogada define o sucesso ou o fracasso, se houver.`),a(i,"","Realizando um ataque",193,`Passo 1, escolha o alvo: uma criatura, um objeto ou um local dentro do alcance do ataque.
Passo 2, determine os modificadores: o mestre define se o alvo tem cobertura e se você tem vantagem ou desvantagem. Magias, habilidades especiais e outros efeitos podem dar bônus ou penalidade à jogada.
Passo 3, resolva o ataque: faça a jogada de ataque. Se acertar, jogue o dano, a menos que o ataque tenha regra própria. Alguns ataques causam efeitos especiais além do dano ou no lugar dele.
O que conta como ataque: se você faz uma jogada de ataque, está fazendo um ataque.`),a(i,"","Jogadas de ataque",194,`A jogada: jogue um d20 e some os modificadores. Se o total for igual ou maior que a Classe de Armadura (CA) do alvo, o ataque acerta.
Modificador de habilidade: Força para ataque com arma corpo a corpo e Destreza para ataque com arma à distância. As armas com a propriedade acuidade ou arremesso fogem dessa regra.
Ataque de magia: usa a habilidade de conjuração de quem conjura.
Bônus de proficiência: você o soma quando ataca com uma arma em que tem proficiência e quando ataca com uma magia.
Monstros: usam os modificadores do bloco de estatísticas.
A calculadora no topo da página soma modificador e proficiência.`),a(i,"","Tirando 1 ou 20",194,`Com 20 no d20: o ataque acerta, sejam quais forem os modificadores e a CA do alvo, e é um acerto crítico.
Com 1 no d20: o ataque erra, sejam quais forem os modificadores e a CA do alvo.`),a(i,"","Atacantes e alvos não vistos",194,`Alvo que você não vê: desvantagem na jogada de ataque. Vale também quando você tenta adivinhar onde o alvo está ou mira em uma criatura que ouve, mas não vê.
Lugar errado: se o alvo não está onde você mirou, o ataque erra automaticamente. O mestre costuma dizer só que o ataque errou, sem revelar se você acertou a posição.
Criatura que não vê você: você tem vantagem nas jogadas de ataque contra ela.
Revelar-se: se você está escondido, sem ser visto nem ouvido, e ataca, revela a sua posição, acerte ou erre.`),a(i,"","Ataques à distância",195,`Distância única: se o ataque tem uma distância só, como o de uma magia, você não ataca um alvo além dela.
Duas distâncias: o número menor é a distância normal, e o maior é a distância longa. Além da normal, a jogada de ataque tem desvantagem. Além da longa, você não ataca.
Com inimigo colado: você tem desvantagem na jogada de ataque à distância, com arma, magia ou outro meio, se está a até 1,5 metro de uma criatura hostil que vê você e não está incapacitada.`),a(i,"","Ataques corpo a corpo",195,`Alcance: a maioria das criaturas tem alcance de 1,5 metro e ataca alvos a até essa distância. Certas criaturas, em geral maiores que Médias, têm alcance maior, como diz a descrição delas.
Com o quê: em geral, uma arma empunhada. Monstros usam garras, chifres, dentes, tentáculos ou outra parte do corpo. Algumas magias também pedem um ataque corpo a corpo.
Ataque desarmado: soco, chute, cabeçada ou golpe parecido, que não conta como arma. Se acerta, causa dano de concussão igual a 1 + o seu modificador de Força. Você tem proficiência com os seus ataques desarmados.`),a(i,"","Ataques de oportunidade",195,`Quando: uma criatura hostil que você vê sai do seu alcance.
Como: você usa a reação para fazer um ataque corpo a corpo contra ela. O ataque acontece um instante antes de ela sair do alcance.
Como evitar: com a ação Desengajar.
Não provoca: teletransporte, e ser movido por alguém ou por algo sem usar o próprio movimento, a ação ou a reação. Ser arremessado por uma explosão ou cair por causa da gravidade não provoca.`),a(i,"","Combater com duas armas",195,`Quando você realiza a ação Atacar e ataca com uma arma corpo a corpo leve que empunha em uma mão, pode usar a ação bônus para atacar com outra arma corpo a corpo leve, que empunha na outra mão.
Dano do ataque extra: sem o modificador de habilidade, a menos que ele seja negativo.
Arremesso: se a arma tem a propriedade arremesso, você pode arremessá-la em vez de atacar corpo a corpo com ela.`),a(i,"","Agarrar",195,`O que é: um ataque corpo a corpo especial, feito com a ação Atacar. Se você tem mais de um ataque na ação, o agarrão substitui um deles.
Alvo: até uma categoria de tamanho maior que você e dentro do seu alcance.
Como: com pelo menos uma mão livre, faça um teste de Força (Atletismo) resistido pelo teste de Força (Atletismo) ou de Destreza (Acrobacia) do alvo, que escolhe qual usar.
Se você vence: o alvo fica com a condição agarrado. Você pode soltá-lo quando quiser, sem gastar ação.
Escapar: a criatura agarrada usa a ação e precisa vencer um teste de Força (Atletismo) ou de Destreza (Acrobacia) resistido pelo seu teste de Força (Atletismo).
Mover a criatura agarrada: você a arrasta ou carrega ao se mover, mas o seu deslocamento cai pela metade, a menos que ela seja duas ou mais categorias de tamanho menor que você.
Os nomes no livro: a edição em português chama esta manobra de agarrão.`),a(i,"","Empurrar",195,`O que é: um ataque corpo a corpo especial, feito com a ação Atacar, para derrubar a criatura ou afastá-la. Se você tem mais de um ataque na ação, ele substitui um deles.
Alvo: até uma categoria de tamanho maior que você e dentro do seu alcance.
Como: faça um teste de Força (Atletismo) resistido pelo teste de Força (Atletismo) ou de Destreza (Acrobacia) do alvo, que escolhe qual usar.
Se você vence: escolha entre derrubar o alvo, que fica caído, e empurrá-lo 1,5 metro para longe de você.
Os nomes no livro: a edição em português chama esta manobra de encontrão.`),a(i,"","Testes resistidos em combate",195,"Agarrar e empurrar são os testes resistidos mais comuns que usam uma ação em combate. O mestre pode usá-los como modelo para improvisar outros."),a(i,"","Cobertura",196,`O que dá cobertura: paredes, árvores, criaturas e outros obstáculos. Só vale quando o ataque ou o efeito vem do outro lado da cobertura.
Não soma: com várias fontes de cobertura, vale só a de maior grau.
Meia cobertura: +2 na CA e nos testes de resistência de Destreza. O obstáculo esconde pelo menos metade do corpo: uma mureta, um móvel grande, um tronco estreito ou uma criatura, inimiga ou amiga.
Três quartos de cobertura: +5 na CA e nos testes de resistência de Destreza. O obstáculo esconde pelo menos três quartos do corpo: uma grade levadiça, uma seteira ou um tronco grosso.
Cobertura total: o alvo não pode ser alvo direto de um ataque nem de uma magia, embora algumas magias o alcancem ao incluí-lo na área de efeito. O alvo está completamente escondido pelo obstáculo.
Os nomes no livro: a edição em português também chama os três quartos de cobertura de cobertura superior.`),a(n,"","Pontos de vida",196,`O que representam: a soma de resistência física e mental, vontade de viver e sorte.
Pontos de vida atuais: qualquer número entre o máximo e 0. Mudam quando a criatura sofre dano ou recebe cura.
Dano: todo dano sofrido é subtraído dos pontos de vida.
Sem penalidade até zerar: perder pontos de vida não afeta as capacidades da criatura até ela chegar a 0.
Como descrever: entre a metade e o máximo, em geral não há sinal de ferimento. Abaixo da metade, aparecem cortes e contusões. O golpe que leva a 0 acerta em cheio, deixando um ferimento que sangra, outro trauma ou só a inconsciência.`),a(n,"","Jogadas de dano",196,`A jogada: cada arma, magia e habilidade de monstro diz o dano que causa. Jogue os dados de dano, some os modificadores e aplique ao alvo. Armas mágicas, habilidades especiais e outros fatores podem dar bônus.
Com arma: some ao dano o mesmo modificador de habilidade usado na jogada de ataque.
Com magia: a magia diz quais dados jogar e se há modificador a somar.
Vários alvos: se uma magia ou outro efeito causa dano a mais de um alvo ao mesmo tempo, o dano é jogado uma vez só para todos, como na Bola de Fogo.`),a(n,"","Acertos críticos",196,`A regra: jogue duas vezes todos os dados de dano do ataque e some tudo. Depois, some os modificadores normalmente, uma vez só.
Para agilizar: jogue todos os dados de uma vez.
Exemplo: um crítico com adaga causa 2d4 de dano em vez de 1d4, mais o modificador de habilidade.
Outros dados: se o ataque tem outros dados de dano, como os do Ataque Furtivo do ladino, eles também são jogados duas vezes.`),a(n,"","Tipos de dano",196,`Os tipos de dano não têm regra própria, mas outras regras dependem deles, como a resistência a dano.
Ácido: o sopro corrosivo de um dragão negro e as enzimas de um pudim negro.
Concussão: força bruta, como martelos, quedas e constrição.
Cortante: espadas, machados e garras de monstros.
Elétrico: a magia Relâmpago e o sopro de um dragão azul.
Energia: energia mágica pura concentrada para ferir. Quase sempre vem de magias, como Mísseis Mágicos e Arma Espiritual.
Fogo: o sopro de um dragão vermelho e as muitas magias que criam chamas.
Frio: o frio da lança de um diabo do gelo e o sopro de um dragão branco.
Necrótico: causado por certos mortos-vivos e por magias como Toque Arrepiante. Faz definhar a matéria e até a alma.
Perfurante: ataques que furam e empalam, como lanças e mordidas de monstros.
Psíquico: habilidades mentais, como a rajada psiônica de um devorador de mentes.
Radiante: a magia Coluna de Chamas do clérigo e a arma de um anjo. Queima a carne como fogo e sobrecarrega o espírito.
Trovejante: um estrondo de som, como o da magia Onda Trovejante.
Veneno: ferrões venenosos e o gás do sopro de um dragão verde.`),a(n,"","Resistência e vulnerabilidade a dano",197,`Resistência: o dano daquele tipo é reduzido à metade contra a criatura ou o objeto.
Vulnerabilidade: o dano daquele tipo é dobrado.
Ordem: resistência e vulnerabilidade entram depois de todos os outros modificadores de dano.
Exemplo: uma criatura com resistência a concussão sofre um ataque de 25 de dano de concussão dentro de uma aura que reduz todo dano em 5. Primeiro saem os 5, ficando 20, e depois a metade: ela sofre 10.
Não acumulam: várias resistências ou vulnerabilidades ao mesmo tipo de dano contam como uma. Com resistência a fogo e a todo dano não mágico, o fogo não mágico é reduzido à metade, não a um quarto.`),a(n,"","Cura",197,`O dano não é permanente, a menos que mate. O descanso recupera pontos de vida, e a magia, como Curar Ferimentos ou uma poção de cura, remove dano na hora.
Como conta: os pontos de vida recuperados são somados aos atuais, sem passar do máximo. O que passa se perde. Um patrulheiro com 14 de 20 pontos de vida que recebe 8 de cura recupera 6.
Mortos: uma criatura morta não recupera pontos de vida até uma magia como Reviver devolver a vida a ela.`),a(n,"","Caindo a 0 pontos de vida",197,`Ao cair a 0 pontos de vida, você morre na hora ou fica inconsciente.
Morte instantânea: se o dano leva você a 0 e o dano que sobra é igual ou maior que o seu máximo de pontos de vida, você morre.
Exemplo: uma clériga com máximo de 12 e 6 pontos de vida atuais sofre 18 de dano. Ela vai a 0 e sobram 12, que igualam o máximo. Ela morre.
Inconsciente: se o dano leva você a 0 e não mata, você cai inconsciente. A inconsciência acaba quando você recupera qualquer ponto de vida.`),a(n,"","Testes de resistência contra a morte",197,`Quando: toda vez que você começa o turno com 0 pontos de vida.
A jogada: um d20 puro, sem valor de habilidade. Só magias e características que melhoram testes de resistência ajudam.
Resultado: 10 ou mais é sucesso. 9 ou menos é fracasso.
Três sucessos: você fica estável.
Três fracassos: você morre.
Contagem: sucessos e fracassos não precisam ser seguidos. Anote os dois até juntar três de um tipo. As duas contagens zeram quando você recupera qualquer ponto de vida ou fica estável.
Tirando 1: conta como dois fracassos.
Tirando 20: você recupera 1 ponto de vida.
Dano com 0 pontos de vida: qualquer dano dá um fracasso. Se for de acerto crítico, dá dois. Se o dano for igual ou maior que o seu máximo de pontos de vida, você morre na hora.`),a(n,"","Estabilizando uma criatura",197,`O melhor: curar a criatura que está com 0 pontos de vida. Sem cura, dá para ao menos estabilizá-la, para que não morra por fracassos nos testes contra a morte.
Primeiros socorros: use a ação para socorrer uma criatura inconsciente, com um teste de Sabedoria (Medicina) CD 10.
Estável: a criatura não faz testes contra a morte, mesmo com 0 pontos de vida, mas continua inconsciente.
Se sofrer dano: deixa de estar estável e volta a fazer os testes.
Sem cura: a criatura estável recupera 1 ponto de vida depois de 1d4 horas.`),a(n,"","Monstros e morte",198,`A maioria dos mestres dá o monstro por morto no instante em que ele chega a 0 pontos de vida, sem inconsciência nem testes contra a morte.
Exceções: vilões poderosos e personagens especiais do mestre podem cair inconscientes e seguir as regras dos personagens dos jogadores.`),a(n,"","Nocauteando uma criatura",198,`Quando o atacante leva uma criatura a 0 pontos de vida com um ataque corpo a corpo, pode nocauteá-la em vez de matar.
Quando escolher: no instante em que o dano é causado.
Resultado: a criatura cai inconsciente e está estável.`),a(n,"","Pontos de vida temporários",198,`O que são: uma reserva contra dano, dada por certas magias e habilidades. Não são pontos de vida de verdade.
Dano: os temporários saem primeiro, e o que sobra do dano vai para os pontos de vida atuais. Com 5 temporários e 7 de dano, você perde os 5 e sofre 2.
Além do máximo: como são separados, podem passar do seu máximo de pontos de vida. Dá para estar com a vida cheia e receber temporários.
Cura: não recupera pontos de vida temporários.
Não somam: se você tem temporários e recebe mais, escolhe entre manter os que tem e ficar com os novos. Com 10, recebendo 12, você fica com 12 ou com 10, não com 22.
Com 0 pontos de vida: receber temporários não acorda nem estabiliza você. Eles ainda absorvem dano, mas só cura de verdade salva.
Duração: se a característica não diz, duram até acabar ou até você terminar um descanso longo.`),a(A,"","Montaria em combate",198,`Quem serve de montaria: uma criatura disposta, pelo menos uma categoria de tamanho maior que o cavaleiro e com anatomia adequada.
Montar e desmontar: uma vez durante o seu movimento, você monta ou desmonta uma criatura que está a até 1,5 metro. Custa metade do seu deslocamento. Com 9 metros, gasta 4,5. Sem esse tanto sobrando, ou com deslocamento 0, não dá.
Montaria movida à força: se um efeito move a montaria contra a vontade dela com você em cima, faça um teste de resistência de Destreza CD 10. Se falhar, você cai dela e fica caído a até 1,5 metro.
Você derrubado: se você é derrubado enquanto está montado, faz o mesmo teste.
Montaria derrubada: você pode usar a reação para desmontar enquanto ela cai e ficar de pé. Sem isso, você desmonta e fica caído a até 1,5 metro dela.`,["O livro em português não traz a CD do teste. Na regra original, o teste de resistência de Destreza é CD 10."]),a(A,"","Controlando uma montaria",198,`Montado, você escolhe entre controlar a montaria e deixá-la agir por conta própria. Criaturas inteligentes, como dragões, agem por conta própria.
Quem pode ser controlada: só a montaria treinada para aceitar cavaleiro. Cavalos domesticados, burros e criaturas parecidas costumam ter esse treino.
Montaria controlada: a iniciativa dela passa a ser a sua. Ela se move como você manda e só tem três ações: Disparada, Desengajar e Esquivar. Pode se mover e agir no mesmo turno em que foi montada.
Montaria independente: mantém o lugar dela na iniciativa, não tem restrição de ações e se move e age como quer. Pode fugir da luta, correr para atacar e devorar um inimigo ferido ou agir de outro modo contra a sua vontade.
Ataque de oportunidade: nos dois casos, se a montaria provoca um ataque de oportunidade com você em cima, o atacante escolhe atacar você ou a montaria.`),a(A,"","Combate submerso",198,`Ataque corpo a corpo com arma: a criatura sem deslocamento de natação, natural ou dado por magia, tem desvantagem na jogada de ataque, a menos que a arma seja adaga, azagaia, espada curta, lança ou tridente.
Ataque à distância com arma: erra automaticamente o alvo além da distância normal. Dentro da distância normal, tem desvantagem, a menos que a arma seja uma besta, uma rede ou uma arma arremessada como a azagaia, o que inclui lança, tridente e dardo.
Fogo: criaturas e objetos totalmente submersos têm resistência a dano de fogo.`),a(s,"","Como funcionam as condições",289,`O que são: alterações nas capacidades da criatura, causadas por uma magia ou por outro efeito. A maioria prejudica, como cego. Algumas ajudam, como invisível.
Quando acabam: quando são remediadas, como levantar-se para deixar de estar caído, ou quando termina a duração dada pelo efeito que as impôs.
Não se agravam: se mais de um efeito impõe a mesma condição, cada aplicação tem a própria duração, mas o efeito não piora. A criatura tem a condição ou não tem.
As condições: agarrado, amedrontado, atordoado, caído, cego, enfeitiçado, envenenado, impedido, incapacitado, inconsciente, invisível, paralisado, petrificado e surdo, mais a exaustão.`),a(s,"","Agarrado",289,`Deslocamento: passa a ser 0, e a criatura não aproveita nenhum bônus de deslocamento.
Acaba se: quem a agarrou ficar incapacitado.
Acaba também se: um efeito tirar a criatura do alcance de quem a agarrou ou do efeito que a prende, como quando a magia Onda Trovejante a arremessa para longe.`),a(s,"","Amedrontado",289,`Desvantagem: em testes de habilidade e jogadas de ataque, enquanto a fonte do medo estiver na linha de visão da criatura.
Movimento: ela não se aproxima da fonte do medo por vontade própria.`),a(s,"","Atordoado",289,`Incapacitada: ela não realiza ações nem reações. Ela não se move e só fala com hesitação.
Testes de resistência: falha automaticamente nos de Força e de Destreza.
Ataques contra ela: têm vantagem.`),a(s,"","Caído",289,`Movimento: a criatura só pode rastejar, a menos que se levante, o que encerra a condição.
Ataques dela: têm desvantagem.
Ataques contra ela: têm vantagem se o atacante está a até 1,5 metro. De mais longe, têm desvantagem.
Veja também: a regra Estar caído, com o custo de levantar e de rastejar.`),a(s,"","Cego",289,`Visão: a criatura não enxerga e falha automaticamente em todo teste de habilidade que depende da visão.
Ataques contra ela: têm vantagem.
Ataques dela: têm desvantagem.`),a(s,"","Enfeitiçado",290,`Sem agressão: a criatura não ataca quem a enfeitiçou nem o escolhe como alvo de habilidades ou efeitos mágicos nocivos.
Interação social: quem a enfeitiçou tem vantagem nos testes de habilidade feitos para interagir socialmente com ela.`),a(s,"","Envenenado",290,"Desvantagem: em jogadas de ataque e em testes de habilidade."),a(s,"","Impedido",290,`Deslocamento: passa a ser 0, e a criatura não aproveita nenhum bônus de deslocamento.
Ataques contra ela: têm vantagem.
Ataques dela: têm desvantagem.
Testes de resistência: desvantagem nos de Destreza.`),a(s,"","Incapacitado",290,`A criatura não realiza ações nem reações.
Consequência: quem não realiza ações também não tem ação bônus, e a concentração em uma magia é perdida.`),a(s,"","Inconsciente",290,`Incapacitada: ela não realiza ações nem reações. Ela não se move, não fala e não percebe o que está em volta.
Ao cair: larga tudo o que segura e fica caída.
Testes de resistência: falha automaticamente nos de Força e de Destreza.
Ataques contra ela: têm vantagem.
Crítico: todo ataque que a acerta é um acerto crítico, se o atacante está a até 1,5 metro.`),a(s,"","Invisível",291,`Não é vista: é impossível ver a criatura sem magia ou sentido especial. Para se esconder, ela conta como em área pesadamente obscurecida.
Ainda deixa pistas: o lugar em que ela está pode ser descoberto pelo barulho que faz ou pelos rastros que deixa.
Ataques contra ela: têm desvantagem.
Ataques dela: têm vantagem.`),a(s,"","Paralisado",291,`Incapacitada: ela não realiza ações nem reações. Ela não se move nem fala.
Testes de resistência: falha automaticamente nos de Força e de Destreza.
Ataques contra ela: têm vantagem.
Crítico: todo ataque que a acerta é um acerto crítico, se o atacante está a até 1,5 metro.`),a(s,"","Petrificado",291,`Transformação: a criatura vira uma substância sólida e inanimada, em geral pedra, junto com os objetos não mágicos que veste ou carrega. O peso dela é multiplicado por dez, e ela para de envelhecer.
Incapacitada: ela não realiza ações nem reações. Ela não se move, não fala e não percebe o que está em volta.
Ataques contra ela: têm vantagem.
Testes de resistência: falha automaticamente nos de Força e de Destreza.
Dano: tem resistência a todos os tipos de dano.
Veneno e doença: é imune. Um veneno ou uma doença que já estava no corpo fica suspenso, não neutralizado.`),a(s,"","Surdo",291,"Audição: a criatura não ouve e falha automaticamente em todo teste de habilidade que depende da audição."),a(s,"","Exaustão",290,`De onde vem: de certas habilidades especiais e de perigos do ambiente, como a fome e a exposição prolongada a frio ou calor extremos. É medida em seis níveis, e o efeito que a causa diz quantos níveis a criatura sofre.
Nível 1: desvantagem em testes de habilidade.
Nível 2: deslocamento reduzido à metade.
Nível 3: desvantagem em jogadas de ataque e em testes de resistência.
Nível 4: máximo de pontos de vida reduzido à metade.
Nível 5: deslocamento reduzido a 0.
Nível 6: morte.
Acumula: a criatura sofre o efeito do nível atual e de todos os níveis abaixo. No nível 2, ela tem o deslocamento pela metade e a desvantagem em testes de habilidade.
Somando níveis: se a criatura já exausta sofre outro efeito de exaustão, o nível sobe na quantidade que o efeito indica.
Remover: um efeito que remove exaustão reduz o nível na quantidade que indica. Abaixo do nível 1, todos os efeitos somem.
Descanso longo: terminar um descanso longo reduz a exaustão em 1 nível, desde que a criatura também tenha comido e bebido.
Voltar da morte: ser trazida de volta da morte também reduz a exaustão em 1 nível.`,["Voltar da morte: o apêndice do livro em português não traz esta frase. Na regra original, ser trazida de volta da morte reduz a exaustão em 1 nível."]),a(e,"","O que é uma magia",201,`Uma magia é um efeito mágico delimitado. O conjurador recolhe a magia bruta que permeia o mundo, dá a ela uma forma específica e a libera, quase sempre em segundos.
O que faz: pode ser ferramenta, arma ou proteção. Causa dano ou o desfaz, impõe ou remove condições, drena a energia vital ou devolve a vida.
Regras comuns: as classes aprendem e preparam magias de modos diferentes, e os monstros as usam à maneira deles, mas toda magia segue as regras de conjuração.`),a(e,"","Nível da magia",201,`De 0 a 9: o nível indica o poder da magia. Os truques são de nível 0.
Não é o nível do personagem: quanto maior o nível da magia, maior o nível exigido do conjurador, mas os dois não coincidem. Em geral, é preciso estar no 17º nível para conjurar magias de 9º nível.`),a(e,"","Magias conhecidas e preparadas",201,`Para conjurar, é preciso ter a magia fixada na mente ou ter acesso a ela por um item mágico.
Magias conhecidas: algumas classes têm uma lista limitada de magias sempre na mente, como o bardo e o feiticeiro. Muitos monstros conjuradores também.
Magias preparadas: outras classes, como o clérigo e o mago, passam por um processo de preparação, que varia conforme a classe.
Quantas: o número de magias fixadas na mente ao mesmo tempo depende do nível do personagem.`),a(e,"","Conjurando com armadura",201,"Para conjurar, você precisa ter proficiência com a armadura que está vestindo. Sem a proficiência, a armadura distrai e atrapalha demais, e você não conjura."),a(e,"","Espaços de magia",201,`Limite: seja qual for o número de magias conhecidas ou preparadas, o conjurador só conjura um número limitado delas antes de descansar. A tabela de cada classe conjuradora, exceto a do bruxo, mostra quantos espaços de cada nível o personagem tem.
Gastar: ao conjurar, você gasta um espaço do nível da magia ou de nível maior.
Tamanho: uma magia de 1º nível cabe em um espaço de qualquer nível. Uma de 9º nível só cabe em um espaço de 9º nível.
Exemplo: uma maga de 3º nível tem quatro espaços de 1º nível e dois de 2º nível. Ao conjurar Mísseis Mágicos no 1º nível, fica com três espaços de 1º nível.
Recuperar: terminar um descanso longo devolve todos os espaços gastos.
Sem espaços: alguns personagens e monstros têm habilidades que conjuram magias sem gastar espaço, como o monge do Caminho dos Quatro Elementos e o bruxo com certas invocações místicas.`),a(e,"","Conjurando em um nível superior",201,`Quando você conjura uma magia com um espaço de nível maior que o dela, a magia assume o nível do espaço. Mísseis Mágicos em um espaço de 2º nível é uma magia de 2º nível.
Efeito maior: algumas magias, como Mísseis Mágicos e Curar Ferimentos, ficam mais fortes em nível superior, como diz a descrição de cada uma.`),a(e,"","Truques",201,"Um truque é uma magia de nível 0, conjurada à vontade, sem gastar espaço de magia e sem precisar ser preparada."),a(e,"","Rituais",201,`Magias com a marca ritual podem ser conjuradas pelas regras normais ou como ritual.
Tempo: a versão em ritual leva 10 minutos a mais que o tempo normal de conjuração.
Sem espaço: o ritual não gasta espaço de magia. Por isso, não pode ser conjurado em nível superior.
Quem pode: é preciso ter uma característica que permita conjurar rituais, como a do clérigo e a do druida.
A magia: precisa estar preparada ou na lista de magias conhecidas, a menos que a característica de ritual diga outra coisa, como a do mago.`),a(e,"","Tempo de conjuração",202,`A maioria das magias pede uma ação. Algumas pedem uma ação bônus, uma reação ou bem mais tempo.
Ação bônus: a magia é especialmente rápida. Você usa a ação bônus do turno, se ainda não a gastou. No mesmo turno, você não conjura outra magia, exceto um truque com tempo de conjuração de 1 ação.
Reação: a magia é conjurada em uma fração de segundo, em resposta a um evento. A descrição dela diz exatamente quando.
Tempos maiores: certas magias, incluindo as conjuradas como ritual, levam minutos ou horas. Você gasta a ação em cada turno da conjuração e mantém a concentração o tempo todo. Se a concentração é quebrada, a magia falha, mas o espaço não é gasto. Para tentar de novo, recomece do início.`),a(e,"","Alcance",202,`O alvo precisa estar dentro do alcance da magia. Em Mísseis Mágicos, o alvo é uma criatura. Em Bola de Fogo, é o ponto do espaço onde ela explode.
Em metros: é como a maioria das magias traz o alcance.
Toque: a magia só afeta uma criatura que você toca, o que inclui você.
Pessoal: a magia afeta só você. As que criam um cone ou uma linha a partir de você também têm alcance pessoal, porque você é o ponto de origem.
Depois de conjurada: os efeitos da magia não ficam limitados pelo alcance, a menos que a descrição diga.`),a(e,"","Componentes",203,`São os requisitos físicos para conjurar. Sem um ou mais dos componentes exigidos, você não conjura a magia.
Verbal (V): entoar palavras místicas. O que importa é a combinação de sons, com tom e ressonância certos. Quem está amordaçado ou em uma área de silêncio, como a da magia Silêncio, não conjura magia com componente verbal.
Somático (S): gestos, vigorosos ou intricados. É preciso ter pelo menos uma mão livre.
Material (M): objetos específicos, listados entre parênteses. Uma bolsa de componentes ou um foco de conjuração substitui os componentes indicados.
Componente com custo: se a magia indica um custo para o componente, você precisa ter aquele componente específico.
Componente consumido: se a magia diz que consome o componente, você precisa fornecer um a cada conjuração.
Mão livre: é preciso uma mão livre para manusear os componentes materiais ou segurar o foco. Pode ser a mesma mão dos gestos somáticos.`),a(e,"","Duração",203,`É o tempo que a magia persiste, em rodadas, minutos, horas ou até anos. Algumas duram até serem dissipadas ou destruídas.
Instantânea: a magia fere, cura, cria ou altera uma criatura ou um objeto de um modo que não pode ser dissipado, porque a mágica só existe por um instante.`),a(e,"","Concentração",203,`Algumas magias exigem concentração para continuar ativas. Se você perde a concentração, a magia acaba.
Onde aparece: no campo Duração da magia, com o tempo máximo de concentração.
Encerrar: você pode parar de se concentrar a qualquer momento, sem gastar ação.
Não atrapalha: atividade normal, como mover-se e atacar.
Outra magia de concentração: conjurar outra magia que exige concentração faz você perder a primeira. Não dá para se concentrar em duas ao mesmo tempo.
Sofrer dano: faça um teste de resistência de Constituição. A CD é 10 ou metade do dano sofrido, o que for maior. Dano de várias fontes, como uma flecha e o sopro de um dragão, pede um teste para cada fonte.
Incapacitado ou morto: você perde a concentração.
Ambiente: o mestre pode pedir um teste de resistência de Constituição CD 10 por um fenômeno do ambiente, como uma onda que atinge você em um navio na tempestade.
A conta: com 21 de dano ou menos, a CD é 10. Acima disso, é metade do dano, arredondada para baixo.`),a(e,"","As escolas de magia",203,`As oito escolas descrevem as magias. Não têm regra própria, mas algumas regras se referem a elas.
Abjuração: protege. Cria barreiras mágicas, anula efeitos nocivos, fere invasores ou bane criaturas para outros planos.
Adivinhação: revela informação, como segredos esquecidos, vislumbres do futuro, o lugar de coisas escondidas, a verdade por trás de ilusões e visões de lugares ou pessoas distantes.
Conjuração: transporta objetos e criaturas de um lugar a outro. Invoca criaturas ou objetos para perto do conjurador, teletransporta ou cria objetos e efeitos do nada.
Encantamento: afeta a mente dos outros, influenciando ou controlando o comportamento. Faz o inimigo ver você como amigo, força uma criatura a agir de certo modo ou a controla como marionete.
Evocação: manipula a energia mágica para produzir um efeito. Cria rajadas de fogo ou de raio, ou canaliza energia positiva para curar.
Ilusão: engana os sentidos ou a mente. Faz ver o que não existe, deixar de ver o que existe, ouvir sons fantasmas ou lembrar do que nunca aconteceu.
Necromancia: manipula as energias da vida e da morte. Dá uma reserva extra de força vital, drena a energia de outra criatura, cria mortos-vivos ou traz os mortos de volta.
Transmutação: muda as propriedades de uma criatura, de um objeto ou do ambiente. Transforma um inimigo em criatura inofensiva, fortalece um aliado, move um objeto ao comando do conjurador ou acelera a cura natural.`),a(e,"","Alvos",204,`A magia diz se o alvo é uma ou mais criaturas, objetos ou o ponto de origem de uma área de efeito.
O alvo percebe: se a magia não tem efeito perceptível, a criatura pode nem saber que foi alvo. Um relâmpago é óbvio. Uma tentativa sutil de ler pensamentos costuma passar despercebida, a menos que a magia diga outra coisa.
Caminho livre: para mirar em algo, você precisa de um caminho livre até lá. O alvo não pode estar atrás de cobertura total.
Ponto que você não vê: se você coloca uma área de efeito em um ponto que não vê e há uma obstrução no caminho, como uma parede, o ponto de origem surge no lado de cá da obstrução.
Você como alvo: se a magia pede uma criatura à sua escolha, você pode escolher a si mesmo, a menos que ela exija criatura hostil ou outra que não você. Se você está na área de efeito de uma magia sua, pode ser alvo dela.`),a(e,"","Áreas de efeito",204,`Toda área de efeito tem um ponto de origem, de onde a energia da magia irrompe. Em geral é um ponto no espaço, mas algumas magias partem de uma criatura ou de um objeto.
Linhas retas: o efeito se espalha em linhas retas a partir do ponto de origem. O lugar que nenhuma linha reta desobstruída alcança fica fora da área. Para bloquear, a obstrução precisa dar cobertura total.
Cilindro: o ponto de origem é o centro de um círculo de raio dado pela magia, no chão ou na altura do efeito. A energia vai do centro à borda do círculo, formando a base, e sobe da base ou desce do topo pela altura do cilindro. O ponto de origem faz parte da área.
Cone: estende-se na direção que você escolhe, a partir do ponto de origem. A largura do cone em um ponto é igual à distância desse ponto até a origem. O ponto de origem não faz parte da área, a menos que você decida que faz.
Cubo: você escolhe o ponto de origem em qualquer lugar de uma das faces. O tamanho é o comprimento de cada lado. O ponto de origem não faz parte da área, a menos que você decida que faz.
Esfera: expande-se a partir do ponto de origem, e o tamanho é o raio. O ponto de origem faz parte da área.
Linha: estende-se do ponto de origem em linha reta, pelo comprimento dado, e cobre a largura dada. O ponto de origem não faz parte da área, a menos que você decida que faz.`),a(e,"","CD e ataque de magia",205,`Testes de resistência: muitas magias dão ao alvo um teste de resistência para evitar parte dos efeitos ou todos. A magia diz qual habilidade o alvo usa e o que acontece no sucesso e no fracasso.
CD das suas magias: 8 + o seu modificador da habilidade de conjuração + o seu bônus de proficiência + modificadores especiais.
Jogada de ataque de magia: algumas magias pedem uma jogada de ataque para ver se o efeito acerta o alvo.
Bônus de ataque de magia: o seu modificador da habilidade de conjuração + o seu bônus de proficiência.
À distância com inimigo colado: a maioria desses ataques é à distância. Você tem desvantagem se está a até 1,5 metro de uma criatura hostil que vê você e não está incapacitada.
Habilidade de conjuração: Inteligência para o mago. Sabedoria para o clérigo, o druida e o patrulheiro. Carisma para o bardo, o bruxo, o feiticeiro e o paladino.
A calculadora no topo da página dá a CD e o bônus de ataque.`),a(e,"","Combinando efeitos mágicos",205,`Magias diferentes: os efeitos se somam enquanto as durações coincidem.
A mesma magia: conjurada mais de uma vez, não soma. Vale o efeito mais forte, como o bônus maior, enquanto as durações coincidem. Se os efeitos são igualmente fortes, vale o mais recente.
Exemplo: dois clérigos conjuram Bênção no mesmo alvo. Ele ganha o benefício uma vez só e não joga dois dados de bônus.`,["O livro em português não diz o que acontece quando os efeitos têm a mesma força. Na regra original, vale o mais recente."]),a(e,"","Magia arcana e magia divina",205,`Arcana: as magias do mago, do bruxo, do feiticeiro e do bardo, e também as do cavaleiro místico e do trapaceiro arcano.
Divina: as magias do clérigo, do druida, do paladino e do patrulheiro.
Na regra: a divisão descreve a origem do poder e não muda como a magia é conjurada.`),a(j,"","Avanço de personagem",15,`O nível do personagem sobe com os pontos de experiência (XP). A cada nível, ele ganha as características da classe e 1 Dado de Vida.
`+N.map((o,t)=>"Nível "+(t+1)+": "+o.toLocaleString("pt-BR")+" XP, bônus de proficiência +"+T(t+1)).join(`
`)+`
Pontos de vida ao subir de nível: jogue o Dado de Vida da classe e some o modificador de Constituição, ou use o valor fixo da classe. O mínimo é 1 ponto de vida por nível.
Valores de habilidade: nenhum aumento de classe leva um valor de habilidade acima de 20.`),a(p,"","Multiclasse",163,`Regra opcional: só vale se o mestre permitir.
O que é: ao subir de nível, você pode ganhar um nível em uma classe nova em vez de avançar na classe atual.
Nível de personagem: é a soma dos níveis em todas as classes. Três níveis de mago e dois de guerreiro fazem um personagem de 5º nível.
Liberdade: você pode ficar quase todo na classe original, com poucos níveis em outra, mudar de rumo de vez ou até começar uma terceira ou quarta classe. Em troca da versatilidade, perde foco em relação a quem tem uma classe só.
Equipamento inicial: você só recebe o da sua primeira classe.
Como se escreve: guerreiro 4/ladino 1.`),a(p,"","Pré-requisitos de multiclasse",163,`Para ganhar um nível em uma classe nova, você precisa cumprir o valor de habilidade mínimo da classe atual e o da classe nova. Um bárbaro que quer níveis de druida precisa de Força 13 e de Sabedoria 13.
Bárbaro: Força 13.
Bardo: Carisma 13.
Bruxo: Carisma 13.
Clérigo: Sabedoria 13.
Druida: Sabedoria 13.
Feiticeiro: Carisma 13.
Guerreiro: Força 13 ou Destreza 13.
Ladino: Destreza 13.
Mago: Inteligência 13.
Monge: Destreza 13 e Sabedoria 13.
Paladino: Força 13 e Carisma 13.
Patrulheiro: Destreza 13 e Sabedoria 13.`),a(p,"","Experiência, pontos de vida e proficiência na multiclasse",163,`Pontos de experiência: o XP para subir de nível segue o nível de personagem total, não o nível em uma classe. Um clérigo 6/guerreiro 1 precisa do XP do 8º nível para ganhar o segundo nível de guerreiro ou o sétimo de clérigo.
Pontos de vida: da classe nova, você ganha os pontos de vida dos níveis depois do 1º. Os pontos de vida de 1º nível de uma classe só valem para o personagem de 1º nível.
Dados de Vida: some os Dados de Vida de todas as classes. Se são do mesmo tipo, junte tudo: um paladino 5/guerreiro 5 tem dez d10. Se são de tipos diferentes, anote em separado: um paladino 5/clérigo 5 tem cinco d10 e cinco d8.
Bônus de proficiência: segue o nível de personagem total. Um guerreiro 3/ladino 2 tem o bônus de um personagem de 5º nível, +3.`),a(p,"","Proficiências de multiclasse",164,`Ao ganhar o primeiro nível em uma classe que não é a sua primeira, você recebe só parte das proficiências iniciais dela.
Bárbaro: escudos, armas simples e armas marciais.
Bardo: armaduras leves, uma perícia à sua escolha e um instrumento musical à sua escolha.
Bruxo: armaduras leves e armas simples.
Clérigo: armaduras leves, armaduras médias e escudos.
Druida: armaduras leves, armaduras médias e escudos. O druida não usa armadura nem escudo de metal.
Feiticeiro: nenhuma.
Guerreiro: armaduras leves, armaduras médias, escudos, armas simples e armas marciais.
Ladino: armaduras leves, uma perícia da lista da classe e ferramentas de ladrão.
Mago: nenhuma.
Monge: armas simples e espadas curtas.
Paladino: armaduras leves, armaduras médias, escudos, armas simples e armas marciais.
Patrulheiro: armaduras leves, armaduras médias, escudos, armas simples, armas marciais e uma perícia da lista da classe.
Não vêm: os testes de resistência da classe nova. Você fica só com os da primeira classe.`),a(p,"","Características de classe na multiclasse",164,`Ao ganhar um nível em uma classe, você recebe as características daquele nível. Quatro delas têm regra própria na multiclasse.
Canalizar Divindade: se você já tem a característica e ganha um nível em outra classe que também a dá, fica com os efeitos das duas classes, mas não com usos a mais. Usos adicionais só vêm quando um nível de classe diz isso. Um clérigo 6/paladino 4 usa Canalizar Divindade duas vezes entre descansos, porque o nível de clérigo já dá o segundo uso, e escolhe a cada uso qualquer efeito das duas classes.
Ataque Extra: a característica de mais de uma classe não soma. Você não faz mais de dois ataques com ela, a menos que a característica diga, como a do guerreiro. A invocação Lâmina Sedenta do bruxo também não dá ataque a mais a quem já tem Ataque Extra.
Defesa sem Armadura: quem já tem a característica não a ganha de novo de outra classe.
Conjuração: segue as regras de conjuração na multiclasse.`),a(p,"","Conjuração na multiclasse",164,`Quando vale: quando você tem a característica Conjuração de mais de uma classe. Com Conjuração de uma classe só, siga a regra da própria classe.
Magias conhecidas e preparadas: defina as de cada classe em separado, como se tivesse só aquela classe. Um patrulheiro 4/mago 3 conhece três magias de patrulheiro de 1º nível. Como mago de 3º nível, conhece três truques e tem dez magias no grimório, duas delas podendo ser de 2º nível. Com Inteligência 16, prepara seis magias de mago.
Habilidade de conjuração: cada magia fica ligada a uma classe, e você usa a habilidade de conjuração dessa classe ao conjurá-la.
Foco: um foco de conjuração, como o símbolo sagrado, só serve para as magias da classe ligada a ele.`),a(p,"","Espaços de magia na multiclasse",164,`Nível de conjurador: some os níveis das classes abaixo e consulte a tabela.
Nível inteiro: bardo, clérigo, druida, feiticeiro e mago.
Metade do nível, arredondada para baixo: paladino e patrulheiro.
Um terço do nível, arredondado para baixo: guerreiro com Cavaleiro Arcano e ladino com Trapaceiro Arcano.
`+F.map((o,t)=>"Conjurador de nível "+(t+1)+": "+o.map((v,h)=>v+" de "+(h+1)+"º").join(", ")).join(`
`)+`
Espaços acima das suas magias: a tabela pode dar espaços de nível maior que o das magias que você conhece ou prepara. Você pode usá-los, mas só para conjurar as suas magias de nível menor. Se a magia fica mais forte em nível superior, como Mãos Flamejantes, você aproveita o aumento.
Exemplo: o patrulheiro 4/mago 3 conta como conjurador de 5º nível, com quatro espaços de 1º, três de 2º e dois de 3º. Ele não conhece magia de 3º nível nem magia de patrulheiro de 2º nível, mas pode gastar esses espaços com as magias que conhece.
A calculadora de multiclasse, no topo da página, faz essa conta.`),a(p,"","Magia de Pacto na multiclasse",164,`O bruxo não entra na soma do nível de conjurador. Os espaços dele vêm da característica Magia de Pacto e são contados à parte.
Usar em conjunto: quem tem Conjuração e Magia de Pacto pode gastar os espaços de Magia de Pacto para conjurar as magias conhecidas ou preparadas das outras classes, e pode gastar os espaços de Conjuração para conjurar as magias de bruxo que conhece.`),O(p,"","O artífice na multiclasse",10,`Valor mínimo: Inteligência 13, para ganhar um nível de artífice ou, sendo artífice, para ganhar um nível em outra classe.
Proficiências ganhas: se o artífice não é a sua primeira classe, você recebe armaduras leves, armaduras médias, escudos, ferramentas de ladrão e ferramentas de funileiro.
Espaços de magia: some metade dos níveis de artífice, arredondada para cima, ao nível de conjurador.`),O(e,"","Personalizar magias",116,`Regra: você escolhe a aparência das magias do seu personagem, seja qual for a classe: a cor preferida, a marca de um mentor celestial, as estações do ano.
Limites: a mudança não altera o efeito da magia e não pode fazer uma magia parecer outra. Mísseis Mágicos não pode se mostrar como Bola de Fogo.
Tema: vale escolher um tema amplo e versátil e descrevê-lo quando isso soma à história. Ele também reforça outras escolhas, como a arte preferida do bardo ou a divindade do clérigo.
Exemplos: o mago das tempestades conjura Bola de Fogo como nuvens em chamas, sem mudar o tipo de dano. O clérigo da lua tem um brilho de luar nas mãos em Curar Ferimentos. O druida das cerejeiras faz brotar galhos e pétalas rosadas em Constrição.
Temas, role 1d10: 1, páginas de livro, origami, penas e tinta, com som de papel e cheiro de livraria. 2, tubarões, águas-vivas, polvos e maresia. 3, comida e utensílios com o aroma da cozinha da terra natal. 4, cheiro forte de cobre e o humor do conjurador à mostra. 5, manchas e respingos de aquarela, pintados por um pincel invisível. 6, armas, armaduras, miniaturas translúcidas de máquinas de guerra e soldados fantasmas. 7, raios dourados com o calor do deserto e uma brisa de areia. 8, animais de fazenda agitados e cheiro de estábulo. 9, emoções à flor da pele, em correntes de melancolia, tons sépia de saudade ou corações de afeto. 10, criaturinhas engraçadas ou assustadoras, saídas dos sonhos que o conjurador não para de ter.`)];export{x as C,F as E,Q as R,N as X,I as m,T as p};
