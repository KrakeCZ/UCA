# UCA 0.2 — Výzkumný protokol

Datum: 2026-12-11. Stav: exploratorní výzkum, nikoli recenzovaný článek nebo empiricky ověřená teorie.
Otázka: Existují přenositelné, funkčně testovatelné principy uchovávání historie a adaptace napříč substráty?
Hypotéza o smyslu existence či vesmíru je filozofická. Smysl člověka, predikční schopnost a fyzikální vývoj jsou různé konstrukty.

## 1. Rozpočet času
1. Původní kompozice 33/33/33/1 % jako hypotéza autora projektu; 1 % = 14,4 minuty.
2. Rozšířená taxonomie: spánek, práce/studium, volno, jídlo, osobní péče, domácnost a péče o druhé, další povinnosti.
3. Přesná kompozice 10000 bazických bodů; součet 24 h; přerozdělování i explicitní přesuny.
4. Referenční data BLS 2025, OECD, Eurostat; E01–E04. ATUS používá hlavní činnosti; nebudeme dvakrát započítávat současné aktivity.
5. Oddělit denní průměry, pracovní dny, účastníky a věkové skupiny. Žádné zdravotní optimum.
6. Zaznamenat zdroj, rok, mapování kategorií, jednotku, rounding a chybějící údaje.

## 2. Ontologie systémů
1. Definovat hranici systému a jeho prostředí.
2. Evidovat substrát: uhlíková biologie, digitální elektronika, hypotetické formy.
3. Rozlišit vlastní udržování, dědičnost, adaptaci, agentnost, subjektivní zkušenost.
4. Viry: evoluce populací závislých na hostiteli; ne tvrzení o individuálním vědomí.
5. Fyzikální stav a hystereze nejsou automaticky učení. Vesmír není prokázaný agent.
6. E14–E15 a E25 jako rámec, nikoli definitivní definice.

## 3. Paměť a učení
1. Rozlišit uchování historie, habituaci, asociativní učení, genetickou a kulturní dědičnost.
2. E07–E10: buněčné a zvířecí experimenty, odlišné mechanismy a proxy.
3. Porovnat systémy se stejným vstupem a různou historií.
4. Kontrolovat únavu, poškození, drift, selekci a změnu prostředí.
5. Měřit přenos na nové situace, zapomínání a reprodukovatelnost.
6. Nepřevádět buněčný reportér na lidské vzpomínky.

## 4. Časová měřítka
1. Fyzický čas t, reference Tref > 0, bezrozměrný čas tau=t/Tref.
2. Oddělit čas reakce, generace, života a výpočetní cyklus.
3. Počet příležitostí N = integrál r(t)dt; konstantní r: N=r*t.
4. E11–E13: fylogenetická struktura, definice délky života a hmotnost.
5. Nevydávat max. délku života za střední ani za subjektivní čas.
6. Testovat invariantnost předpovědí po změně jednotek; nezaměňovat normalizaci za důkaz invariance.

## 5. Matematický model
1. Stav x=(R,M,K,A,C); definice podle konkrétního systému.
2. Dynamika x[t+1]=F(x[t],u[t],e[t];theta).
3. Funkční přínos historie Delta=L_baseline-L_memory na nových datech; není měřen v bitech.
4. U=Delta-lambda*C; náklady a ztráta musí být ve slučitelných jednotkách. Pro kauzální hodnotu informace srovnat zásahy do korelací (E22).
5. Lidský účel a vztahy samostatně; E05–E06, E21; bez odvozování ceny života.
6. Baseline, alternativní mechanismus, nejistota a předem definovaná metrika.

## 6. Reverzní inference / adversariální přezkum
1. Vstup: pozorování; kandidáti konstantní predikce, EMA, obrácený EMA.
2. Fit parametrů alpha a směru na prvních 60 % časové řady (Brier score).
3. Otestovat zbývajících 40 % bez ladění na testu, predikovat před pozorováním.
4. Zopakovat 32 seedů; uvést distribuci, nikoli vydávat empirické kvantily za interval spolehlivosti.
5. Cena paměti může zrušit přínos. Bez signálu může vyhrát baseline.
6. Příčinné intervence, identifikovatelnost, alternativní vysvětlení, nezávislé replikace. E16, E23–E24 jako inspirace.

