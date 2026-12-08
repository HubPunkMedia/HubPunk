---
title: '350 Gbps in H-band: Etisalat''s sub-terahertz record and the numbers it leaves out'
description: 'Etisalat UAE and its partners sent 350 Gbps through the air at 285 GHz at GITEX. The engineering milestone is real, but the release omits distance, bandwidth and availability: without those figures, the fiber comparison is a slogan.'
pubDate: 2026-12-08T07:10:00Z
category: networks
translationKey: subthz-hband-350g
image: /images/subthz-hband-350g.png
imageAlt: 'Illustration of a sub-terahertz wireless link: two parallel cyan and magenta beams crossing a dark night city and connecting two towers, with bright streams of data between them'
sources:
  - title: 'etisalat — Etisalat UAE reaches a new milestone with 350 Gbps sub-terahertz beyond-6G demonstration'
    url: 'https://www.prnewswire.com/news-releases/etisalat-uae-reaches-a-new-milestone-with-350-gbps-sub-terahertz-beyond-6g-demonstration-doubling-last-years-achievement-with-khalifa-university-nyu-abu-dhabi-keysight-technologies-and-virginia-diodes-302959008.html'
  - title: 'OFCA (Hong Kong) — WRC-19 decisions on frequency bands above 275 GHz (SSAC paper annex)'
    url: 'https://www.ofca.gov.hk/filemanager/ofca/en/content_751/SSAC_Paper_2_2020_Annex1.pdf'
draft: false
---

At GITEX GLOBAL in Dubai on December 7, Etisalat UAE showed an over-the-air sub-terahertz link carrying 350 Gbps. It did so with Khalifa University, NYU Abu Dhabi, Keysight and Virginia Diodes, on a 285 GHz carrier in the so-called H-band and with two independent streams sent at once on two polarizations. The figure doubles the 145 Gbps the same group reached in 2025 over a single link. It is a serious engineering result. It is also a lab-grade chain assembled for a trade show, not a network, and the announcement leaves out the three figures that would allow it to be judged: distance, bandwidth and availability.

## What was demonstrated, and what wasn't

H-band spans roughly 220 to 325 GHz; the demo's 285 GHz carrier falls inside the 275–296 GHz slice that the 2019 World Radiocommunication Conference identified for land mobile and fixed services, a region where components are expensive, scarce and often lab-grade.

The concrete advance over last year is dual polarization. Two data streams share the same frequency and are separated by orthogonal polarization, so the link carries twice as much without asking for twice the spectrum. That requires an orthomode transducer — MicroHarmonics supplied this one, according to the release — and a conversion and filtering chain that preserves each polarization up to 285 GHz. The 350 Gbps figure matches a 350 Gigabit Ethernet link in raw rate, and the comparison ends there. The release gives no distance, per-stream bandwidth, modulation, error rate or power draw. Without those numbers, 350 Gbps is a headline, not a specification.

## The physics that makes every bit expensive

At these frequencies, propagation stops being a detail. Free-space path loss grows with the square of frequency: at equal distance and with isotropic antennas, 285 GHz accumulates about 38 dB more loss than 3.5 GHz. Some of that is recovered with highly directional antennas, which demand fine pointing and a clear line of sight: a building, a tree or a wet window will cut the beam.

Then comes the atmosphere. In this part of the spectrum, water vapor and oxygen have absorption lines, and rain attenuates severely. Sub-terahertz links are, by design, short, fixed and carefully aligned. The electronics also weigh in: power amplifiers deliver little, filters and converters add loss, and phase noise becomes critical. The reward is bandwidth: tens or hundreds of contiguous gigahertz, unthinkable in the low bands.

That is the key the headline hides: channel capacity follows Shannon's formula, rising with bandwidth and with the logarithm of the signal-to-noise ratio. A 350 Gbps link can be built with 20 GHz and moderate spectral efficiency, or with 10 GHz and a high-order constellation that needs a very clean signal. Without the bandwidth, there is no way to know which was demonstrated or how much headroom remains.

## Where it makes sense, and where it doesn't

The realistic application is not replacing fiber but filling the gaps where laying it is expensive or impossible. The cases the release cites — backhaul and fronthaul, campuses, dense venues, extended reality — are point-to-point links over short distances with high capacity:

- **Fixed backhaul:** crossing a river or a historic district without civil works can justify a high-capacity link.
- **Campus and data centers:** connecting nearby buildings, as a backup to cable.
- **Events and venues:** capacity deployable for a few weeks, without trenching.
- **Integrated sensing (ISAC):** using the same link to communicate and detect motion, still immature.

Fiber, by contrast, is symmetric, immune to rain, passive once deployed, lasts for decades and needs neither line of sight nor pointing coordination. Saying a 350 Gbps link "matches fiber" describes a peak rate under favorable conditions, not an operational alternative. A wireless link that drops in a downpour does not compete with buried cable; it complements it where cable cannot go.

## The noise around 6G

It is worth separating the technical achievement from the commercial label. No closed 6G standard exists: the ITU framework for IMT-2030 is still being drafted, standardization work is under way and the next World Radiocommunication Conference, in 2027, will still be debating spectrum. "Beyond 6G" is a research banner, not a specification an operator can buy. Trade-show demos tend to measure the best case: a prepared link, with no users.

That said, the work has substance. In October, Etisalat UAE, Khalifa University and NYU Abu Dhabi published a framework in the IEEE Open Journal of the Communications Society that pairs centimeter waves for coverage with sub-terahertz as a capacity layer. It is coherent: coverage where propagation is kind, extreme capacity over short hops. The problem is not physics but the value chain: affordable chipsets, spurious-emission limits, power and cost per gigabit.

> "Last year we set the region's benchmark at 145 Gbps. Today we achieved a new milestone, more than doubling it and reaching 350 Gbps by running two data streams together in one dual-polarized link," said Marwan Bin Shakar, chief technology officer of Etisalat UAE.

The quote captures the system-level step that was taken. What it does not say is at what price, over what distance and with what reliability.

## The metric to watch

The useful indicator is not peak Gbps but the product of rate and distance, together with the availability attached to it. A 350 Gbps link at ten meters and another at one kilometer are achievements of very different difficulty, and only the second begins to resemble infrastructure. Also watch the occupied bandwidth and spectral efficiency in bits per second per hertz, the error rate after correction, the rain fade the system tolerates and the joules per bit.

How it is published matters too: whether it passes peer review, whether another lab reproduces it and whether it reaches 3GPP or ITU evaluations. Until then, the honest question is not "when will we get 6G at 350 Gbps?" but "at what distance, with what availability and at what cost per gigabit?" The record is real; the network is not yet.