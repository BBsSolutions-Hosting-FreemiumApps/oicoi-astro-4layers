# Changelog — Basis 0

Alle structurele, visuele en tekstuele wijzigingen worden eerst in `basis-0/` doorgevoerd en hier vastgelegd voordat varianten worden bijgewerkt.

## Conventies voor entries en checkboxes
- Elke entry heeft een **datum**, een **auteur** (mens of agent) en een **reden**. Live-wissels registreren bovendien: vóór-/nástatus, artefact (deploy-commit), approver, routecontrole en rollbackdoel.
- **Sync-checkboxsemantiek:** `[ ]` = sync/test voor die variant is nog niet uitgevoerd; `[x]` = uitgevoerd, met vermelding van het type (`bronwijziging`, `documentatie-sync`, `staging-geverifieerd`, `live-deployed`). Wie de wijziging doorvoert, vinkt af — met verwijzing naar de commit of PR waar dat vastligt.
- Een open `[ ]`-vinkje bij een variant **blokkeert** een live-wissel naar die variant totdat de sync is uitgevoerd en afgevinkt (zie het wissel-overzicht in `STATUS.md`, stap 1).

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
