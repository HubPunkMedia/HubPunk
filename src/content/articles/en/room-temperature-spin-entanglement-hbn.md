---
title: 'Purdue entangles two spins at room temperature: a real milestone, a narrow result'
description: 'Purdue researchers published in Nature Materials the room-temperature entanglement of an electron spin and a carbon-13 nuclear spin in hexagonal boron nitride, with 38-microsecond coherence and Bell-state fidelity up to 0.89. The advance matters for sensing, not for a room-temperature quantum computer.'
pubDate: 2026-12-05T19:01:24Z
category: quantum
translationKey: hbn-spin-entanglement
image: /images/hbn-spin-entanglement.png
imageAlt: 'Illustration of a single electron spin and a carbon-13 nuclear spin entangled inside a few atomic layers of hexagonal boron nitride, with cyan and magenta threads of light linking two glowing nodes above a dark surface'
sources:
  - title: 'Nature Materials — Room-temperature quantum entanglement in a van der Waals material'
    url: 'https://www.nature.com/articles/s41563-026-02805-1'
  - title: 'Purdue University Newsroom — Room-temperature ‘spooky action’ may lead to more efficient quantum sensors'
    url: 'https://www.purdue.edu/newsroom/2026/Q4/room-temperature-spooky-action-may-lead-to-more-efficient-quantum-sensors'
draft: false
---

On December 4, Purdue University announced that a team led by Tongcang Li had entangled a single electron spin with a single carbon-13 nuclear spin inside hexagonal boron nitride, an atom-thin material, at room temperature. The work was published in Nature Materials. The headline writes itself: quantum entanglement, the phenomenon Einstein called "spooky action at a distance," normally demands dilution refrigerators and temperatures a hair above absolute zero. Here it happened on a lab bench. The result is real and technically interesting. It is also narrower than much of the coverage implies: two spins, one material, a coherence time of tens of microseconds, and an application in sensing rather than computing.

## What was actually demonstrated

The experiment begins with a defect in hexagonal boron nitride (hBN), a layered crystal in the van der Waals family. The team created spin defects by implanting carbon-13 ions with a custom-built implanter and annealing the sample at high temperature, then fabricated microwave waveguides at Purdue's Birck Nanotechnology Center and located individual defects with optical techniques. The useful qubit is the electron spin; the carbon-13 nucleus is a second spin strongly coupled to it. Laser, microwave and radio-frequency pulses controlled both, and the researchers reconstructed the two-qubit state through quantum state tomography.

The numbers behind the claim:

- A single electron spin coupled to a single carbon-13 nuclear spin in hBN.
- Electron-spin coherence extended from about 148 nanoseconds to 38 microseconds with dynamical decoupling, roughly two orders of magnitude.
- Maximally entangled Bell states with a fidelity of up to 0.89 in the preprint, verified by tomography.
- The nuclear spin used as a quantum memory to sense alternating magnetic fields through correlation spectroscopy.

## Why room temperature changes the equation

Most solid-state entanglement experiments live inside a dilution refrigerator, at millikelvin. The reason is decoherence: thermal noise and environmental fluctuations erase the quantum phase within nanoseconds. Keeping a system at 300 kelvin and still preserving coherence requires spins that couple only weakly to the rest of the world, plus active protection. That is what dynamical decoupling does: a sequence of pulses that repeatedly reverses the spin's evolution so that slow perturbations cancel each other out. According to the authors, 38 microseconds is the longest room-temperature coherence time measured for an electron spin in hBN.

The important nuance is that "room temperature" describes an engineering advantage, not superior performance. It removes the cryostat, simplifies the apparatus and brings the technology closer to a chip, but it does not automatically make the system better than a cryogenic qubit. A spin with 38 microseconds of coherence is still far shorter than what well-isolated cryogenic platforms reach, where the language is milliseconds. The honest comparison is not "ambient versus cold" in the abstract, but what each can deliver per unit of cost and complexity.

## From an entangled pair to a magnetic sensor

The application the authors emphasize is not a computer but a sensor. An electron spin is a minuscule magnetometer: it interacts with its environment and can be read out optically. Its problem is that it loses information quickly. A nuclear spin, by contrast, stores quantum information much longer, even if it is harder to control and read. The proposal splits the labor: the electron detects the weak magnetic signal, the information is transferred to the nucleus for storage and retrieved later. Entanglement turns the two spins into a single, correlated system rather than two independent magnets.

With the nucleus as memory, the team measured alternating magnetic signals for longer and with better frequency resolution through correlation spectroscopy. The practical promise is nanoscale magnetic imaging: because hBN can be just a few atomic layers thick, the qubit can sit extremely close to the sample under study. That is where the real interest lies, for materials science and metrology. It is worth separating two things the press release blends. The sensitivity gain described comes mostly from using the nuclear spin as memory and from correlation spectroscopy; entanglement adds a resource, but it is not by itself what makes the sensor more precise.

## The fine print behind the headline

> "Not only did we achieve room-temperature entanglement between an electron spin and a nuclear spin in an ultrathin van der Waals material, we also extended the electron-spin coherence time from about 148 nanoseconds to 38 microseconds, approximately two orders of magnitude, using dynamical decoupling," Li said.

The sentence is accurate, and it also invites careful reading. Several limits do not make the front page:

- This is a two-qubit system. There is no scalable register, no chain of logical gates, no error correction. An entangled pair is the smallest brick, not a building.
- The fidelity of 0.89, reported in the preprint, is respectable for an immature technology but far from the 0.99 that quantum-network and error-correction protocols typically require.
- "The longest coherence in hBN" is a claim scoped to one material and one technique; independent replication and comparable measurement protocols are still needed.
- Fabricating individual defects, finding them optically and placing them where they are wanted remains delicate, artisanal work. Scaling to ordered arrays of entangled emitters is an open problem.
- And a calendar reminder: the preprint appeared in September 2025. The December news is the peer-reviewed publication in Nature Materials, not a new experiment. The result had been circulating for more than a year.

None of this diminishes the work. It places it: a solid advance on an emerging platform, presented with an enthusiasm worth dialing down a notch.

## The metric to watch

The indicator that will decide whether this is a footnote or a path is not the headline but four numbers. First, the Bell-state fidelity, and whether it stays high across many devices rather than the best one. Second, coherence time as a function of temperature: if it stretches toward a millisecond without cryogenics, the ambient argument becomes serious. Third, real magnetic sensitivity, expressed in units such as nanoteslas per root hertz, and the frequency resolution measured in an independent experiment. Fourth, fabrication yield: how many addressable, entangled defects are obtained per sample, and with what reproducibility.

If those figures approach those of established platforms and fabrication becomes deterministic, hBN will stop being a laboratory curiosity. Until then, the correct reading is the one Nature Materials itself offers: a pair of entangled spins at room temperature, useful for sensing and for dreaming about quantum networks. It is not a shortcut to a desktop quantum computer, however much the headline suggests it.
