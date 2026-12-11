# UCA — OSVÍCENÍ Research Lab

Experimentální výzkumná platforma pro modely času, zkušeností, paměti, smyslu života a adaptivních systémů.

Verze 0.1.0, čeština. Statická webová aplikace bez API klíčů.

## Lokální spuštění

Node.js 22 nebo novější. Žádné npm závislosti ani instalace nejsou nutné.

```sh
npm test
npm run build
npm start
```

Otevři http://127.0.0.1:4173. Produkční soubory jsou v `dist/`.

## GitHub Pages

1. Settings → Pages → Build and deployment → Source → GitHub Actions.
2. V Actions spusť workflow `UCA - test, build and deploy` (Run workflow), nebo proveď commit do `main`.
3. Zkontroluj testy, build a deployment. Předpokládaná adresa: https://krakecz.github.io/UCA/ po úspěšném publikování.

Dokumentace: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Výzkumné hranice

Rovnice a váhy jsou návrh, nikoli validovaný psychologický test. Simulace používá abstraktní agenty, nikoli skutečný LLM; není měřením vědomí. Reflexe může být výhodná, nevýhodná nebo neutrální. Původní teorie je redakčně rekonstruovaná, zdroje jsou výběrové. Citlivé údaje ani API klíče nepatří do veřejných frontendových souborů.

Licence zatím není zvolena; potvrzení vlastníka repozitáře je potřeba před přidáním licence.
