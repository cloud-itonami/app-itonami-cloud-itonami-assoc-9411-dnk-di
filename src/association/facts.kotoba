(ns association.facts
  "Industry rule/history catalog for Dansk Industri (DI,
  Confederation of Danish Industry) -- a 59th industry-association-
  level source (see cloud-itonami-assoc-9411-sau-fsc, -9411-aut-wko,
  -9411-irl-ibec, -9411-nzl-businessnz, -9411-cze-spcr, -9411-ind-cii,
  -9411-zaf-busa, -9411-bra-cni, -9411-ken-kam, -9411-can-chamber,
  -9411-mex-coparmex, -9411-ita-confindustria, -9411-nld-vnoncw,
  -9411-kor-kcci, -9411-arg-uia, -9411-bel-feb for the first sixteen)
  per ADR-2607141700 (cloud-itonami-compliance-fact-federation). The
  SEVENTEENTH entry aligned to ISIC 9411 (activities of business,
  employers, and professional membership organizations). Fills
  Denmark's previously-open association-axis gap (one of the
  11-country gap list recorded at tick 151) -- Denmark now has real,
  individually verified facts across ALL THREE axes (country:
  cloud-itonami-iso3166-dnk statute.facts; municipality:
  cloud-itonami-municipality-dnk-copenhagen; association: this
  entry).

  SOURCING, extended 2026-09-10. The seeding tick reported that
  danskindustri.dk surfaced no navigable founding-history page and
  that a guessed history URL 404'd, and so cited Wikipedia for both
  entries it wrote. Walking DI's own links this tick -- home page ->
  /om-di/ -> /om-di/hvad-er-di/ and every child of it, plus the whole
  of /english/about-di/ -- confirms the first half: DI publishes no
  founding history. The two lineage entries therefore still cite
  Wikipedia, and are marked :wikipedia-corroborated so a reader can
  see which two they are.

  What those same links do reach is DI's own constitutional and
  registry record, and the seventeen entries added this tick cite
  that instead:

    - DI's articles of association -- Vedtægter for DI pr. 30.
      september 2025. These are DI's own constitutive instrument, not
      Danish state law, so the nine entries quoting them carry
      :kind :constitutive-instrument and :topic :constitution; in this
      family :statute is reserved for legislation (see the sibling
      -9411-kor-kcci, where it labels 법률 and 대통령령). Published at
      /vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/.
      Nine entries quote its sections directly (§§ 1, 2, 7, 12, 13,
      18, 19, 32). Note that /om-di/hvad-er-di/ still advertises the
      September 2023 edition in its own body text while linking to
      the 2025 one; the publication page and the PDF's own § 32
      agree on 30 September 2025, so that is what is recorded.
    - DI's own English profile pages, for membership scale and for
      the twelve sector federations.
    - DI's own site footer, for the two identifiers -- CVR 16077593
      and EU Transparency Register 5749958415-41 -- that make the
      rest checkable against registers DI does not control.
    - Those registers themselves: the EU Transparency Register's
      public record for 5749958415-41, and GLEIF's LEI record
      5493005AKRE38Z596314, which is validated against the Danish
      CVR as 16077593 and whose LEI registration is LAPSED even
      though the entity is ACTIVE. Recorded as found.

  A status code could not have verified the register entries.
  ec.europa.eu answers HTTP 200 for a registrant id that does not
  exist, so `curl -o /dev/null -w '%{http_code}'` reads 200 against a
  wrong id and against the right one alike; the marker in the body is
  the check and the status is not. danskindustri.dk and api.gleif.org
  do 404 on wrong paths -- which is also how the missing history page
  was established rather than assumed. README.md records the exact
  probes and their negative controls.

  No personal names of office-holders are persisted here, per
  organization.edn's :head-role-note, although DI's organization page
  and its Transparency Register declaration both carry them.

  An association not in `catalog` has NO spec-basis, full stop; never
  fabricate one.")

