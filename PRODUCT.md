# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

labs64.com is a company hub (confirmed 2026-11-29). Its primary visitor wants to learn who Labs64 is and move on to the right product: NetLicensing, Labs64.IO or GuideChimp. IT services come after the products.

## Product Purpose

The website presents Labs64 GmbH, the company behind the products, and routes visitors to them. It also covers IT services, company and team information, partners, careers, contact and legal pages. Success: a visitor understands who Labs64 is and reaches the product, service or contact they need.

Current offer (confirmed 2026-11-29):

- **NetLicensing:** Licensing-as-a-Service platform (https://netlicensing.io).
- **Labs64.IO:** the Labs64.IO ecosystem (https://labs64.io).
- **GuideChimp:** open-source library for interactive guided product tours (`/guidechimp/`).
- **IT services:** consulting, custom development and outsourcing (`/services/`).

## Positioning

Lead with these three, confirmed by the user:

1. **Own products.** Labs64 builds and runs its own products, not only client work.
2. **Open source.** Open-source work on github.com/Labs64.
3. **Since 2010.** A long track record; NetLicensing has been in service since 2010. The company's founding year is not recorded here, so don't state one without checking.

## Operating Context

- Product detail, documentation, pricing and sign-up live on the product sites. The NetLicensing blog is at https://netlicensing.io/blog/.
- labs64.com hosts the legal documents the products rely on (terms of service, SLA, privacy and cookie policies) under `/legal/`, plus `/imprint/`. Their URLs are linked from outside this site, so keep them stable.
- Company contact data lives in `_data/contacts.yml`: Labs64 GmbH, Munich, Germany.

## Capabilities and Constraints

- Jekyll site built with the `github-pages` gem. Local run: `docker compose up -d`, then http://localhost:4000.
- Navigation, services, social links and contacts come from `_data/*.yml`.
- **Do not repeat these claims** (not confirmed as current on 2026-11-29): the Labs64 development center in Belarus and outsourcing through it, and "more than fifty years of IT experience". Both still appear in `index.md` and `pages/services.md`.
- **No competitor mentions** on the websites for now: no comparisons or posts naming rival licensing vendors.
- Terminology: "Labs64", "Labs64 GmbH", "NetLicensing" (one word), "Labs64.IO", "GuideChimp".
- Facts about NetLicensing plans, pricing and capabilities belong to netlicensing.io; link there instead of restating them.

## Brand Commitments

- Names: Labs64 (company: Labs64 GmbH); tagline "Innovations Delivered" (`_config.yml`).
- The visual system is recorded in `DESIGN.md`.

## Evidence on Hand

- **Named clients** (confirmed current): BMW, MSI Solutions, WIP Immobilien, Zurich Instruments, as listed on `/about-us/`. No quotes, case studies or outcome numbers are confirmed for them.
- **Open positions** (confirmed current): the "We Are Hiring!" sticker and `pages/career/`.
- Open-source repositories on github.com/Labs64, including GuideChimp.
- Team profiles on `/our-team/`.

## Product Principles

1. **Route clearly.** A visitor should see what each product is for and how to reach it.
2. **Products first, services second.**
3. **Only current, checkable facts.** Leave out what can't be confirmed; don't invent proof.
4. **One source of truth.** Product details stay on the product sites.
