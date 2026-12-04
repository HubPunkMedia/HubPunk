---
title: 'AI-RAN reaches a live network: Bell and Nokia complete a 5G call, but the gain is still unproven'
description: 'Bell and Nokia have completed a 5G call using AI-RAN on Bell''s commercial network in Toronto, with a real SIM and the operator''s core. The milestone proves integration, not that AI improves capacity or latency yet.'
pubDate: 2026-12-04T13:01:24Z
category: networks
translationKey: ai-ran-commercial-call
image: /images/ai-ran-commercial-call.png
imageAlt: 'Illustration of 5G towers over a night city: cyan and magenta beams linking antennas to a glowing core and a neural mesh on a dark background'
sources:
  - title: 'Bell — Bell and Nokia bring AI-powered network technology to Bell''s commercial 5G network'
    url: 'https://www.bce.ca/news-and-media/newsroom?article=bell-and-nokia-bring-ai-powered-network-technology-to-bells-commercial-5g-network'
  - title: 'Nokia — Nokia defines the next era of radio with the industry''s first AI-native RAN platform'
    url: 'https://www.nokia.com/newsroom/nokia-defines-the-next-era-of-radio-with-the-industrys-first-ai-native-ran-platform/'
---

On 2 December, Bell and Nokia announced they had completed a 5G call using AI-RAN technology on Bell's commercial network in Toronto. The call used a commercial Bell SIM and Nokia's AI-RAN software running on an NVIDIA Aerial RAN Computer (ARC) connected to the operator's commercial mobile core, and included a speed test as well as audio and video calls. It is an integration milestone on infrastructure in service, not a commercial deployment of AI-driven optimisation. The distinction matters: what has been demonstrated is that the stack works when connected to a real network, not that AI is already improving capacity or latency.

## What exactly was tested

The trial combined four pieces: Bell's network, Nokia's anyRAN software, Red Hat OpenShift as the common cloud-native platform and NVIDIA's ARC accelerator. A call was carried over that setup with a commercial SIM against Bell's core in Toronto. The release makes no performance claims; it describes "a foundation" for exploring how AI could improve efficiency and the customer experience. The next phase, according to Bell, will test AI-for-RAN algorithms and AI workloads alongside radio functions.

That distinction matters. The industry usually separates **AI-for-RAN**, where AI governs radio decisions such as resource scheduling, beamforming, channel estimation or energy saving, from **AI-on-RAN**, where the same infrastructure runs AI models for other purposes. The announcement does not claim the call was optimised by AI; in fact, it places those tests in the next step. What has been verified is that radio functions and an accelerated computing environment can coexist on a commercial network.

## Why spectral efficiency is the battleground

Spectrum is a scarce and expensive resource, and a cell's capacity depends on how many bits per hertz per sector it can carry at a given quality. For years, each generation improved that figure with more antennas, denser modulation and wider channels. The margin is now narrower while traffic keeps growing, so every percentage point of spectral efficiency translates into money.

Nokia put numbers on the table in July when it launched its commercial AI-RAN platform. It said the platform had already delivered more than 20% spectral efficiency gains through AI-assisted radio innovations, that it expects to reach 50% in 2027 and exceed 100% in 2028. It also said pilot deployments would begin late this year and commercial availability would follow in 2027, through three adoption paths:

- a GPU-powered plug-in card for existing AirScale installations;
- a standalone AI-RAN node, also GPU-powered;
- standard cloud-native servers for operators that prefer that route.

The timeline fits Bell's announcement: a pilot on a commercial network in late 2026. But the efficiency figures come from the vendor and are not accompanied by a public methodology, test conditions or independent audit. They are a roadmap, not a replicated result.

## Where the technical difficulty lies

Real-time radio is a hostile environment for general-purpose computing. The 5G physical layer works on very short time intervals, and functions such as hybrid automatic repeat request (HARQ) demand responses within strict deadlines. A server that also runs AI inference must guarantee that this workload does not introduce variability into the scheduler or delay frame processing.

That is why the architecture matters more than the headline. Sharing OpenShift and an accelerator between radio functions and AI models requires isolation, priorities, resource partitioning and reservation mechanisms. If a model consumes memory or bandwidth unpredictably, the cell can degrade exactly when traffic is heaviest. Power is another constraint: a GPU adds watts to a network that already spends a significant share of its energy bill on radio, so an efficiency gain only counts if cost per bit actually falls.

None of this is impossible, and that is the interesting part of the announcement: it shows that pieces from different suppliers can coexist while connected to a commercial core. But a voice and video call plus a speed test is a forgiving scenario. It does not subject the system to hundreds of simultaneous users, mobility across cells, frequent handovers or traffic peaks.

## What the announcement does not show

The release publishes no 95th-percentile latency, aggregate throughput, measured spectral efficiency, energy per bit or number of users and cells involved. Nor does it say how much of the call actually depended on decisions made by AI. Such omissions are normal in a press release, but they are enough reason not to extrapolate the result into a network-wide improvement.

> "AI-RAN has the potential to improve spectral efficiency and help operators unlock more value from their spectrum," said Emma Falck, president of mobile infrastructure at Nokia.

The key word is "potential". A vendor and an operator completing a call is not the same as demonstrating that the system beats a conventional RAN under load. Nor does it settle questions of multi-vendor interoperability, 3GPP standardisation or the security of models that become part of critical infrastructure. On top of that, the software subscription model Nokia attaches to the platform may make upgrades easier, but it also ties the network's evolution to one supplier.

## The metric to watch

The decisive indicator will not be the first-call announcement but an audited figure for bits per second per hertz per sector, measured at busy hour and compared with an equivalent cell without AI. Alongside it, the sector needs 95th-percentile latency and jitter, energy per bit, and proof that a co-hosted AI workload does not degrade radio key performance indicators.

It will also need to show whether the gains hold under real traffic, across several bands and with devices from different vendors, and whether coordination between suppliers works outside the lab. Until then, the honest reading is that Bell and Nokia have taken AI-RAN from the demonstrator to a commercial network in order to start measuring. That is a necessary step, but the question remains the same: which number improves, by how much, and who verifies it?
