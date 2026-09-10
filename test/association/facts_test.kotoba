(ns association.facts-test
  (:require [clojure.test :refer [deftest is testing]]
            [clojure.edn :as edn]
            [clojure.java.io :as io]
            [association.facts :as facts]))

(deftest di-has-spec-basis
  (let [sb (facts/spec-basis "di")]
    (is (= 19 (count sb)))
    (is (every? #(= "9411" (:association-rule/isic %)) sb))
    (is (every? #(= "DNK" (:association-rule/country %)) sb))))

(deftest unknown-association-has-no-spec-basis
  (is (nil? (facts/spec-basis "ibec")))
  (is (nil? (facts/spec-basis "zzz"))))

(deftest coverage-is-honest
  (let [c (facts/coverage ["di" "ibec"])]
    (is (= 2 (:requested c)))
    (is (= 1 (:covered c)))
    (is (= ["ibec"] (:missing-associations c)))))

(deftest by-topic-filters
  (is (= 14 (count (facts/by-topic "di" :governance))))
  (is (= 9 (count (facts/by-topic "di" :constitution))))
  (is (empty? (facts/by-topic "di" :no-such-topic)))
  (is (empty? (facts/by-topic "ibec" :governance))))

(deftest every-entry-is-individually-addressable
  ;; A catalog that reused an id would let one entry shadow another under
  ;; :db.unique/identity, and the count assertions above would not notice.
  (let [sb (facts/spec-basis "di")]
    (is (= (count sb) (count (into #{} (map :association-rule/id sb)))))
    (is (every? #(re-matches #"di\.[a-z0-9-]+" (:association-rule/id %)) sb))))

(deftest every-entry-carries-a-source-and-says-whose-it-is
  (doseq [e (facts/spec-basis "di")]
    (testing (:association-rule/id e)
      (is (re-matches #"https://\S+" (:association-rule/url e)))
      (is (contains? #{:wikipedia-corroborated
                       :official-danskindustri-dk
                       :official-eu-transparency-register
                       :official-gleif}
                     (:association-rule/url-provenance e)))
      (is (seq (:association-rule/topic e)))
      (is (re-matches #"\d{4}-\d{2}-\d{2}" (:association-rule/retrieved-at e))))))

(deftest the-wikipedia-seeding-is-still-named-as-such
  ;; danskindustri.dk publishes no founding history, so two lineage entries
  ;; remain Wikipedia-sourced. The point of this assertion is that the number
  ;; is pinned: a later tick that cites Wikipedia for something new has to
  ;; come here and say so, and one that finds DI's own history page gets a
  ;; red test telling it to lower the number.
  (let [by-prov (frequencies (map :association-rule/url-provenance (facts/spec-basis "di")))]
    (is (= 2 (:wikipedia-corroborated by-prov)))
    (is (= 17 (- (count (facts/spec-basis "di")) (:wikipedia-corroborated by-prov))))))

(deftest the-data-file-and-the-catalog-are-the-same-catalog
  ;; The catalog is written three times: here, in data/datascript-tx.edn, and
  ;; in src/association_facts.kotoba. The kotoba parity suite compares this
  ;; namespace against the .kotoba; nothing compared it against the data file,
  ;; so a transcription error there was invisible to the whole suite.
  (let [tx (edn/read-string (slurp (io/file "data/datascript-tx.edn")))
        norm (fn [e] (update e :association-rule/topic set))]
    (is (vector? tx))
    (is (= (count (facts/spec-basis "di")) (count tx)))
    (is (= (mapv norm tx) (vec (facts/spec-basis "di"))))))
