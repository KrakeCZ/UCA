# UCA — LLM / ML experimental protocol (planned)
Status: návrh; skutečné LLM inference/training runs dosud neprovedeny.
1. Zvolit otevřené revize Pythia 70M nebo SmolLM2 135M, připnout přesné checkpointy a tokenizer, evidovat licence a náklady. DataDecide: využít již zveřejněné evaluace a oddělit recepturu, seed, velikost, počet tokenů.
2. Tréninkové, validační a testovací rodiny úloh bez úniku; kontrola kontaminace dat; samostatný generátor syntetických úloh.
3. Režimy BASE bez externí paměti, RAG, MEM (epizody), SCHEMA (abstraktní pravidla), GATED (validovaná relevance), VERIFY (nezávislá kontrola). Stejný základní model, vyrovnané tokeny a výpočetní rozpočty. Rozlišovat změnu kontextu, retrieval a aktualizaci parametrů.
4. Měřit úspěšnost, log-loss/Brier kde pravděpodobnosti dávají smysl, kalibraci, negativní transfer, latenci, tokeny, náklady. Testovat nesprávné a irelevantní zdroje i čistou kontrolu.
5. Checkpoint trajectories: společné podněty, vrstvy, stejné tokenizované protokoly; held-out úlohy a modelové rodiny. CKA/RSA s kontrolou pozice, délky, časové autokorelace, náhodných a neinstruovaných modelů. Pouhá vysoká shoda není kauzalita.
6. Biologické srovnání: konektom, funkční časová řada a modality musí být odděleny. Normalizace časových měřítek neztotožňuje neuron a token. Test přenosu mechanismu vyžaduje specifické nezávislé předpovědi.
7. Archivovat přesné verze, seedy, metriky, negativní výsledky. Kontrolovaný návrh zlepšení metod, nikoli autonomní změny oprávnění nebo kritérií verifikace.
8. Primární zdroje: https://proceedings.mlr.press/v267/magnusson25a.html ; https://github.com/EleutherAI/pythia ; https://huggingface.co/datasets/allenai/DataDecide-data-recipes ; https://aclanthology.org/2025.acl-long.520/ ; https://doi.org/10.1038/s41467-026-72253-7 .

## Empirická fáze 2026-12-13
EXP-010 reanalyzoval 12 skutečných publikovaných evaluací Pythia, 48 hodnot. [Výsledky](results/exp010-forecast.json), [web](../lab/forecast.html). Původní plán vlastního inference/tréninku, DataDecide a hidden states zůstává otevřený.
