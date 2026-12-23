---
title: 'Apple patches three bugs in iOS 27.3.1: a backup zero-day and a TLS flaw that may date to 2018'
description: 'iOS 27.3.1 and iPadOS 27.3.1, released on December 21, fix a MobileBackup zero-day that Apple ties to an “extremely sophisticated attack”, a certificate validation bug in BoringSSL and an IP leak with Private Relay on. The bug with the biggest headlines is not the highest-scored one.'
pubDate: 2026-12-23T19:05:00Z
category: computing
translationKey: apple-ios-2731-three-fixes
image: /images/apple-ios-2731-three-fixes.png
imageAlt: 'Neon illustration on a dark background of a schematic phone whose data flows into a backup manager, with a broken padlock and a TLS certificate outlined in cyan and magenta'
sources:
  - title: 'Apple — About the security content of iOS 27.3.1 and iPadOS 27.3.1'
    url: 'https://support.apple.com/en-us/150281'
  - title: 'CyberScoop — Apple patches iPhone flaws, including one suspected in targeted attacks'
    url: 'https://cyberscoop.com/apple-patches-ios-27-3-1-zero-day-cve-2026-145459-mobilebackup/'
draft: false
---

Apple released iOS 27.3.1 and iPadOS 27.3.1 on Monday, December 21, a one-tenth revision that fixes three vulnerabilities. Two of them are a reminder that a patch is not measured by its headline: the one that made front pages is a zero-day in MobileBackup (CVE-2026-145459) that Apple links to an “extremely sophisticated attack against specific targeted individuals”; the highest-scored one, by contrast, is a certificate validation bug in BoringSSL (CVE-2026-114015) that one researcher believes could date back to 2018. The third (CVE-2026-145443) let a website learn a user's IP address with Private Relay turned on. All three affect iPhone 11 and later and recent iPad generations; for older hardware Apple has not yet documented a patched version.

## A zero-day in the backup manager

CVE-2026-145459 lives in MobileBackup, the component that handles device backups. Apple's advisory describes the impact this way: processing a maliciously crafted SQLite database may lead to arbitrary code execution. The fix consisted of restricting the folders where SQLite databases are processed during backup. In other words, it did not patch the database engine but the perimeter of which backup files are accepted and from where. That kind of fix changes the reach of a bug, not the class of error: any other parser that reads backup data without clear limits is exposed again.

Apple adds that it is “aware of a report that this issue may have been exploited in an extremely sophisticated attack against specific targeted individuals” on versions of iOS before iOS 27.3. The sentence is deliberately narrow. It does not name the attackers, describe the victims or explain how the crafted file reached the phone. Nor does it publish a technical indicator that would show whether a device was compromised before the patch, and the advisory offers no alternative to updating.

The flaw was reported by Maddie Stone of OpenAI and Bill Marczak of the Citizen Lab at the University of Toronto's Munk School. The lab's involvement — it specializes in mercenary spyware — has led several analysts to read the case as that kind of attack. It is a reasonable inference, not a fact Apple has stated.

## The worst bug in the batch is not the zero-day

The same update fixes CVE-2026-114015, a certificate validation issue in BoringSSL, the TLS library iOS uses to encrypt connections. Apple's advisory acknowledges that an attacker in a “privileged network position” may intercept traffic, and CyberScoop gives it a score of 8.1 out of 10, the highest of the three.

Alex Radocea, founder of Supernetworks, published an analysis of the mechanism on December 21: if the leaf certificate, the first in the chain, fails to parse, the loop continues and an invalid certificate is accepted anyway. It is the same family of error as the notorious 2014 “gotofail”. Radocea estimates the bug may have been in production devices since 2018, when BoringSSL became the default, which widens the exposure window. Apple does not confirm that age. The advisory credits Substrate, with later reports from Jeffrey Crowell, Tyler Nighswander of Anthropic Research, and Katherine Joan Leaver.

Why this matters more than a one-off zero-day: a certificate validation error needs neither an exotic file nor a chosen target. Put the attacker in the middle of the connection — a managed Wi-Fi network, a captive portal, a carrier — and the TLS client will accept a false identity without warning. Apple fixed it by aborting validation when the leaf certificate fails, and the fix is not limited to the versions listed in the iOS advisory.

## Private Relay: the IP that leaks

The third flaw, CVE-2026-145443, is in WebKit and has a different impact: a website may be able to determine a user's IP address with Private Relay turned on, iCloud+'s proxying feature. Apple dismisses it as an information disclosure issue addressed with improved state management, without detailing the vector. The find goes to Talal Haj Bakry and Tommy Mysk of Mysk Inc. According to CyberScoop, the behavior had been fixed in August and resurfaced in iOS 27.3 the previous week, a regression pattern worth watching.

## “Extremely sophisticated attack”: what it says and what it doesn't

Apple uses that phrasing whenever it faces localized rather than mass campaigns. What the advisory states: there is a report of exploitation against specific individuals and the bug was fixed by restricting SQLite use during backups. What it does not state: the attackers' identity or motive, the number of victims, the country, or whether CVE-2026-145459 was chained with another flaw. There is no interim mitigation either; without the patch, there is no advice.

Context helps set the scale. During 2026 Apple has closed other bugs exploited in targeted campaigns, such as a memory corruption issue in February or a CoreGraphics zero-day identified in September. What is new about this update is not the surveillance of one target, but that the same package carries a TLS flaw scored 8.1 with an exposure window one researcher puts at eight years. When a zero-day built to spy on one person ships alongside a certificate bug anyone can reach, headlines should not decide the priority order.

## What to watch

- Whether Apple ships this patch for the branches that cannot update to iOS 27, and when; today the advisory covers only 27.3.1.
- CISA's catalog: the zero-day was added to its known exploited vulnerabilities list on December 22, with a remediation deadline of December 25 for U.S. federal agencies. It signals urgency, not real attack volume.
- Whether Citizen Lab, OpenAI or Substrate publish analyses with indicators: how the SQLite database reached the device and whether another flaw was in the chain.
- Whether Apple confirms or disputes the 2018 estimate for BoringSSL, and whether the fix reaches macOS, watchOS or visionOS.
- The Private Relay regression in upcoming betas, and how many iOS zero-days are documented in 2026.

The honest metric is not “patched” or “unpatched” but how many devices sit outside the patched version's reach and how many days pass before Apple ships the backport. A zero-day used to watch one person is serious; a certificate that stops verifying the other party's identity is serious for everyone who does not update.
