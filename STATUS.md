---
# Machine-leesbare status (schema versie 1) — houd dit blok synchroon met de tabel hieronder.
schema_version: 1
project: "OiCoi"
live_domain: "www.oicoi.example"         # bestemming voor de LIVE-variant; DNS-neutrale placeholder, nooit actieve status van een STANDBY-variant
live_variant: none                       # none | a | b | c — maximaal 1 variant live (nog geen livegang in deze klantkopie)
last_switch:                            # verplicht in te vullen bij elke live-wissel
  date: null                            # ISO 8601-datum van de wissel
  from_variant: null                    # vorige LIVE-variant (of null bij eerste livegang)
  to_variant: null                      # nieuwe LIVE-variant
  approved_by: null                      # benoemde approver (naam/rol) die de wissel vooraf goedkeurde
  approval_ref: null                    # verwijzing naar vastgelegde goedkeuring (PR/issue/log)
  rollback_target: null                 # variant/artefact waarnaar bij falen wordt teruggezet
  built_by: null                        # bouwer (agent of mens) die de PR/wissel heeft gebouwd
  reviewed_by: null                     # reviewer(s) van de PR (bijv. PR-reviewer + auditor)
variants:
  a:
    status: standby                     # standby | live
    preview_url: "https://oicoi-astro-4layers.pages.dev"   # staging/preview (noindex via X-Robots-Tag), géén livegang
    basis0_commit: "330127d4a73db0f4d8456a1cbda8c7e247a929d9"   # Fase 2 content-integratie op main; Variant A synchroon
    deploy_commit: "5b9c4c3"   # preview-deployment e5ceba7c (Cloudflare Pages, main 5b9c4c3, noindex)
    test_status: "pass 2026-12-03 (Fase 4 staging) — CI Validate groen op main; staging-healthcheck pass: 7/7 routes HTTP 200, byte-identiek (md5), X-Robots-Tag noindex actief"
  b:
    status: standby
    preview_url: "https://staging.oicoi.example"
    basis0_commit: null
    deploy_commit: null
    test_status: null
  c:
    status: standby
    preview_url: "https://c.oicoi.example"
    basis0_commit: null
    deploy_commit: null
    test_status: null
---

# Project Status — OiCoi

> Klantkopie-stand: nog **geen** variant `LIVE`. Bij de eerste livegang wordt in deze klantkopie exact **één** variant (A, B of C) aangewezen als `LIVE` — maximaal 1 live.

De YAML-frontmatter bovenaan is de **machine-leesbare bron** van de status; de tabel hieronder is de mens-leesbare weergave ervan. Invarianten: `live_variant` is hooguit één variant (`none` zolang er geen livegang is); als `live_variant` een variant is, staat `variants.<id>.status` op `live` en alle overige op `standby`; een `STANDBY`-variant heeft nooit het hoofddomein als actieve URL. Houd frontmatter en tabel altijd synchroon — ze worden in één statuscommit bijgewerkt.

- **Live domein (bestemming voor de LIVE-variant):** `https://www.oicoi.example` (DNS-neutrale placeholder — in te vullen bij echte provisioning)
- **Actieve LIVE-variant:** geen (klantkopie) — kies A, B of C bij de eerste livegang
- **Laatste sync met Basis 0:** 3-12-2026, Fase 2 content-integratie 330127d (OiCoi-content en -palet) — Variant A synchroon; B en C: n.v.t. (standby)
- **Variant C-astro (C2, standby):** Astro-implementatie in `/variant-c-astro/` — zie de extra rij in de tabel hieronder; geen livegang, wel een staging/preview-deploy (preview-deployment f8327559; noindex; zie `CHANGELOG.md`).

| Laag | Stack | Status | URL / Locatie |
| :--- | :--- | :--- | :--- |
| **Basis 0** | Figma + Tokens + Content | `BRON` | `/basis-0/` (intern) |
| **Variant A** | Statisch / SSG (geen framework, geen server) | `STANDBY` | `https://oicoi-astro-4layers.pages.dev` (staging/preview, noindex — geen livegang) |
| **Variant B** | WordPress + CrocoBuilder | `STANDBY` | `https://staging.oicoi.example` (staging-placeholder — het hoofddomein is bestemming, geen actieve status) |
| **Variant C** | Framework (Next.js / Astro) | `STANDBY` | `https://c.oicoi.example` (staging/preview-placeholder) |
| **Variant C-astro** | Astro (C2, static output) — implementatie in `/variant-c-astro/` | `STANDBY` | `https://oicoi-astro-4layers-c2.pages.dev` (staging/preview, noindex — geen livegang) |

## Kort wissel-overzicht (maximaal 1 variant LIVE — status altijd vóór DNS)
1. Controleer of de doelvariant synchroon loopt met `basis-0/` en `CHANGELOG.md`: `synchroon` = `variants.<id>.basis0_commit` is ingevuld en gelijk aan de commit van de doorgevoerde basis-0-wijziging, én er staat geen open sync-vinkje (`[ ]`) voor die variant in `CHANGELOG.md`.
2. Verkrijg voorafgaande goedkeuring van de benoemde approver en leg die vast (`last_switch.approved_by` + `approval_ref` — zie "Goedkeuring" hieronder en `AGENTS.md`, Stap 4).
3. Test op staging/preview: desktop/mobiel, links, formulieren, console-fouten — en controleer dat previewpagina's `noindex` zijn en geen ruwe bron-, meta- of debug-JSON tonen (zie `AGENTS.md`, Stap 5). Vul `variants.<id>.test_status` en `basis0_commit`/`deploy_commit`.
4. Werk `STATUS.md` bij in één statuscommit: de vorige `LIVE`-variant op `STANDBY` én de doelvariant op `LIVE` (frontmatter én tabel), plus `last_switch` volledig ingevuld inclusief `rollback_target` — atomair en altijd vóór de DNS-mutatie (er mag nooit meer dan één variant `LIVE` staan).
5. Zet pas daarna de DNS/Cloudflare-route om naar de doelvariant.
6. Verifieer de live-omgeving (healthcheck; geen meta-/debug-JSON op live). Bij falen: zet DNS én `STATUS.md` terug naar `rollback_target` (rollback) en leg dat vast in `CHANGELOG.md`.

## Goedkeuring (approver)
Een live-wissel of DNS-mutatie vereist altijd voorafgaande, vastgelegde goedkeuring van de **benoemde approver**: in deze klantkopie is dat Ben TurnOK (projecteigenaar). Vastlegging gebeurt in de frontmatter (`last_switch.approved_by`, `approval_ref`) én in de wissel-entry in `CHANGELOG.md`. Zonder vastgelegde goedkeuring vindt geen DNS-mutatie plaats. Vul bij elke wissel ook `last_switch.built_by` en `last_switch.reviewed_by` in (bouwer en reviewer van de PR/wissel), zodat de inzet van agents machine-leesbaar vastligt — zie `AGENTS.md`, sectie 5.
