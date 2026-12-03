---
title: 'Wi-Fi 7: whole-home mesh stops being a luxury'
description: 'The first 802.11be routers with multi-link operation turn full-home coverage into a solved problem: 320 MHz channels, low latency and automatic band hopping.'
pubDate: 2026-12-03
category: networks
translationKey: wifi7-mesh
image: /images/wifi7-mesh.png
imageAlt: 'Illustration of a Wi-Fi 7 mesh: three neon nodes linked by cyan beams inside a night-time house, with a magenta backup beam'
sources:
  - title: 'Wi-Fi Alliance — Wi-Fi CERTIFIED 7'
    url: 'https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7'
  - title: 'IEEE 802.11be — Extremely High Throughput'
    url: 'https://standards.ieee.org/ieee/802.11be/10590/'
---

The Wi-Fi Alliance's Wi-Fi CERTIFIED 7 programme closed the launch cycle of 802.11be, and with it the feature that most changes home life: **multi-link operation (MLO)**. A device can keep simultaneous sessions on 2.4, 5 and 6 GHz and split or duplicate traffic across them without renegotiating the connection. That is not a spec-sheet detail: it is the difference between a video call that drops when you walk from kitchen to living room and one that never notices.

For years, home Wi-Fi has been sold as a race of numbers —more megabits, more antennas, more generations— that rarely translated into real experience. The problem was never peak speed next to the router, but the tail of the distribution: the bedroom at the end of the hall, the terrace, the basement. Wi-Fi 7 finally attacks that tail, and it does so by combining three pieces that previously existed only half-finished.

## What changes versus Wi-Fi 6E

- **320 MHz channels** in the 6 GHz band: twice the width of 6E, with aggregate theoretical rates above 40 Gbps. In practice the width matters less for the peak and more because there is more free space to dodge interference.
- **MLO**: if one band congests or drops, traffic keeps flowing on the other. The handover is imperceptible for video calls and cloud gaming because there is no renegotiation: the sessions were already open in parallel.
- **4K-QAM**: 20% more data per symbol than 1024-QAM. It is a conditional gain: it only appears with a clean signal close to the access point, so do not expect it to fix the far bedroom.

Read together, the picture is clear: 6E added a new motorway (6 GHz); 7 adds the intelligence to use several motorways at once and change lanes without braking.

## Mesh as a consumer product

Vendors have stopped selling "extenders" and sell mesh systems with dedicated backhaul. Combining MLO with a 6 GHz wireless link between nodes removes the old repeater trade-off: losing half your bandwidth by retransmitting on the same radio. A classic repeater listens and repeats on the same channel, so every hop halves capacity; a mesh with dedicated backhaul reserves a whole radio for node-to-node talk and leaves the rest for clients.

Add assisted roaming: nodes coordinate when a device should let go of one point and grab another, instead of letting the phone cling to a dying signal because "it still has one bar". The measurable result is not a marketing number but two: stable latency under load and no drops while walking around the house.

> The practical rule does not change: cable where you can, mesh where you cannot. Wi-Fi 7 narrows the gap between the two options; it does not erase it.

It is also worth killing a myth: more nodes is not better. An oversized mesh generates its own interference and unnecessary roaming. Two well-placed nodes, with wired backhaul if the house allows it, beat three nodes crammed into the same hallway.

## What to check before buying

The "Wi-Fi 7" label does not guarantee MLO on every band or 320 MHz in every market: 6 GHz regulation varies by country and by permitted power. Check the vendor datasheet and the Wi-Fi Alliance certification listing before paying the new-generation premium.

Three useful questions in the shop or on the product page: is MLO simultaneous (several radios at once) or switched (one radio hopping)? Is the backhaul between nodes dedicated or shared with clients? Are the wired ports 2.5 Gbps or still gigabit? A Wi-Fi 7 router with gigabit ports strangles by cable everything it promises over the air: your contracted 1 Gbps fibre does not even reach the main node.

## What the mesh does not fix

An excellent mesh does not turn a bad connection into a good one. Three household problems sit outside the standard's reach, and they are worth solving before spending on the new generation.

The first is bufferbloat: when the line saturates —a cloud upload, a console update— the router's queues spike the latency of everything else, gaming and video calls included. It is fought with active queue management (SQM, fq_codel) on the router, not with more antennas. Many mesh systems include it; enabling it and measuring latency under load is the cheapest improvement on this whole list.

The second is segmentation: dozens of IoT devices with abandoned firmware share a network with the work laptop. A guest network or a VLAN for the dumb appliances limits the damage when —not if— one gets compromised. WPA3 helps over the air, but it does not replace separating things that should not be talking to each other.

The third is maintenance: a mesh is a distributed computer with its own attack surface. Automatic firmware updates, an admin password different from the Wi-Fi one, and disabling remote management when unused are basic hygiene no new standard ships from the factory.

With those three solved, a Wi-Fi 7 mesh does what it promises. Without them, it just distributes a network with the same holes, faster.

## The installed base rules

None of this helps if clients do not keep up. MLO requires device support: phones and laptops from the last two generations include it, but the 2021 television and the 2019 console will speak Wi-Fi 5/6 forever. A Wi-Fi 7 mesh still improves their life —better roaming, better backhaul— but it does not gift them the new features.

That is why the buying advice is boring and correct: if your device fleet is old and your home small, a good Wi-Fi 6 remains the rational purchase. Wi-Fi 7 earns its premium in large homes, with many concurrent clients and devices already capable of using it. The generation is not a leap of faith: it is a tool for a specific problem, and it is worth having that problem before buying the solution.