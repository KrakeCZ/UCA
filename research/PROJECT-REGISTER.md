# UCA — centrální registr projektu
Historický výchozí audit 2026-12-12, commit 7abc485ad866d0b38eeb0bfc88892cc65739d18b. Tento registr je rozcestník a stavová evidence, nikoliv nový experiment.

| Položka | Stav | Zdroj / reprodukce |
|---|---|---|
| OSVÍCENÍ v0.1 | původní web a rekonstrukce filozofie | [web](../index.html), [historický kontext](archive/ORIGINS.md) |
| DAY-001 | interaktivní model časového rozpočtu | [lab](../lab/index.html), [protokol](PROTOCOL.md) |
| EXP-001 | původní didaktická simulace | [web](../index.html), [kritika](CRITICAL-SYNTHESIS.md) |
| EXP-002 | syntetický výpočet, archiv | [core](../lab/core.mjs), [protokol](PROTOCOL.md), [JSON](exp002-results.json) |
| EXP-003 | syntetický výpočet relativního času | [lab](../lab/timescales.html), [metoda](EXP-003.md) |
| EXP-004 | syntetický výpočet vícečasové paměti | [lab](../lab/memory.html), [metoda](EXP-004.md) |
| EXP-005 | syntetická kauzální identifikace | [lab](../lab/causality.html), [metoda](EXP-005.md) |
| EXP-006 | syntetický výpočet, regenerovaný numerický archiv | [lab](../lab/design.html), [metoda](EXP-006.md), [JSON](exp006-results.json); node scripts/reproduce.mjs 006 research/exp006-results.json |
| EXP-007 | syntetické ML + empirická morfologie, archiv | [lab](../lab/transfer.html), [CSV](data/penguins.csv), [JSON](exp007-results.json), [metoda](EXP-007.md) |
| EXP-008 | syntetické neuronové topologie, archiv | [lab](../lab/neural.html), [JSON](exp008-results.json), [metoda](EXP-008.md) |
| EXP-009 | didaktický protipříklad | [lab](../lab/synthesis.html), [metoda](EXP-009.md) |
| EXP-009A | empirická strukturální analýza C. elegans | [metoda](EXP-009A.md), [JSON](results/exp009-structure.json), [kód](../analysis/exp009-structure.mjs) |
| EXP-009B | plán; chybí funkční záznamy | [datový atlas](DATA-ATLAS.md) |
| EXP-010 | empirický pilot publikovaných evaluací LLM + syntetické scénáře | [web](../lab/forecast.html), [protokol](EXP-010.md), [výsledky](results/exp010-forecast.json), [70M](data/pythia-70m-eval.json), [160M](data/pythia-160m-eval.json) |

## Společná dokumentace
[Evidence (41 záznamů při auditu)](evidence.json) · [Data Atlas](DATA-ATLAS.md) · [Roadmap](ROADMAP.md) · [Reverzní syntéza](CRITICAL-SYNTHESIS.md) · [Verifikace](KNOWLEDGE-VERIFICATION.md).

## Kontrola stavu
Před auditem main obsahoval 51 souborů (309485 B) a 9 commitů. Všech 5 PR bylo sloučeno. Porovnáno 7 větví; žádná cesta z vývojových větví nechybí v main. Změny starších souborů zůstávají v historii. Předchozí pokus o EXP-010 skončil před potvrzeným commitem: větev research/exp010-forecast mířila na stejný commit jako main a research/data/pythia-eval-pilot.json nebyl přítomen. Nejde o ztrátu dříve potvrzeného archivu. Poslední CI+Pages před auditem: https://github.com/KrakeCZ/UCA/actions/runs/48957548820 (success).
[Manifest původního snímku](archive/snapshot-2026-12-12.json) · [Záloha a obnova](archive/RECOVERY.md).

## Meze
Zkontrolována Git evidence, klíčové protokoly a archivy; nejde o nezávislou odbornou verifikaci všech publikací ani celý export chatu. Nejsou uloženy celé vzdálené biologické archivy, raw konektom EXP-009A (licence neověřena), váhy LLM, plné texty cizích publikací ani úplná zpráva Deep Research. Přesná verze a Git blob zdrojového konektomu jsou zachovány v protokolu. Vlastní experimenty a externí zdrojové registry jsou odděleny. Nepublikovat soukromé konverzace, klíče, osobní nebo licenčně omezená data.

## Dodatek 2026-12-13
[Kontrola kompletnosti a regenerace EXP-006](archive/COMPLETENESS-2026-12-13.md). Historické záznamy auditu výše zůstávají zachovány. Při tehdejší kontrole chyběl empirický výstup EXP-010 a úplný export Deep Research.

## Aktuální integrace 2026-12-13
EXP-010: 12 evaluací, 48 hodnot, 8 řad, 16 holdout cílů. Výpočet a archiv v main od 8aca401647f71112abac8c64d424a006111b9e07, CI/Pages success 49045845483. Web: [predikce](../lab/forecast.html), [konektom](../lab/structure.html), [archiv](../lab/archive.html). EXP-009B, původní plná zpráva Deep Research, samostatná nezávislá záloha a širší validace zůstávají otevřené. Žádné dříve potvrzené datové archivy nejsou přepsány.
