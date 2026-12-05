---
title: 'US bans BGP peering for the first time: the RETN case and an order with global reach'
description: 'On November 27 the Commerce Department''s BIS barred RETN from exchanging traffic with US networks: it is the first time Washington has banned BGP routing, free peering and internet-exchange connections. The text reaches US persons worldwide and leaves three weeks to disconnect.'
pubDate: 2026-12-05T07:01:23Z
category: networks
translationKey: retn-bgp-ban
image: /images/retn-bgp-ban.png
imageAlt: 'Illustration of a global fiber network with a cyan BGP session severed by a magenta barrier on a dark background, while alternative routes loop around the block through intermediate nodes'
sources:
  - title: 'Federal Register — Notice of Final Determination: Case No. ICTS-2025-006, RETN US LLC'
    url: 'https://www.federalregister.gov/documents/2026/12/01/2026-24367/notice-of-final-determination-case-no-icts-2025-006-retn-us-llc'
  - title: 'Light Reading — RETN faces ''unprecedented'' ban on US operations'
    url: 'https://www.lightreading.com/optical-networking/retn-faces-unprecedented-ban-on-us-operations'
draft: false
---

On November 27, 2026 — the Friday after Thanksgiving — the Bureau of Industry and Security (BIS) at the US Commerce Department barred RETN, a London-based fiber operator, from exchanging traffic with US networks. The order, published in the Federal Register on December 1 (Case No. ICTS-2025-006) and reinforced by the FCC the next day, is the first time Washington has explicitly prohibited Border Gateway Protocol (BGP) routing, settlement-free peering and connections at internet exchanges. It is not a fine: it is an order to disconnect and remove equipment before January 1, 2027, with the holidays in between.

## What the order actually bans

The determination covers four buckets: internet connectivity "using long- and short-haul network infrastructure," including IP transit, peering, remote internet exchange (IX) access and BGP routing; private networks and point-to-point transport; data-center and cloud interconnection, including colocation; and distributed denial-of-service (DDoS) mitigation and traffic filtering. It applies to RETN US LLC "together with all affiliates, subsidiaries, and parent companies," and to its successors.

The decisive detail is grammatical. The order forbids transactions "in the United States or with U.S. persons." That second half turns a seemingly territorial measure into a global rule: what matters is not where the router sits but who controls it. Nor does money have to change hands; free peering is covered. From January 1, RETN must stop the covered transactions and remove any equipment it has installed in US networks, directly or through third parties.

## The extraterritorial reach

That is why the order does not kick RETN out of the United States: it kicks US networks out of any interconnection with RETN anywhere. A US-incorporated platform, cloud provider or Tier-1 carrier cannot keep BGP sessions with AS9002 even at neutral exchanges in London, Frankfurt or Amsterdam, and even where peering is free. At IXes that use multilateral route servers, that forces explicit AS-path filters before the deadline.

Jonathan Hjembo of TeleGeography put it plainly: the measure does not just remove RETN from the US, it removes US networks from their interconnection agreements with RETN everywhere. BGP has no concept of nationality; complying means filtering AS9002 in every routing policy, and any network that relies on RETN alone to reach the internet will vanish from US networks and CDNs. Non-US carriers may still exchange traffic with RETN, so packets are not fully blocked: they are detoured through intermediary transit providers, adding latency and cost and reducing routing visibility.

## Why RETN, and why without explanation

The legal basis is Executive Order 13873 on the information and communications technology supply chain. BIS concludes that transactions with RETN pose "undue and unacceptable" risks of sabotage or subversion, but the public version does not lay out the evidence. RETN is British, founded in 2003 by Russian engineers; its original business was building terrestrial fiber corridors between Europe and Asia across Russia and Kazakhstan, such as the TRANSKZ route. In 2024 it restructured to separate its Russian and Belarusian subsidiaries, and it says all its shareholders and directors are UK or EU citizens and that it complies with sanctions.

The awkward part is that the ICTS rule does not require a company to be incorporated in a designated "foreign adversary": BIS weighs ownership, operational control, historical ties and physical exposure. That lets it reach a London-based operator if it judges its reliance on routes crossing Russia to be a structural risk. It is defensible on national-security grounds and, at the same time, an enormous precedent: any network with capital or routes in sensitive jurisdictions is exposed to the same yardstick, without public transparency being part of the process.

## An impossible timetable

The timetable makes it worse. RETN had to notify its US customers in writing at midnight on December 2, deliver a copy to BIS on December 3, and cease all transactions at 00:00 on January 1, 2027, with the compliance report ten hours later. That is five weeks, most of it inside the period when carriers freeze changes to avoid breaking the network over the holidays.

RETN plays down the commercial impact: only a limited number of US customers are affected, its US traffic peaks at 410 Gbit/s (93% peering) and it leases four 100G transatlantic links and one 100G transpacific link. CAIDA ranks it the 11th-largest backbone in the world and the third-largest registered in Europe. Even so, on December 3 it sued in the District of Columbia for an injunction, and on December 4 its CEO, Tony O'Sullivan, denounced the global reach:

> "This is an unprecedented move which seeks to change internet routing and interconnection, whether through the legal impact of the order, or the chilling deterrent effect it has on legal interconnection across the world."

The FCC added RETN to its list of prohibited services on December 2, tightening the pressure, though the courts could halt enforcement.

## The submarine-cable carve-out

A footnote excludes submarine cable infrastructure regulated by the FCC, so the order focuses on terrestrial backhaul, colocation, exchanges and Layer 3 transit. The glass under the sea is, in principle, outside the blow; what gets cut is the routing that uses it. To the user, a cable without routes is an expensive pipe; to lawyers, the carve-out marks the line between what BIS believes it can regulate and what it leaves to the FCC.

## The metric to watch

The press release will not be decisive; the routing table will. Three numbers will show whether this is a serious shock or a symbolic gesture: how many routes to AS9002 remain visible in public collectors — RIPE RIS and RouteViews — from US observation points; how much latency and cost rise on paths that end up skirting the ban through third countries; and whether the court grants a stay before January 1. If the routes reappear with one extra hop, the order will have rearranged the internet more than it switched it off. If they disappear entirely, we will have learned that a single executive decision can rewrite the global routing table — and that the next target need not be a mid-sized operator with a British accent.
