---
title: 'The FCC opens a consultation to make submarine cables report security incidents within 72 hours: who is covered and what is still undecided'
description: 'Public Notice DA 26-1377 seeks comment on how to implement the incident reporting adopted in June for submarine cable landing licensees exempted from Executive Branch review: 72 hours for the initial report, 15 days for the detailed one, a web portal and confidentiality. The rules are not yet effective and the definition of a “significant attempt” is left to a list of factors.'
pubDate: 2026-12-25T16:20:00Z
category: networks
translationKey: fcc-submarine-cable-incident-reporting
image: /images/fcc-submarine-cable-incident-reporting.png
imageAlt: 'Neon illustration of a cyan and magenta submarine cable crossing the dark seabed to a landing station, with a glowing reporting portal and incident nodes linked by beams of light'
sources:
  - title: 'FCC — Public Safety and Homeland Security Bureau seeks comment on implementation of incident reporting requirement for certain submarine cable applicants and licensees (DA 26-1377)'
    url: 'https://docs.fcc.gov/public/attachments/DA-26-1377A1.pdf'
  - title: 'SubTel Forum — FCC Seeks Comment on Cable Security Reporting'
    url: 'https://subtelforum.com/fcc-submarine-cable-incident-reporting-consultation/'
draft: false
---

On December 22, the Public Safety and Homeland Security Bureau of the U.S. Federal Communications Commission (FCC) released Public Notice DA 26-1377, opening comment on how to implement a duty to report security incidents on submarine cables. The duty itself was adopted in June as a condition for licenses that escape Executive Branch review; what the notice proposes is the machinery — portal, fields, deadlines — and what counts as a “significant attempt” at intrusion. The rules are not yet in effect.

## The condition adopted in June

On June 25, 2026, in its Second Report and Order on submarine cable landing licenses (FCC 26-42, dockets OI 24-523 and MD 24-524), the Commission set ten national security standards: an application that meets them is presumptively exempt from Executive Branch review, which is run by the Committee for the Assessment of Foreign Participation in the United States Telecommunications Services Sector — Justice, Defense and Homeland Security, with State and Commerce as advisors. One of those standards requires the applicant to certify, and the licensee to ensure, that it will notify the FCC and the Committee within 72 hours of any information reasonably indicating unauthorized access to, or disruption or corruption of, the cable, its management servers or its services, or a significant attempt at either. A detailed report follows within 15 days, plus a duty to keep supplying information until the FCC’s evaluation is complete.

The notice repeats that those rules are “not yet effective”: it asks about implementation, not about whether the framework should exist. And the framework reaches only those who claim the exemption; many existing licensees remain under mitigation agreements with the Executive Branch, which are not public.

## Portal and fields

Initial, follow-up and supplemental reports would go through a new web portal with named accounts. The FCC and the Committee would see each filing the moment it is submitted, time-stamped, without manual forwarding. The notice rules out adapting NORS, ICFS or the CPNI breach portal, and asks about multi-factor authentication or encrypted email as a fallback.

Reports would be presumptively confidential: they would expose vulnerabilities, configurations and the very existence of an intrusion to an adversary that does not yet know it was detected. They would be filed by a designated security and compliance officer, or by a senior executive with technical judgment who explains the absence. Fields mirror the CIRCIA rule CISA has proposed, with cable-specific additions: third-party providers and network operations centers, submarine line terminal equipment, holders of indefeasible rights of use, physical access to the landing station, beach manholes and operations centers, cable cuts, data compromise and unauthorized modification.

The initial report asks only for what is available: “unknown at this time” is allowed, and 72 hours does not require root-cause analysis or attribution. The 15-day follow-up comes pre-populated; supplements are event-driven, and a ransom payment must be reported within 24 hours.

> “We propose to require all initial, follow-up, and supplemental incident reports to be filed with the Commission via an electronic form submitted through a new and secure web-based portal,” the notice reads.

## The crux: what counts as a significant attempt

The June order defined “access” and “unauthorized” but not “significant attempt.” The notice proposes a three-factor test and concedes case-by-case judgment. Source: tactics of advanced persistent threats or state actors are significant with no other indicators; scanning by a general-purpose search tool is not, unless tied to them. Potential impact: presumed significant when aimed at privileged accounts, controlled interfaces or critical components, and when there are signs of physical or optical sabotage — attempted cuts, wet-segment degradation consistent with tampering, attempts on the landing station, suspected tapping. Nature: persistence, adaptation, abuse of trusted third parties, spear phishing and chained vectors weigh in; generic phishing would not count absent state or sophisticated attribution.

That is where the discretion lives: the licensee decides whether an attempt “reasonably indicates” something. An open catalogue pushes toward over-reporting out of caution or under-reporting out of fear, and neither error will be visible from outside.

## CIRCIA, outages and the cost math

The notice tries to fit CIRCIA: shared fields and a possible FCC–CISA information-sharing deal so one report covers both, as the 2022 law allows when duties are “substantially similar.” It also overlaps outage rules (47 CFR 4.15: initial notice in eight hours, updates up to seven days after repair); the FCC argues its deadlines do not clash.

Its impact analysis estimates the exemption saves about $98,000 a year: of 36 applications referred between 2023 and 2025 — twelve a year — six would escape, at roughly $54,400 each and a 30% saving. The figure is small: what is being bought is visibility into cables that, once exempt, no longer sign a mitigation agreement. Reporting replaces the contract as the control mechanism.

## What the notice leaves open

First, scope: it covers applicants and licensees that are exempt, not every cable touching U.S. territory; the notice itself asks whether a portal is worth building for few users. Second, publicity: confidentiality protects operators and leaves the public without numbers unless the FCC publishes aggregates it does not currently promise. Third, penalties: the duty lives in a certification and a license condition; the notice describes no sanction for failing to report. And fourth, timing — 20 days from Federal Register publication for comments, 30 for replies — depends on a date the document does not set.

## The metrics to watch

- Entry into force, and whether the rules are adopted as proposed.
- How many applications claim the exemption, and how many clear the ten standards.
- Whether the FCC and CISA seal the “substantially similar” deal, or duplicate reporting persists.
- Whether aggregate counts of reports and significant attempts get published.
- How the significant-attempt examples are applied, and whether late filings draw cases.

A cable across an ocean is only seen when it fails, and repairing it takes ships and permits that run to weeks. A report reaching the regulator within 72 hours does not change that physics; it changes how much the government knows before the first headline. The honest metric will not be the rule but the first annual report: how many incidents, of what kind, and how many arrived on time.
