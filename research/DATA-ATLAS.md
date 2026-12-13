# UCA — datový a bibliografický atlas
Stav 2026-12-11. Katalog kandidátů, nikoli tvrzení, že byly všechny archivy staženy a analyzovány.

| Zdroj | Modalita | Stav / limit |
|---|---|---|
| [Palmer Penguins](https://allisonhorst.github.io/palmerpenguins/) | Morfologie ptáků | EXP-007 analyzován. CSV uloženo v data/penguins.csv; 342 úplných z 344. |
| [FlyWire](https://flywire.ai/) | Synaptický konektom octomilky | Kandidát; ne aktivace |
| [MICrONS](https://www.microns-explorer.org/) | Konektom a aktivita myší kůry | Kandidát, dodržet přístupové podmínky |
| [Connectome Toolbox](https://github.com/openworm/ConnectomeToolbox) | Konektomy C. elegans | EXP-009A/B analyzovány z připnutého CSV a funkční cache; raw soubory nepřerozdělujeme |
| [Zenodo connectome-constrained networks](https://doi.org/10.5281/zenodo.16618353) | Referenční modely a generovaná data | Kandidát, odlišit od experimentálních aktivací |
| [Hydra](https://doi.org/10.5061/dryad.h9w0vt4q3) | Calcium imaging | Kandidát |
| [Hydra reassembly](https://doi.org/10.5061/dryad.k6djh9w6k) | Obrazové záznamy | Velký archiv |
| [Clytia](https://pmc.ncbi.nlm.nih.gov/articles/PMC8629132/) | Funkční neuronové skupiny medúzy | Publikace |
| [Cephalopod arms](https://doi.org/10.5281/zenodo.14064124) | Lokální anatomie ramen | Ne celomozkový konektom |
| [Bobtail squid](https://doi.org/10.1038/s41559-025-02720-9) | Single-cell transkriptomy | Neuronové typy, nikoli aktivace |
| [Animal Brain Collection](https://togodb.org/db/animal_brain_collection) | MRI a histologie | Včetně vybraných ptáků |
| [Digital Brain Bank](https://open.win.ox.ac.uk/DigitalBrainBank/) | Komparativní anatomie | Kandidát; ověřit konkrétní druh |
| [Delfín](https://pmc.ncbi.nlm.nih.gov/articles/PMC10517040/) | Traktografie | Individuální data na žádost |
| [Allen Brain Atlas](https://portal.brain-map.org/) | Buněčné typy, transkriptomika | Referenční atlas |
| [DANDI](https://dandiarchive.org/) / [OpenNeuro](https://openneuro.org/) | Aktivita / neurozobrazení | Ověřit konkrétní datasety a licence |
| [Brain-Score](https://www.brain-score.org/) | Neural alignment | Benchmark, nikoli mechanistická ekvivalence |
| [conn2res](https://github.com/netneurolab/conn2res) / [NeuroGym](https://github.com/neurogym/neurogym) | Simulace a úlohy | Výpočetní nástroje |
| [NCBI GEO](https://www.ncbi.nlm.nih.gov/geo/) / [ArrayExpress](https://www.ebi.ac.uk/biostudies/arrayexpress/) | Omická data | Ověřit tkáň, druh, design |
| [NIMH NDA AURORA](https://nda.nih.gov/edit_collection.html?id=2526) | Lidská longitudinální data | Kontrolovaný přístup, žádné osobní údaje na GitHub |
| [AnAge](https://genomics.senescence.info/species/) | Délka života | Fylogenetické a měřicí confoundery |
| [DataDecide](https://github.com/allenai/DataDecide) | ML tréninkové receptury, evaluace | CSV 7.2 MB identifikováno, ne analyzováno |
| [Pythia](https://github.com/EleutherAI/pythia) / [OLMo](https://github.com/allenai/OLMo-core) | Checkpointy a trénink | Pythia publikované evaluace analyzovány v EXP-010; váhy a OLMo neanalyzovány |
| [SmolLM2](https://huggingface.co/HuggingFaceTB/SmolLM2-135M) | Menší LLM | Kandidát |
| [FineWeb](https://huggingface.co/datasets/HuggingFaceFW/fineweb) / [FineWeb-Edu](https://huggingface.co/datasets/HuggingFaceFW/fineweb-edu) | Pretraining texty | Velké datasety |
| [Dolma](https://huggingface.co/datasets/allenai/dolma) / [DCLM](https://huggingface.co/datasets/mlfoundations/dclm-baseline-1.0) | Pretraining | Ověřit licence jednotlivých zdrojů |
| [Connected Papers](https://www.connectedpapers.com/) / [OpenAlex](https://openalex.org/) / [PubMed](https://pubmed.ncbi.nlm.nih.gov/) / [Crossref](https://www.crossref.org/) | Literatura | Objevování a verifikace zdrojů |
| [WEF](https://www.weforum.org/topics/emerging-technologies/) | Technologické trendy | Ne primární experiment |
| [US20260065039A1](https://patents.google.com/patent/US20260065039A1/en) / [US20250284939A1](https://patents.google.com/patent/US20250284939A1/en) | Neuromorfní obvody | Patentové přihlášky, nikoli důkaz účinnosti |

## Provenance Palmer Penguins
CSV porovnáno byte-for-byte jako UTF-8 text s upstream raw na main, shoda potvrzena. Upstream commit 8957207b78d6ccd1b4654a9dd9c9041b657478ab, lokální Git blob 25b46d384bf81f8399188500ea54917bb49d8890. Zdroj: https://github.com/allisonhorst/palmerpenguins/blob/8957207b78d6ccd1b4654a9dd9c9041b657478ab/inst/extdata/penguins.csv . Citace: Horst AM, Hill AP, Gorman KB (2020), palmerpenguins; původní studie Gorman et al. (2014), https://doi.org/10.1371/journal.pone.0090081 . Dataset zveřejněn jako CC0, původní autory uvádíme. Viz https://allisonhorst.github.io/palmerpenguins/ .
Každý nový dataset musí mít zdroj, verzi, kontrolní součet, podmínky licence, modalitu, jednotky a protokol zpracování. Používat pouze veřejné API či autorizovaný přístup. Bez přenosu citlivých klinických dat nebo tajných klíčů.

## Doplnění 2026-12-13
[Strojově čitelný dataset registry](datasets/registry.jsonl) odděluje skutečně analyzované vstupy a kandidáty; [návod a kontrola](datasets/README.md). [Deep Research](archive/DEEP-RESEARCH-2026-12-12.txt) a [WP status](WORK-PACKAGES.md).
