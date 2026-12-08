---
title: 'A zero-day in Exchange webmail: Microsoft has no patch and the mitigation is May''s'
description: 'CVE-2026-145693, CVSS 9.3, is a cross-site scripting flaw in Outlook Web Access that is already being exploited. It hits Exchange Server SE, while 2016 and 2019 are out of support with no fix. The only defense is a mitigation recycled from May.'
pubDate: 2026-12-08T13:02:00Z
category: computing
translationKey: exchange-owa-xss-zero-day
image: /images/exchange-owa-xss-zero-day.png
imageAlt: 'Neon illustration of a cyan email envelope streaming magenta particles toward a browser window, next to a cracked shield on a dark background'
sources:
  - title: 'CERT-EU — Security Advisory 2026-023: Critical Zero-Day Vulnerability in Microsoft Exchange Server'
    url: 'https://cert.europa.eu/publications/security-advisories/2026-023/'
  - title: 'The Hacker News — New Microsoft Exchange Zero-Day CVE-2026-145693 Under Active Attack with No Patch Available'
    url: 'https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html'
---

On Sunday, 6 December, Microsoft disclosed a vulnerability in the webmail interface of on-premises Exchange Server and put its exploitation status in four words: "Exploitation has been detected." The flaw, tracked as CVE-2026-145693, is a cross-site scripting bug in Outlook Web Access (OWA) with a CVSS score of 9.3, and there is still no permanent patch. What exists is a temporary mitigation first shipped in May for a near-identical problem and now switched back on, because the earlier fix had been unplugged. That detail is the story: the defense is real but provisional, and the clean fix is still pending.

## What the flaw actually is

OWA is the web interface employees use to read corporate mail. According to Microsoft and CERT-EU, an attacker can send a specially crafted email; if the recipient opens it in OWA and certain interaction conditions are met, arbitrary JavaScript runs in the victim's browser session. Microsoft classifies the bug as a spoofing vulnerability, but mechanically it is cross-site scripting: content from a message is executed as if it came from the mail application.

Scope matters as much as severity. Exchange Server Subscription Edition is affected at any update level. Exchange Online, the Microsoft 365 cloud service, is not. Exchange Server 2016 and 2019 are also exposed, but both are out of support and will receive no fix; Microsoft's own guidance now treats them as permanently vulnerable.

## Why an email that runs script is so dangerous

A webmail XSS is easy to underestimate because it does not involve malware on disk, a compromised server or a phished password. The attacker needs no account of their own. The script simply executes where the user is already authenticated, inside the mail session. From there, according to public reporting, it can read or send messages as the victim.

That is enough to do real damage. Corporate email is the recovery channel for almost every other account: password resets, two-factor codes, invoices, contracts and internal instructions all arrive there. An attacker who can read a mailbox can map an organisation; one who can send from it can phish colleagues and partners from a trusted address. The absence of a server-side compromise changes the forensics, not the impact. It is a quieter foothold than remote code execution, and often more useful.

## The patch that isn't there

Microsoft says a permanent security update is coming for Exchange Server Subscription Edition, without giving a date. Until then the only defense is the mitigation it originally built for CVE-2026-42897, a similar webmail flaw from May. It relies on Content Security Policy rather than patched code, which works only in browsers that enforce CSP: Internet Explorer and Edge in IE mode get no protection.

On servers running the June 2026 update or later, the Exchange Emergency Mitigation (EM) Service applies the fix automatically and checks for mitigation files roughly every hour. Older builds cannot load files released since July, so they will not receive it on their own. Worse, Microsoft told administrators to remove this exact protection after installing the July update, and a mitigation that has been explicitly blocked does not return by itself. Air-gapped environments must run the Exchange On-premises Mitigation Tool by hand, passing the May CVE identifier.

The stopgap is not free. Microsoft documents side effects:

- printing calendars from OWA stops working;
- inline images in messages may not display;
- published calendars may return an HTTP 500 error;
- the OWACalendar.Proxy health check may report itself unhealthy.

## The May precedent: TA488 and OWAReaper

The urgency is easier to understand with the May incident in view. That flaw, CVE-2026-42897, was exploited the same way, through crafted messages opened in the webmail interface. Proofpoint attributed the campaign to a Russia-aligned group it tracks as TA488, also called Void Blizzard, which targeted government, telecom, financial, hospitality and aerospace organisations in the United States and Europe. The attackers planted OWAReaper, a browser-based implant that kept access to mailboxes even after passwords were changed and devices were wiped.

Whether the two flaws share a root cause is unexplained. The precedent shows that a webmail XSS is not a cosmetic bug to queue behind routine patching; it can be a durable foothold. It also explains why CERT-EU is urging immediate verification rather than a scheduled rollout. The new flaw was reported to Microsoft by Gregory Lesnewich of Proofpoint, according to the vendor's advisory.

> "We recognize that security updates can create urgent work for our customers," a Microsoft spokesperson said, adding that the mitigation, once applied, "helps protect organizations that host their own email from a spoofing vulnerability in Exchange Server." Microsoft said it "will update the CVE as additional protections become available."

## What we still do not know

Several things are missing from the public record. Microsoft has not specified what interaction beyond opening the message is required, nor whether the new flaw is a variant of the May one or an unrelated bug in the same interface. It has not named victims, sectors or regions, and its entire account of the activity remains four words long. It is also unclear how complete a CSP-based mitigation can be: it constrains what a malicious message can execute in the browser, but it is not the same as fixing the parsing flaw that lets the script through.

The scope, however, is bounded, and that should temper the panic. This is a problem for organisations that run Exchange Server on their own hardware, not for the far larger population on Exchange Online. The risk concentrates in two groups: administrators who removed or blocked the May mitigation and forgot to restore it, and those still running 2016 or 2019, whose extended security updates ended in October and who will never see a patch.

## The metric to watch

The decisive indicator is not the CVSS score but the share of internet-facing Exchange Server SE instances with mitigation M2.1.0 applied, and the gap between the 6 December disclosure and a permanent update. The Exchange Management Shell command Get-ExchangeServer with Format-List MitigationsApplied,MitigationsBlocked makes that auditable per server; the real measure is how many still show an empty applied list a week from now.

Watch, too, for OWAReaper-style implants and anomalous OWA sessions, the CVE's addition to exploited-vulnerability catalogues, and whether the permanent patch lands before attackers refine the technique. The honest reading is that a critical flaw in a widely deployed mail server is being held back by a recycled, deliberately temporary control. The number that matters next week is simple: how many exposed servers are still unmitigated.
