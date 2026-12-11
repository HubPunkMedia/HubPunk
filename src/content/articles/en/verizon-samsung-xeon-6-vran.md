---
title: 'Verizon turns up single-server vRAN on Intel Xeon 6: what changes, and what remains to be proven'
description: 'Verizon has put Samsung virtual radio access network sites into commercial service on Intel Xeon 6 (Granite Rapids-D) processors. The pitch is to fit an entire cell''s radio workload onto one server, with 2.5x more capacity and up to 1.75x better performance per watt. The rollout is real, but small and backed by vendor numbers.'
pubDate: 2026-12-11T19:00:00Z
category: networks
translationKey: verizon-samsung-xeon6-vran
image: /images/verizon-samsung-xeon6-vran.png
imageAlt: 'Illustration of a cyan cell tower on a dark background with a magenta server emitting data beams toward Massive MIMO antennas, symbolizing radio virtualized onto a single machine'
sources:
  - title: 'Light Reading — Verizon debuts Intel''s Granite Rapids for 5G with Samsung'
    url: 'https://www.lightreading.com/semiconductors/verizon-debuts-intel-s-granite-rapids-for-5g-with-samsung'
  - title: 'Fierce Network — Verizon and Samsung light up next-generation vRAN'
    url: 'https://www.fierce-network.com/wireless/verizon-and-samsung-light-next-generation-vran'
draft: false
---

Verizon has begun running Samsung virtual radio access network (vRAN) sites on Intel Xeon 6 processors, the family the company calls Granite Rapids-D, in its live commercial mobile network. The announcement, dated December 10, puts the US carrier ahead of its domestic rivals in adopting the platform, as reported by Light Reading and Fierce Network. But the number that matters is not a coverage record or a tower count: it is that, for the first time in this network, an entire cell's radio workload fits on a single server. The headline is large; the fine print is too.

## What exactly went live

Verizon confirms it has deployed Granite Rapids-D at macro sites and at centralized RAN (C-RAN) hubs that aggregate several Massive MIMO radios and high-capacity scenarios. The carrier describes the rollout as an early stage with plans to expand quickly, but it has not said how many sites are in commercial service. Without numbers, the scale of the announcement cannot be checked.

The technology stack is specific. Samsung supplies the vRAN software; Intel, the processor; HPE ProLiant Gen 12 provides the servers; and Wind River supplies the cloud layer. vRAN, in essence, runs baseband functions in software on general-purpose servers instead of dedicated ASIC hardware. Samsung already covers almost half of Verizon's wireless network; most of the rest is Ericsson purpose-built RAN. In other words, full virtualization of the network is still only halfway there.

## From two servers to one: the mechanism

The shift being announced is not cosmetic. The previous generation, Sapphire Rapids, required two servers at each site to cover all the spectrum and radio workloads. That two-server setup is one reason many operators have stayed away from vRAN: more equipment, more power draw and more operating cost.

Samsung says Granite Rapids-D supports FDD and Massive MIMO TDD cells on a single server, specifically across nine radios. Hence its two headline figures: 2.5x more cell capacity and roughly 1.75x better performance per watt. If it holds, the saving comes not only from hardware no longer bought but from the headroom left on that server for other tasks: a virtual cell site router, for instance, or lightweight AI inference without adding machines.

Treat those figures with the usual caution: they come from the vendor and from tests, not from an independent lab that measured the live network under real load. A 2.5x capacity gain and a 1.75x per-watt gain are plausible, but they describe the chip, not the whole site with its cooling and background power draw.

## A small, selective start

Verizon has said it will use the new processors for new builds and, in the near term, does not intend to replace the Sapphire Rapids already installed at its Samsung sites. That fits a surgical use: densifying where more capacity is needed rather than refreshing the network end to end.

The scale helps frame the starting point. The carrier said in June it had roughly 60,000 vRAN sites in service, up from 22,900 in early 2025, when 40% of its network ran on the platform. The new hardware adds to that base but is, for now, a thin layer. Verizon is also validating Granite Rapids-D support with Ericsson; until that work matures, half its network remains tied to another vendor and another timetable.

## Three paths and an open argument

Verizon's move is, above all, a bet on one of three routes now competing for the future of the RAN:

- **General-purpose CPU**: Verizon and, more cautiously, AT&T, which already has Sapphire Rapids running at 21 sites with Ericsson.
- **GPU**: T-Mobile, which made its first AI-RAN call with Nokia and Nvidia in October.
- **Purpose-built RAN**: the closed hardware that still dominates deployed networks.

Each route defends its own economics. Nvidia pushes the GPU as a platform for everything; Samsung, by contrast, calls the CPU the everyday car and the GPU the sports car you take out when you need horsepower. For Verizon, the CPU has a tangible advantage: one server lowers total cost of ownership and simplifies operations. As the analyst Gabriel Brown of Omdia puts it:

> "If you can do it all on one server, it's operationally simpler and should be ultimately cheaper."

## 6G as a promise, and the energy bill

The carrier presents Granite Rapids as the foundation to grow into 6G. Its chief technology officer, Yago Tenorio, said there will be enough horsepower to fuel the first years of that generation. That is a reasonable bet on the future, but not a guarantee: 6G standards are not final and the workloads they will demand remain an open question.

The real battleground is energy. The RAN is one of the heaviest operating costs any carrier carries, and every watt counts. The 1.75x per-watt promise is attractive, but it is measured at the chip level; translating it to the site's electricity bill means adding cooling, power supplies and the idle draw of the infrastructure. That is where vendor figures tend to blur.

## The metric to watch

The decisive number will not be the press release but energy per bit. Three figures will show whether this is a structural change or a well-packaged announcement. First, watts per gigabit per second measured at the site itself across the daily traffic curve, not on a test bench. Second, the real sustained capacity when a cell serves traffic from thousands of users rather than a synthetic test. And third, how many commercial sites surface in the coming quarters and whether Ericsson validates its software on time.

If one server halves the equipment footprint and lowers energy per bit, vRAN will have taken a genuine step. If the vendor numbers do not survive field load, we will have seen another lab demonstration with plenty of light and little bill. A network is ultimately measured by the energy it consumes and what it costs to run, not by the power its chip promises.
