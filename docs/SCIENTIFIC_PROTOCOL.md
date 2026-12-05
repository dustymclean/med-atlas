# Scientific research protocol — design proposal

**Title:** Longitudinal Multisystem Medical Evidence Integration, Computational Phenotyping, and AI-Assisted Diagnostic Hypothesis Generation in Complex Chronic Illness

**Project initiator:** Dusty Lyn McLean | https://dustylyn.com

## Abstract
Fragmentation of clinical evidence across institutions, specialties, time and data formats can complicate investigation of unresolved multisystem illness. MED-ATLAS proposes a modular, local-first system integrating longitudinal observations, source provenance, conflicting documentation, associations and evidence-linked competing hypotheses for independent clinical review. Initial technical validation uses fictional data with known ground truth. A single-person observational investigation cannot establish causality, diagnostic accuracy or population-level generalizability. This is a proposed protocol, not a completed study or validated diagnostic device.

## Research questions
1. Can normalized, provenance-linked longitudinal data improve completeness and accuracy of evidence retrieval compared with manual record review?
2. Can temporal alignment expose associations among symptoms, measurements, medication exposures and environmental factors while accounting for confounding and irregular sampling?
3. Can structured hypothesis cards improve visibility of contradictory evidence, missing information and alternative explanations compared with unstructured summaries?
4. Can clinician-reviewed dossiers reduce review burden without increasing errors or unsupported conclusions?

## Objectives
Investigate possible primary and secondary mechanisms, temporal progression, biochemical patterns, neurological observations, autonomic and cardiovascular physiology, endocrine and metabolic relationships, environmental associations, medication confounding, diagnostic contradictions and evidence gaps. Do not assume one underlying disease or that a recorded diagnosis explains every finding.

## Study design
Phase 0: synthetic and adversarial fixtures with explicit ground truth. Phase 1: technical validation of ingestion, normalization, duplication, time alignment, source mapping and export. Phase 2: retrospective observational N-of-1 feasibility work with appropriate governance and separately reviewed, participant-approved research release. Phase 3: independent clinical and statistical review and, after applicable approvals, prospective or multi-participant validation. No contributor must disclose their medical records.

## Methods
- Source-linked extraction and terminology normalization (LOINC, RxNorm, SNOMED CT, ICD-10-CM where appropriate and licensed).
- Separate original records, observation and documentation dates, reference ranges, exposures, patient reports, uncertainty, conflicts and literature evidence.
- Within-person baseline estimation, descriptive statistics, trend and change-point exploration, event-aligned windows and lagged association analysis. Record sampling density and measurement context.
- Explicit confounder inventory: medication, treatment indication, activity, sleep, measurement error and concurrent illness. Account for autocorrelation, selection bias, irregular sampling and multiple comparisons. Prespecify confirmatory hypotheses and label retrospective discoveries exploratory.
- Hypothesis cards: supporting evidence, counterevidence, alternatives, missing data, source quality, applicability and potential falsifiers. Avoid unvalidated numerical diagnostic probabilities.
- Independent review of raw-source traceability, inconsistencies and unsupported conclusions. Clinical investigators determine appropriate diagnosis, testing and treatment.

## Planned evaluation
Extraction precision/recall on annotated synthetic fixtures; provenance accuracy; unit conversion accuracy; duplicate detection precision/recall; temporal ordering errors; false-positive associations under null simulations; sensitivity to missingness and confounding; reviewer agreement; unsupported-claim rate; clinician review time. Compare against a prespecified baseline workflow. Publish evaluation scripts, fixture definitions, versioned methods and negative results. No established clinical performance claims.

## Ethics
Local storage by default, access control, encryption and minimal data collection. Only specifically reviewed participant-approved case materials may be considered for public release; remove unnecessary identifiers and third-party information. Human-subject research may require ethics review and regulatory compliance. No self-directed medication changes, diagnostic assertions, autonomous test ordering, emergency monitoring or delay of urgent care.
