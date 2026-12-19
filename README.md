# Grimório de Fichas

Minhas fichas de RPG num lugar só, prontas para usar na mesa: abro a ficha no celular, toco no dado e o site rola para mim.

**Abrir o site:** https://toshiro01001.github.io/grimorio-de-fichas/

![A estante com as fichas](docs/estante.jpg)

## O que tem aqui

- **Aarão Rendal**, Paladino 12 (D&D 5ª edição)
- **Guto Orlov**, Bárbaro 20 (D&D 5ª edição)
- **Murilo Pinheiro**, Especialista NEX 5% (Ordem Paranormal)

Cada sistema tem o seu visual: pergaminho para D&D, dossiê com tarja vermelha para Ordem Paranormal.

Na estante, cada ficha é uma carta que brilha quando inclino. Os dados rolam em 3D e param com o número sorteado virado para a frente. Dá para virar cada carta para ver os números no verso, arremessar os dados numa mesa com física e, nas fichas de Ordem Paranormal, revelar a foto de arquivo passando o cursor. Em aparelho fraco ou com "menos movimento" ligado, o site troca tudo isso por uma versão parada e leve.

| Ficha de D&D | Ficha de Ordem Paranormal | No celular |
|---|---|---|
| ![Ficha do Aarão](docs/ficha-dnd.jpg) | ![Ficha do Murilo](docs/ficha-op.jpg) | ![Ficha no celular](docs/celular.jpg) |

## Como usar

**Se você só quer ver uma ficha**

1. Abra o site.
2. Toque na ficha que quiser.
3. Toque em qualquer botão vermelho de dado (por exemplo `1d20+5`). O resultado aparece no pé da tela.

**Se você quer entender como funciona**

- A estante lista as fichas. Cada ficha é um arquivo de texto simples, na pasta `fichas/`.
- O site lê esse texto e monta a página: atributos, números, "Na mesa" e as seções.
- A **Oficina** é onde eu crio e edito fichas. Ela pede a minha entrada, então visitante só lê.

**Se você programa**

- Página única em React, compilada com Vite. Aqui fica só a página compilada; o código-fonte fica em um repositório privado.
- A névoa do topo é um shader em WebGL2, sem biblioteca.
- As fichas criadas na Oficina ficam em um banco Supabase, com regras de acesso por linha. O site conversa com ele sem biblioteca.
- A página tem política de segurança de conteúdo (CSP): só carrega arquivos do próprio site e só conversa com o servidor das fichas.

## Créditos e licenças

As licenças das bibliotecas e as notas das fontes e texturas estão na pasta `licencas/`. As fontes dos títulos vêm do Inverse for Designers e não são de licença aberta: não copie os arquivos de fonte deste repositório.

D&D e Ordem Paranormal pertencem aos seus donos. Este é um projeto de fã, sem fins comerciais.

Feito por Rodrigo Terroso Junior · [M1L! | RTJ](https://mileumalinhas.com.br)
