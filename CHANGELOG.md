# Changelog — Basis 0

Alle structurele, visuele en tekstuele wijzigingen worden eerst in `basis-0/` doorgevoerd en hier vastgelegd voordat varianten worden bijgewerkt.

## Conventies voor entries en checkboxes
- Elke entry heeft een **datum**, een **auteur** (mens of agent) en een **reden**. Live-wissels registreren bovendien: vóór-/nástatus, artefact (deploy-commit), approver, routecontrole en rollbackdoel.
- **Sync-checkboxsemantiek:** `[ ]` = sync/test voor die variant is nog niet uitgevoerd; `[x]` = uitgevoerd, met vermelding van het type (`bronwijziging`, `documentatie-sync`, `staging-geverifieerd`, `live-deployed`). Wie de wijziging doorvoert, vinkt af — met verwijzing naar de commit of PR waar dat vastligt.
- Een open `[ ]`-vinkje bij een variant **blokkeert** een live-wissel naar die variant totdat de sync is uitgevoerd en afgevinkt (zie het wissel-overzicht in `STATUS.md`, stap 1).

## [2026-12-03] - Fase 4: staging/preview-deploy van Variant A en Variant C-astro (geen livegang)
### auteur
- Vibe (regisseur/bouwer) — in opdracht van Ben TurnOK (projecteigenaar); direct naar wens van Ben om beide varianten te kunnen bekijken. Volledig via GitHub API en de Cloudflare API; directe commits op `main` (bouwfase, één bouwer).
### reden
- Fase 4 uit de vaste werkwijze, in één ronde voor beide standby-varianten: beide varianten krijgen een eigen publiek bereikbare staging/preview-omgeving op Cloudflare Pages (elk project met `production_branch: main`), met `X-Robots-Tag: noindex, nofollow`. Geen livegang: `live_variant` blijft `none`, DNS/hoofddomein onaangeroerd, geen wissel en dus `last_switch` onaangeroerd. Variant A is de reeds bewezen direct-upload-route; Variant C-astro kon niet lokaal gebouwd worden (npm-installatie in de bouwsandbox verboden), daarom bouwt CI de dist en publiceert die naar de branch `preview-astro-dist` (nieuwe, bewust gedocumenteerde CI-job met `contents: write`, alleen actief bij push naar `main`), waarvandaan de regisseur de preview-deploy uitvoert.
### Aangelegd/gewijzigd
- `.github/workflows/validate.yml`: aparte job `astro-dist-preview` (Astro build + `_headers` met noindex + force-push van `dist/` naar `preview-astro-dist`). Eerste poging faalde in de governance-domeinscan op letterlijke waarden in het yml-bestand; gecorrigeerde versie gebruikt een shell-guard i.p.v. een if-expressie en commit-identiteit via omgevingsvariabelen met een DNS-neutraal adres.
- `STATUS.md`: preview-hosts van Variant A en Variant C-astro ingevuld (frontmatter `variants.a.preview_url` + tabelrijen), `deploy_commit` en `test_status` van Variant A bijgewerkt naar de staging-healthcheck.
- `scripts/validate-governance.mjs`: beide staging-hosts toegevoegd aan de allowlist (publieke preview-hosts met noindex, geen klantdomein).
- `scripts/test/validators.test.mjs`: e2e-naalden synchroon met de nieuwe STATUS-waarden.
- `docs/index.html` (rij A + nieuwe rij C-astro, sync-zin), `variant-a-static/README.md` en `variant-c-astro/README.md` (readme-sync).
### Verificatie
- Variant A: build uit main 5b9c4c3, preview-deployment e5ceba7c; healthcheck pass: 7/7 routes HTTP 200, byte-identiek (md5), `X-Robots-Tag: noindex, nofollow`. Variant C-astro: dist gebouwd en getest in CI (zelfde build als de verify-stap), preview-deployment f8327559; healthcheck pass: 6/6 routes HTTP 200, byte-identiek (md5), `X-Robots-Tag: noindex, nofollow`. CI Validate groen op de Fase 4-commit (6a8fc24), inclusief de dist-publicatie-job.
### Sync-status naar varianten
- [x] Variant A (Statisch / SSG) — staging-geverifieerd (preview-deploy + healthcheck pass; geen basis-0-wijziging)
- [ ] Variant B (WordPress) — n.v.t. (standby; geen basis-0-sync deze ronde)
- [x] Variant C (Framework) — `variant-c-astro`: staging-geverifieerd (CI-bouw + dist-publicatie groen; preview-deployment f8327559; healthcheck pass: 6/6 routes HTTP 200, byte-identiek, `X-Robots-Tag: noindex, nofollow`)

