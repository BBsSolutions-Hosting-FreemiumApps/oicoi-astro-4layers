# Changelog — Basis 0

Alle structurele, visuele en tekstuele wijzigingen worden eerst in `basis-0/` doorgevoerd en hier vastgelegd voordat varianten worden bijgewerkt.

## Conventies voor entries en checkboxes
- Elke entry heeft een **datum**, een **auteur** (mens of agent) en een **reden**. Live-wissels registreren bovendien: vóór-/nástatus, artefact (deploy-commit), approver, routecontrole en rollbackdoel.
- **Sync-checkboxsemantiek:** `[ ]` = sync/test voor die variant is nog niet uitgevoerd; `[x]` = uitgevoerd, met vermelding van het type (`bronwijziging`, `documentatie-sync`, `staging-geverifieerd`, `live-deployed`). Wie de wijziging doorvoert, vinkt af — met verwijzing naar de commit of PR waar dat vastligt.
- Een open `[ ]`-vinkje bij een variant **blokkeert** een live-wissel naar die variant totdat de sync is uitgevoerd en afgevinkt (zie het wissel-overzicht in `STATUS.md`, stap 1).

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
- [ ] Variant A (Statisch / SSG) — bronwijziging (content-only; renderer/thema/allowlist ongewijzigd) — afvinken volgt in de statuscommit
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
