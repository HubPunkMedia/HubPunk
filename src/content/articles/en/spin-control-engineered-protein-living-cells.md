---
title: 'Quantum spin control inside a protein made by living human cells at room temperature'
description: 'An RMIT-led team reports in a preprint coherent control of electron spins in an engineered fluorescent protein, MagLOV2, expressed in human cells at room temperature. The method, called spin-to-chemical amplification, turns fleeting quantum dynamics into measurable fluorescence; the authors themselves note coherence times of only 10 to 100 nanoseconds and measurements still limited to the protein itself.'
pubDate: 2026-12-19T13:05:00Z
category: quantum
translationKey: protein-spin-control-cells
image: /images/protein-spin-control-cells.png
imageAlt: 'Illustration of a dark human cell containing a fluorescent protein whose electron spin glows cyan and emits a magenta signal against a deep blue-black background'
sources:
  - title: 'arXiv — Coherent spin control of an engineered fluorescent protein at room temperature'
    url: 'https://arxiv.org/abs/2612.25583'
  - title: 'The Quantum Insider — Scientists Demonstrate Quantum Spin Control Inside Living Human Cells at Room Temperature'
    url: 'https://thequantuminsider.com/2026/12/18/scientists-demonstrate-quantum-spin-control-inside-living-human-cells-at-room-temperature/'
draft: false
---

An international team led by RMIT University in Australia claims to have done something that had resisted until now: steering the spin of an electron with radiofrequency pulses inside a protein produced by living human cells, at room temperature. The work appeared as a preprint on arXiv (2612.25583), submitted on December 15, and was covered by The Quantum Insider on the 18th. It is not a quantum computer or a cure; it is a laboratory step toward magnetic sensors that cells themselves might manufacture.

## What was actually done

The system is an engineered fluorescent protein called **MagLOV2**. It carries a light-sensitive molecule, flavin mononucleotide (FMN). Shine blue light on it and the protein glows green. Now and then the cofactor also accepts an electron from a nearby amino acid — the authors point to a specific tyrosine, Y483 — and that transfer creates a **radical pair**: two molecular groups, each with an unpaired electron. The spins of those electrons shape what happens next chemically and therefore whether the protein soon fluoresces again or stays temporarily dark.

The researchers applied synchronized radiofrequency pulses to manipulate those spins and saw **Rabi oscillations**, the hallmark pattern of a quantum system driven coherently between two states. They observed it first in purified MagLOV2 samples and then in human cells genetically modified to express the protein. The oscillations changed with the applied field strength, a sign of deliberate control.

The team also used Ramsey interferometry, the same family of pulse sequences found inside atomic clocks, to probe the interaction between the two electrons of the radical pair. In the purified protein, two resonance frequencies appeared separated by about 30 megahertz; across four individual human cells the split was about 31 megahertz. The authors attribute it to **exchange coupling** and read it as a magnetic fingerprint of the protein's internal structure.

## The trick: turning quantum behavior into chemistry

The underlying obstacle is timescale. Spin dynamics last nanoseconds, while the fluorescence from a single protein is far too weak to read in one shot. To get around that, the team introduces a technique dubbed **quantum spin-to-chemical amplification (QSCA)**.

The idea is to map the quantum state of the spins onto the population of a long-lived chemical intermediate. Some reaction paths return the protein to its fluorescent state; others leave it dark for seconds. Radiofrequency pulses tilt the spins toward one path or the other, and the resulting brightness serves as a readout. Repeating the cycle millions of times builds up a measurable fluorescence contrast.

It is worth stressing what that means: the experiment **does not read a single spin in real time**. It encodes the spin's quantum history into chemistry and averages over many cycles — far from the instant snapshot implied by the phrase "quantum control in living cells."

## What was measured, and what was not

Here is the detail that separates the real result from the front-page framing. With coherent spectroscopy, the researchers detected spin-spin interactions **inside the protein itself**, between the two electrons of the radical pair and their immediate molecular neighborhood. They did not detect neighboring molecules or measure external magnetic fields inside the cell.

That is the long-term goal: placing a quantum sensor close enough to a molecule to characterize it. The authors estimate that fusing MagLOV2 to another protein in a favorable orientation could bring its spin within about two nanometers of an unpaired electron on the partner, where the magnetic interaction might become detectable. For now that is a design estimate, not a measurement.

The study builds on a recent precedent: earlier this year, Nature published the detection of magnetic resonance in the fluorescent protein MagLOV inside living bacterial cells. The new work adds coherent control, the missing piece for deliberate manipulation.

## The fine print: nanoseconds

The awkward limit is coherence. In purified protein, the team measured a characteristic dephasing time of about **10 nanoseconds**. Using dynamical decoupling — pulse sequences that cancel part of the slow noise — they extended it to roughly **100 nanoseconds**.

For comparison: diamond sensors based on nitrogen-vacancy centers, already used in biology, manage microsecond-scale coherence or better at room temperature. A hundred nanoseconds is enough to manipulate a spin and obtain a fingerprint of its immediate surroundings, but it severely limits spectral resolution. The authors note that reaching the microsecond range would be needed to detect signals from a few atomic nuclei. And a living cell is a hostile environment by design: water, oxygen, ions and nonstop chemistry.

> This is coherent control demonstrated in proteins and cells, not a sensor able to measure outside molecules: that remains the next milestone, not the published finding.

Another caveat: the collaboration includes the University of Wollongong, the University of Melbourne, Australia's QUBIC center and Oxford, with Christopher T.-K. Lew and Erin S. Grant as co-first authors and Jean-Philippe Tetienne as corresponding researcher. But it is a **preprint without peer review**, with measurements in four cells and a single protein type; independent replication is needed before extrapolating.

## Why it matters, without the hype

The underlying promise is appealing: if cells express the sensor on their own and genetic engineering directs it to a specific protein, you avoid physically placing a diamond tip next to the molecule. That could enable studies of protein shape changes or radicals in biological reactions at a spatial resolution optical microscopy cannot reach.

But two discussions should be kept apart. One is **quantum sensing**, where the work is a legitimate, bounded advance. The other is speculative **quantum biology**, about whether coherence plays a functional role in cellular processes such as bird magnetoreception. Manipulating spins in proteins provides a tool to test those hypotheses, not proof that they hold.

## The metric to watch

If this line matures, the decisive number will not be the headline about "cells with quantum spins" but the **coherence time at physiological temperature**, and whether it can be pushed reproducibly toward microseconds. In parallel, watch whether the assay moves on to measuring molecules other than the protein itself and whether it survives peer review. Until then, it is a solid quantum-mechanics experiment in a living medium, not a biological sensor ready for use.
