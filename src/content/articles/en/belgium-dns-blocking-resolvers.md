---
title: 'Brussels orders site blocking inside DNS itself: Cloudflare and Cisco pull out of Belgium, Google stays and filters'
description: 'A Brussels court has ordered Cloudflare, Cisco and Google to block pirate domains in their public DNS resolvers, with fines of €100,000 a day. Cloudflare stops answering Belgian IP addresses on January 9 and Cisco shut down OpenDNS on December 17; Google keeps 8.8.8.8 running and filters while it appeals, exposing the gap between leaving and complying.'
pubDate: 2026-12-20T07:05:00Z
category: networks
translationKey: belgium-dns-blocking-resolvers
image: /images/belgium-dns-blocking-resolvers.png
imageAlt: 'Illustration of a DNS resolver as a central cyan and magenta node on a dark background, ringed by glowing domains; a barrier cuts off queries from two resolvers while a third filters names behind a shield'
sources:
  - title: 'Cloudflare Blog — Cloudflare’s forced withdrawal of 1.1.1.1 from Belgium'
    url: 'https://blog.cloudflare.com/1111-withdrawal-from-belgium/'
  - title: 'TorrentFreak — Google Appeals Belgian Pirate DNS Blocking Order, Keeps 8.8.8.8 Online'
    url: 'https://torrentfreak.com/google-appeals-belgian-pirate-dns-blocking-order-keeps-8-8-8-8-online/'
draft: false
---

A Belgian court order has placed a DNS resolver in the same category as a telecom operator: an intermediary required to block. The French-speaking Brussels enterprise court, acting at the request of rights holders DAZN and The 12th Player, has told Cloudflare, Cisco and Google to stop translating the domains of pirate football streaming sites into IP addresses. Non-compliance carries a €100,000 daily fine, capped at €20 million per company and charged only on days when DAZN matches air live. All three have appealed, but they have taken opposite paths: two are leaving Belgium rather than filter, and the third is staying, blocking and litigating. The story is not piracy; it is how far the basic plumbing of the Internet can be asked to filter.

## What the order demands, and by when

It started with a March 2025 ruling issued without Cloudflare's participation in the proceedings and served on the company in April. For more than a year the company has submitted expert reports arguing that it should not have to re-engineer a public resolver like 1.1.1.1 for content blocking. The August 20 decision largely upheld the earlier order and kept the blocking duty in place, backed by penalty payments. The €100,000 a day would start accruing in January, once the three-month implementation window has expired, and only on days with DAZN broadcasts. The ceiling is €20 million per company.

The deadlines differ. Cloudflare had set January 2 and pushed it to January 9, 2027, "to give 1.1.1.1 users more time to prepare" and after talks with DAZN. Google confirmed on December 16 that it is also appealing; on December 18 it emerged that the company is keeping its service up and blocking while the case remains open.

## What exactly is being asked of a pipe

A DNS resolver turns a name into the IP address of the server behind it. The public resolvers run by Cloudflare, Google, Cisco or Quad9 are global infrastructure, built to answer anyone quickly and to know nothing about who is asking. That architecture is precisely what the court wants changed: deliberate, country-specific filtering of a specific list of names.

The difference from access providers is key. A Belgian ISP is a local company within reach of Belgian courts and used to blocking under court orders. A public resolver is a planetary service being told to treat one country differently from the rest. Cloudflare argues that doing so means rebuilding the whole service, a far more complex job than leaving a market. Anyone who does not change their settings will feel it without warning: if their router forwards queries to 1.1.1.1, names will stop resolving and apps will fail with no visible explanation.

## Three answers to the same dilemma

- **Cloudflare:** will stop answering clients whose IP addresses geolocate to Belgium on January 9, 2027, returning a DNS error. Geolocation is imperfect, so some users in northern France or the southern Netherlands may be hit too. Zero Trust and WARP are unaffected.
- **Cisco:** pulled OpenDNS from Belgium on December 17. It has also appealed.
- **Google:** appealed on December 16, keeps 8.8.8.8 and other addresses live, and says it is willing and able to comply while the appeal is pending. Its DNS policy already covers court and government orders in Australia, Belgium, France, India, Italy and Portugal.

The third path says the most about the business. Google shows no warning page: it refuses the query and returns a DNS answer that explains why, citing a court order and linking to the notice. Browsers never display that detail, so users just see a failure. This is a model already tested in France during Quad9's exit. Comply without blocking access, filter without telling anyone, and stay available for every other domain.

## The cost of walking away

Cloudflare has published its own usage data for 1.1.1.1 in Belgium to size the damage: households on every major provider, plus networks run by public bodies, hospitals, universities, rail and energy operators, banks and EU institutions. It cannot notify anyone directly, because the service is built not to identify its users; all it sees are the networks sending it queries. That is why it alerted Belgium's Centre for Cybersecurity and advises checking whether a device uses 1.1.1.1 and switching it.

It highlights the hard-to-touch hardware: routers, thermostats and sensors that ship with a public resolver baked into the firmware and an owner who does not know how to reconfigure them. Without a manufacturer update, they may stop resolving names until someone replaces them. The concern is fair, though it is also the concern of a vendor defending its product. DAZN insists that neither it nor the court asked Cloudflare to leave; that was the company's own decision.

> "In the long term, driving reliable, secure, and privacy-protecting DNS resolvers out of the market harms Internet users while doing nothing to meaningfully prevent online piracy," Cloudflare wrote.

## A block you can walk around with one setting

It is worth measuring the mechanism before accepting the drama. DNS blocking acts on the first query and depends on the user sticking with the resolver the court can reach. Changing the router's settings, turning on an encrypted resolver in the browser or using a VPN nullifies the order: the sites stay reachable and the filter is easy to dodge, as the outlet following the case notes. Pirate sites also rotate domains faster than court lists grow.

For rights holders, the order has achieved something else: two of the three big resolvers are pulling out of an entire country. Quad9 exited France under a similar order in November, and a German court rejected an equivalent DNS block, so courts are not aligned. Belgium is not an isolated case; it is a precedent other lawsuits can lean on.

## The metric to watch

January 9, 2027 is the measurable date: whether 1.1.1.1 stops answering Belgian addresses, how many networks and devices are affected, and whether public services report incidents. From there, three indicators. First, whether the appeal suspends fines or blocking until the merits are decided. Second, whether Google publishes which domains it filters, and with what errors, or leaves that only in DNS responses. Third, whether other countries copy the model; if they do, the relevant figure will no longer be how many pirate sites exist, but how many trustworthy resolvers remain available in each jurisdiction.
