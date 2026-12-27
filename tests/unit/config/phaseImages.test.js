/**
 * Garante que as imagens das fases usem caminho absoluto.
 * As fases abrem em /fase/<id>, então um caminho relativo procuraria a
 * imagem em /fase/<arquivo> e ela nunca apareceria.
 */

const fs = require('fs');
const path = require('path');

const VIEWS_DIR = path.join(__dirname, '../../../views');
const PUBLIC_DIR = path.join(__dirname, '../../../public');

describe('Imagens das fases', () => {
  it('não devem usar caminho relativo', () => {
    const relativas = [];

    fs.readdirSync(VIEWS_DIR)
      .filter(arquivo => arquivo.endsWith('.ejs'))
      .forEach(arquivo => {
        const html = fs.readFileSync(path.join(VIEWS_DIR, arquivo), 'utf8');
        const imagens = html.match(/<img\b[^>]*\bsrc="[^"]+"/gi) || [];

        imagens.forEach(imagem => {
          const src = imagem.match(/\bsrc="([^"]+)"/i)[1];
          if (!/^(\/|https?:|data:|<%)/.test(src)) {
            relativas.push(`${arquivo}: ${src}`);
          }
        });
      });

    expect(relativas).toEqual([]);
  });

  it('devem existir na pasta public', () => {
    const ausentes = [];

    fs.readdirSync(VIEWS_DIR)
      .filter(arquivo => arquivo.endsWith('.ejs'))
      .forEach(arquivo => {
        const html = fs.readFileSync(path.join(VIEWS_DIR, arquivo), 'utf8');
        const imagens = html.match(/\bsrc="\/images\/[^"]+"/g) || [];

        imagens.forEach(imagem => {
          const src = imagem.slice(5, -1);
          if (!fs.existsSync(path.join(PUBLIC_DIR, src))) {
            ausentes.push(`${arquivo}: ${src}`);
          }
        });
      });

    expect(ausentes).toEqual([]);
  });
});
