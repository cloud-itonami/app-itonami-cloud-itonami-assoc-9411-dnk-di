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

  danskindustri.dk's own domain did not surface a navigable
  founding-history page this tick (main page rendered but had no
  historical content; a guessed history-page URL 404'd). Both entries
  here were instead directly WebFetch-verified against
  en.wikipedia.org's own article, which quotes verbatim: 'The first
  employer association in Denmark was established in 1885 by
  companies within the iron industry in Copenhagen' and 'In 1992
  Industriens Arbejdsgivere merged with Industrirådet under the name
  Dansk Industri'. The 1992 date is independently corroborated by
  Wikidata Q3374832's own 'inception' statement. No personal names of
  office-holders are persisted here.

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
     :association-rule/topic #{:governance}}]})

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
                 (count (get catalog "di")) " DI entries seeded "
                 "with Wikipedia + Wikidata Q3374832 corroboration "
                 "(danskindustri.dk had no navigable history page this tick). "
                 "Extend `association.facts/catalog`, never fabricate an id/url.")})))

(defn by-topic [association topic]
  (filterv #(contains? (:association-rule/topic %) topic) (spec-basis association)))
