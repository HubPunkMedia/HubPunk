---
title: 'Finland switches on a 150-qubit quantum computer: the milestone is real, the number is not the whole story'
description: 'VTT and IQM have commissioned Europe’s largest superconducting quantum computer in Espoo, the first step in a €70 million public program aiming for 300 qubits in 2027. What is known, what is missing, and which figures separate a testbed from a useful machine.'
pubDate: 2026-12-07T19:02:43Z
category: quantum
translationKey: vtt-iqm-150-qubit
image: /images/vtt-iqm-150-qubit.png
imageAlt: 'Illustration of a superconducting quantum computer inside its dilution refrigerator, with cyan and magenta rings and a glowing qubit chip against a dark background'
sources:
  - title: 'Quantum Computing Report — VTT and IQM Commission 150-Qubit Superconducting Quantum Computer in Espoo'
    url: 'https://quantumcomputingreport.com/vtt-and-iqm-commission-150-qubit-superconducting-quantum-computer-in-espoo/'
  - title: 'VTT — VTT and IQM’s quantum journey shows Europe how world-class research can drive growth'
    url: 'https://www.vttresearch.com/en/news-and-ideas/vtt-and-iqms-quantum-journey-shows-europe-how-world-class-research-can-drive-growth'
draft: false
---

Finland’s VTT research center and the company IQM have commissioned a 150-qubit superconducting quantum computer in Espoo. The machine, presented on December 3 and picked up by specialist press the next day, is the first of two systems that will total 300 qubits in 2027 and part of a program backed by €70 million in public money, about $75.8 million. The announcements call it “Europe’s largest superconducting quantum computer.” That is true under three conditions, but the number says almost nothing about what the machine can compute. The real news is the full chain of manufacturing, installation, calibration and access that Finland has built to get here.

## What was actually switched on

The system sits at Micronova, the micro- and nanotechnology center VTT shares with Aalto University in the Helsinki metropolitan area. The processor is a 150-qubit superconducting IQM Radiance. It is not an isolated prototype: since 2020, VTT and IQM have delivered 5-, 20- and 50-qubit machines built in the same cleanroom. The 53-qubit VTT Q50 uses flux-tunable qubits and couplers and is connected to the LUMI supercomputer to test hybrid algorithms.

“Switched on” also deserves precision. Commissioning a system means it is installed, cooled and calibrated enough to operate; it does not mean any researcher can use it tomorrow at full performance, or that its specifications have been published. Neither of the two announcements gives the two-qubit gate fidelity, coherence times, readout fidelity, exact connectivity or calibration time. Those are the figures that separate a commercial number from a measurable capability.

## Public procurement as a method

The program did not begin with an off-the-shelf purchase. In 2020, VTT and IQM launched a five-year project to build 5-, 20- and 50-qubit machines in stages. In June 2024, VTT opened a tender to jump to 300 qubits, and in May 2025 it awarded the contract to IQM. The €70 million from the Finnish government covers both machines.

That innovative procurement model is the least visible and most interesting part. Instead of waiting for a finished product, the state pays to develop capacity and becomes the first customer. The trade-off is that milestones must be defined carefully: public money is buying a technology route, not a standard machine. Micronova and the future Kvanttinova center — €500 million, with wafers moving from 200 to 300 millimeters by 2029 — explain the bet on shared infrastructure.

> “Conventional public procurement buys things that already exist. But in a field like quantum computing, always buying what is available means looking backwards,” said Erja Turunen, VTT’s executive vice president for digital technologies.

## “Europe’s largest”: what it measures, and what it does not

The claim holds under three filters: largest by qubit count, among superconducting machines, in Europe. Outside those bounds, the comparison falls apart. IBM and Google have announced processors with hundreds of qubits, and trapped-ion or neutral-atom architectures compete with smaller counts but different fidelities. A qubit is not a homogeneous unit: two machines with the same number can differ in error rate, coherence, gate speed and connectivity.

The most common mistake is to confuse physical qubits with logical ones. Physical qubits are the real, fragile, noisy components; logical qubits come from grouping several physical ones through error correction so that an operation becomes reliable. Each logical qubit requires many physical ones, often hundreds or thousands depending on the error rate and the code. With 150 physical qubits, researchers can test small codes, but they cannot build a fault-tolerant computer. That is the declared role: a testbed for error correction and materials simulation, not a promise of quantum advantage.

## A lab for errors and materials

Superconducting architecture imposes extreme conditions. The qubits live in a dilution refrigerator at millikelvin temperatures, are controlled with microwave pulses and read with resonators. Every operation accumulates error; correcting it requires measuring syndromes, deciding in real time and applying fixes before the information degrades. That is why integration with LUMI matters as much as qubit count: error correction and materials simulation are hybrid tasks.

VTT has already used its 50-qubit machine to simulate the ammonia molecule. The jump to 150 allows somewhat larger systems and, above all, more room to test correction codes. But resist the temptation to translate triple the qubits into triple the usefulness: more qubits mean more control channels, more crosstalk and more calibration, and fidelity must hold as the system grows.

## Access and the fine print

The project includes a cloud access portal so Finnish companies and research centers can buy computing time. VTT already offers that service for its 50-qubit machine through VTT QX. However, the announcements do not publish prices, queues, service-level agreements or allocation criteria. Nor do they detail how many external users have completed experiments, or with what results. A testbed proves its value only when someone outside uses it and publishes what they got.

The second piece of fine print is financial. The €70 million is public investment, not IQM revenue, and the second system does not yet exist. The 2027 date is a target, not a fact.

## The metric to watch

The useful indicator will not be the 150-qubit headline but a short list of verifiable numbers:

- The two-qubit gate fidelity and error rate, measured independently and published alongside coherence times.
- The number of logical qubits and the logical error rate per cycle, not just the physical count.
- Experiments by external users, with reproducible, peer-reviewed results, and actual utilization.
- Delivery of the second processor in 2027, and whether its specifications improve or merely add qubits.

If those figures appear, Finland will have built something more valuable than a big machine: an infrastructure able to measure, compare and fail in public. If they do not, the announcement will remain an engineering milestone with a number that is easy to repeat and hard to use. Quantum computing does not advance by the qubits that are switched on, but by the errors that are learned and corrected.
