---
title: "Microsoft's outage tops 2026: a ranking that measures attention, not reliability"
description: "Ookla ranks Microsoft's November failure as the year's biggest, with 3.95 million reports on its busiest day. The number counts who showed up to complain, not how much damage was done: the real story is concentrated dependency."
pubDate: 2026-12-10T13:02:09Z
category: networks
translationKey: outage-rankings-2026
image: /images/outage-rankings-2026.png
imageAlt: 'Illustration of a large web of interconnected services: cyan and magenta nodes on a dark background, with a central node flickering as the links feeding into it saturate'
sources:
  - title: 'Ookla — What Went Down in 2026: The Biggest Outages of the Year, According to Downdetector'
    url: 'https://www.ookla.com/articles/largest-outages-of-2026'
  - title: 'Al Jazeera — Microsoft hit by global outages: What happened and why?'
    url: 'https://www.aljazeera.com/news/2026/11/13/microsoft-hit-by-global-outages-what-happened-and-why'
draft: false
---

On December 9, Ookla published its review of the year's biggest digital service failures, built from Downdetector's crowdsourced reports. First place goes to Microsoft's November 12–13 outage: 3.95 million reports on its busiest day and more than seven million across five services over two days. The figure is striking, and misleading if read as a measure of severity. Downdetector does not count dropped packets or uptime; it counts people who went to a website to say something was broken. It is a thermometer for attention and dependency, not a network instrument.

## What the ranking crowned

The global top three each passed one million reports in a single day: Microsoft, YouTube and Meta. YouTube's February failure drew 2.77 million; Meta's June outage drew 1.56 million, with Facebook accounting for about 831,000. The next step down is far lower: Discord, in May, reached roughly 767,000. The regional pattern repeats with variations. In the United States, Microsoft (2.26 million local reports) is followed by Verizon with 1.99 million on January 14 and T-Mobile after a call and text failure on July 27. In Europe, after Microsoft (1.2 million), come PlayStation Network (567,000 on July 24) and Spotify (538,000 on May 12). In the U.S., Amazon's March 5 failure closed the top ten with about 242,000 reports, more than 200 times its typical volume; in Europe, Revolut's October 20 outage drew about 243,000, nearly 2,000 times normal. In Asia-Pacific, Microsoft leads with 716,000 and OpenAI enters the list with 77,000 on August 6. Latin America is topped by YouTube (348,000) and includes three banks; the Middle East and Africa are led by Microsoft (94,000) and Nedbank (19,000).

## What a report measures

The fine print matters. Ookla analyzed January 1 through November 15, ranked each incident by its busiest day in UTC, and merged services from the same company that failed within an hour of each other into a single outage. The counts are people who visited Downdetector to report a problem, not the total number affected, and safeguards limit repeated reports from the same user. The methodology itself acknowledges the bias: a service with 2.5 billion monthly users, such as YouTube, has a huge pool of potential complainants; a smaller one can suffer an equally severe failure and make less noise. In addition, incidents with 90% or more of their reports from a single country are moved out of the global ranking into the regional ones, and reports from conflict-affected countries are excluded. None of that invalidates the data; it defines which question the data answers.

> "Report counts reflect how many users came to Downdetector to report a problem, not the total number of people affected," Ookla's methodology notes.

## The failure that went global

Microsoft's case shows why the size of an outage is no longer measured in servers but in chained dependencies. According to Al Jazeera, within an hour Downdetector had logged reports from 74 countries and territories. Government systems in Singapore and Japan were affected, along with communications at the Supreme Court of the Philippines and, in Australia, the intelligence agency and federal police. Third-party integrations suffered too: tools from OpenAI and Anthropic that lean on Microsoft services. Microsoft has not published a root cause; it did rule out a cyberattack, said some servers had become unexpectedly unavailable, and clarified that the elevated load did not come from a traffic increase. In the meantime, client retries and servers rejoining can feed the saturation, the classic pattern of an outage that chases its own tail.

## The paradox of scale

The report's most uncomfortable detail is not the podium but the trend. Ookla notes that major outages have not necessarily become more frequent than in past years, but the biggest ones keep getting bigger: the largest of 2025 drew about ten times as many reports as the largest of 2022. The only sector where significant spikes became more frequent between 2022 and 2025 was banking and consumer finance, and this year that fingerprint appears in Europe (Revolut), Latin America (BBVA, Banco do Brasil, Santander) and Africa (Nedbank). The reasonable reading is that consolidation lets a single failure reach more people at once: fewer providers, more users per provider, more shared processes.

## Where to look before panicking

A ranking of reports cannot compare two companies' engineering. A brief failure at a heavily used service can outrank a prolonged breakdown at a niche one; an outage at local dawn generates fewer visits than the same event mid-morning. Nor does the ranking distinguish a configuration error from a capacity shortfall or a bad deployment: that takes post-incident reports, which Microsoft and others publish late and sometimes with uneven detail. What the report does allow is a comparison of geographic reach and relative duration: Microsoft's episode stayed about 20 hours above 20% of its report peak, more than twice as long as any other in the global top ten.

## The metric to watch

The useful indicator is not the absolute report count but how it is normalized and framed:

- **Reports per million users:** without a denominator, the number only measures audience size.
- **Duration above threshold:** hours above 20% of peak, as Ookla does.
- **Blast radius:** countries and sectors affected; a failure that crosses governments, banks and hospitals is not a footnote.
- **Time to full recovery,** not to the first "service restored" message.

It also helps to contrast the crowd signal with active measurements — own probes, BGP or availability data — and with post-incident reports that explain cause and remediation. The honest question is not "was this the year's biggest blackout?" but "how many people depend on a single provider for email, identity and payments, and how long does that provider take to recover?" Reports rise when something breaks; resilience is proven when it comes back.