## 7. AI a křemíkové systémy
1. Oddělit kontext, externí paměť, parametry a učení za běhu.
2. E17 a E20: zkušenost může být ignorována, zkreslena, nebo neúčinná.
3. Kontroly: stejné vstupy, stejný rozpočet, žádná paměť, irelevantní paměť.
4. E18–E19: patentová dokumentace, ne prokázaná účinnost ani vědomí.
5. Hodnotit generalizaci, náklady, chybovost, bezpečnost a kalibraci.
6. EXP-002 je čistě syntetický, ne test skutečného LLM.

## 8. Otevřený výzkum
1. Registr zdrojů s ID, DOI/URL, rokem, typem, tvrzením a omezením; ověřit metadata před citováním v článku.
2. Rešerše 11.12.2024–11.12.2026, starší základní práce výběrově; 7 tematických dotazů Exa po 4 kandidátech a 3 doplňující dotazy po 3 kandidátech plus internetová rešerše.
3. Dedup podle DOI/URL; odlišit recenzované práce, preprinty, statistiky a patenty. Nepočítat počet vyhledaných záznamů jako počet přečtených plných textů.
4. Výběrová rešerše, nikoli PRISMA/systematický přehled; neprohledán celý internet. Ne všechny plné texty či recenzní statusy ověřeny.
5. Zaznamenávat hypotézy i neúspěchy. Před potvrzujícími testy předregistrovat metriky a analýzy.
6. Veřejný repozitář: žádná osobní zdravotní data, klíče, lidská data bez etického schválení.

## 9. Software a reprodukovatelnost
1. Zachovat v0.1; nový modul lab/ s odděleným jádrem a grafickým rozhraním.
2. Stateless výpočty, přenositelné JSON/CSV a zdrojové registry.
3. Verze modelu, seed, parametry, jednotky, trénovací/testovací rozdělení, výsledky.
4. Automatické testy hranic, invariantu součtu, determinismu, nákladů a úniku testu.
5. GitHub Actions má spouštět Node testy a nasazovat statický web.
6. Další kroky: CI browser tests, data manifest s hash, archivace DOI, přístupnost a překlady.

## 10. Cesta k validaci
1. EXP-002 je demonstrační reverzní fit na binárním syntetickém procesu.
2. Závěr omezen na model a metriky; univerzální princip zatím neprokázán.
3. H1: historie pomáhá, pokud přináší relevantní predikční informaci; falsifikace pomocí bezsignálových scénářů.
4. H2: podobný model může být přenositelný mezi systémy; falsifikace selháním přenosu mimo kalibrační data.
5. H3: lidský smysl není definován adaptací; hypotéza o vztahu vyžaduje validované psychometrické nástroje a etiku.
6. Nezávislá recenze a replikace, srovnání s alternativními modely; nepředjímat metafyzický závěr.

## EXP-002 — protokol (exploratorní)
Binární skrytý Markovský stav s pravděpodobností setrvání p, pozorování s nezávislou chybou e; žádná biologická či patogenní simulace.
Brier score = průměr (p_pred-y)^2. Baseline je konstantní četnost z tréninku s Laplaceovým vyhlazením. Kandidát EMA: m[t+1]=(1-alpha)m[t]+alpha*y[t], p[t]=0.5+d*(m[t]-0.5), d in {-1,+1}.
Vyhledávání alpha 0.05..1.00 krok 0.05 a oba směry na tréninku; baseline a kandidát hodnoceni na stejném testu, s online aktualizací až po predikci. Náklad c je zvolená bezrozměrná penalizace, ne naměřená energie. U=Brier_baseline-Brier_memory-c.
Výchozí n=240, seed=42, p=0.9, e=0.1, c=0.01; 32 seedů. Fit se opakuje pro každý seed; kvantily popisují distribuci napříč běhy, nikoli CI. Výsledky nelze považovat za empirické měření organismu.