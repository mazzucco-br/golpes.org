/**
 * Gera, no build, um HTML por página com as meta tags de prévia (Open Graph / Twitter).
 *
 * WhatsApp, Facebook e companhia não executam JavaScript: eles leem só o HTML que o
 * servidor devolve. Como o site é um SPA, todo link mostraria a prévia da home (ou
 * nenhuma, já que /golpe/... caía no 404.html). Aqui copiamos o dist/index.html para
 * dist/golpe/<id>.html com título, descrição e imagem do golpe. O GitHub Pages serve
 * /golpe/<id> a partir desse arquivo, com status 200, e o React assume normalmente.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { golpesData } from '../src/data/golpes';

export const SITE = 'https://golpes.org';

interface Pagina {
  caminho: string; // ex.: /golpe/pix-falso
  titulo: string;
  descricao: string;
  imagem: string; // caminho absoluto no site, ex.: /images/og/pix-falso.jpg
  tipo?: 'website' | 'article';
}

const escapar = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Corta no fim de uma palavra para caber na prévia (WhatsApp mostra ~2 linhas). */
const resumir = (texto: string, max = 200) => {
  if (texto.length <= max) return texto;
  const corte = texto.slice(0, max);
  return corte.slice(0, corte.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…';
};

export const metaTags = (p: Pagina) => {
  const url = SITE + (p.caminho === '/' ? '/' : p.caminho);
  const img = SITE + p.imagem;
  const t = escapar(p.titulo);
  const d = escapar(p.descricao);
  return `<title>${t}</title>
    <meta name="description" content="${d}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:site_name" content="golpes.org" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:type" content="${p.tipo ?? 'website'}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:image" content="${img}" />
    <meta property="og:image:secure_url" content="${img}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${t}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${t}" />
    <meta name="twitter:description" content="${d}" />
    <meta name="twitter:image" content="${img}" />`;
};

const HOME: Pagina = {
  caminho: '/',
  titulo: 'Golpes.org - Portal de Denúncia de Golpes',
  descricao:
    'Conheça os golpes mais comuns no Brasil, veja como se proteger e o que fazer se você caiu em um. Consulte, compartilhe e denuncie.',
  imagem: '/images/og/home.jpg',
};

const paginas = (): Pagina[] => [
  { ...HOME, caminho: '/pesquisar', titulo: 'Pesquisar golpes | golpes.org' },
  { ...HOME, caminho: '/reportar', titulo: 'Denunciar um golpe | golpes.org' },
  ...golpesData.map((g) => ({
    caminho: `/golpe/${g.id}`,
    titulo: `${g.title} | golpes.org`,
    descricao: resumir(g.description),
    imagem: `/images/og/${g.id}.jpg`,
    tipo: 'article' as const,
  })),
];

const BLOCO = /<!-- meta:inicio -->[\s\S]*?<!-- meta:fim -->/;
const bloco = (p: Pagina) => `<!-- meta:inicio -->\n    ${metaTags(p)}\n    <!-- meta:fim -->`;

export function paginasCompartilhamento(): Plugin {
  let outDir = 'dist';
  let raiz = '.';
  return {
    name: 'golpes-paginas-compartilhamento',
    configResolved(c) {
      raiz = c.root;
      outDir = c.build.outDir;
    },
    // Dev e dist/index.html: tags da home.
    transformIndexHtml: (html) => html.replace(BLOCO, bloco(HOME)),
    closeBundle() {
      const dist = resolve(raiz, outDir);
      const base = readFileSync(join(dist, 'index.html'), 'utf8');
      if (!BLOCO.test(base)) throw new Error('index.html sem o bloco <!-- meta:inicio --> ... <!-- meta:fim -->');
      for (const p of paginas()) {
        const destino = join(dist, `${p.caminho.slice(1)}.html`);
        mkdirSync(dirname(destino), { recursive: true });
        writeFileSync(destino, base.replace(BLOCO, bloco(p)));
      }
    },
  };
}
