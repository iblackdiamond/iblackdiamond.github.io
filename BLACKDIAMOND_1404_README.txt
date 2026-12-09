BLACKDIAMOND 14.04 — STATUS / README

This package is a diagnostic host + archived nexHEN payloads.
It is NOT a working jailbreak or payload loader.

PS4 firmware: 14.04; unmodified console (no jailbreak / loader).
Previous user-observed diagnostic results: 16 PASS, 1 unavailable (WebAssembly); browser stable.

Contents:
  BLACKDIAMOND_1404_HOST.html — offline-compatible browser diagnostics and readiness panel
  nexHEN-PS4.bin — supplied payload, not executable from a normal browser
  nexHEN-PS4.elf — supplied ELF, requires an already running compatible ELF loader

Deployment: upload BLACKDIAMOND_1404_HOST.html to the GitHub Pages repository.
Open its URL in the PS4 browser; click RUN ALL TESTS if needed.
Do not try to open the BIN or ELF directly in the browser.

Official nexHEN README: https://github.com/ItsJokerZz/nexHEN
README explicitly requires running an exploit first; PS4 ELF loader port 9021.

SHA256 checksums:
  nexHEN-PS4.bin: fa80a464ce0a99daf831926438088e914da09039d72177e688a89ad6b68c6e9c
  nexHEN-PS4.elf: 276076fae61dedb43fbb4add98846236ec45a193f1c08712b9d746b142305175
