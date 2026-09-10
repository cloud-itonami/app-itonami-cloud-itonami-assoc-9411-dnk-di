# cloud-itonami-assoc-9411-dnk-di

Industry rule/history catalog for **Dansk Industri** (DI,
Confederation of Danish Industry) — the SEVENTEENTH entry aligned to
**ISIC 9411** (activities of business, employers, and professional
membership organizations), alongside
[`-9411-sau-fsc`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-sau-fsc)
(Saudi Arabia),
[`-9411-aut-wko`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-aut-wko)
(Austria),
[`-9411-irl-ibec`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-irl-ibec)
(Ireland),
[`-9411-nzl-businessnz`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-nzl-businessnz)
(New Zealand),
[`-9411-cze-spcr`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-cze-spcr)
(Czech Republic),
[`-9411-ind-cii`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-ind-cii)
(India),
[`-9411-zaf-busa`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-zaf-busa)
(South Africa),
[`-9411-bra-cni`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-bra-cni)
(Brazil),
[`-9411-ken-kam`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-ken-kam)
(Kenya),
[`-9411-can-chamber`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-can-chamber)
(Canada),
[`-9411-mex-coparmex`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-mex-coparmex)
(Mexico),
[`-9411-ita-confindustria`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-ita-confindustria)
(Italy),
[`-9411-nld-vnoncw`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-nld-vnoncw)
(Netherlands),
[`-9411-kor-kcci`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-kor-kcci)
(South Korea),
[`-9411-arg-uia`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-arg-uia)
(Argentina), and
[`-9411-bel-feb`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-bel-feb)
(Belgium). Part of the
[`cloud-itonami`](https://github.com/cloud-itonami) compliance-fact
family (ADR-2607141700, `cloud-itonami-compliance-fact-federation`,
in `com-junkawasaki/root`).

## Sourcing note

This repo fills Denmark's previously-open association-axis gap (one
of the 11-country gap list recorded at tick 151). Denmark now has
real, individually verified facts across all three axes: country
([`cloud-itonami-iso3166-dnk`](https://github.com/cloud-itonami/cloud-itonami-iso3166-dnk)),
municipality
([`cloud-itonami-municipality-dnk-copenhagen`](https://github.com/cloud-itonami/cloud-itonami-municipality-dnk-copenhagen)),
and association (this repo).

The seeding tick reported that `danskindustri.dk` surfaced no
navigable founding-history page and that a guessed history URL 404'd,
and cited `en.wikipedia.org` for both entries it wrote (corroborated
by Wikidata Q3374832's own "inception" statement).

Walking DI's own links on 2026-09-10 — home page → `/om-di/` →
`/om-di/hvad-er-di/` and every child of it, plus the whole of
`/english/about-di/` — confirms the first half. DI publishes no
founding history. The two lineage entries therefore still cite
Wikipedia and are labelled `:wikipedia-corroborated`, so a reader can
see exactly which two they are; the other seventeen do not.

What those same links **do** reach is DI's own constitutional and
registry record, and that is what the seventeen entries added on
2026-09-10 cite:

| Source | Entries | What it is |
| --- | --- | --- |
| [`/…/publikationer/dis-vedtagter/`](https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/) | 9 | *Vedtægter for DI pr. 30. september 2025* — DI's articles of association. Entries quote §§ 1, 2, 7, 12, 13, 18, 19 and 32. They are DI's own constitutive instrument, not Danish state law, so they carry `:kind :constitutive-instrument` and `:topic :constitution`; in this family `:statute` is reserved for legislation. |
| [`/english/about-di/who-are-we/`](https://www.danskindustri.dk/english/about-di/who-are-we/) | 1 | DI's own membership and staff scale. |
| [`/english/about-di/organization/`](https://www.danskindustri.dk/english/about-di/organization/) | 1 | The twelve sector federations. |
| [`/om-di/hvad-er-di/`](https://www.danskindustri.dk/om-di/hvad-er-di/) | 1 | DI's own footer identifiers: CVR 16077593, EU Transparency Register 5749958415-41. |
| [EU Transparency Register `5749958415-41`](https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41) | 4 | The register's own record — registration date, declared offices, declared affiliations, declared annual cost. |
| [GLEIF LEI `5493005AKRE38Z596314`](https://api.gleif.org/api/v1/lei-records/5493005AKRE38Z596314) | 1 | Validated against the Danish CVR as 16077593. The entity is `ACTIVE`; the **LEI registration is `LAPSED`**. Recorded as found. |

Two things worth carrying forward:

- `/om-di/hvad-er-di/` still advertises the **September 2023** edition
  of the statutes in its own body text while linking to the 2025 one.
  The publication page and the PDF's own § 32 agree on 30 September
  2025, so that is what the catalog records.
- The statutes PDF is served from an opaque
  `/DownloadDocument?id=…&docid=…` URL, so the catalog cites the
  publication page instead. The PDF read on 2026-09-10 was
  `sha256:3e14004b5d641ecf25de7f97df70de67b9c0b383c123b7476317b20c63984c59`
  (150,558 bytes).

### Re-verifying the sources

A status code could not have verified these. `ec.europa.eu` answers
**HTTP 200 for a registrant id that does not exist**, so
`curl -o /dev/null -w '%{http_code}'` reads 200 against a wrong id and
the right one alike — the marker in the body is the check and the
status is not. `danskindustri.dk` and `api.gleif.org` do 404 on wrong
paths, which is also how the missing history page was *established*
rather than assumed.

Measured 2026-09-10, positives then negative controls:

| URL | marker | status | marker hits |
| --- | --- | --- | --- |
| `/…/publikationer/dis-vedtagter/` | `30. september 2025` | 200 | 6 |
| `/english/about-di/who-are-we/` | `20,000 member companies` | 200 | 1 |
| `/english/about-di/organization/` | `twelve sector federations` | 200 | 1 |
| `/om-di/hvad-er-di/` | `16077593` | 200 | 1 |
| EU register `5749958415-41` | `23/09/2008` | 200 | 1 |
| GLEIF `5493005AKRE38Z596314` | `5493005AKRE38Z596314` | 200 | 1 |
| `/om-di/di-historie/` *(guessed)* | `30. september 2025` | **404** | 0 |
| `/english/about-di/who-are-we-not-a-page/` | `20,000 member companies` | **404** | 0 |
| EU register `0000000000-00` *(bogus)* | `23/09/2008` | **200** | **0** |
| GLEIF `…596315` *(wrong check digit)* | `5493005AKRE38Z596314` | **404** | 0 |

The bogus-id row is the one that matters: it is the reason the marker,
not the status, is what a re-verification has to compare.

## Scope

A **read-only reference/archive** catalog — not an Advisor⊣Governor
actuation actor. It proposes or executes nothing on DI's behalf.

Coverage is reported honestly (see `association.facts/coverage`): an
association not in `catalog` has **no spec-basis**, full stop — never
fabricate one.

## Data

- `src/association/facts.cljc` — the catalog, source of truth.
- `schema/association-rule.edn` — DataScript schema.
- `data/datascript-tx.edn` — derived DataScript tx-data (query this
  alongside other `cloud-itonami`/`etzhayyim` compliance-fact sources via
  `com-junkawasaki/root`'s `scripts/compliance-fact-query.cljs`).
- `src/association_facts.kotoba` — the same catalog as Kotoba, so it
  reaches the oracle, wasm and both native ISAs.

The catalog is written **three times**, and the suite now compares all
three against each other:

- `association-facts-kotoba-parity-test` compares the `.cljc` against
  the `.kotoba`, field by field.
- `the-data-file-and-the-catalog-are-the-same-catalog` compares the
  `.cljc` against `data/datascript-tx.edn`. Nothing did before, so a
  transcription slip in the data file was invisible to the whole
  suite — the copy exported to the compliance-fact query plane was the
  one copy no test read.

Verified by mutation on 2026-09-10 (each break applied alone, suite
run, then reverted; the unmutated control is green):

| break | caught by |
| --- | --- |
| GLEIF URL digit changed in the data file only | `the-data-file-and-the-catalog-are-the-same-catalog` |
| EU register id changed in the `.kotoba` only | `every-field-of-every-entry-is-transcribed` |
| a topic dropped from the `.cljc` only | both, 6 assertions |
| two entries given the same `:association-rule/id` | `every-entry-is-individually-addressable` |
| a `:url-provenance` label nobody vouched for | `every-entry-carries-a-source-and-says-whose-it-is` |

## License

AGPL-3.0-or-later (matches the `cloud-itonami-iso3166-*` /
`-municipality-*` / `-assoc-*` / `-lei-*` convention). Policy text
itself remains DI's; this repo stores only citation metadata
(id/title/url/dates), not full text.
