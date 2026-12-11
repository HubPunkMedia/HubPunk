---
title: 'Samsung takes AI RAN to a shipyard and a chemical plant: private 5G now moves robots'
description: 'On December 9, Samsung showed its NIS network deployed with KT and SK Telecom at HD Hyundai Samho and SK Incheon Petrochem. The robots work, but the announcement blends private 5G, edge computing and AI RAN without publishing independent metrics.'
pubDate: 2026-12-11T07:01:53Z
category: networks
translationKey: samsung-ai-ran-industrial
image: /images/samsung-ai-ran-industrial.png
imageAlt: 'Illustration of a quadruped robot welding in a dark shipyard, linked by cyan and magenta beams of light to a 5G tower and a glowing edge server'
sources:
  - title: 'Samsung Newsroom — Samsung Advances AI RAN in Korea on the Road to 6G'
    url: 'https://news.samsung.com/global/samsung-advances-ai-ran-in-korea-on-the-road-to-6g'
  - title: 'Computer Weekly — Samsung advances AI RAN on the road to 6G'
    url: 'https://www.computerweekly.com/news/366655629/Samsung-advances-AI-RAN-on-the-road-to-6G'
draft: false
---

On December 9, 2026, Samsung Electronics reported on the state of its AI RAN projects with KT and SK Telecom. The release is not about labs: it describes a shipyard and a petrochemical plant, private 5G networks and quadruped robots that weld or patrol while connected to an edge server. It is a real milestone in the push to bring computing onto the factory floor, but three things the industry deliberately conflates need to be kept apart: private 5G, edge computing and artificial intelligence inside the radio access network itself. Only the last one deserves, strictly speaking, the name AI RAN.

## What was deployed, where and with whom

Samsung, chosen as the sole global vendor for both of the country's Hyper AI Network projects, has installed its Network in a Server (NIS) and Massive MIMO radios at two industrial sites in South Korea. At HD Hyundai Samho's shipyard in Yeongam, the network connects quadruped welding robots that work in confined spaces such as a ship's double bottom. At the SK Incheon Petrochem facility, a quadruped robot patrols high-risk zones and streams high-definition video to detect fires or safety violations. The operators are KT and SK Telecom, respectively, under the Ministry of Science and ICT's (MSIT) Hyper AI Network program and its "AI Highway" agenda. The end-to-end integration between network and robots was completed in November; the technology is being shown publicly these days at 6G Vision Fest 2026 in Incheon, December 8–11.

## What NIS is, and what it is not

NIS is neither a new standard nor an exclusive piece of silicon. It is a software platform that packs core and radio access functions, plus AI RAN capabilities, into a single server and runs them at the edge. The promise is specific: processing locally cuts latency and keeps a robot's video or control traffic from crossing half the network. In the shipyard case, Samsung details that NIS, running on an AMD EPYC 8004 server CPU, provides 5G connectivity to an edge GPU that powers the robot and its control application. That is the mechanical key: the intelligence that senses, decides and welds runs on that GPU, not necessarily in algorithms optimizing the RAN.

## "AI in the network" versus "AI over the network"

The AI RAN label invites you to assume the network governs itself. What was deployed shows something more modest and, at the same time, more useful: that a private 5G network with edge computing can support a physical service with reasonable latency and reliability requirements. Whether the system is truly "AI RAN" depends on whether models adjust scheduling, beamforming or resource management in real time. Samsung says its programmable vRAN can combine general-purpose CPUs and GPUs according to workload, and cites its work with Intel and AMD. That is a sensible architecture if you do not want to buy accelerators that sit idle. But the release does not say which RAN functions the AI optimizes, by how much, or who measured it.

> "Bringing AI into real-world industries requires networks that can flexibly support a wide range of operational demands," says Angelo Jeongho Park, executive vice president at Samsung Electronics.

The sentence is correct, and it is also an elegant way of not giving a number. In an industrial deployment, the relevant question is not whether AI appears on the label, but how many milliseconds the full loop takes —camera, inference, command, actuator— and what happens when a packet is lost or a server goes down.

## The two sites, in detail

- **Shipyard.** The quadruped robots sense their surroundings in real time, move to the designated area and weld; if they detect an obstacle, they stop. KT plans to improve accuracy and extend trials to other robotic services in 2027.
- **Petrochemical plant.** The robot patrols, identifies anomalies and, when a mobile camera detects a fire, the system sends it to inspect blind spots. Video and AI findings reach a control center in real time.

These are plausible, well-chosen cases, because HD video demands uplink capacity and robot control demands low, stable latency. They are also two sites, not a fleet. A pilot with a handful of robots does not prove economic scalability or behavior under congestion, interference or thousands of devices.

## The 6G in the headline

The release frames everything as a step toward AI-native 6G, and the Incheon event is called 6G Vision Fest. That is where caution is due. 6G is not standardized; its specification will arrive in the second half of this decade and the first commercial rollouts even later. What works today is advanced 5G, with private 5G and edge computing. Selling the pilot as a prelude to 6G is legitimate as a roadmap, but it does not turn the deployment into a 6G proof. The reusable parts —servers, virtualization, orchestration, radios— will survive; the generational label will not.

Beyond the marketing, the move points to a solid trend: mobile networks are no longer just pipes for human traffic and are starting to carry machine control. That changes the engineering requirements. Uplink matters more than downlink; 95th-percentile latency matters more than peak speed; availability is measured per work shift, not per month. It also changes the economics: an operator can sell a private network plus a managed service, not just data. And it changes security: the same link that moves a robot also moves video that may reveal industrial processes.

## The metric to watch

The useful indicator is not the AI RAN label but a set of measurable numbers. End-to-end latency of the control loop, at the 95th percentile and in the worst case. Uplink capacity per cell with several robots and cameras at once. Packet loss and continuity during cell handovers. Edge-server availability and the contingency plan if it fails. Cost per site versus industrial Wi-Fi or private LTE. And, above all, whether in 2027 KT and SK Telecom expand the services with auditable results or the announcement remains a recurring demo.

Until independent figures for those tails exist, the honest reading is this: Samsung has shown that its private 5G with edge computing can move robots in two factories. That is valuable. Whether the network is intelligent, and whether that is 6G, remains to be verified.
