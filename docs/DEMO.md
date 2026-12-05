# Browser demonstration

Serve the repository with python3 -m http.server 8000, then open http://localhost:8000. Alternatively enable GitHub Pages from main / (root).

Run core tests with node tests/core.test.js. The initial fixture covers exact-row duplicates, sorting, missing values, quoted fields, rejection of non-synthetic labels, invalid dates, and preservation of differing rows. This is not comprehensive testing or clinical validation.

The browser interface supports synthetic CSV input, exact-row duplicate removal, date sorting, search and a descriptive graph by subject, observation and unit. The code does not upload input or persist it. This is an unaudited demonstration: do not enter actual clinical records. PDF ingestion, clinical deduplication, AI, all 45 engines, full mockup implementations and validated security are still pending.
