---
title: 'Skylo opens its full D2D stack to carriers: satellite as an extension of the network, not a rival'
description: 'The California-based company is putting its complete direct-to-device stack on sale: NB-NTN and 5G NR-NTN radio, its own 5G core, a multi-operator gateway, billing and certification. The announcement has substance, but the numbers are its own; the test is whether carriers use it beyond emergency mode.'
pubDate: 2026-12-16T13:05:00Z
category: networks
translationKey: skylo-d2d-telco-stack
image: /images/skylo-d2d-telco-stack.png
imageAlt: 'Illustration of a smartphone in the foreground sending a cyan beam to a constellation of magenta and cyan satellites above a night city, with cell towers in shadow'
sources:
  - title: 'SDxCentral — Skylo launches full-stack D2D service'
    url: 'https://www.sdxcentral.com/news/skylo-launches-full-stack-d2d-service/'
  - title: 'Telecoms Tech News — Skylo opens full direct-to-device telco stack to carriers'
    url: 'https://www.telecomstechnews.com/news/skylo-opens-full-direct-to-device-telco-stack-to-carriers/'
draft: false
---

On December 15, Skylo Technologies announced the commercial availability of its full direct-to-device (D2D) stack: the bundle of radio, core network, billing, certification and operations that lets a mobile carrier connect phones, watches and sensors straight to satellites when there is no terrestrial coverage. The California company, founded in 2017, moves from selling one piece — satellite links for messaging — to offering what amounts to a mobile virtual network operator in the sky, run as a service. The announcement is specific about architecture and vague about results; it is worth separating what can be checked from what the vendor simply asserts.

## What goes on sale

Until now Skylo acted as a non-terrestrial network (NTN) wholesaler, connecting carriers and constellations. The stack it now sells adds its own components at every layer of the system. According to the company, it includes:

- A radio unit supporting NB-NTN — the low-power standard for messaging and small devices — and 5G NR-NTN, the satellite broadband variant of 5G New Radio, handling up to 256 carriers on standard commercial servers.
- An in-house 5G core and a multi-operator core network (MOCN) gateway that is already live and carrying real traffic, Skylo says.
- A billing engine that settles satellite traffic with each partner carrier on the industry standards that carrier uses, based on device usage records.
- Round-the-clock operations with a follow-the-sun network operations center, lawful intercept, emergency alerts and country-by-country regulatory compliance.
- A certification program for chipsets, modules and finished devices, with partners including Qualcomm and Samsung, so the link works on ordinary phones and watches without new hardware.

Skylo says its network spans six satellite constellations, more than 20 carrier integrations and authorization in over 41 countries, with continuous service assurance across some 72 million square kilometers. Those are the company’s figures, unaudited.

## The key piece: the MOCN gateway

The technically most interesting component is the multi-operator gateway, because it solves a commercial problem before a radio one. When several carriers share the same satellite, someone has to identify which SIM is requesting a connection, apply its home carrier’s rules, route the traffic to the right network and generate billing records for each, while keeping their data separate. The MOCN gateway does that work: subscribers from different carriers connect to the same satellite capacity, but the phone still displays its own carrier’s name.

The mechanism is an extension of what terrestrial radio already does, where two operators share sites and spectrum through shared radio access and core networks. Applying it to the space link means the carrier does not hand over its identity or its customer to the satellite provider. Parth Trivedi, Skylo’s CEO and co-founder, puts it this way in Telecoms Tech News:

> “Building a mobile network is hard. Integrating satellite as part of one is even harder. For carriers, that means satellite becomes a feature of their network, not a rival to it.”

The architecture also aims at sovereignty: Skylo says most of its network is virtualized and can be deployed in-country or in-region, so the core or the gateway sits wherever local rules demand. That explains its interest in governments with state-owned constellations willing to outsource operations.

## From SOS to ordinary use

The interesting part of the announcement is positioning, not technology. D2D was born as a rescue feature: the phone latches onto a satellite when there is no coverage at all. Trivedi wants that to change. In comments to SDxCentral, he said the goal is for D2D to work where there are “one bar or two bars, as opposed to zero bars,” and that it must become “more than just an insurance product.” His promise that changes are “implemented in a matter of hours, not in a matter of weeks or months” points the same way: turning satellite into just another layer of the mobile network.

The ambition is reasonable, and the obstacle is radio. Trivedi himself lists the problems: switching between constellations, guaranteeing seamless handoffs, conserving spectrum and capacity, and making switching predictable. Today a phone connects to a satellite only when it is out of terrestrial reach, a conservative design that avoids hurting battery life and quality. Extending D2D to one- or two-bar areas means constantly deciding when to jump to the sky, with far more demanding elevation angles, geometry and link budgets. Declaring the stack commercially available does not by itself solve that equation.

## What it changes in the market

The release shifts competition in the D2D wholesale layer. Three models have coexisted: carriers lending their brand to third-party constellations, carriers treating satellite as a native network feature, and satellite operators selling directly to consumers. Skylo places itself in the second, handover-ready and turnkey: the company does not sell consumer plans or fight for the carrier’s customers, its CEO says. That pitch is meant to defuse the telecom industry’s main objection — losing control of the subscriber relationship.

It also responds to regulatory pressure for universal coverage and to the rush of dedicated D2D constellations. The risk of end-to-end stacks is integration: the more proprietary pieces are imposed — radio, core, gateway, billing — the higher the cost of switching vendors and the deeper the dependence on one intermediary. Carriers that already refuse to rely on a single radio or core supplier will have to decide whether to accept that dependence in the satellite leg.

## The metric to watch

The announcement gives no prices, no new customer deals and no third-party performance measurements: the 20 integrations, 41 countries and six constellations describe the existing business, not the new product. The useful metric is not how many carriers sign, but how many move from activating D2D only in emergency mode to using it routinely where there are one or two bars. Watch the share of traffic generated outside “zero bars,” the rate and latency of handoffs between constellations, capacity per beam at peak hours, and the wholesale rate carriers pay against the extra revenue they earn. Skylo says its MOCN gateway already carries live traffic; the next data point is whether that traffic multiplies or stays inside the rescue insurance the company itself says it wants to leave behind.
