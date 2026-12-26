# Grimório de Fichas

Fiz este site para mim e para os meus amigos montarmos e usarmos nossas fichas de RPG sem folhear livro na mesa. Ele faz as contas de cada sistema, guarda a ficha e rola os dados.

**Abrir o site:** https://toshiro01001.github.io/grimorio-de-fichas/

![A página inicial](docs/inicio.jpg)

## O que tem aqui

Quatro sistemas, cada um com as próprias regras e o próprio visual:

- **D&D 5ª edição**, com o Livro do Jogador, o Xanathar e a Tasha
- **Tormenta20**
- **Ordem Paranormal**, com o Sobrevivendo ao Horror
- **Candela Obscura**, que não usa d20

Em cada sistema dá para:

- **Montar uma ficha** passo a passo. O site só oferece as raças, classes e opções que existem naquele jogo e calcula os números sozinho.
- **Consultar** magias, rituais, poderes, talentos, equipamento e regras, com busca.
- **Usar a ficha na mesa**: gastar pontos de magia, marcar espaços de magia, rolar dados em 3D e anotar.

Quem mestra troca para o modo Mestre e vê também os monstros e as ameaças.

| Minhas Fichas | Ficha de Tormenta | Ficha de Ordem Paranormal |
|---|---|---|
| ![As pastas por sistema](docs/minhas-fichas.jpg) | ![Magias na ficha de Tormenta](docs/ficha-tormenta.jpg) | ![Ficha de Ordem Paranormal](docs/ficha-ordem.jpg) |

| Escolher o sistema | No celular |
|---|---|
| ![Para qual sistema](docs/montar.jpg) | ![Ficha de D&D no celular](docs/celular.jpg) |

## Como usar

**Se você só quer montar uma ficha**

1. Abra o site.
2. Abra **Minhas Fichas**, toque em **Criar ficha** e escolha o sistema.
3. Siga os passos e, no fim, guarde a ficha.
4. A ficha aparece em **Minhas Fichas**, dentro da pasta do sistema.

Sem conta, a ficha fica guardada só naquele aparelho. Com conta (botão **Criar conta**, no alto), ela aparece em todos os seus aparelhos.

**Se você quer entender como funciona**

- A ficha é dividida em abas: visão geral, atributos, perícias, ataques, poderes, magias, equipamento, histórico e anotações.
- Na aba de magias, o botão **Adicionar** de cada círculo mostra só as magias daquele círculo que a sua classe pode usar. Lançar desconta os pontos da ficha.
- As listas grandes mostram 40 itens por vez e trazem mais conforme você rola a página. A busca enxerga a lista inteira.
- Em **Configurações** dá para trocar o fundo, o movimento e as cores. Quem prefere menos movimento recebe a versão parada.

**Se você programa**

- Página única em React, compilada com Vite. Aqui fica só a página compilada; o código-fonte fica em um repositório privado.
- Cada página é baixada só quando é aberta. Os fundos animados são shaders em WebGL e param sozinhos se o aparelho não der conta.
- As contas e o que cada uma guarda ficam em um banco Supabase, com regra de acesso por linha: cada conta só lê e só altera o que é dela. O site conversa com ele sem biblioteca, com tempo limite em toda chamada.
- A página tem política de segurança de conteúdo (CSP): só carrega arquivos do próprio site e só conversa com o servidor das contas.

## Sobre o texto das regras

Os números, as fórmulas e os dados de jogo vêm dos livros. A explicação de cada magia, poder e regra foi escrita por mim, com as minhas palavras, mantendo o sentido original, e traz a página do livro para quem quiser conferir. O site não reproduz o texto nem as ilustrações dos livros.

## Créditos e licenças

As licenças das bibliotecas e as notas das fontes, texturas e componentes estão na pasta `licencas/`. As fontes dos títulos vêm do Inverse for Designers e não são de licença aberta: não copie os arquivos de fonte deste repositório.

D&D, Tormenta20, Ordem Paranormal e Candela Obscura pertencem aos seus donos. Este é um projeto de fã, sem fins comerciais.

Feito por Rodrigo Terroso Junior · [M1L! | RTJ](https://mileumalinhas.com.br)
