---
title: 'Ericsson and Telefónica test "quantum-safe" 5G roaming in a lab: the mechanism matters more than the headline'
description: 'Ericsson and Telefónica Germany completed a post-quantum cryptography proof of concept for 5G roaming on the N32 interface, using hybrid TLS key exchange and remaining compatible with conventional SEPPs. It is a real technical step, but still a lab test with two proxies and no public performance numbers.'
pubDate: 2026-12-22T13:05:00Z
category: networks
translationKey: ericsson-telefonica-pqc-roaming
image: /images/ericsson-telefonica-pqc-roaming.png
imageAlt: 'Abstract illustration of two mobile networks exchanging post-quantum keys while roaming: cyan and magenta cell towers on either side of a bridge of encrypted light, with a hexagonal shield and a glowing key in the center'
sources:
  - title: 'Ericsson — Ericsson and Telefónica Germany achieve interoperable quantum-safe 5G roaming'
    url: 'https://www.ericsson.com/en/press-releases/3/2026/ericsson-and-telefonica-germany-achieve-interoperable-quantum-safe-5g-roaming'
  - title: 'Telecoms.com — Ericsson and Telefónica trial quantum-safe 5G roaming'
    url: 'https://www.telecoms.com/security/ericsson-and-telef-nica-trial-quantum-safe-5g-roaming'
draft: false
---

On December 21, Ericsson said it had completed a proof of concept for post-quantum cryptography in 5G roaming together with Telefónica Germany, Telefónica's German unit, which trades as O2. The demonstration took place on November 17 in the operator's lab and consisted of completing hybrid TLS key exchanges — combining classical and post-quantum algorithms — on the external interface that two mobile networks use to talk to each other when a subscriber travels. The component protecting that hop is Ericsson's Security Edge Protection Proxy (SEPP), which sits at the edge of signaling. The headline says "quantum-safe roaming"; what exists for now is a testbed with two proxies, no real customers and no published performance figures.

## Where the weak link sits: the N32 interface

5G roaming is not a single connection. When a customer of one operator visits another operator's network, the two exchange signaling over the N32 interface, which 3GPP protects with the SEPP: a proxy that authenticates and encrypts traffic between networks and enforces security policy at the border. That point is interesting because it is where each operator's control ends: the traffic leaves for a third party. Ericsson placed the experiment there and added hybrid post-quantum key exchange to its SEPP function. The trial covered two scenarios: two Ericsson SEPPs with post-quantum cryptography talking to each other, and a post-quantum SEPP talking to a conventional one. Both completed the TLS handshake. Backward compatibility is no small detail: if the new only worked against the new, switching it on would break roaming with most of the world.

## Why now: harvest today, decrypt tomorrow

The rationale the company cites is "Harvest Now, Decrypt Later": an adversary records encrypted traffic today using algorithms a quantum computer could break in the future, and stores it. Ericsson puts the mainstream arrival of quantum computing five to ten years out — an industry estimate, not an established fact. On that timeline, protecting traffic against quantum attacks stops being tomorrow's emergency and becomes an architecture decision to start making today, especially on links that carry subscriber identifiers and signaling data. Roaming signaling is not the only place that matters, but it is unusually exposed: it crosses network boundaries an operator does not control, inside a protocol stack built from layers of trust between companies that predate any quantum roadmap. The algorithms already exist: NIST published the lattice standards ML-KEM and ML-DSA in 2024, and browsers and large cloud providers have been rolling out hybrid TLS for months. What is new here is taking it to roaming between operators, a slower segment to move because every hop depends on two different companies and their vendors agreeing.

## Hybrid, interoperable and phased

The test design is deliberately conservative. Rather than replacing classical cryptography with post-quantum schemes, Ericsson combines both in the key exchange: if one algorithm fails or weakens, the other still protects the session. It is the same logic behind the hybrids already used in HTTPS. The second choice is to keep a SEPP able to talk to peers that have not migrated yet, because operators will not switch at the same time. Ericsson says the approach is software-based and can be introduced gradually into existing architecture, starting with the SEPP, and that it is preparing more use cases and trials with other operators. It also notes the industry expectation that 5G standards will be updated to support post-quantum cryptography and that 6G will ship with full support from its first release. That last point is a forecast, not an approved standards calendar. Ericsson has separately published guidance on migrating telecom to quantum-resistant cryptography at global scale, a reminder that the hard part is not one handshake but the inventory of every interface, certificate and key store that has to change.

> "Quantum computing has the potential to fundamentally change the cybersecurity landscape, which means we need to start preparing networks today," said Henrik Jardle, head of Ericsson's Packet Core solution line.

## What the announcement does not prove

A lab is not a commercial network, and a press release is not an audit. The test ran in a controlled environment with two implementations from a single vendor; there is no data on how many SEPPs from other suppliers interoperate, or how the solution behaves with operators running different systems. Nor are there figures for latency, CPU load or failed handshakes on an interface that carries thousands of sessions at peak times. Ericsson does not say which specific algorithms the hybrid uses or whether it relies on ML-KEM, though NIST offers the reference. And the scope is narrow: it protects roaming signaling between operators, not the user plane or the radio, and it does not fix end-to-end security on the handset. Finally, "quantum-safe" in the headline describes resistance to a future attacker; there is no known adversary able to break TLS today. The real risk is storage and patience, not an imminent attack. Nor does the trial address the operating cost of running two cryptographic stacks side by side for years, or the audit evidence regulators will eventually demand before they treat a roaming link as critical infrastructure.

## The metrics to watch

The announcement is useful as a signal of where migration starts: at the borders where traffic leaves home, and with hybrids so that what already works does not break. To tell whether it becomes more than a press release, four indicators are worth following:

- Whether Ericsson's hybrid ends up specified in 3GPP, and with which named algorithms, not just in a statement.
- How many operators deploy post-quantum SEPPs in production and how many roaming agreements actually use them.
- Latency and handshake success rates on N32 with live traffic, compared with today's numbers.
- Whether an independent measurement — academic or from a regulator — confirms interoperability across vendors.

Reading the announcement as "5G is now quantum-safe" mistakes a testbed for a network. The honest question is not whether Ericsson and Telefónica can do it in the lab, but when a real customer landing in another country will connect through a post-quantum SEPP without anyone noticing a drop.
