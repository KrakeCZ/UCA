# UCA — kritická syntéza EXP-001 až EXP-009
2026-12-11. Výběrová rešerše a exploratorní výpočetní rámec. Nejde o recenzovanou teorii života ani důkaz univerzálního účelu vesmíru.

| ID | Poznatek | Konkurující vysvětlení / omezení | Rozhodující test |
|---|---|---|---|
| EXP-001 | Reflexe může pomoci učení | Přínos byl předem zabudován do demonstrační rovnice | Stejný rozpočet, slepé hodnocení, placebo reflexe |
| EXP-002 | Historie může pomoci predikci | Autokorelace a volba metriky; náklady mohou zvrátit přínos | Nulové, nestacionární, nezávislé testy |
| EXP-003 | Optimální paměť závisí na prostředí | Stacionární AR(1) a šum, nikoli obecný biologický zákon | Změny režimu, nelinearity, empirická kalibrace |
| EXP-004 | Více časových konstant | Krátké pozorování zaměňuje pomalou paměť s posunem rovnováhy | Více časových oken, nezávislá měření |
| EXP-005 | Intervence rozlišuje dva modely | Známé parametry a selektivita intervence | Neznámé parametry, konkurenční mechanismy |
| EXP-006 | Aktivní výběr měření | Chybné likelihood může zvýšit falešnou jistotu | Robustní design, oddělené kalibrační a testovací scénáře |
| EXP-007 | Přenos může být pozitivní či negativní | Malá validace a doménový posun; opakovaný testový rok | Externí kohorta, test nové rodiny úloh |
| EXP-008 | Topologie ovlivnila paměť | Sdílený vstup vysvětluje část CKA; citlivost dekodéru | Více null grafů, jiné úlohy, ablace s i bez refitu |
| EXP-009 | Struktura neidentifikuje dynamiku | Dosud pouze demonstrace a rešerše | Empirický konektom + funkční data + intervence |

## Sjednocující výzkumný jazyk
U=(T,E,G,D,M,I,A,K,V,C): čas, energie, struktura, dynamika, paměť, informace, adaptace, poznání, verifikace, kontext. Jde o soubor definic a hypotéz, ne již odvozenou univerzální rovnici.
x(t+1)=F_theta(x(t),u(t),G); y=H(x)+noise. Samotné G obecně neidentifikuje theta. Podobnost aktivací ani funkce sama nedokazuje stejný mechanismus. Rozlišovat genetickou, epigenetickou, buněčnou, synaptickou, psychologickou a digitální paměť, příčinu, přetrvávající expozici a poškození. Trauma/PTSD nepředpovídat z abstraktních modelů.
Černý koeficient kappa_B: v EXP-008 standardizovaný párový rozdíl NMSE (null minus model, děleno směrodatnou odchylkou párových rozdílů). Je popisný, ne univerzální konstanta či test významnosti; při nulové SD nedefinován. Budoucí vektor kappa pro paměť, učení, energii, robustnost, generalizaci, strukturu a dynamiku vyžaduje samostatné metriky, předregistrované null modely a nezávislé ověření. Zatím naměřena jen syntetická paměťová složka.

## Akademická oponentura
- Beiran & Litwin-Kumar (2025): https://doi.org/10.1038/s41593-025-02080-4 — konektom a omezené funkční záznamy; data modelů https://doi.org/10.5281/zenodo.16618353 .
- Lappalainen et al. (2024): https://doi.org/10.1038/s41586-024-07939-3 — experimentální funkční predikce zrakového systému octomilky.
- Hadidi et al. (2026): https://doi.org/10.1038/s41467-026-72253-7 — časové úniky, pozice a word rate jako alternativy shody mozku/LLM.
- Reimers et al. (2026): https://arxiv.org/abs/2609.30508 — preprint, biologické konektomy C. elegans nejsou vždy lepší než random null.
- Takahashi et al. (2025): https://doi.org/10.1109/IJCNN64981.2025.11227896 — závislost výhody konektomu na úloze a dynamice.
- Magnusson et al. (2025): https://proceedings.mlr.press/v267/magnusson25a.html — DataDecide, malé experimenty predikují větší modely jen částečně.
- Haruna & Nakajima (2026): https://doi.org/10.1103/2vtp-m1yk — paměť, fluktuace, regularizace.
- White et al. (2025): https://pmc.ncbi.nlm.nih.gov/articles/PMC12363872/ — dvoučasová senzorická paměť, C. elegans; ověřit stav recenze.
- Hashemirad et al. (2025): https://pmc.ncbi.nlm.nih.gov/articles/PMC12698692/ — rychlé a pomalé mechanismy učení hodnot u makaků.
- Zhang et al. (2025): https://doi.org/10.1063/5.0262977 — nestabilita některých reservoir metod i při více datech.
Dříve nalezené kandidátní zdroje, nikoli kompletní plnotextová kontrola. Žádná analýza skutečného konektomu nebo trénovacích checkpointů LLM dosud nebyla provedena. Viz DATA-ATLAS.md a LLM-RESEARCH.md.

## Dodatek 2026-12-12 (novější stav)
Původní syntéza výše je historický stav z 11.12. Nově EXP-009A analyzuje historickou strukturální reciprocitu C. elegans: vyšší než stupňově zachovávající null, ale citlivá na práh a bez funkční interpretace. Viz [protokol](EXP-009A.md) a [archiv](results/exp009-structure.json). EXP-010 je zatím návrh, bez potvrzené analýzy skutečných LLM. Aktuální stav všech modulů v [registru](PROJECT-REGISTER.md).

## Nová empirická evidence 2026-12-13
[EXP-009B](EXP-009B.md): 77 pozorovaných překryvů chemických a reportovaných funkčních hran při prahu 1, null mean 50.09375; práh 5: 19 vs 12.75. Popisná asociace, nikoli citlivost, kauzalita ani test stavu a kontextu. [EXP-010](EXP-010.md): 16 pozdějších skóre v 8 řadách; baseline poslední hodnoty (MAE 1.0618 procentního bodu) překonala log trend i saturační model v tomto pilotu. Historie nemusí zlepšit konkrétní predikci. Hypotézy z [plné zprávy](archive/DEEP-RESEARCH-2026-12-12.txt) vyžadují nezávislé holdouty. Popisná kappa, varianta s SE a párový efekt jsou oddělené v [kódu](../analysis/kappa-b.mjs).
