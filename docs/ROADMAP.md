# Development roadmap

## v0.0.2 — Browser demonstration
- Synthetic observation data, exact-row deduplication, date ordering, search and a basic descriptive trend graph.
- No real clinical data, AI inference, persistent database, PDF ingestion or clinical validation.

## v0.1 — Evidence foundations
- [ ] Define source and observation schemas and stable evidence identifiers.
- [ ] Implement robust local-only ingestion and duplicate detection.
- [ ] Preserve missing values, reference intervals, event and documentation dates.
- [ ] Build provenance-linked timeline and conflict report.
- [ ] Add deterministic tests, privacy checks and reproducible demo.

## v0.2 — Document and standards adapters
- [ ] PDF and C-CDA parsing with human verification; evaluate FHIR mappings.
- [ ] Medication exposure distinctions and lab unit validation.
- [ ] Local encryption, access controls, backup and deletion.

## v0.3 — Exploratory research
- [ ] Coverage plots, trends and explicitly exploratory associations.
- [ ] Missingness and confounding checks; synthetic ground-truth testing.
- [ ] Evidence cards with supporting, opposing and unknown evidence.

## v0.4 — Independent review
- [ ] Reproducibility and statistical audits, adversarial extraction tests.
- [ ] Accessibility review, privacy threat model and clinical safety review.
- [ ] Evidence dossier export with source locators and uncertainty.

## Later
Wearable adapters, controlled exports, terminology services, additional engines, reviewed participant case archive. No date commitments. No clinical use without appropriate validation and review.
