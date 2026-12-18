---
title: 'VodafoneZiggo and Ericsson test upper 6 GHz on a live mobile network in Breda'
description: 'A prototype antenna with more elements and beamforming matches 3.5 GHz coverage and reaches 860 Mbit/s on 100 MHz. The trial supports reusing existing masts, but spectrum, commercial gear and coexistence with Wi-Fi remain undecided.'
pubDate: 2026-12-18T13:10:00Z
category: networks
translationKey: vodafoneziggo-upper-6ghz-trial
image: /images/vodafoneziggo-upper-6ghz-trial.png
imageAlt: 'Neon illustration of a mobile tower over a city, with focused cyan and magenta signal beams aimed at devices and spectrum waves on a dark background'
sources:
  - title: 'Ericsson — VodafoneZiggo and Ericsson become first in the Netherlands to test upper 6 GHz band on a live mobile network'
    url: 'https://www.ericsson.com/en/press-releases/3/2026/vodafoneziggo-and-ericsson-become-first-in-the-netherlands-to-test-upper-6ghz-band-on-a-live-mobile-network'
  - title: 'Telecompaper — VodafoneZiggo tests upper 6GHz band on live network with Ericsson'
    url: 'https://www.telecompaper.com/news/vodafoneziggo-tests-upper-6ghz-band-on-live-network-with-ericsson--1592210'
draft: false
---

On December 17, VodafoneZiggo and Ericsson announced the first trial in the Netherlands of the upper 6 GHz band (6425–7125 MHz) on a live mobile network. The test took place in Breda using an Ericsson prototype radio mounted on an existing VodafoneZiggo mast, with coverage and speed measured through drive tests. The signal matched the coverage of the 3.5 GHz band from the same site, using 100 MHz of bandwidth and delivering downlink speeds of up to 860 Mbit/s. The result matters for planning the next generation of networks, but the announcement blends a technical demonstration with a spectrum decision that has not happened yet.

## What was tested in Breda

The trial was not a commercial antenna switched on. VodafoneZiggo and Ericsson built an end-to-end network with an Ericsson prototype radio transmitting from a mast already in VodafoneZiggo’s network. They then compared coverage and speed with the 3.5 GHz band at the same site through drive tests. The Dutch Authority for Digital Infrastructure (RDI) granted an experimental license. According to the companies, the new beam matched the full 3.5 GHz coverage from that site. Telecompaper sums up the goal: finding out whether the current network can use higher frequencies without adding locations, with beamforming to extend reach.

## Why reusing masts matters

The economic question weighs as much as the technical one. The 3.5 GHz band is the backbone of 5G capacity in Europe, and its mast grid is already built. If the upper 6 GHz band could run on those same sites, an operator would gain capacity without duplicating rents, power, transport and civil works. If it needed antennas in more places, the investment would change scale.

The physical obstacle is propagation: the higher the frequency, the faster the signal attenuates and the worse it passes through walls and obstacles. Ericsson says its prototype offsets that with “significantly more antenna elements” than a 3.5 GHz 5G antenna. Beamforming concentrates energy on each user. That mechanism lets a 6 GHz beam match a 3.5 GHz one; it also implies a larger antenna, more power draw and a wind load to solve on every tower. The announcement details none of those variables.

## What the trial measures and what it leaves out

Drive tests measure outdoor coverage and speed along a route. They are not a service audit. The release does not say whether “full coverage” means cell edge or indoors, and it offers no uplink, latency, high-speed mobility, energy or interference figures. There is no independent verification either: the data comes from the two companies and their own setup.

With a single site and a prototype, the result is a proof of concept, not a deployment guarantee. Upper 6 GHz behaves worse indoors than 3.5 GHz; an outdoor test can look good and then require denser sites in buildings and residential areas. And a prototype antenna with many elements is not a certified product for thousands of towers, which must meet limits on power, size, cost and reliability.

## 860 Mbit/s is not the goal

The trial used 100 MHz and measured up to 860 Mbit/s downlink. That rate is consistent with that bandwidth under good conditions, not a record. Ericsson adds that, once the band is assigned, 200 MHz carriers could be used to reach “theoretical peaks” of 2.6 Gbit/s. Both words matter: theoretical and peak. A peak assumes a single user, ideal radio conditions and an uncontested network; it does not describe what a customer sees at busy hour.

The gap between 100 and 200 MHz separates a capacity improvement from a capacity leap. European operators are asking for 200 MHz per license; the EU Radio Spectrum Policy Group (RSPG) opinion records that request and the condition of deploying at standard power on the same macro grid. If the final split leaves less spectrum, the 2.6 Gbit/s scenario fades.

## The spectrum is undecided too

The trial runs on an experimental license because upper 6 GHz is still under debate in Europe and the Netherlands. The 2023 World Radiocommunication Conference identified 6425–7125 MHz in Region 1 for IMT, with no priority over other uses. In November 2025, the RSPG recommended a prioritized split: 6585–7125 MHz for mobile and 6425–6585 MHz as a guard band to protect Wi-Fi in the lower 6 GHz band until WRC-27. If WRC-27 identifies 7125–7250 MHz for IMT, it sees grounds to give 6425–6585 MHz to Wi-Fi; if not, to mobile.

Other parties have a stake: fixed links, satellite, radio astronomy at 6650–6675.2 MHz and satellite sea-surface temperature measurements. CEPT’s ECC Report 366 concluded that sharing the same channel between high-power mobile and low-power Wi-Fi is not viable without negative effects. The pending decisions:

- Final split: how much spectrum mobile gets and when the 6425–6585 MHz part is settled.
- Width per operator: 100 or 200 MHz per license.
- Coexistence: conditions with Wi-Fi, fixed links, radio astronomy and satellite.

None of those is settled by a field trial in Breda.

> “Higher frequencies offer the capacity needed to support growing mobile data traffic and future applications. At the same time, they present challenges in terms of propagation loss and network coverage. The results confirm the potential of this band as an important building block for future 6G networks,” said Jeroen Buijs, CTO at Ericsson Netherlands.

## The metric to watch

The useful indicator is not the 860 Mbit/s peak or the “first” headline. Three numbers will decide whether this band changes anything: how much spectrum is harmonized and auctioned per operator; how many elements and how large the antennas in commercial gear are, alongside indoor, uplink and mobility results; and cost per bit or the new sites needed.

If the band is assigned with 200 MHz, commercial gear reuses the current grid and coexistence with Wi-Fi is settled, Breda will be a real step toward 2030 capacity. If deployment requires huge antennas and extra towers, it will have been an outdoor lab demonstration.
