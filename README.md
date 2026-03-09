# US State Mortgage Regulatory Requirements

A comprehensive reference repository covering mortgage licensing, disclosure, lending, and compliance requirements across all 50 US states, DC, and territories.

## Repository Structure

```
us-mortgage-regulatory-requirements/
├── README.md                        # This file
├── federal/                         # Federal regulatory framework
│   ├── safe_act.md                  # SAFE Act overview
│   ├── trid.md                      # TRID / RESPA-TILA integrated disclosure
│   ├── regulation_z.md              # Truth in Lending (Reg Z)
│   ├── hmda.md                      # Home Mortgage Disclosure Act
│   └── dodd_frank_title_xiv.md      # Dodd-Frank mortgage reform
├── categories/                      # Topic-based reference guides
│   ├── licensing_requirements.md    # MLO & company licensing overview
│   ├── surety_bonds.md              # Bond amounts by state
│   ├── disclosure_requirements.md   # State disclosure rules
│   ├── anti_predatory_lending.md    # Predatory lending / usury laws
│   └── continuing_education.md      # CE deadlines & requirements
├── states/                          # Per-state regulatory profiles (JSON)
│   └── <STATE_ABBR>.json            # e.g., CA.json, TX.json
├── data/                            # Aggregated machine-readable data
│   └── all_states.json              # Full 50-state dataset
└── scripts/                         # Utility scripts
    └── validate.js                  # JSON schema validation helper
```

## Quick Reference

| Resource | Description |
|---|---|
| [Federal Overview](federal/) | SAFE Act, TRID, Reg Z, HMDA, Dodd-Frank |
| [Licensing Requirements](categories/licensing_requirements.md) | NMLS, MLO & company requirements |
| [Surety Bonds](categories/surety_bonds.md) | Bond amounts by state |
| [Disclosures](categories/disclosure_requirements.md) | State-specific disclosures |
| [Anti-Predatory Laws](categories/anti_predatory_lending.md) | Predatory lending & usury caps |
| [CE Requirements](categories/continuing_education.md) | Continuing education by state |
| [State Data](data/all_states.json) | Machine-readable full dataset |

## Key Federal Regulators

- **CFPB** — Consumer Financial Protection Bureau (primary rulemaking authority)
- **NMLS** — Nationwide Mortgage Licensing System & Registry
- **FFIEC** — Federal Financial Institutions Examination Council (HMDA)
- **HUD** — Dept. of Housing and Urban Development
- **FDIC / OCC / Federal Reserve** — Depository institution oversight

## Data Sources

- [NMLS Resource Center](https://mortgage.nationwidelicensingsystem.org)
- [CFPB Compliance Resources](https://www.consumerfinance.gov/compliance/compliance-resources/mortgage-resources/)
- [FFIEC HMDA](https://www.ffiec.gov/data/hmda)
- [NCLC Predatory Lending Research](https://www.nclc.org)
- [Integrity Mortgage Licensing — Bond Requirements](https://integritymortgagelicensing.com/lists-of-licensing-requirements/surety-bond-requirements-by-state/)

## Last Updated

March 2026. Regulatory requirements change frequently. Always verify current requirements directly with state regulators and through the NMLS before relying on this data for compliance decisions.

## Disclaimer

This repository is for informational and research purposes only. It does not constitute legal or compliance advice. Requirements change; consult licensed legal counsel and official state regulators for binding compliance obligations.
