---
title: 'NIST pulls the post-quantum calendar forward: P-256 and Ed25519 are disallowed from 2028, the rest of classical public-key cryptography from 2033'
description: 'On December 30 five U.S. agencies issued a joint statement naming which algorithms to migrate to post-quantum cryptography first, and NIST rewrote its transition schedule: curves smaller than 384 bits are deprecated now and disallowed from 2028; RSA and P-384 from 2029; everything quantum-vulnerable is planned to be disallowed from 2033. The new statuses and dates supersede SP 800-131A and NIST IR 8547 and live on a page with a machine-readable catalog.'
pubDate: 2027-01-02T16:15:00Z
category: quantum
translationKey: nist-pqc-transition-timelines
image: /images/nist-pqc-transition-timelines.png
imageAlt: 'Neon illustration in cyan and magenta on a dark background: a glowing timeline with four milestones where a classical key and padlock dissolve into particles and reassemble as a crystalline lattice structure'
sources:
  - title: 'NIST CSRC — Accelerating Cryptographic Algorithm Transition Timelines (December 30, 2026)'
    url: 'https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition'
  - title: 'NIST — USG Follow-Up Joint Statement on Post Quantum Cryptography (December 30, 2026)'
    url: 'https://www.nist.gov/news-events/news/usg-follow-joint-statement-post-quantum-cryptography'
draft: false
---

On December 30, five U.S. government bodies — the Office of the Director of National Intelligence, the Office of the National Cyber Director, the NSA, CISA and NIST — issued a joint statement naming the specific algorithms that should be migrated to post-quantum cryptography (PQC) first. The same day, NIST published its revised transition schedule: a page that assigns every approved algorithm a status and the dates on which that status changes, superseding the transition guidelines in SP 800-131A and NIST IR 8547. The short reading is that P-256 and Ed25519 stop being acceptable in twelve months. The full reading requires understanding what "deprecated," "disallowed" and "legacy use" actually mean.

## A schedule in four dates

NIST summarizes the change in four milestones:

- **Now:** elliptic-curve cryptography on curves smaller than 384 bits — P-224, P-256, Ed25519, K-233, B-233, K-283 and B-283 — is deprecated, and NIST recommends migrating off these curves now. Finite-field Diffie-Hellman and MQV with FIPS 186-type parameters are disallowed.
- **After December 31, 2027:** those curves are disallowed, except for legacy use: verifying signatures and recomputing keys for information that is already protected.
- **After December 31, 2028:** the remaining quantum-vulnerable public-key algorithms, such as RSA and curves of 384 bits or more (P-384, P-521, Ed448), are deprecated.
- **After December 31, 2032:** quantum-vulnerable public-key algorithms are planned to be generally disallowed.

The page covers 78 algorithms, broken down by parameters and by use, and offers a machine-readable catalog in JSON and CSV (version 0.1.0) that organizations can feed into their own inventory.

## Two clocks, not one

The stated reason combines two pressures: continued progress toward a cryptanalytically relevant quantum computer, and cryptanalytic advances recently disclosed by U.S. frontier super-intelligence labs that affect traditional public-key algorithms. The December 2 statement already spoke of mathematical discoveries that pose a risk to some of that cryptography; the December 30 one keeps that assessment and adds urgency.

The text does not break down which finding affects which family, but the order of the dates fits that double pressure: the small curves fall first and RSA keeps one more year of acceptability. NIST, meanwhile, says it has assessed the recent research and remains confident in its standards: ML-KEM (FIPS 203), ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) remain acceptable for all uses.

## What "deprecated," "disallowed" and "legacy use" mean

Status depends not only on the algorithm but on the use. The same P-256 can be deprecated for signing, disallowed for new key establishment and still valid for verifying. NIST defines four statuses: acceptable, deprecated (may still be used, with a risk the relying party has to assess), disallowed, and legacy use (disallowed for applying new protection — encrypting data, generating signatures, establishing new keys — but still allowed for processing information that is already protected). That nuance is what keeps the change from breaking the installed base: from 2028 you will still be able to verify an old P-256 signature, but not to generate a new one.

There is also an escape hatch: once signature generation or key establishment is disallowed, the classical scheme can still be one component of a dual signature or of a composite key-establishment technique, for instance combined with ML-KEM, as long as another component is approved. That is the door through which hybrid deployments enter.

> "This call for accelerated PQC migration should be treated with an increased sense of urgency and prioritization," the joint statement says.

## What to prioritize: the statement's list

The statement names four families: DSA, deprecated Diffie-Hellman groups (such as IKE groups 22, 23 and 24), elliptic-curve pairing-based cryptography, and cryptography based on prime-field elliptic curves other than P-384 or P-521, such as ECDH P-256, ECDSA P-256 or Ed25519. The first three are, in the text's own words, the most vulnerable and should be mitigated immediately: by configuring or updating to approved cryptography, implementing compensating controls, or adding layers of protection until the update arrives. For the rest, the criterion is priority rather than calendar: high-value assets first, then factors such as confidentiality risks to long-term sensitive data, the keys underpinning trust infrastructure and authentication, exposure (an internet-facing system before an internal one) and the time needed to transition.

As an interim step, the text recommends moving to algorithms that NIST still approves, and reminds national security systems owners to migrate to CNSA 2.0, or to CNSA 1.0 until CNSA 2.0 implementations are possible in their environment. The statement also cites Executive Order 14412, signed in June 2026.

## What it does not say

It is worth not over-reading. NIST does not claim that a quantum computer capable of breaking RSA exists; it says that progress toward a cryptanalytically relevant one, together with the advances from frontier labs, makes the migration more urgent. Nor does anything change for symmetric cryptography: AES (FIPS 197), SHA-2 and SHA-3 remain acceptable for all uses. The schedule for hash functions with 112-bit collision strength — SHA-1 outside signatures, SHA-224, SHA-512/224, SHA3-224 — is a different clock: deprecated now, disallowed from 2031 for applying protection, and legacy use for verifying.

Two caveats about the form. The 2032 deadline says "planned," not "will be": it is a plan, and NIST reserves the right to revise it. And the statuses and dates on a web page now supersede those in two normative documents, and will be updated as new research results are assessed.

## The metric to watch

The first signal is the catalog version: 0.1.0 today. Every version bump and every date that moves tells you NIST has reassessed the risk, and organizations that wire the catalog into their inventory will inherit those changes without touching a standard. The second is the 2032 deadline: whether it goes from "planned" to firm. The third, more practical, is how far hybrid schemes penetrate TLS, IPsec and code signing, because the composite key-establishment exception is what makes migration possible without breaking anything. The fourth is the share of certificates, SSH keys and signatures still on P-256 or Ed25519: that is the shortest deadline on the schedule and the one with the largest surface.