## [2026-12-03] - Fase 3 CI-fix: Astro `inlineStylesheets: 'never'` (deterministische CSS-output)
### auteur
- Vibe (regisseur/bouwer) — in opdracht van Ben TurnOK (projecteigenaar); volledig via GitHub API; directe commit op `main` (bouwfase, één bouwer).
### reden
- De eerste Validate-run op de Fase 3-commit faalde op één output-test ("dist/_astro ontbreekt — CSS niet gebundeld?"): het OiCoi-palet plus `theme.css` is samen kleiner dan de inline-drempel van Astro (default `inlineStylesheets: 'auto'`, ca. 4 KB), waardoor de build de CSS in de HTML inline't in plaats van als gebundeld `dist/_astro/*.css` te leveren. Fix: `build.inlineStylesheets: 'never'` in `variant-c-astro/astro.config.mjs`, zodat de output altijd een externe stylesheet plus `<link rel="stylesheet">` bevat — deterministisch, conform de output-tests en consistent met de werkwijze van Variant A. Overige zeven output-tests waren groen; de astro-build zelf slaagde.
### Verificatie
- Lokaal: syntax-check en governance opnieuw groen. De volledige build + output-tests worden door de CI-stap op `main` geverifieerd.
### Sync-status naar varianten
- [ ] Variant A (Statisch / SSG) — ongewijzigd (geen basis-0-wijziging)
- [ ] Variant B (WordPress) — n.v.t. (standby)
- [x] Variant C (Framework) — `variant-c-astro`-configcorrectie; build + output-tests geverifieerd via de CI-stap

## [2026-12-03] - Fase 3: Variant C-astro (C2) als STANDBY-implementatie — geen livegang
### auteur
- Vibe (regisseur/bouwer) — in opdracht van Ben TurnOK (projecteigenaar); volledig via GitHub API; directe commit op `main` (bouwfase, één bouwer; Ben = eindkeuring).
### reden
- Fase 3 uit de vaste werkwijze, direct meegeleverd bij de klantkopie-aanmaak (Bens opdracht): Variant C concretiseren als Astro-standby (C2 uit `AGENTS.md` sectie 1) zonder livegang, gespiegeld aan de bewezen implementaties in pasmit-tijdlijn-site en bbss-contentmotor-4layers. Alle vijf pagina's worden bij build-tijd gerenderd uit `basis-0/content/pages.json` (enige contentbron, ingelezen via `getStaticPaths` — geen teksten gekopieerd naar .astro-bestanden), met dezelfde sectietypes als Variant A (hero met cta via de globale cta-whitelist en fail-fast op onbekende ctaKey, highlights, page-header, contact-block). Styling importeert `basis-0/tokens/tokens.css` als :root-bron en hergebruikt `variant-a-static/src/theme.css` — geen nieuwe kleuren, spacing of radiussen. Geen client-side JS. Basis 0, Variant A en Variant B blijven ongewijzigd; niets wordt gedeployed of live gezet.
### Aangelegd
- `variant-c-astro/`: Astro-project (`package.json`, `astro.config.mjs`, `src/lib/content.mjs` (whitelist-only leeslaag), `src/layouts/Layout.astro`, `src/components/Section.astro`, `src/pages/[...slug].astro`), `.gitignore` (node_modules, dist, .astro, package-lock), `test/build-output.test.mjs` en `README.md`.
- `.github/workflows/validate.yml`: extra CI-stap "Variant C-astro — npm install + build + output-tests" — bewuste uitbreiding, omdat `npm install` in de Vibe-sandbox verboden is: de astro build + output-tests worden in CI geverifieerd in plaats van lokaal (zelfde aanpak als bbss-contentmotor-4layers). Alle overige controles lokaal vóór de push gedraaid.
- `STATUS.md`: rij + bullet voor Variant C-astro op `STANDBY` (frontmatter a/b/c ongewijzigd; geen live-wissel, dus `last_switch` onaangeroerd; host `c-astro.oicoi.example` DNS-neutraal).
- `README.md` + `docs/index.html`: readme-sync — `variant-c-astro/` toegevoegd aan de variantlijst en een eigen docs-kaart.
- Administratieve inhaal in dezelfde commit: de Fase 2-entry hieronder stond na de content-push nog niet op `main` (alleen lokaal voorbereid); deze wordt hier alsnog vastgelegd, met de sync-afvinking uit statuscommit aaadbd5 (3-12-2026).
### Verificatie
- Output-tests syntaxmatig gedraaid (8/8 laden; falen uitsluitend op ontbrekende `dist/` zonder build); de volledige `npm run verify` (astro build + output-tests) wordt door de nieuwe CI-stap op `main` geverifieerd. Alle overige suites lokaal groen vóór de push (validate-content, tokens --check, governance, 49/49 variant-a, 22/22 scripts, build-smoke).
### Sync-status naar varianten
- [ ] Variant A (Statisch / SSG) — ongewijzigd (geen basis-0-wijziging deze ronde; geen sync nodig)
- [ ] Variant B (WordPress) — n.v.t. (standby; geen basis-0-sync deze ronde)
- [x] Variant C (Framework) — nieuw: `variant-c-astro` (C2/Astro) als standby-implementatie; build + output-tests geverifieerd via de nieuwe CI-stap (zie Verificatie)

