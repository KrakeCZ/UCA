# UCA — integrita, záloha a obnova
## Kontrolní snímek
Větev archive/pre-integrity-audit-2026-12-12 odkazuje na commit 7abc485ad866d0b38eeb0bfc88892cc65739d18b; neodstraňovat ani neposouvat ji. Snímek a manifest jsou ve stejném GitHub repozitáři, nikoli nezávislá záloha. Manifest obsahuje všech 51 cest, velikostí a Git blob SHA před auditem. Starší verze dokumentů jsou zachovány v historii Git.

## Nezávislá záloha (spustit na vlastním zařízení)
```sh
git clone --mirror https://github.com/KrakeCZ/UCA.git UCA-backup.git
git -C UCA-backup.git fsck --full
git -C UCA-backup.git bundle create ../UCA-2026-12-12.bundle --all
git -C UCA-backup.git bundle verify ../UCA-2026-12-12.bundle
```
Uložit bundle na dvě nezávislá místa, případně vypočítat SHA-256 a uložit odděleně. Obnova z bundle: git clone UCA-2026-12-12.bundle UCA-restored . Pro úplnou obnovu všech ref použít git clone --mirror. Bundle nezahrnuje necommitnutá data, GitHub Issues, PR komentáře, Actions artefakty nebo soukromé konverzace. Ty archivovat zvlášť autorizovaným exportem.
Pokus o nezávislý klon v prostředí auditu selhal na DNS (github.com). Není potvrzena existence externí kopie.

## Kontrolní režim
- Každá nová iterace: příprava větve, malé commity s výsledky, provenance, testy; žádný force-push či mazání archivních větví.
- Nový výsledek archivovat v JSON/CSV společně s verzí kódu a vstupu. Složky s velkými či omezenými daty nahrazovat připnutými odkazy a kontrolními součty.
- node --test tests/*.test.mjs kontroluje existenci zaznamenaných souborů a neměnnost vybraných archivních dat.
- node scripts/verify-snapshot.mjs ověří manifest proti historickému Git stromu v plném lokálním klonu. Shallow clone může postrádat starý commit.
- Při úmyslné migraci dat: zachovat původní archiv, zdokumentovat důvod, přidat novou verzi a její hash. Neaktualizovat manifest starého snímku.
- Před publikací ověřit Actions conclusion=success; testy potvrzují software, nikoli vědeckou správnost teorie.
- Úplný doslovný export původního chatu a hloubkového výzkumu zatím chybí; případný veřejný archiv vyžaduje kontrolu soukromí a licencí.
