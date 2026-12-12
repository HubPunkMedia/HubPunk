---
title: 'Lum@link lights up French Guiana''s first direct cable to Europe, bypassing the US'
description: 'The 2,100 km submarine branch ties Cayenne to EllaLink''s trunk off Fortaleza and cuts round-trip latency to Europe below 80 ms. Brussels is putting in €41.4 million, but inaugurating a cable is not the same as signing customers.'
pubDate: 2026-12-12T19:00:50Z
category: networks
translationKey: lumlink-guyane-cable
image: /images/lumlink-guyane-cable.png
imageAlt: 'Illustration of a cyan submarine cable leaving Cayenne, branching through magenta nodes and crossing the Atlantic to Europe against a dark background'
sources:
  - title: 'European Commission — French Guiana gets its first direct submarine cable connection to continental Europe'
    url: 'https://international-partnerships.ec.europa.eu/news-and-events/news/french-guiana-gets-its-first-direct-submarine-cable-connection-continental-europe-2026-12-10_en'
  - title: 'EllaLink — EllaLink and SPLANG inaugurate Lum@link'
    url: 'https://ella.link/press-releases/ellalink-and-splang-inaugurate-lumlink/'
draft: false
---

French Guiana took eleven months to move from a cable on the beach to a commercial service, and on December 10 it marked the step with an inauguration at the Cayenne landing station. Lum@link is a roughly 2,100-kilometre submarine branch that connects that station to EllaLink's trunk off Fortaleza, Brazil, and from there —over the cable linking Fortaleza and Sines since 2021— to Portugal and the rest of Europe. The result is the territory's first direct optical link to the continent: under 80 milliseconds round-trip and no intermediate regeneration, meaning the signal is not converted to electrical and re-emitted along the way. Until now, much of French Guiana's traffic left through the United States. What changes is the route, the latency and, above all, the jurisdiction.

## A route that avoids the United States

The number that matters is not the sovereignty headline but the geometry. French Guiana sits in northern South America, roughly 7,000 kilometres from Lisbon as the crow flies. The traditional path to Europe ran through US interconnection hubs: the packet went up to Miami, crossed the Atlantic and landed on the old continent. That detour adds distance, hops and, with them, latency and choke points. Lum@link flips the drawing: it runs down fibre to Fortaleza and then takes EllaLink's transatlantic trunk, which reaches Sines. For a user in Cayenne, the difference shows up in video calls, remote desktops, public services hosted in Europe and, especially, in operations at the Guiana Space Centre in Kourou, which depend on stable data exchanges with European headquarters.

## The mechanism: fibre, amplifiers and physics

A submarine cable is not a passive pipe: it is a chain of optical fibre with repeaters powered by an electrical conductor, and every splice, conversion and network hop adds microseconds and jitter. The 80 milliseconds round-trip are not a marketing promise: they sit close to the limit of physics. Light in fibre travels at about 200,000 km/s, two-thirds of its speed in a vacuum; covering the roughly 8,000 kilometres between Cayenne and Sines along the submarine path adds up to about 16,000 km round-trip, which at that speed works out to nearly 80 ms. Avoiding regeneration means fewer intermediate devices, less power draw and fewer failure points, not a cable faster than light. The innovation is topological: pick the short path and keep it within a single optical route.

## Who pays, who owns and who sells

This is not a classic public works project. SPLANG, French Guiana's local public company for digital development, owns the system and sells its capacity; EllaLink built it and operates it. The financing blends European and local money:

- €29.9 million from the CEF Digital programme, managed by HaDEA;
- €11.5 million from the European Regional Development Fund;
- investment from the Territorial Collectivity of Guiana and debt from the French Development Agency, with CNES support for space use.

All told, Brussels is putting in €41.4 million. The model is billed as open access: capacity is offered to operators, content providers, research networks and public services. The question is at what price and under what contracts, because open infrastructure is not the same as a competitive market. The cable is locally publicly owned, but operation and much of the technical know-how remain with a private operator headquartered in Dublin.

## Sovereignty in the fine print

The word sovereignty came up several times at the ceremony, and rightly so: for the first time, traffic does not depend on US intermediaries. But it helps to separate the layers. Sovereignty of route is not technological sovereignty. The cable was manufactured in Calais, laid by a specialised vessel and is operated by a private company; capacity is sold in an international market. What is more, Lum@link is not an independent end-to-end route: it is a branch that empties into EllaLink's trunk off Fortaleza. If that trunk is cut, Guiana loses its direct link just as Portugal would. Diversity improves, but it does not double.

The calendar is another reminder that inaugurating is not the same as being in service: the operator speaks of "days" until the commercial availability date, with customers still to be signed. The two branching units installed on the seabed —toward Maranhão and Pará— are ready for future branches, not active. The door to the Amazon and the planned Caribbean corridor toward Martinique, Suriname or Barbados are promises dated 2029-2030, not present capacity.

> "Lum@link embodies, above all, the ambition of a territory and the pride of French Guiana in having built its very own submarine cable. This direct and secure connection to Europe, without routing traffic through the United States, marks a major milestone in strengthening our digital sovereignty."

The words are Marie-Lucienne Rattier's, president and general manager of SPLANG, and they capture both the true part and the pending part: the territory owns the asset, but full sovereignty also requires the ability to operate, maintain and replace the infrastructure without relying on third parties.

## The metric to watch

The headline is measured in milliseconds; reality is measured in terabits and invoices. The first number to track is lit and sold capacity: how many operators sign, how many gigabits or terabits are activated, and at what price per 100G compared with the US route. The second is measured latency, not the brochure figure: data from RIPE Atlas and the providers themselves should confirm the 80 ms round-trip on a sustained basis, not only in the best case. The third is resilience: how many cuts the route can absorb and how long a repair takes in tropical Atlantic waters.

And the fourth, the most political: whether the Amazon branches and the Caribbean corridor get funded and built, or stay on the map. If a year from now there are customers, verifiable latency and construction under way in Maranhão, Lum@link will have been more than an inauguration. If not, it will be an expensive cable with a good press release.