# oicoi-astro-4layers

OiCoi-klantkopie van de agency starter-template: Basis 0 (Figma tokens & content) + 3 varianten (Statisch/SSG, WordPress/CrocoBuilder, Framework) — altijd maximaal 1 variant live. De oude OiCoi-content en het OiCoi-palet zijn overgenomen uit de eerste klantkopie `oicoi-4layers`; deze repo voegt daar de Astro-variant (C2, `variant-c-astro/`) direct aan toe (zie `CHANGELOG.md`, 3-12-2026).

## Herkomst
- Klantkopie van `agency-starter-4layers` (template-main 741d7b7, 30-11-2026, incl. t/m Ronde 22), aangemaakt door Vibe in opdracht van Ben TurnOK, volledig via GitHub API.
- Bron van de content: `BBsSolutions-Hosting-FreemiumApps/oicoi-4layers` (read-only gebruikt): de Basis 0-content (`basis-0/content/pages.json`, vijf pagina's met de sectietypes hero, highlights, page-header en contact-block) en het donkere studio-palet in `basis-0/tokens/tokens.json` zijn 1-op-1 overgenomen; `tokens.css` is met de actuele repo-generator opnieuw gegenereerd (tokens.json is de enige bron).
- Bestaande OiCoi-repo's blijven ongemoeid: de live landingspagina in `1ecodespace` (GitHub Pages) en de eerste klantkopie `oicoi-4layers` worden niet gewijzigd; deze repo is het nieuwe spoor vanaf de actuele template-stand.
- Wijzigingen t.o.v. de template: klantwaarden ingevuld (OiCoi, `www.oicoi.example` DNS-neutraal), `STATUS.md`/`CHANGELOG.md` gereset voor de klantkopie, org/repo-URL's in `docs/` doorgezet naar deze repo, de guard-regel voor klantkopies (interne waarde als substring van een publieke waarde is geen lek), de Fase 2-content-integratie en de Astro-variant `variant-c-astro/` (C2).
- De guard-regel voor de klantkopie komt overeen met de eerdere klantkopies (BSsS-proef-final-4, oicoi-4layers, pasmit-tijdlijn-site, bbss-contentmotor-4layers).

## Aanlooproute
- `AGENTS.md` — vaste workflow- en governanceregels; lees dit eerst (inclusief het goedkeurings- en rollbackpad én de vaste agentrollen en taakvolgorde, sectie 5).
- `STATUS.md` — huidige live-status: machine-leesbare frontmatter, statustabel en het canonieke wissel-overzicht (status vóór DNS).
- `CHANGELOG.md` — log van wijzigingen, sync-status en live-wissels (incl. checkboxsemantiek).
- `MIGRATION.md` — vast migratie-recept voor het overzetten van een bestaande site (WordPress, headless of statisch) naar Basis 0.
- `basis-0/` — bron van waarheid: `tokens/tokens.json` (enige bron; `tokens.css` is gegenereerd), `content/pages.json` + `pages.schema.json`, `content/README.md` (renderer-contract), `figma/`.
- `variant-a-static/`, `variant-b-wordpress/`, `variant-c-app/` — de drie varianten (hooguit één `LIVE`, de rest `STANDBY` op staging/preview); daarnaast `variant-c-astro/` als standby-implementatie van Variant C (C2, Astro met static output).
- `.github/` — CI-gate (`workflows/validate.yml`), `CODEOWNERS` en de PR-template; `scripts/` bevat de validators en de tokens-generator (`generate-tokens-css.mjs`, incl. `--check` voor CI).
- `docs/` — statische documentatie-overzichtspagina voor GitHub Pages (`docs/index.html`, `noindex, nofollow`) met interactieve startchecklist (`docs/checklist.html`: afvinken per fase, export als GitHub-issue of download als Markdown); publiceer uitsluitend deze map (Pages-source: `main` / `docs`) zodat `basis-0/`, `scripts/` en variant-code niet publiek bereikbaar zijn.

## Repo-instellingen (klantkopie)
1. Wijs in `STATUS.md` exact één variant aan als `LIVE` bij de eerste livegang — statuscommit altijd vóór de DNS-mutatie (zie het wissel-overzicht).
2. Schakel branch protection in op `main` in GitHub: required pull-request reviews (CODEOWNERS) + required statuscheck `Validate` — zie `AGENTS.md`, sectie 4.
3. Volg verder de startchecklist in `docs/checklist.html` bij het inrichten van een nieuwe klantkopie vanaf de template.
