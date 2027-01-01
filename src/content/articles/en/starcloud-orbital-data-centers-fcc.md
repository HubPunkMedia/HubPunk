---
title: 'The FCC authorizes 88,000 Starcloud satellites for data centers in orbit: what it actually grants and what it leaves unexamined'
description: 'On December 31 the FCC''s Space Bureau granted Starcloud authority to operate up to 88,000 satellites as a distributed data center in low Earth orbit, the second license of its kind after SpaceX''s. The grant is limited to backup command and control in Ka-band, rests on five waivers, and requires a single operating satellite by December 30, 2033. The order does not assess aggregate collision risk or environmental impact.'
pubDate: 2027-01-01T16:20:00Z
category: computing
translationKey: starcloud-orbital-data-centers
image: /images/starcloud-orbital-data-centers.png
imageAlt: 'Neon illustration in cyan and magenta on a dark background: a mesh of satellites with compute racks and magenta radiator panels joined by laser links above the Earth''s limb'
sources:
  - title: 'FCC — Memorandum Opinion and Order and Authorization, Starcloud Orbital Data Center System (DA 26-1400, December 31, 2026)'
    url: 'https://docs.fcc.gov/public/attachments/DA-26-1400A1.pdf'
  - title: 'SpaceNews — FCC approves Starcloud''s orbital data center constellation (December 31, 2026)'
    url: 'https://spacenews.com/fcc-approves-starclouds-orbital-data-center-constellation/'
draft: false
---

On December 31, the Space Bureau of the Federal Communications Commission (FCC) granted Starcloud authority to deploy and operate a constellation of up to 88,000 satellites that would function as a distributed data center in low Earth orbit. It is the second license of its kind, after the one approved in November for SpaceX's "Starmind" orbital modules. The figure that best explains its scope is not the satellite count but the calendar: Starcloud has to have a single satellite operating by December 30, 2033. The FCC has not approved a data center in space; it has reserved a slot in spectrum and in orbit for someone to build one.

## What was authorized, and what was not

The order, DA 26-1400 in file SAT-LOA-20260202-00073, grants authority for radiofrequency communications for backup and emergency telemetry, tracking and command (TT&C) across a constellation of up to 88,000 non-geostationary satellites. The scope stops at command and control: the system will rely "nearly exclusively" on optical inter-satellite links and will not use Ka-band for payload data or routine connectivity. What the FCC is granting is the emergency channel of a network that, by design, is supposed to run on lasers.

The geometry is specific: five orbital shells 50 kilometers thick, at altitudes between 600 and 850 kilometers, in sun-synchronous inclinations, from 615-625 km at 97.9-98° up to 810-850 km at 98.6-98.9°. That is low, polar orbit — the kind that keeps the local solar time of each pass over a given point on Earth fixed.

## The mechanism: an optical network with a radio fallback

The radio fallback sits in two Ka-band slices: 18.8-19.3 GHz space-to-Earth and 28.6-29.1 GHz Earth-to-space. Both are allocated to the fixed-satellite service on a primary basis, and standalone TT&C does not fit that definition cleanly. So the Bureau grants a waiver of the U.S. Table of Frequency Allocations rather than settle the underlying question — whether that service permits standalone TT&C — which is pending in the "Spectrum Abundance for Weird Space Stuff" rulemaking (SB Docket 26-54).

Starcloud operates without protection and without any right to cause interference: on a documented report of harmful interference it must stop and notify the Commission. In 18.8-19.3 GHz, allocated on a primary basis to federal services, it must finish coordination with the affected agencies before operating, notify the Commission within 30 days and provide a 24/7 point of contact two weeks ahead. The company commits to normally operating zero satellites in Ka-band except in emergencies, to no more than 200 transmitting at once, and to deorbiting any satellite that cannot restore its optical connectivity.

> "A limited, time-bounded safety and reliability function rather than a substitute communications architecture," is how Starcloud describes its backup TT&C, as the order records.

## Seven years for the first satellite

The deadlines are those of the new part 100 rules, which the Bureau applies instead of the ones in force. Starcloud must deploy and operate one satellite by December 30, 2033, 10% of the constellation (8,800 satellites) by December 30, 2035, 50% (44,000) by December 30, 2038, and complete the constellation by December 30, 2040. The license runs for 15 years and starts when Starcloud certifies that the first satellite is in orbit, a certification due within five business days.

The waivers are not limited to spectrum: the Bureau also waives the surety bond and the processing-round rules, arguing that the company's commitment to operate unprotected keeps room open for future entrants. The result is an authorization granted today whose first substantive milestone is seven years away.

## What the FCC did not evaluate

The order acknowledges that commenters raised "generalized concerns" about orbital crowding and aggregate collision risk, but answers that neither part 25 nor part 100 of the Commission's rules assesses collision risk on an aggregate basis. Because the application meets the orbital debris mitigation requirements, the Bureau declines to add conditions.

On the environmental side it declines to require further review under the National Environmental Policy Act: launch emissions are outside the Commission's purview and the atmospheric effects of satellite re-entry remain "speculative." On that reasoning it denies the petition from DarkSky International, Environment America and Public Employees for Environmental Responsibility, which sought a programmatic environmental impact statement, and the one from Matthew M. Looney, which asked for a cumulative orbital-safety review.

Something similar happens with optical astronomy: the rules do not address its protection, and the Bureau settles for Starcloud's commitment to coordinate with the National Science Foundation and to reduce infrared impacts "to the extent technologically feasible." The order does add one notable condition: Starcloud must report any technical issue that keeps a satellite from holding its authorized orbit, following anomalies on its experimental satellite Starcloud-1.

## The precedent: Starmind and the queue

Starcloud's order leans explicitly on the SpaceX one, approved on November 25 with up to a million orbital modules and with petitions for reconsideration still pending. Both share the same architecture: optical links as the primary path, Ka-band as the fallback, waivers instead of new rules, and part 100 deadlines. The FCC says it continues to review more orbital data center proposals, so the question shifts from whether one company will build its constellation to how many licenses of this kind low Earth orbit can absorb.

## The metric to watch

The order creates a recurring data point that did not exist before: every January 1 and July 1, Starcloud must file a report with five elements:

- The number of conjunction events identified for its satellites, and how many led to action such as a maneuver or coordination with another operator.
- How many satellites were removed from operation or screened from further deployment.
- How many satellites re-entered the atmosphere.
- The total number launched and the orbital parameters of the satellites deployed.
- How many satellites communicated with earth stations on the authorized Ka-band frequencies.

Three more signals matter: whether the FCC resolves the standalone TT&C question; whether federal coordination in 18.8-19.3 GHz is completed before the first transmission; and whether the petitions against Starmind change the template. A permit for 88,000 satellites with one satellite enforceable in seven years should be measured by what gets built, not by what gets authorized.