(def catalog
  "association-slug -> vector of association-rule entries."
  {"di"
   [{:association-rule/id "di.predecessor-1885-copenhagen-iron-industry"
     :association-rule/title "The first employer association in Denmark was established in 1885 by companies within the iron industry in Copenhagen (Wikipedia) -- DI's earliest predecessor lineage"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :governance-program
     :association-rule/url "https://en.wikipedia.org/wiki/Confederation_of_Danish_Industry"
     :association-rule/url-provenance :wikipedia-corroborated
     :association-rule/established-date "1885"
     :association-rule/retrieved-at "2026-07-17"
     :association-rule/topic #{:governance}}
    {:association-rule/id "di.founding-1992-merger"
     :association-rule/title "Dansk Industri (DI) formed in 1992 via merger of Industriens Arbejdsgivere and Industrirådet (Wikipedia, corroborated by Wikidata Q3374832 inception statement)"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :governance-program
     :association-rule/url "https://en.wikipedia.org/wiki/Confederation_of_Danish_Industry"
     :association-rule/url-provenance :wikipedia-corroborated
     :association-rule/established-date "1992"
     :association-rule/retrieved-at "2026-07-17"
     :association-rule/topic #{:governance}}
    {:association-rule/id "di.statutes-in-force-2025-09-30"
     :association-rule/title "DI's articles of association in force are Vedtægter for DI pr. 30. september 2025; their own § 32 reads 'Disse vedtægter træder i kraft ved vedtagelsen den 30. september 2025'"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :constitutive-instrument
     :association-rule/url "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
     :association-rule/url-provenance :official-danskindustri-dk
     :association-rule/established-date "2025-09-30"
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:governance :constitution}}
    {:association-rule/id "di.name-and-domicile-statute-1"
     :association-rule/title "§ 1 stk. 1-2: the organisation's name is 'DI', with 'Dansk Industri' and 'Danske Industrier' also usable; its domicile is Københavns Kommune; it is a sammenslutning (association) of enterprises in Denmark"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :constitutive-instrument
     :association-rule/url "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
     :association-rule/url-provenance :official-danskindustri-dk
     :association-rule/established-date "2025-09-30"
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:governance :constitution}}
    {:association-rule/id "di.purpose-statute-2"
     :association-rule/title "§ 2 stk. 1 states five statutory objects: to act for Danish business interests; to strengthen its competitiveness and reputation; to secure the freest possible conditions for management, production and sales; to work for good relations between company managements and employees; and to give DIO members financial support during industrial disputes"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :constitutive-instrument
     :association-rule/url "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
     :association-rule/url-provenance :official-danskindustri-dk
     :association-rule/established-date "2025-09-30"
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:governance :constitution}}
    {:association-rule/id "di.da-obligations-statute-2-4"
     :association-rule/title "§ 2 stk. 4: by agreement with the DIOs, DI performs the tasks and assumes the obligations that follow from the DIOs' membership of DA (Dansk Arbejdsgiverforening) -- DI's own statutes place it beneath the DA layer for those duties"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :constitutive-instrument
     :association-rule/url "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
     :association-rule/url-provenance :official-danskindustri-dk
     :association-rule/established-date "2025-09-30"
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:governance :constitution}}
    {:association-rule/id "di.conflict-support-statute-7"
     :association-rule/title "§ 7: DI pays konfliktunderstøttelse to DIO members under a regulativ approved by the forretningsudvalg, for lawfully notified conflicts and for conflicts in breach of collective agreement alike; it is measured against the company's subscription-liable payroll and may not exceed the loss actually suffered"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :constitutive-instrument
     :association-rule/url "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
     :association-rule/url-provenance :official-danskindustri-dk
     :association-rule/established-date "2025-09-30"
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:governance :constitution :labor}}
    {:association-rule/id "di.general-assembly-statute-18"
     :association-rule/title "§ 18: the generalforsamling holds the highest authority in all DI matters and its lawful decisions bind every member; member companies appoint 300 delegates, apportioned by the proportionate weight of their subscription to DI in the calendar year before the ordinary annual general assembly"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :constitutive-instrument
     :association-rule/url "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
     :association-rule/url-provenance :official-danskindustri-dk
     :association-rule/established-date "2025-09-30"
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:governance :constitution}}
    {:association-rule/id "di.main-board-statute-19"
     :association-rule/title "§ 19: the hovedbestyrelse sets the political guidelines for DI's work and, for DIO members, holds the competence to decide on lockout and other collective industrial action; it adopts DI's budget and must have the audited annual report before it by the end of April"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :constitutive-instrument
     :association-rule/url "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
     :association-rule/url-provenance :official-danskindustri-dk
     :association-rule/established-date "2025-09-30"
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:governance :constitution :labor}}
    {:association-rule/id "di.regional-associations-statute-12"
     :association-rule/title "§ 12: the forretningsudvalg may establish regionalforeninger to gather member companies within regional areas; they run on standard statutes it has approved, must state that they respect political guidelines set by DI's governing bodies, and levy no separate subscription"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :constitutive-instrument
     :association-rule/url "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
     :association-rule/url-provenance :official-danskindustri-dk
     :association-rule/established-date "2025-09-30"
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:governance :constitution}}
    {:association-rule/id "di.sector-communities-statute-13"
     :association-rule/title "§ 13: the hovedbestyrelse, on the forretningsudvalg's recommendation, may establish tværgående branchefællesskaber for member companies with shared interests, likewise on approved standard statutes that bind them to DI's political guidelines"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :constitutive-instrument
     :association-rule/url "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
     :association-rule/url-provenance :official-danskindustri-dk
     :association-rule/established-date "2025-09-30"
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:governance :constitution}}
    {:association-rule/id "di.membership-scale-2026"
     :association-rule/title "DI's own English profile: more than 20,000 member companies employing approximately 650,000 people, with around 1,200 DI staff, most in Copenhagen and the rest in offices in Brussels, Mumbai, Chennai, New York, Shanghai, Berlin, Nairobi, Seoul and Ho Chi Minh, plus partner offices in Australia, Brazil and Mexico"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :governance-program
     :association-rule/url "https://www.danskindustri.dk/english/about-di/who-are-we/"
     :association-rule/url-provenance :official-danskindustri-dk
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:membership}}
    {:association-rule/id "di.sector-federations-twelve"
     :association-rule/title "DI's own English organization page lists twelve sector federations a member may join -- DI Danish Commerce, DI Danish Service Industries, Danish Food and Drink Federation, DI Digital, DI Danish Energy Industries, DI Danish Transport Federation, DI Danish Professional Service Firms, DI Danish Construction, DI Danish Manufacturers, DI Life Science, DI Tourism Culture & Experiences and DI Biosolutions -- alongside 100 employers' associations linked to DI"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :governance-program
     :association-rule/url "https://www.danskindustri.dk/english/about-di/organization/"
     :association-rule/url-provenance :official-danskindustri-dk
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:governance :membership}}
    {:association-rule/id "di.self-published-identifiers"
     :association-rule/title "DI publishes its own registry identifiers in the site footer: CVR-nr. 16077593 and Transparency-nr. 5749958415-41, at H. C. Andersens Boulevard 18, 1553 København V -- the two numbers that make the entries below checkable against registers DI does not control"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :governance-program
     :association-rule/url "https://www.danskindustri.dk/om-di/hvad-er-di/"
     :association-rule/url-provenance :official-danskindustri-dk
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:identifier}}
    {:association-rule/id "di.eu-transparency-register-2008"
     :association-rule/title "The EU Transparency Register's own record for 'Confederation of Danish Industry', REG number 5749958415-41: registered 23/09/2008, status Activated, category 'Trade and business associations', last registrant update 24/08/2026 with the next annual update due 20/02/2027"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :governance-program
     :association-rule/url "https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41"
     :association-rule/url-provenance :official-eu-transparency-register
     :association-rule/established-date "2008-09-23"
     :association-rule/last-revised-date "2026-08-24"
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:governance :identifier}}
    {:association-rule/id "di.eu-relations-office-brussels"
     :association-rule/title "In its Transparency Register declaration DI gives its head office as H.C. Andersen Boulevard 18, 1553 Copenhagen V and a separate office in charge of EU relations at Avenue de Cortenbergh 168, 1000 Brussels, declaring representation at European, global, national and regional/local level"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :governance-program
     :association-rule/url "https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41"
     :association-rule/url-provenance :official-eu-transparency-register
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:governance}}
    {:association-rule/id "di.eu-declared-affiliations"
     :association-rule/title "DI's Transparency Register declaration lists its own memberships of other bodies, among them BUSINESSEUROPE, The Confederation of Danish Employers (DA), CEEMET, ICC, BIAC (Business at OECD), DIGITALEUROPE, CEFIC, CECIMO and FoodDrinkEurope -- DI's federation upward, in DI's own words"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :governance-program
     :association-rule/url "https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41"
     :association-rule/url-provenance :official-eu-transparency-register
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:membership}}
    {:association-rule/id "di.eu-declared-annual-cost-2025"
     :association-rule/title "For the closed financial year 01/2025-12/2025 DI declares annual costs of EUR 2,250,000-2,499,999 for activities covered by the Transparency Register, no EU grants and no intermediaries, with 10.9 full-time equivalents engaged"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :governance-program
     :association-rule/url "https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41"
     :association-rule/url-provenance :official-eu-transparency-register
     :association-rule/established-date "2025-12-31"
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:finance}}
    {:association-rule/id "di.lei-registration-lapsed"
     :association-rule/title "GLEIF holds LEI 5493005AKRE38Z596314 for 'DI' in DK, FULLY_CORROBORATED and validated as 16077593 at RA000170 (the Danish CVR) -- the entity is ACTIVE but the LEI registration status is LAPSED, initially registered 2021-03-11, next renewal due 2022-01-25 and last updated 2023-10-19"
     :association-rule/association "di"
     :association-rule/isic "9411"
     :association-rule/country "DNK"
     :association-rule/kind :governance-program
     :association-rule/url "https://api.gleif.org/api/v1/lei-records/5493005AKRE38Z596314"
     :association-rule/url-provenance :official-gleif
     :association-rule/established-date "2021-03-11"
     :association-rule/last-revised-date "2023-10-19"
     :association-rule/retrieved-at "2026-09-10"
     :association-rule/topic #{:identifier}}]})

(defn spec-basis [association] (get catalog association))

(defn coverage
  ([] (coverage (keys catalog)))
  ([associations]
   (let [have (filter catalog associations)
         missing (remove catalog associations)]
     {:requested (count associations)
      :covered (count have)
      :covered-associations (vec (sort have))
      :missing-associations (vec (sort missing))
      :note (str "cloud-itonami-assoc-9411-dnk-di Wave 0 (ADR-2607141700): "
                 (count (get catalog "di")) " DI entries, "
                 (count (remove #(= :wikipedia-corroborated (:association-rule/url-provenance %))
                                (get catalog "di")))
                 " of them citing DI's own statutes and site or a first-party "
                 "register (EU Transparency Register, GLEIF). The 2 lineage "
                 "entries remain Wikipedia-sourced because danskindustri.dk "
                 "publishes no founding history. "
                 "Extend `association.facts/catalog`, never fabricate an id/url.")})))

(defn by-topic [association topic]
  (filterv #(contains? (:association-rule/topic %) topic) (spec-basis association)))
