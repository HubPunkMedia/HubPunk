---
title: 'The 6G migration is stuck: MRSS, dual connectivity and a vote without a majority'
description: 'On December 1 the NGMN alliance admitted it cannot confirm that MRSS will work on deployed equipment or what it will cost. From December 7 to 10, 3GPP decides in Boston whether to standardize an alternative. The mechanism matters more than the label.'
pubDate: 2026-12-03T18:05:00Z
category: networks
translationKey: 6g-migration-mrss
image: /images/6g-migration-mrss.png
imageAlt: 'Illustration of two generations of mobile network sharing the same spectrum: intertwined cyan and magenta towers over a dark city, with beams dividing frequencies and glowing anchor nodes'
sources:
  - title: 'The Mobile Network — 6G migration impasse threatens operator options for 6G deployment'
    url: 'https://the-mobile-network.com/2026/12/impending-migration-impasse-threatens-operator-options-for-6g-deployment/'
  - title: 'NGMN Alliance — NGMN issues updated operator guidance around MRSS suitability for 6G migration'
    url: 'https://www.ngmn.org/highlight/mrss-guidance-for-6g-migration.html'
---

Next week, from December 7 to 10, 3GPP brings its radio access network (RAN) plenary to Boston with an ostensibly technical and deeply political question on the table: how the industry will move from 5G to 6G. This is not a naming debate. On December 1, the operator alliance NGMN published updated guidance that, in practice, concedes it cannot confirm that the preferred mechanism — cross-generation spectrum sharing, known as MRSS — will work on already-deployed equipment, nor what it will cost. The industry has been unable to agree for months, and the decision may shape which vendors survive the next generation. It is worth separating the announcement from the mechanism.

## MRSS: sharing spectrum, not rolling out new spectrum

The acronym stands for Multi-RAT Spectrum Sharing — spectrum sharing between different radio access technologies. Instead of setting aside new frequencies or deploying new radios, 5G NR and the future 6G NR coexist in the same band and divide their carriers dynamically. A scheduler coordinates, in time and frequency, which technology uses which resource at each moment, with the idea that the operator makes use of spectrum it already owns and, above all, hardware it already bought.

The appeal is obvious: spectrum is scarce and expensive, and operators carry enormous 5G investments. MRSS promises evolution through software, without buying radios again. The problem is that coordinating two technologies on the same carrier is not trivial. It requires exchanging channel-state and interference information and making scheduling decisions in real time. When 5G and 6G base stations are not co-located, that coordination must cross the transport network, and there latency and complexity appear that no brochure mentions.

## Option 1: 6G as the anchor

The other path under discussion is known as Option 1: the 6G network acts as the primary anchor (master carrier) and aggregates secondary 5G NR carriers. It is a form of 6G-anchored dual connectivity, and some operators favor it because it does not depend on MRSS working on every carrier. SK Telecom has argued at 3GPP that MRSS "might not be the almighty solution" for migration and has described scenarios with a 6G core: aggregating 5G and 6G at sites that need more capacity where spectrum is short, or refarming low-band LTE to 6G as LTE demand falls. It also raises the idea of an MRSS carrier for coverage and a TDD carrier to boost data.

What matters is what it enables. If 5G and 6G stations do not share a location, or if an operator wants to bring in a 6G RAN vendor without proprietary interfaces to the existing 5G RAN, dual connectivity offers a way out. In practice, Option 1 is also a tool against vendor lock-in: it lets a new manufacturer enter without rebuilding the whole network.

## A plenary without a majority

At the RAN#113 meeting in Madrid in September, MRSS remained the agreed baseline, but there was no consensus to define an alternative. The chair's tally was telling: eight operators backed making MRSS the only defined mechanism, while eighteen considered it necessary to specify Option 1. One important move was Deutsche Telekom withdrawing its signature from the Option 1 proposal, aligning with T-Mobile US, Telstra and Jio.

The Boston plenary on December 7–10 must decide whether to standardize any additional mechanism alongside MRSS. If no agreement is reached, the practical outcome could be that only MRSS is defined, even though several operators maintain they need complementary options. NGMN's December 1 guidance does not settle the question: it prefers MRSS, but could not establish that it meets performance and cost requirements, and does not rule out alternatives.

> "MRSS remains our preferred approach for migrating from 5G to 6G. If it meets operators' requirements for performance and total cost of ownership without forcing a hardware refresh, it should be the only migration option that 3GPP standardizes," said Laurent Leboucher, chair of the NGMN board and Orange's chief technology officer.

## The subtext: hardware and vendors

The sensitive point is the equipment. NGMN argues that the move to 6G in existing bands should happen mainly through software, without a forced hardware refresh. It distinguishes three cases:

- Existing bands with hardware deployed by the end of 2026: wherever possible, a software upgrade should deliver at least basic 6G connectivity.
- Bands with hardware deployed after 2026: there is a strong expectation that software will enable 6G with significant benefits.
- New capabilities such as ISAC or new bands: NGMN accepts they will require new hardware.

Omdia analyst Gabriel Brown noted that the most advanced massive MIMO radios are likely to be software-upgradeable, but that older designs — which will still be deployed in 2027 — are less clear, and it depends on the specific product. Vendors, while specifications mature, avoid committing to roadmaps. That gap is what turns an architecture decision into a commercial dispute: if MRSS becomes the only path, an operator that already bought 5G could be tied to its vendor for 6G. Add the 6G core question: whether it evolves from the 5GC or is a distinct architecture changes the cost and relative value of each option.

## The metric to watch

The useful indicator will not be the plenary headline but three concrete things. First, whether 3GPP standardizes an additional option alongside MRSS in Boston; that answer defines operators' real room to maneuver. Second, whether NGMN and vendors publish verifiable data on hardware impact and total cost of ownership for already-deployed radios, rather than promises. Third, the public software-upgrade matrix each vendor offers for the products it sells now.

After that, watch the field numbers: scheduler coordination latency, MRSS throughput versus a standalone 6G network, interference between technologies on the same carrier, and the real cost across a refresh cycle. Until those measurements exist, the honest question is not "when does 6G arrive?" but "which equipment already on the mast can be upgraded without replacing it entirely?" Skepticism here is not aimed at the technology, but at the rush to sell it.
