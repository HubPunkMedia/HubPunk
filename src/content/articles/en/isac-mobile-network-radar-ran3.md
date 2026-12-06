---
title: 'ISAC: the mobile network wants to be a radar too, but the standard is still in the details'
description: '3GPP is moving forward on ISAC, the ability to use the cellular network to detect and locate objects. At the RAN3#134 meeting in Calgary, delegates discussed NsAP, the protocol meant to carry sensing measurements across the network. These are proposals, not a finished standard: accuracy, interference and privacy remain open.'
pubDate: 2026-12-06T13:01:28Z
category: networks
translationKey: isac-ran3-sensing
image: /images/isac-ran3-sensing.png
imageAlt: 'Illustration of a cyan base station emitting radio waves over a dark city, with magenta echoes reflecting off a drone and a car, and a sensing node linked by beams of light'
sources:
  - title: 'The Mobile Network — 3GPP advances ISAC standards in Calgary meeting'
    url: 'https://the-mobile-network.com/2026/12/3gpp-advances-isac-standards-in-calgary-meeting/'
  - title: '3GPP Meetings by ATIS — 2026 3GPP Working Group Meetings, Calgary, 16–20 November 2026'
    url: 'https://3gppmeetings.atis.org/event/2026-3gpp-working-group-meetings/'
draft: false
---

The 3GPP RAN3#134 meeting in Calgary, held November 16–20, 2026, produced a development that The Mobile Network described precisely in a report published December 3: the mobile network is starting to define how sensing information is carried and managed. ISAC — Integrated Sensing and Communications — is the idea of using the same radio signals that connect phones to detect and locate objects, like a radar that also provides coverage. In Calgary, delegates discussed NsAP, a new protocol for the core network's sensing function and base stations to coordinate. These are proposals, not final text. The distinction matters: the headline says "the network will be a radar"; the actual work says "we need to decide which messages are sent and who authorizes them."

## What ISAC is, and what it is not

ISAC is not a new band or a radar module bolted onto a base station. It is a family of techniques that exploits the cellular waveform — OFDM in 5G — to observe how signals bounce back. From the difference between the transmitted and received signal, three basic data points emerge: delay, which gives distance; Doppler shift, which gives velocity; and angle, which gives direction. Combined in different ways, the system can detect a drone, estimate a vehicle's position or check whether a person crosses an area. There are two configurations: monostatic, where the same station transmits and receives, and bistatic, where one transmits and another listens. The second requires fine synchronization and coordination — precisely RAN3's territory.

It is worth lowering the hype bar. Resolution depends on bandwidth, signal-to-noise ratio and the environment; on a street with buildings, traffic and rain, picking out a small object is not trivial. Nor is it a dedicated radar: it shares spectrum and time with user traffic, and every millisecond spent sensing is a millisecond not spent on data. The promise is interesting because it reuses infrastructure already deployed, not because it turns a 5G antenna into an omnipotent sensor.

## Where the debate stood in Calgary

Most of RAN3's work is architecture and signaling: deciding which functions talk to each other and with what messages. At the center is NsAP, the application protocol of the Ns interface. That interface connects the radio access network (NG-RAN) to the core's sensing function (SenF), or to other sensing nodes, and carries control-plane signaling to coordinate measurements, allocate resources and report results. Put another way: it does not design the radar, it designs the conversation that makes it possible.

The proposals show there is still no consensus on the basics. Ericsson, with Reliance Jio, AT&T, Lenovo, CATT and NTT DOCOMO, proposed three identifiers — a sensing function measurement ID, a gNB measurement ID and an NsAP transaction ID — to track each procedure as information crosses multiple nodes. China Telecom argued that the paired measurement IDs are enough. Nokia proposed including the object type and its mobility profile; Lenovo, the sensing type, duration and event conditions, distinguishing detection from tracking; NEC, that service duration be mandatory in the request message. These are contributions from vendors and operators, not closed agreements.

## The problems the protocol does not solve

Even with NsAP finished, the hard problems would remain. The first is interference: sensing competes for radio resources with traffic and can degrade the network if overused. The second is accuracy: measuring well in a lab does not guarantee measuring well in an industrial park full of metal. The third is privacy: a network that detects presence and motion can observe people without their knowledge, and consent fits poorly with shared infrastructure. The fourth is attribution: if the system mistakes an object for a person or misses an alarm, who answers for it?

> "Note that these are proposals, not the final accepted text of the specifications," the meeting summary stresses.

That sentence should accompany any headline. There is also a data-governance question: sensing measurements can reveal movement patterns, and their storage and sharing with third parties need clear rules. 3GPP can define interfaces, but it cannot decide for national regulators which uses are legal. The technical and political tracks move at different speeds.

## Business before the standard

Commercial interest explains the haste. If an operator can offer intrusion detection, fleet tracking, dock control or infrastructure monitoring on its existing network, it opens a revenue line beyond connectivity. That is why ISAC is being pushed within the 5G-Advanced cycle rather than waiting for 6G: there is investment and there are potential customers. There is also a risk that the market fills with demonstrations that call anything "ISAC," from a short-range radar to an analysis of Wi-Fi signals.

The precedent of other network capabilities suggests skepticism. Network slicing, edge computing and AI in the RAN were sold for years as ready platforms before interoperable catalogs and clear pricing existed. ISAC can follow the same path: proprietary early deployments, vertical integration and a standard that arrives after the market has already split. Interoperability between vendors will be the real test, because a sensing service that works with only one supplier is not a network capability; it is a captive product.

## The metric to watch

The useful indicator is not the press release but the accepted text. Three things are worth watching. First, how many NsAP and ISAC contributions turn into approved change requests within Release 20 and in which specification versions they appear. Second, whether independent demonstrations measure accuracy, false-alarm rate, latency and resource cost in real environments, not just in a showroom. Third, whether operators publish privacy and audit policies before selling the service, and whether sensing is optional and bounded.

Until those figures exist, the honest question is not "when will I get a 5G radar?" but "which part of this capability is specified, measured and governed?" Calgary was a step in that direction, but only a step: the mobile network will learn to look when it also learns to say what it sees, to whom and under what limits.
