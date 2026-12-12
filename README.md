# Mølgård til salg

Salgssiden for Mølgård, vist på okohaven.dk/molgaard-til-salg.

- `index.html` er selve siden, med billeder i `img/` og skrifttyper i `fonts/`.
- `embed.js` viser siden i fuld skærm på WordPress-siden, så Økohavens header, menu og footer ikke ses.

## WordPress-siden

- Titel: Mølgård til salg · Slug: `molgaard-til-salg`
- Skabelon: Divi "Blank Page" (ingen header eller footer)
- Yoast: noindex
- Indhold: én blok af typen "Brugerdefineret HTML":

```html
<div id="molgaard"></div>
<script src="https://uffehsdu.github.io/molgaard-til-salg/embed.js" defer></script>
```

Når siden opdateres her, opdateres okohaven.dk af sig selv inden for få minutter.

## Fjern igen

Slet WordPress-siden, og slå GitHub Pages fra (eller slet dette repo).
