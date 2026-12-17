---
title: 'NGMN wants network resilience treated as a continuous cycle: power, sensing and service metrics'
description: 'The NGMN Alliance has published Resilient Networks, a framework calling on carriers, standards bodies and authorities to coordinate so networks can anticipate, absorb and recover from failures. The document names power and transmission as the leading causes of outages, but its recommendations are still voluntary and hard to compare.'
pubDate: 2026-12-17T07:10:00Z
category: networks
translationKey: ngmn-resilient-networks
image: /images/ngmn-resilient-networks.png
imageAlt: 'Illustration of cell towers and base stations linked by cyan beams and magenta power lines forming a continuous glowing cycle on a dark background'
sources:
  - title: 'NGMN Alliance — NGMN calls for stronger industry coordination to improve network resilience with a series of key recommendations for MNOs and SDOs'
    url: 'https://www.ngmn.org/highlight/ngmn-calls-for-stronger-industry-coordination-to-improve-network-resilience-with-a-series-of-key-recommendations-for-mnos-and-sdos.html'
  - title: 'Telecoms Tech News — NGMN framework treats resilience as a continuous cycle'
    url: 'https://www.telecomstechnews.com/news/ngmn-framework-treats-resilience-as-a-continuous-cycle/'
draft: false
---

On December 15, 2026, the Next Generation Mobile Networks (NGMN) Alliance published *Resilient Networks*, a document urging the industry to treat mobile network resilience as a continuous cycle rather than a technical box ticked by adding redundancy. The premise is sound: antennas, fiber, electricity and data centers form a chain of dependencies where a local failure can cascade. But the text is a set of recommendations; its value will depend on someone measuring and publishing comparable results.

## From redundancy to a full cycle

NGMN brings together operators and suppliers. It argues that resilience is no longer a purely technical matter for each carrier, but requires coordination among mobile network operators (MNOs), standards bodies (SDOs), energy providers, authorities and wider society. The critique is fair: protecting each layer in isolation does not prevent cascading failures across interconnected infrastructure. The announcement accompanies a downloadable publication with separate recommendations for operators and standards bodies, without quantified targets.

The document names three recurring threats — power dependency, infrastructure vulnerability and cascading failures — and says that over the past five years, power and transmission connectivity have been the most frequent primary failure mechanisms. That matches the experience of major outages, although the announcement omits the statistical breakdown.

The framework proposes four phases: anticipating risks, absorbing the shock, recovering critical services and adapting operations based on lessons learned. The first stages lean on ISO 31000 (risk) and ISO 22301 (business continuity). It does not create a new standard; it fits together familiar pieces.

> "Network resilience has evolved from a technical objective into a strategic business and societal priority," says Laurent Leboucher, Chairman of the NGMN Alliance Board and Orange Group CTO.

## Power dominates the failure list

Technical recommendations prioritize strengthening every layer, deploying sensors, automating remote management and hardening power at sites. The numbers justify it. According to UK regulator Ofcom's resilience guidance, one hour of power backup across UK mobile networks would cost between £1.1 billion and £2.2 billion ($1.4 billion to $2.9 billion), and a four-hour scenario climbs to about £4 billion.

The World Economic Forum estimates climate risk could cost 5% to 10% of telecom EBITDA under 2°C of warming, and 10% to 15% under 3°C. Those are scenario ranges, not accounting forecasts, and depend on which assets are counted. Planners will want the underlying assumptions, not just the headline ranges.

On collaboration, NGMN calls for early warning and public communication, plus interlocked risk and continuity frameworks; on financing, infrastructure sharing and insurance for risk transfer. The document sums this up in five technical blocks:

- Holistic hardening of every layer.
- Sensors and continuous site monitoring.
- Automation and remote management.
- Energy resilience: batteries, backup and load management.
- Smart site management, including antenna telemetry and beams.

## NAVT: measuring service, not just power

One concrete contribution is the NAVT metric (Network Availability Throughput). It divides daily average user throughput measured after an event by the target throughput. It captures service loss at the site, not battery voltage; NGMN concludes that power availability alone cannot guide investment decisions. It is an outcome metric — perceived service — rather than an input metric, which makes cross-operator comparisons possible if the definition is applied consistently.

The prediction model has three layers: power state (hourly site supply), connectivity (backhaul and devices based on topology and links) and service state (coverage between base stations, user migration probabilities and throughput against target). It depends on up-to-date topology and operator traffic models; without transparency, NAVT is hard to audit from outside.

## Hainan, Mayotte and a rescue suitcase

The document includes examples with figures. In Hainan, China, NGMN attributes 73% of breakdowns to antenna deflection and says telemetry with remote three-dimensional beam adjustment cut site identification from 2.5 hours to 10 minutes, and recovery from 4.5 hours to 10 minutes. The alliance measures site identification and recovery as separate delays, a useful distinction because the first often dominates in remote areas. It is promising, but it comes from a single case and from the alliance itself, with no independent series.

In Mayotte, a truck converted into a solar battery-powered mobile unit enabled wireless coverage for rescue work. A *Safety Case* suitcase establishes secure connectivity within 30 minutes using a firewall, a satellite antenna and a multi-SIM router with remote management. "Energy slicing" — prioritizing essential radios and disconnecting lower-priority loads as battery levels drop — is another useful mechanism during prolonged outages. As context, the document cites the 6G-FISRE program (Oulu and KTH) and the Trusted Tech Alliance, launched in February 2026 by 16 companies: agenda signals, not proof.

## What is missing: mandates and comparability

For standards bodies, NGMN asks for common methods to describe harmful events, harmonized KPI standards, guidelines to harden physical, cyber and data security, and sensor-data management standards. It also recommends sharing infrastructure and transferring risk through insurance.

Everything remains voluntary: no binding targets, no obligation to publish recovery times, no common cost-benefit method, no minimum acceptable NAVT threshold and no adoption timetable. The risk is ending up with a self-declared checklist where each operator picks its own metrics and the sector looks resilient without outside verification.

## The metric to watch

The decisive indicator is not the number of recommendations, but whether operators publish NAVT and recovery times broken down by cause — power, transmission, cyberattack — with an auditable methodology. Watch how much power backup they contract per critical site, its cost per hour versus traffic lost, and whether regulators fold these metrics into their requirements. It also matters whether the framework's indicators are tied to reporting requirements or remain case studies. If comparable data appear in the coming quarters, the framework will have teeth; if there are only illustrative cases, it will remain a good diagnosis with no mandatory treatment.
