---
title: 'FAA answers the aviation meltdown with more oversight: one misconfigured router and a network without visibility'
description: 'On December 18 the Transportation Department announced “significant oversight changes” after the November 13 nationwide ground stop, which led to more than 18,000 canceled flights. The cause was not a cyberattack: it was a router installed over a faulty fiber line, a broadcast setting replicated across the fleet and insufficient monitoring.'
pubDate: 2026-12-19T19:01:09Z
category: networks
translationKey: faa-ground-stop-network-oversight
image: /images/faa-ground-stop-network-oversight.png
imageAlt: 'Illustration of an air traffic control tower glowing cyan and magenta over a map of the United States on a dark background, with network nodes and a central router shining'
sources:
  - title: 'CNBC — U.S. making ‘significant oversight changes’ after aviation telecom outage'
    url: 'https://www.cnbc.com/2026/12/18/us-making-significant-oversight-changes-after-aviation-telecom-outage.html'
  - title: 'FAA — Nationwide Ground Stop: Questions and Answers'
    url: 'https://www.faa.gov/newsroom/nationwide-ground-stop-questions-and-answers'
draft: false
---

At 3:30 p.m. ET on November 13, the US Federal Aviation Administration (FAA) halted commercial departures across the country. The system was stable again at 8:15 p.m., nearly five hours later, but the damage was done: more than 18,000 flights canceled and about 1.5 million passengers disrupted, according to figures tracked by the Transportation Department. A month later, on December 18, Transportation Secretary Sean Duffy acknowledged that the government is making “significant oversight changes” and that he will ask the inspector general to investigate contractor L3Harris and the FAA’s own supervision of it. The official explanation rules out a cyberattack. The problem was far more mundane: a misinstalled router, a dangerous setting replicated across dozens of devices and a network without enough visibility to spot the failure in minutes rather than hours.

## What happened, and what changed on December 18

Duffy summed up the management failure with a telling line: “The problem we had was it was four hours, and we weren’t identifying where the issue was coming from.” According to the department, the router was misconfigured and network monitoring was insufficient; L3Harris, he added, had “wholly insufficient equipment” to monitor the network. The FAA says it is bringing online better monitoring tools while it migrates its aging infrastructure. The issue has budget ramifications: senators have proposed adding $12.5 billion to the $12.5 billion Congress approved last year to modernize air traffic control.

The dispute is not only technical. The FAA and L3Harris have traded accusations over the incident logs: Duffy said earlier in December that the contractor was refusing to hand over the network logs, while L3Harris maintains it gave the FAA full access to all of them since November 14. The request for an inspector general investigation turns the episode into an audit of the contract and of oversight, not just an incident report.

## The mechanism: FTI, copper, fiber and a translator router

The network that failed is the FAA Telecommunications Infrastructure (FTI), the mesh of circuits that carries radio and radar feeds between remote sites and control centers. L3Harris has managed it for more than two decades and is replacing copper and time-division multiplexing (TDM) systems with fiber. In that process, Juniper routers—owned by HPE—act as translators between old and new equipment. To talk to both worlds, the router can send traffic point-to-point or in broadcast mode. According to the FAA, broadcast was enabled on the failed device and on more than 60 other routers.

The critical detail is that the setting came in L3Harris’s standard build. It was not a random component failure: it was a latent capability across the fleet that only surfaces when something exposes it. At El Dorado, Arkansas, on November 13, the technician encountered a faulty primary fiber line that prevented the router from configuring. Instead of stopping the work, he forced it through. The device came up in broadcast mode, fell onto the backup copper link and began flooding the network. According to the FAA, traffic hit about 1,000 connection attempts every four to five seconds. A second router, installed weeks earlier at a radar site in Amarillo, Texas, started flooding the network with it.

## From a traffic flood to a nationwide halt

The consequence was systemic: 17 of the FAA’s 22 air route traffic control centers and several terminal radar approach controls became unstable. The FAA insists it did not completely lose radio and radar communications and that safety was not compromised; roughly 3,500 aircraft in flight landed safely. But unstable data forced the safety protocol: a nationwide ground stop. To stabilize the network, L3Harris manually blocked the two sites, El Dorado and Amarillo, and the FAA disabled the broadcast function on the originating routers and on more than 60 additional devices, while pausing new Juniper installations.

There lies the weak point of the architecture: two remote sites managed to drag down almost the entire en route network. Containment came through manual blocking, not automatic isolation or an early warning. The FAA blames a legacy TDM system and rejects claims that modernized towers or the SMART platform caused it. It also rules out a cyberattack. That distinction matters little to passengers but a great deal to network design: one configuration error and one bad link were enough to trigger the largest US airspace closure since September 11, 2001.

## A round of blame

L3Harris has argued that the problem was an incompatibility between two types of routers, made worse by the copper-to-fiber migration, and that it asked the router manufacturer for a software change. The FAA, by contrast, describes a “bad installation” on a faulty fiber line. HPE says the router worked “as it was configured by the installer.” Each account moves responsibility to another box in the contract, which is why an independent audit matters: configuration records, fiber tests and change approvals sit with the contractor and the agency.

> “The problem we had was it was four hours, and we weren’t identifying where the issue was coming from,” Duffy admitted on December 18.

## The metric to watch

Beyond the headlines about the inspector general, the useful indicator will be whether the FAA and L3Harris publish verifiable operational-visibility numbers: mean time to detect a traffic anomaly, the share of routers with broadcast disabled and audited, and the time needed to automatically isolate a remote site. It also matters whether the new monitoring tools are deployed before or after the fiber migration finishes, and whether changes to maintenance windows and pre-installation validation end up in inspectable procedures. Until that data exists, “significant oversight changes” is a promise. The test will be whether the next misconfigured router is caught in minutes rather than four hours.
