# UCA — Univerzální kódový atlas / OSVÍCENÍ Research Lab

**Verze 0.6 – empirická výzkumná fáze, výzkumný prototyp.** Původní web v0.1 je zachován, nová laboratoř je v `lab/`. Veřejný web: https://krakecz.github.io/UCA/ ; nová laboratoř: https://krakecz.github.io/UCA/lab/ .

## Lokální spuštění

Node.js 22+ pro testy; žádné npm závislosti ani API klíče. Rozbal archiv a v kořenovém adresáři spusť:

```sh
node --test tests/*.test.mjs
python3 -m http.server 8000
```

Otevři http://127.0.0.1:8000/lab/ .

## Struktura

- `index.html`: původní aplikace v0.1 s odkazem na nový modul
- `lab/`: časový rozpočet, EXP-002 až EXP-010; relativní čas, vícečasová paměť a kauzální identifikace
- `research/EXP-005.md`: protokol kauzálního benchmarku
- `research/KNOWLEDGE-VERIFICATION.md`: pravidla ověřování poznání a řízené revize metod
- `research/evidence.json`: výběrová evidence, omezení, zdroje
- `research/PROTOCOL.md`: 10 kroků výzkumu a metodika
- `research/exp002-results.json`: reprodukovatelné syntetické výsledky
- `tests/core.test.mjs`: automatické testy
- `.github/workflows/deploy.yml`: připravený CI/CD workflow pro GitHub Pages

## Výzkumné hranice

Výběrová rešerše k 11. 12. 2026; bez systematického plnotextového přezkumu. Rovnice a váhy nejsou validovanou teorií smyslu života, psychologickým testem, měřením vědomí ani biologickým experimentem. EXP-002 používá nebiologické syntetické řady; výsledky se mohou lišit mezi seedy. Časový rozpočet není doporučení životosprávy. Veřejná data nesmí obsahovat osobní vzpomínky ani API klíče.

Licence nebyla dosud určena vlastníkem repozitáře. Před publikací článku je potřeba nezávislá recenze, předregistrace potvrzujících experimentů a validace.
## Nové moduly
- [EXP-006](lab/design.html), [EXP-007](lab/transfer.html), [EXP-008](lab/neural.html), [EXP-009](lab/synthesis.html)
- [Kritická syntéza](research/CRITICAL-SYNTHESIS.md), [datový atlas](research/DATA-ATLAS.md), [LLM protokol](research/LLM-RESEARCH.md), [roadmap](research/ROADMAP.md)
- Reprodukce: `node scripts/reproduce.mjs 006` (nebo 007, 008). EXP-007 používá veřejná biologická měření; EXP-006 a EXP-008 jsou syntetické. EXP-009 je demonstrace. EXP-009A analyzuje historický strukturální konektom C. elegans; EXP-010 reanalyzuje publikované evaluace Pythia, nikoli váhy nebo nový trénink. EXP-009B reanalyzuje kurátorský funkční graf a jeho anatomický překryv, nikoli raw neuronové časové řady.

## Centrální archiv projektu
- [Registr všech experimentů](research/PROJECT-REGISTER.md)
- [Původ a historie OSVÍCENÍ](research/archive/ORIGINS.md)
- [EXP-009A](research/EXP-009A.md) a [výsledky](research/results/exp009-structure.json)
- [EXP-010 – protokol a výsledky](research/EXP-010.md)
- [Kontrolní snímek a nezávislá záloha](research/archive/RECOVERY.md)

## Webový archiv a predikce
- [Rozcestník všech etap](lab/archive.html)
- [EXP-009A – empirický konektom](lab/structure.html)
- [EXP-010 – predikční laboratoř, vlastní CSV a syntetické scénáře](lab/forecast.html)
- [Výsledky EXP-010](research/results/exp010-forecast.json)

## Úplná dodaná zpráva a reprodukce empirické fáze
- [Původní Deep Research – celý dokument](research/archive/DEEP-RESEARCH-2026-12-12.txt)
- [20 pracovních balíků a stav implementace](research/WORK-PACKAGES.md)
- [Registr datasetů](research/datasets/README.md), `node scripts/verify-registry.mjs`
- [EXP-009B](research/EXP-009B.md), [výsledky](research/results/exp009b-functional.json)
- `node scripts/reproduce-empirical.mjs 010` (lokální výsledky); `node scripts/reproduce-empirical.mjs 009A --fetch` nebo `009B --fetch` (jen připnuté malé zdroje, ověření Git blob SHA). Výstup na stdout, porovnán s archivem.
- [Kappa B a párový efekt](analysis/kappa-b.mjs): popisné statistiky, ne univerzální konstanta.
