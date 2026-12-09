# PS4 14.04 nexHEN Browser Dashboard

A static, PS4-browser-friendly status frontend for **nexHEN**. The target firmware is **PS4 14.04**, not 14.02. No GoldHEN, Media Player or MKV payload is included.

## Important: Not a working jailbreak

The upstream nexHEN README lists PS4 4.74–14.04 as payload targets. This does **not** mean an exploit chain exists for every firmware. As checked on 2026-12-09, no publicly verified end-to-end browser userland+kernel exploit chain for PS4 14.04 was identified. The Start button is deliberately disabled. No exploit is fabricated from 14.02 offsets.

## Upload to GitHub Pages

1. Create a public repository named `ps4-nexhen-1404` under your GitHub account.
2. Upload `index.html`, `styles.css`, `script.js`, `.nojekyll`, and the folders in this archive to the repository root.
3. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open `https://iblackdiamondclips-cmyk.github.io/ps4-nexhen-1404/` in the PS4 browser after publishing.

GitHub Pages only serves static files. It cannot itself provide kernel execution or an ELF loader.

## Building the separate upstream payload

Use the source archive `nexHEN-main.zip` or upstream https://github.com/ItsJokerZz/nexHEN and follow https://github.com/ItsJokerZz/nexHEN/blob/main/docs/building.md. On Linux/WSL with ps-payload-dev SDK installed, upstream uses:

```sh
./source/build_project.sh ps4 all
```

Expected upstream build outputs (when prerequisites are available): `output/PS4/nexHEN.elf`, `output/PS4/payload.bin`. The ELF requires a suitable loader; this site does not load it.

## Checks

`node --check script.js` for syntax and `python3 -m unittest discover -s tests -v` for static smoke tests. These are not console validation tests.

## References

- https://github.com/ItsJokerZz/nexHEN
- https://consolemods.org/wiki/PS4:Exploit_Chart

Independent community frontend. Not affiliated with Sony or nexHEN authors.
