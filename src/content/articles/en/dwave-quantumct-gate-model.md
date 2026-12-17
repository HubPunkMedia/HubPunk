---
title: 'D-Wave sells its first gate-model quantum computer for $15 million: 17 qubits to start measuring errors'
description: 'D-Wave completes its first 17-qubit superconducting dual-rail gate-model system and sells it to QuantumCT for $15 million. The engineering milestone is real, but the number that matters is the logical error rate measured on this hardware, not the roadmap promise.'
pubDate: 2026-12-17T13:05:00Z
category: quantum
translationKey: dwave-quantumct-gate-model
image: /images/dwave-quantumct-gate-model.png
imageAlt: 'Illustration of a quantum chip with two cyan and magenta light paths converging into a glowing ring against a dark background'
sources:
  - title: 'D-Wave — QuantumCT Enters into $15M Purchase Agreement for a D-Wave Gate-Model Quantum Computer'
    url: 'https://www.dwavequantum.com/news/quantumct-enters-15m-purchase-agreement-d-wave-gate-model-quantum-computer'
  - title: 'Quantum Computing Report — QuantumCT Enters $15 Million Purchase Agreement for D-Wave Dual-Rail Gate-Model Quantum Computer'
    url: 'https://quantumcomputingreport.com/quantumct-enters-15-million-purchase-agreement-for-d-wave-dual-rail-gate-model-quantum-computer/'
draft: false
---

On December 16, 2026, D-Wave announced two facts worth keeping apart. Its first gate-model quantum computer —17 physical qubits, a superconducting dual-rail architecture— is now complete and operational. And QuantumCT, a Connecticut public-private partnership backed by the University of Connecticut, Yale and the state's economic development agency, will buy that system for $15 million. It is the first commercial customer for the gate-model line of a company known for quantum annealing. The announcement is an engineering milestone; it is not yet proof of quantum advantage.

## What was sold and what is just beginning

The release is precise about the system's status: D-Wave has calibrated its single- and two-qubit gates and has moved to "benchmarking error-detected and error-corrected operations." The reference tests are starting now; no logical error rates measured on the delivered machine have been published. The purchase is an agreement, not a finished deployment: D-Wave will install and maintain the system in New Haven and give QuantumCT access to its annealing technology for research, education and applications.

The financial detail matters. According to Quantum Computing Report, the $15 million will be recognized as revenue over time during the installation period, not all at once. The release also carries forward-looking statements warnings: schedules depend on factors the company does not control. An order from a publicly supported consortium is a commercial signal, not a system validated by an independent user.

## The mechanism: dual rails and erasure errors

The technical bet comes from the acquisition of Quantum Circuits in January 2026, a deal valued at $550 million according to industry reporting. Instead of conventional transmon qubits, the dual-rail architecture encodes information in two superconducting cavities with a shared photon. The dominant failure mode is the loss of that photon, and it happens at a known location: it becomes an erasure error the hardware can detect, rather than a silent error.

The practical difference is large. Correcting arbitrary errors requires many parity measurements and physical qubits per logical qubit; if the dominant error is flagged immediately, the decoder knows where to look and the code needs less redundancy. In August 2026, the team published in *Nature* the entangling gate behind this architecture: a controlled-phase gate between two dual-rail qubits using a tunable transmon coupler, about 500 nanoseconds, physical fidelity near 99.9% and an erasure rate of roughly 0.5% per gate. Bit-flip errors fell to the parts-per-million level and dephasing dominated the residual noise.

Those figures should be read carefully. They come from a two-qubit gate in a laboratory, not from the full performance of the 17-qubit system being sold. The lambda factor of 10 per increase in surface-code distance comes from simulations using those parameters, not from a measured logical qubit.

> "This is a defining moment for D-Wave. Less than a year after acquiring Quantum Circuits, Inc., we've brought our first gate-model quantum computer into operation and signed our first customer to buy a gate-model system," said Alan Baratz, chief executive.

## The roadmap and its numbers

The June 2026 roadmap sets five stages:

- DR17 (2026): 17 dual-rail physical qubits and logical error rates twice as low as physical ones.
- DR49 (2027): 49 physical qubits and an expected 20-fold reduction.
- DR181 (2028): 181 physical qubits and an expected 2,000-fold factor.
- 2030: 10 logical qubits for the first fault-tolerant algorithms.
- 2032: 100 logical qubits capable of more than a million operations.

The skeptical reading is simple: until 2030 there will be no logical qubits in the product, only more physical qubits and factors the company expects to achieve. DR17 is a testbed for debugging error detection, real-time control and error-aware programming software, not a machine that solves problems beyond classical reach. Comparing its 17 qubits with commercial processors without regard to qubit type, connectivity and error regime is misleading in both directions. Scaling is not automatic either: from 17 to 181 qubits, engineers must control crosstalk, fabrication uniformity, wiring inside the cryostat and heat dissipation.

## Connecticut, public money and promises

QuantumCT is not an ordinary private company: it is a collaboration vehicle for two universities and the state economic agency. D-Wave already had ties to the region: second-year funding for the SQFab qubit-materials project within the NORDTECH consortium and a $1.6 million National Science Foundation grant under the NQVL program, as a partner in Yale-led project ERASE. The state commissioner framed the purchase as practical access to advanced manufacturing, life sciences, insurance and aerospace.

The educational argument is sound: real hardware on campus lets researchers investigate, teach and build talent. The economic one calls for caution: $15 million for a 17-qubit system is a first-generation price for a capability with no demonstrated practical advantage, partly funded by a publicly supported ecosystem. If universities publish independent measurements and member companies find use cases, the investment will look different.

## What remains to be demonstrated

The announcement leaves three gaps. There are no public figures for error-detected or error-corrected operations on the delivered system. The *Nature* fidelity belongs to an earlier two-qubit experiment, not to a full correction cycle across 17 qubits. And the lambda of 10 is a simulation: the field has seen real surface codes fall short of projections when correlated errors or leakage appear.

It is also worth separating the commercial and technical calendars. The company needs revenue and customers to sustain a gate-model program alongside annealing; QuantumCT needs visible results. Both sides have incentives to present the milestone as more mature than it is. That does not invalidate the work — having an operational system less than a year after acquiring the technology is fast — but it is not the proof the headlines suggest.

## The metric to watch

The decisive indicator is not the price or the qubit count, but the logical error rate per cycle measured on DR17 and published with a reproducible method. Next come the measured lambda when moving from distance 3 to 5, correction cycles sustained without failure, the latency between erasure detection and correction, and uptime in real use by outside researchers. If in 2027 DR49 demonstrates in hardware the promised 20-fold factor and Connecticut users publish applications, the dual-rail model will become a credible alternative. If only press releases and spec sheets arrive, 17 qubits will remain a very well-funded demonstration.
