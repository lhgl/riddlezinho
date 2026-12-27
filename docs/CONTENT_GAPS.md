# 🧩 Lacunas de Conteúdo (Content Gaps)

Este documento lista o que ainda falta do jogo original. As imagens-pista estão todas no
repositório. Faltam **16 fases**: 10 marcadas como "em construção" e 6 que não têm página.

## 🖼️ 1. Imagens

Nenhuma imagem citada pelas fases está ausente. Os arquivos ficam em `public/images/fases/`
e as views usam o caminho absoluto `/images/fases/<arquivo>`.

O nome do arquivo faz parte da pista em várias fases. Não renomeie imagens.

## 🚧 2. Fases em construção (enigma pendente)

As fases abaixo exibem uma página limpa com o campo de senha. O endereço original delas é a
resposta da fase anterior, que não é conhecida, por isso a sequência trava ao chegar nelas.

| Fase | ID (arquivo `views/<id>.ejs`) | Nível |
|-----:|-------------------------------|-------|
| 73 | `fase73` | Nível 2 |
| 74 | `fase74` | Nível 2 |
| 77 | `fase77` | Nível 2 |
| 86 | `fase86` | Nível 2 |
| 87 | `fase87` | Nível 2 |
| 88 | `fase88` | Nível 2 |
| 89 | `fase89` | Nível 2 |
| 90 | `fase90` | Nível 2 |
| 91 | `fase91` | Nível 2 |
| 93 | `fase93` | Nível 2 |

Para restaurar uma delas, renomeie a view para a senha de entrada, coloque o texto, o título e
a imagem originais, e troque o `id` em `src/config/phases.ts`.

## ❓ 3. Fases sem página

O jogo original tinha 100 fases, e as páginas numeradas localizadas param na 94. As fases
**95 a 100** são, portanto, uma dedução. As posições 95 a 99 de `src/config/phases.ts` estão
ocupadas por páginas sem número de fase.

## ✨ Degradação graciosa

O script `public/scripts/fases.js` oculta qualquer `<img>` que não conseguir carregar, evitando
o ícone de "imagem quebrada".

## 🧾 Origem do material

- Textos e títulos: páginas antigas guardadas no commit `d34822c` deste repositório.
- Imagens, e as fases 10, 13, 15, 42, 45, 48, 50, 53, 61, 63 e 69: versão mantida por
  Victor Rocha em [riddlezinho.com.br](https://riddlezinho.com.br/).
- Nenhuma licença de reuso foi localizada para esse material, e algumas imagens são de terceiros.