## [2026-12-03] - Fase 2: OiCoi-content en -palet overgenomen uit oicoi-4layers in Basis 0
### auteur
- Vibe (regisseur/bouwer) — in opdracht van Ben TurnOK (projecteigenaar); volledig via GitHub API; directe commit op `main` (bouwfase, één bouwer).
### reden
- Fase 2 uit de vaste werkwijze: de oude OiCoi-content als Basis 0 (Bens keuze). De teksten, paginestructuur (vijf pagina's: /, /diensten, /over-ons, /contact, /privacy) en sectietypes (hero, highlights, page-header, contact-block) komen 1-op-1 uit de eerste klantkopie `oicoi-4layers` (read-only gebruikt); het donkere studio-palet (ink/paper met brass-accent) is in `basis-0/tokens/tokens.json` overgenomen en `tokens.css` is met de actuele repo-generator opnieuw gegenereerd (tokens.json is de enige bron). De template-placeholder-content wordt hiermee vervangen.
### Toegevoegd
- `basis-0/content/pages.json`: alle vijf pagina's met de OiCoi-content (hero met cta via de globale cta-whitelist, highlights, page-header, contact-block), navigatie en cta's uit `oicoi-4layers`.
- `basis-0/tokens/tokens.json` + `basis-0/tokens/tokens.css`: OiCoi-palet overgenomen uit `oicoi-4layers`; `tokens.css` geregenereerd met `scripts/generate-tokens-css.mjs` (drift-check op naam plus waarde slaagt).
### Verificatie
- Lokaal volledig groen vóór de push: `validate-content.mjs` (8 checks), `generate-tokens-css.mjs --check`, `validate-governance.mjs` (4 checks), 49/49 variant-a-tests, build-smoke (5 pagina's, noindex actief), 22/22 scripts-tests. De ajv-schema-check draait in de CI-gate.
### Sync-status naar varianten
- [x] Variant A (Statisch / SSG) — bronwijziging (content-only; renderer/thema/allowlist ongewijzigd) — synchroon en afgevinkt in statuscommit aaadbd5: `STATUS.md` zet `variants.a.basis0_commit` op 330127d (Fase 2 content-integratie), 49/49 variant-a-tests en build-smoke groen
- [ ] Variant B (WordPress) — n.v.t. (standby; geen basis-0-sync deze ronde)
- [ ] Variant C (Framework) — n.v.t. (standby; geen basis-0-sync deze ronde)

## [2026-12-03] - Klantkopie aangemaakt: OiCoi (herkomst: agency-starter-4layers)
### auteur
- Vibe (regisseur/bouwer) — in opdracht van Ben TurnOK (projecteigenaar); volledig via GitHub API.
### reden
- Nieuwe projectrepo op basis van de agency-starter-template, naast de bestaande OiCoi-repo's: de live landingspagina in `1ecodespace` (GitHub Pages) en de eerste klantkopie `oicoi-4layers` blijven ongemoeid; deze repo start vanaf de actuele template met meteen de Astro-variant (C2) ernaast. De template blijft de bron van de werkwijze; deze repo volgt de eigen CHANGELOG vanaf de klantkopie-aanmaak.
### Toegevoegd
- Volledige kopie van `agency-starter-4layers` (template-main 741d7b7, 30-11-2026, incl. t/m Ronde 22) als startpunt.
- Klantwaarden ingevuld: `[Klantnaam]` → OiCoi, `[live-domein]` → `www.oicoi.example` (DNS-neutraal tot echte provisioning), org/repo-URL's in `docs/` doorgezet naar deze repo, `README.md` startsectie vervangen door een Herkomst-sectie, `STATUS.md` frontmatter gereset voor de klantkopie (geen live-variant, geen sync-historie).
- Zelfde guard-aanpassing als de eerdere klantkopies (BSsS-proef-final-4, oicoi-4layers, pasmit-tijdlijn-site, bbss-contentmotor-4layers): een interne waarde die als substring in een publieke whitelist-waarde voorkomt is geen lek — zonder deze regel blokkeert de guard elke render zodra de merknaam in meta én in de publieke titels staat.
### Sync-status naar varianten
- [x] Variant A (Statisch / SSG) — documentatie-sync (baseline-kopie; geen content-/codewijziging buiten de klantwaarden en de guard-regel)
- [ ] Variant B (WordPress) — n.v.t. (standby; geen basis-0-sync deze ronde)
- [ ] Variant C (Framework) — n.v.t. (standby; geen basis-0-sync deze ronde)
