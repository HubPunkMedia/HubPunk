---
title: 'AT&T pays $59 million to 43 states over two data breaches: the failure was basic'
description: 'AT&T will pay $59 million and tighten its security after two breaches exposed data from more than 70 million customers and call records from about 110 million. The settlement points to unglamorous failures: late notices, stolen credentials and multi-factor authentication left off.'
pubDate: 2026-12-18T19:05:00Z
category: networks
translationKey: att-59m-data-breach-settlement
image: /images/att-59m-data-breach-settlement.png
imageAlt: 'Neon illustration of a cyan and magenta telecom node on a dark background, with hexagonal padlocks and call records rendered as glowing waves'
sources:
  - title: 'California Attorney General — Attorney General Bonta Secures $59 Million in Settlement from AT&T Over Data Breaches Involving Customer Data'
    url: 'https://oag.ca.gov/news/press-releases/attorney-general-bonta-secures-59-million-settlement-att-over-data-breaches'
  - title: 'The Hill — AT&T to dish out $59 million to states in data breach lawsuits'
    url: 'https://thehill.com/regulation/court-battles/6289030-att-data-breach-settlement/'
draft: false
---

On December 17, a coalition of 43 state attorneys general announced a $59 million settlement with AT&T over two data breaches disclosed in 2024. California will receive $6.32 million in civil penalties, with the rest split among the other states. The carrier also agreed to a list of security obligations — vendor audits, encryption on third-party platforms, multi-factor authentication and annual training — that read like a basic manual. That is the point: what was missing was basic.

## What the settlement says

The coalition is led by Maryland, New York, Texas and Illinois, according to The Hill, and includes 42 states plus California. This is not a federal fine or a criminal conviction: it is an out-of-court agreement combining a payment with conduct requirements supervised by the states themselves. California specifies that its $6.32 million is civil penalties; the split of the remainder is not broken out.

Both breaches became public in 2024. The first surfaced in April, after a security researcher found that the encrypted passcodes in the leaked dataset were easy to decipher, prompting AT&T to reset them. The second was disclosed in July and involved call and text metadata. The deadline to file claims closed on Friday, December 18, and payments to affected customers are not expected before 2027.

## Two breaches, two mechanisms

The first breach is older than its disclosure date suggests. Between June 2019 and May 2020, attackers stole more than 70 million records, mostly from former customers, including names, dates of birth, billing addresses, emails, phone numbers and nearly 39 million Social Security numbers. The data was offered for sale on the dark web starting in 2020 and resurfaced in pieces through 2024. According to New York Attorney General Letitia James, AT&T maintained until 2024 that the data had not come from its systems, so customers were not notified in time.

The second is a cloud access incident. In April 2024, attackers used credentials stolen through phishing to get into an AT&T account on an outside storage service. They took call and text metadata — phone numbers, duration, time — for nearly all of AT&T's wireless customers: about 110 million people, including subscribers of other carriers that run traffic on its network. California's attorney general says the company had not enabled multi-factor authentication on that service.

## The failure was not exotic

Neither story requires a sophisticated attack or a zero-day. The first is an inventory and response problem: a dataset that had been circulating for years, which the company refused to recognize and did not disclose in time. The second is an access-control problem: an employee password obtained by phishing, a cloud account without a second factor, and metadata stored unencrypted at a third party. California's complaint adds that AT&T's privacy policy made false or misleading statements about the strength of its safeguards.

Call metadata does not include the content of conversations, and the company says so whenever it can. But who called whom and for how long draws a contact graph useful for social engineering, approximate location and SIM fraud. Leaving it in external storage without generating and reviewing alerts is an architecture decision, not bad luck.

## What AT&T signed up for

The settlement requires a comprehensive information security program and a written incident response plan. According to the California and Oregon releases, AT&T must:

- Audit and monitor vendors that handle customer data.
- Generate and review alerts about potential security threats.
- Encrypt data stored on third-party platforms.
- Require multi-factor authentication for certain employees.
- Train its workforce on phishing and social engineering every year.
- Run risk-based penetration testing and vulnerability management.
- Limit and log who can access personal data.

None of that is emerging technology: these are controls any auditor would demand of a mid-sized company, and at a carrier with more than 100 million customers they should be the floor. Why did it take 43 attorneys general and two years to put them in writing?

> "Companies that handle the private communications of millions of Americans have a duty to protect their customers' personal information," Letitia James said. "AT&T failed to guard its customers' sensitive data and then kept them in the dark when it was leaked online."

AT&T told Reuters it had agreed to resolve the matter and was making "substantial investments" to prevent similar incidents. No admission of liability, and no explanation of why the second factor was switched off.

## A misleading number

Headlines stop at the $59 million, but the arithmetic helps cut through the noise. Split across 43 states, that is about $1.37 million apiece. Measured against the harm, the 39 million Social Security numbers exposed work out to roughly $1.50 per number; the call records of 110 million customers, about 50 cents per person affected. There is no additional federal fine in the documents cited, and no independent verification of compliance beyond the states' own oversight.

A settlement with 43 states is not automatic compensation: it requires filing a claim, and the money arrives late. For anyone who switched carriers or never got a timely notice, a check for a few dollars does not fix an identity risk.

## The metric to watch

The useful indicator is not the settlement total but three verifiable numbers in the coming reports and audits. First, actual coverage of multi-factor authentication and encryption on third-party platforms, expressed in percentages rather than adjectives. Second, the average time between detecting an incident and notifying customers: the delay allegation is the most serious part of the record. Third, whether the states publish an independent monitoring and audit mechanism, or whether in two years all of this is just a press release.

The lesson is uncomfortably simple: breaches that cost millions do not always come through an exotic flaw, but through a cloud account without a second factor and a file the company refused to acknowledge as its own. AT&T's settlement puts a price on that negligence; the metric that matters is whether it stops happening.
