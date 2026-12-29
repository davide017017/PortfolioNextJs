# Portfolio di Davide Martinico

Sito personale con profilo, competenze, progetti, attestati e contatti. È una pagina statica
divisa in schede, generata con Next.js e pubblicata su Netlify.

[davide-martinico-portfolio.netlify.app](https://davide-martinico-portfolio.netlify.app/)

![Anteprima del sito](./public/ogImage.webp)

## Tecnologie

- Next.js 16.5 (Pages Router, Turbopack)
- React 18.2
- TypeScript 5.6
- Tailwind CSS 3.4 e Sass

## Avvio in locale

Servono Node.js 20.9 o successivo e Yarn 1.22.

```bash
yarn install
yarn dev
```

Il sito è disponibile su http://localhost:3000.

## Comandi

| Comando                  | Cosa fa                                                               |
| ------------------------ | --------------------------------------------------------------------- |
| `yarn dev`               | Avvia il server di sviluppo                                           |
| `yarn build`             | Controlla i tipi e crea la build di produzione                        |
| `yarn start`             | Avvia la build di produzione                                          |
| `yarn lint`              | Controlla il codice senza modificarlo                                 |
| `yarn lint:fix`          | Corregge i problemi risolvibili in automatico                         |
| `yarn format`            | Formatta i file con Prettier                                          |
| `yarn assets:pdf-thumbs` | Crea le anteprime degli attestati (Windows, ImageMagick, Ghostscript) |

I testi e i dati del sito sono in `src/data/data.tsx`.

## Licenza

Distribuito con licenza MIT, vedi [LICENSE](./LICENSE). Il progetto deriva da
[react-resume-template](https://github.com/tbakerx/react-resume-template) di Tim Baker.
