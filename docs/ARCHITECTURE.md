# Proposed technical architecture

## Trust boundaries
1. Public repository: code, schemas, synthetic fixtures, tests, documentation and separately reviewed participant-approved case releases only.
2. Private runtime: separate encrypted evidence vault, database, logs and export controls; no automatic repository sync.
3. External reference retrieval: allowlisted public knowledge APIs, no identifiable data sent as search terms by default.
4. Clinician review: deliberate approved export of selected information.

## Proposed technology
Python, FastAPI, React/TypeScript, SQLite, optional PostgreSQL/pgvector, DuckDB/Parquet, NetworkX, SciPy/statsmodels/PyMC where justified, local Ollama extraction, PDF parsing and OCR fallback. These are design choices, not completed integrations. The initial browser demo uses HTML, CSS and JavaScript only.

## Evidence model
- SourceDocument: opaque ID, content hash, format, version, source type, access policy.
- Evidence: source ID, page or structured-record locator, event time, documentation time, extraction method, confidence, original text/value/unit, normalized representation, verification state.
- Observation: normalized code, units, reference interval, specimen/context, verification state.
- Exposure: order/dispense/self-report distinction, dose/route, uncertain timing, provenance.
- Conflict: evidence IDs, unresolved/resolved state and reviewer record.
- Hypothesis: supporting, contradictory and unknown evidence, alternatives, confounders, uncertainty and review state.
- AnalysisRun: input hashes, algorithm version, parameters, missingness, corrections and reproducibility metadata.

Never equate unmeasured with normal, prescriptions with actual use, or event date with documentation date. Preserve originals and corrections.

## Standards to evaluate
FHIR, C-CDA, OMOP, LOINC, RxNorm, SNOMED CT, HPO, ICD-10-CM, UCUM, DICOM. Verify licensing and mapping limitations before redistribution.
