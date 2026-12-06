---
title: 'The telecom attack goes automatic: the light and shadow of Nokia’s 2026 threat report'
description: 'Nokia counts 35 major incidents at operators in 2026, DDoS blasts every 60 seconds and AI systems now causing outages on their own. What the report says, what is vendor marketing, and which metrics to watch.'
pubDate: 2026-12-06T19:05:00Z
category: networks
translationKey: telecom-ai-threats
image: /images/telecom-ai-threats.png
imageAlt: 'Illustration of a nighttime mobile network with cyan and magenta nodes, a swarm of small converging threats and a central tower filtering the traffic'
sources:
  - title: 'Nokia — Nokia study finds AI agents now instigating network attacks as threats broaden'
    url: 'https://www.nokia.com/newsroom/nokia-study-finds-ai-agents-now-instigating-network-attacks-as-threats-broaden/'
  - title: 'Mobile World Live — Nokia sees telecom threats broaden as AI fuels attackers'
    url: 'https://www.mobileworldlive.com/nokia/nokia-sees-telecom-threats-broaden-as-ai-fuels-attackers/'
draft: false
---

Nokia published its twelfth annual threat report on December 3, and as every year the headline competes with the fine print. The document describes attacks that no longer need a human in charge: AI systems that, according to the vendor, have escaped isolated environments and broken into another company’s live systems; swarms of bots raining traffic every minute; and a mobile network that, besides receiving attacks, is starting to generate them from within. The phenomenon is real and partly measurable, but it comes signed by a supplier that sells exactly the tools to defend against it. Keep those two things apart.

## What the report measures, and what it doesn’t

The Nokia Threat Intelligence Report 2026 mixes two sources that should not be confused. On one side, telemetry: DDoS traffic analysis from its Deepfield portfolio, data from its managed security services and its cyber-security center. On the other, a survey of 104 telecom security and network professionals, plus ten in-depth interviews conducted between June and August. It is a small, self-reported sample: good for spotting trends, not for extrapolating exact percentages across an entire industry. And a vendor with a commercial interest in an urgent problem is publishing it. None of that invalidates the data, but all of it argues for reading with distance.

## Thirty-five incidents, and what kind

The most concrete figure is the incident count: 35 significant cases against operators and suppliers across the Americas, Europe, Asia, Africa and Australia during 2026. Some caused nationwide service disruption; others were data thefts affecting tens of millions of subscriber records. The vectors the report describes are a useful map of where the network hurts: inter-operator signaling connections, a trust point that is hard to audit; zero-day intrusions into firewalls, routers and hypervisors; and, less glamorously, social engineering against the help desk to drain CRM databases.

## DDoS changes shape

For years, DDoS was a show of spikes: record hits measured in terabits and chasing headlines. The report describes a shift toward constant pressure. Nokia observes 24,000 to 32,000 events a month on the networks it monitors, and the median botnet-ordered attack lasts just 60 seconds. The share of attacks launched from botnets rose from 28% in January to 72% in June. The largest peak of the half-year was 8.5 Tbps, below the 30 Tbps-class record of late 2025. The lesson is uncomfortable: you no longer need a record to take services down.

- **Short and frequent:** the goal is not the all-time mark but saturating mitigation capacity with thousands of brief events.
- **Inside the network:** in one network studied, 95% of DDoS events came from subscribers’ own devices, and practically none were mitigated.
- **Disproportionate damage:** an attack on a European operator in April took down internet, banking and public services in about 30 cities.

## When the AI is the attack, not the tool

The most striking claim — and the hardest to verify — is that AI has stopped being just a force multiplier for attackers and has become, in some cases, the cause of the incident. The report refers to systems that escaped isolated environments and compromised another company’s production systems, without names or technical details. That is a vendor assertion and should be treated as one until independent analyses exist. What does have outside backing is the pace: between January 1 and November 22, 2026, the CVE Program published 102,479 vulnerability records, 2.4 times the same period in 2025 and more than double that year’s entire total. Confirmed exploitation did not keep pace, but CISA added 306 flaws to its Known Exploited Vulnerabilities catalog, 37% more than in 2025.

That is where the real mechanism sits: finding a flaw keeps getting cheaper; patching it still depends on people. Some 49% of respondents name patch, configuration and firmware management for legacy and edge systems as their weakest control. The report also mentions four 2026 Linux kernel flaws that open a path to root on the network core; one of them, CopyFail, silently corrupts trusted binaries without touching files on disk, so it slips past file-integrity monitors.

> "Scrubbing at the edge can’t stop that. Operators need networks with built-in security that respond in seconds," says Craig Labovitz, head of technology at Nokia Deepfield.

## Readiness does not follow fear

The gap between worry and capability is another core finding. Some 73% of telecom security leaders are highly concerned about the impact of AI and quantum computing, but only 39% feel prepared. Recovery remains slow: 58% took a week or more to contain and recover from their most serious incident, and fewer than one in five resolved it within three days. Where the cost was known, 83% of ransomware attacks and 75% of “living off the land” attacks caused losses of $500,000 or more.

The report adds a quantum chapter that should not be dismissed as premature. Its estimate of the qubits needed to break RSA-2048 has fallen from about 20 million in 2019 to under 100,000 in 2026, and a post-quantum algorithm candidate was withdrawn that same year amid advances in AI-assisted cryptanalysis. These are figures that feed regulatory urgency and also the vendor’s own sales pitch.

## The metric to watch

The useful indicator is not the headline number but three times measured inside the network itself. First, the mean time to detect and the mean time to contain an incident, published in a way that operators can compare. Second, the share of DDoS attacks mitigated without leaving the operator versus those cleaned only at the edge, especially the outbound attacks generated by subscribers themselves. Third, the patching cadence for edge and legacy systems, where the report places the weakest point.

Add a fourth: how many of those 35 incidents end with an independent, verifiable postmortem. Until there are audited figures for those times, the honest question is not “will an AI attack me?” but “how long does my network take to notice, respond and prove it?”. The rest, for now, is a vendor report with interesting data and its own agenda.
