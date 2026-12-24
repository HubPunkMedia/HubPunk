---
title: 'Vodafone trials passive antennas in Athens that reshape 4G and 5G coverage without a climb up the mast'
description: 'Vodafone reports a four-month pilot in Athens with three passive antennas able to rotate and reshape their beam using 5–10 cm internal dipoles. The carrier measured a 5% to 10% gain in average throughput in “some configurations”, but engineers sent the changes remotely and there is no independent measurement.'
pubDate: 2026-12-24T13:05:00Z
category: networks
translationKey: vodafone-athens-adaptive-antenna
image: /images/vodafone-athens-adaptive-antenna.png
imageAlt: 'Neon illustration on a dark background of a mobile antenna whose cyan and magenta coverage beams bend and shift over an avenue'
sources:
  - title: 'Vodafone — Vodafone trials antennas that can autonomously and instantly reshape mobile coverage'
    url: 'https://www.vodafone.com/news/newsroom/technology/vodafone-trials-antennas-athens'
  - title: 'Mobile Europe — Vodafone trials smart antenna technology to boost 4G and 5G coverage'
    url: 'https://www.mobileeurope.co.uk/vodafone-ai-antenna-technology/'
draft: false
---

Vodafone said on Monday, December 21, that it has completed a four-month trial in Athens with three antennas that can, from a distance, rotate their coverage and change the shape of their beam to concentrate 4G and 5G signals where people are. The carrier calls it an industry first using a new generation of passive antennas and puts the gain at 5% to 10% in average throughput in “some configurations” tested. The demo is interesting, but it helps to separate three things the release keeps close together: what moved physically, what an algorithm decided and what engineers decided.

## One avenue, three antennas and four months

The trial took place at a single site on Vasilissis Sofias Avenue, a three-kilometer road that runs past the Greek parliament, hotels and museums. The three antennas reshaped their coverage automatically “based on remote commands from Vodafone engineers”, who used anonymized, aggregated usage data. The stated goal is to adjust coverage across one or more masts “instantly and precisely” as demand shifts: a rush hour, a Christmas lights switch-on or a seasonal market.

The release's own comparison shows the problem being solved: today, physically moving an antenna requires planning permission, agreements with the site owner, road closures for heavy equipment and good weather so crews can work safely. That can take weeks or months. Remote adjustment does not remove the physical planning of a network, but it does turn what used to be a construction job into seconds or minutes.

## What moves inside the antenna

The novelty is on the inside. Unlike an active antenna in a massive MIMO system, which carries radio electronics and processes beams digitally, Vodafone is talking about passive antennas: the beam is reconfigured in the radiating element itself. In the Athens test, the company replaced the robotic arm from its earlier pilot with small connected “dipoles”, 5 to 10 centimeters each, housed inside the antenna. With them it can not only “rotate” the coverage area but also change its “shape”.

Remote electrical tilt has existed in mobile networks for years: an actuator adjusts the beam's electrical angle from an operations centre. What is being presented here goes a step further: changing the beam's geometry without moving the whole unit or deploying new active electronics on the mast. If it works at scale, the appeal is economic: existing passive antennas can be reused, often in low bands, where wide coverage matters more than raw capacity. Vodafone says so plainly: the trial operated on “low spectrum bands which are designed to cover wider areas”. It is therefore not a replacement for active 3.5 GHz antennas but another lever for coverage and load balancing. Nor can the “industry first” label be checked against the published data: it is the carrier's claim, not an independent lab result.

## “Physical AI”: what the machine did and what engineers did

Francisco “Paco” Martin Pignatelli, Vodafone's director of mobile access engineering, sums it up this way:

> “The positive test results of this new technology supports Vodafone's wider network transformation. We are creating a network that increasingly anticipates, adapts and brings intelligence and automation into our customers' everyday life whether they are in a busy street in Athens or at home in a remote village in the UK.”

The headline says “autonomously”, but the release's detail is more nuanced. In this trial, changes were ordered remotely from outside, and the AI orchestration software hosted in the core network “could automate the entire process in the future”. In other words: the antenna's capability was demonstrated; the closed AI loop is announced as the next step. Vodafone adds that it requires “human oversight of every network change, regardless of the level of automation”.

It is worth placing the test in its series. In July, Vodafone showed RoboRAN in Tirana, Albania: a mast with an AI “brain” and a robotic arm made by HUMAX Networks that rotated or tilted the antenna; moving it took 20 to 30 minutes, a pace designed to save energy. Athens is the next link: drop the moving arm and replace it with internal elements that alter the beam. “Physical AI” is a marketing label for that, not a new branch of physics.

## The 5–10% and what was not measured

The most quoted figure is a “5% to 10% increase in average throughput” at the site. Read the conditions: one tower, three antennas, low bands and “some configurations” tested. The release does not say how many configurations were evaluated, what the baseline was — a fixed antenna, a manual setting, another combination — or how it was measured. The figure comes from Vodafone itself and from aggregated customer data, not from an independent test.

Nor is there data on what usually decides whether a coverage optimization is good or bad: cell-edge throughput, failed connection attempts, dropped calls, latency, energy per bit, stability when several neighboring cells move their beams at once, or interference between them. The economics are missing too: retrofit cost, deployment time, commercial availability and whether it works the same in mid and high bands. A 5–10% average gain on a busy avenue is promising; an average is precisely what hides the worst-served users, who are the reason for optimizing in the first place.

## What to watch

- Third-party measurements across several sites: cell-edge speeds, drop rates and failed attempts, latency, not just the site average.
- Whether the system moves from remote engineer commands to a closed loop, how often it reconfigures and how many decisions the operator overrides.
- Cost per site and viability as a retrofit for existing passive antennas; what happens in mid and high bands and with energy per bit.
- Interference and coordination among neighboring cells when several change shape at once.
- Whether commercial deployment figures are published and whether other carriers replicate the test with different vendors.

The Athens trial shows that a passive antenna can change shape under remote control and that this can translate into a few percentage points of throughput. What it does not yet show is that the gain holds in a real network, with hundreds of cells deciding at once, at no extra cost or energy. The honest metric is not the December demo, but how many weeks after deployment a user at the cell edge still sees fewer drops and more speed at peak hour. Until that is measured beyond a single site, “physical AI” is a reasonable promise, not a verifiable result.
