---
title: 'TeamCity falls to an authorization bypass: impersonating a build agent to steal secrets'
description: 'JetBrains patched CVE-2026-136858, a critical (CVSS 9.1) flaw in TeamCity On-Premises that lets an unauthenticated attacker pose as a build agent, intercept builds and steal credentials. Every version is affected, and exploitation attempts were seen a day after the advisory.'
pubDate: 2026-12-05T13:02:30Z
category: computing
translationKey: teamcity-agent-auth-bypass
image: /images/teamcity-agent-auth-bypass.png
imageAlt: 'Illustration of a cyan continuous-integration server at the center of a network, with a magenta node impersonating a build agent and diverting keys and secrets against a dark background'
sources:
  - title: 'JetBrains TeamCity Blog — Critical Security Issue Affecting TeamCity On-Premises (CVE-2026-136858)'
    url: 'https://blog.jetbrains.com/teamcity/2026/12/cve-2026-136858/'
  - title: 'Help Net Security — Critical TeamCity flaw lets unauthenticated attackers pose as build agents, grab secrets (CVE-2026-136858)'
    url: 'https://www.helpnetsecurity.com/2026/12/03/teamcity-vulnerability-cve-2026-136858-fixed/'
draft: false
---

On December 2, 2026, JetBrains published the CVE record for CVE-2026-136858. A day later it issued an unusually blunt advisory: every version of TeamCity On-Premises is exposed to a critical authorization flaw. The bug lets an attacker with no account and nothing more than HTTP(S) access to the server impersonate an existing build agent, intercept the builds assigned to it and read the secrets handed to it. This is not a misconfiguration or a bad plugin. It sits in the protocol the server and its agents use to talk to each other.

The declared severity is 9.1 out of 10 under CVSS 3.1: network-reachable, low complexity, no privileges and no user interaction. The classification is CWE-639, authorization bypass through a user-controlled key. In plain terms, the server trusts an identifier the client chooses, and that is enough to take another machine's place.

## What TeamCity is, and why an agent matters

TeamCity is a continuous integration and delivery server. Every time a developer pushes code, it compiles, tests, packages and often deploys. The architecture splits into two parts. The central server coordinates the queue, stores configuration and decides what runs. Build agents are the machines that do the actual work, frequently on other networks or in the cloud, and they talk to the server over HTTP(S) through a polling protocol.

That split is also the weak point. To finish a build, the server hands the agent what it needs: deployment keys, cloud tokens, package registry passwords and credentials for internal services. An authorized agent is not just another machine; it is a trusted identity inside the production pipeline. Impersonating one is the equivalent of sitting inside the process that manufactures software.

## The mechanism: an identity the server takes on faith

JetBrains has not detailed the root cause, but the CVE describes it as an authentication bypass during agent registration. According to watchTowr, exploiting it requires guessing a valid agent ID, which is not a serious barrier because the numbers typically start at "1." The attacker needs no account, no session and no interaction, only reachability and an identity the server will accept as legitimate.

This is not a stolen password or a backdoor planted by the vendor, but an access-control failure: the server is supposed to verify that whoever claims to be agent X holds agent X's secret, and apparently it can be convinced with less. When authorization depends on an identifier the client can enumerate, authentication stops being a lock and becomes a label.

## From impersonation to the software supply chain

The real impact does not end at the server. A fake agent can displace the legitimate one, take the builds meant for it and capture the secrets injected into the process. It can also falsify results or publish tampered artifacts. The next step is what matters: if a later build consumes that artifact, it will execute code the attacker wrote, inside infrastructure that trusts it.

That turns a CI vulnerability into a supply-chain problem. There is no need to compromise source code or a developer's laptop; it is enough to contaminate a binary, an image or an internal package as it is produced. The surface is huge because CI/CD systems concentrate privilege by design: they are built to reach repositories, clouds and deployment environments.

> "A successful exploitation could displace a legitimate build agent and intercept builds assigned to it. This can expose credentials and other secrets passed to the agent," JetBrains warned.

## Patching is the first step, not the last

JetBrains fixed the flaw in versions 2026.1.7, 2026.2.3 and 2026.3. For teams that cannot upgrade immediately, it released a security patch plugin for TeamCity 2021.2 or later that installs without restarting the server and covers only this vulnerability. TeamCity Cloud has already been remediated and, according to the company, shows no evidence of exploitation.

Updating, however, does not undo a prior compromise. The check the vendor recommends is concrete:

- Search teamcity-server.log for entries showing that an existing agent presented a different authorization token; a non-empty token may indicate a takeover attempt, while an empty one is expected.
- For each match, review the agent's connection history, hostname and source IP address.
- Rotate the credentials passed to potentially affected builds and treat their artifacts as untrusted until verified.

There is a network mitigation, too: allow requests to /app/agents and its subpaths only from the addresses where legitimate agents originate, including cloud-agent ranges and NAT gateways. Running the server and the agents on separate hosts and using a VPN for remote access reduces exposure, but does not replace the patch.

## Early exploitation and an awkward track record

The gap between disclosure and attack was minimal. Researcher Jiawei Guo reported the flaw privately on November 24; the public advisory arrived on December 3. The next day, watchTowr said it had observed real exploitation attempts through its sensor network, and Help Net Security relayed the warning. Guessing an agent ID, as the researchers note, does not slow an automated attacker.

Nor is this an isolated case. It is the second critical, unauthenticated flaw JetBrains has patched in TeamCity On-Premises in a little over four months. The previous one, CVE-2026-63077, was added to CISA's Known Exploited Vulnerabilities catalog roughly a week after disclosure. In 2023 and 2024, authentication bypasses in the same product were exploited by both state-linked and financially motivated groups. A pattern like that does not prove this attack will follow the same path, but it shows where adversaries are looking.

The company says that, when it published the advisory, it was not aware of active exploitation. That sentence deserves a careful reading: it describes JetBrains' knowledge at that moment, not a global guarantee. The absence of evidence in TeamCity Cloud does not clear the customers who run the server in their own data centers, who are precisely the ones affected.

## The metric to watch

The 9.1 score will not tell you whether this matters in a particular case; exposure will. Three numbers are worth tracking over the coming weeks: how many TeamCity servers remain reachable from the internet on versions older than 2026.1.7 or 2026.2.3; how many unexpected requests reach /app/agents from addresses that are not known agents; and how many non-empty-token log entries appear in teamcity-server.log. If the lag between disclosure and patching is measured in days, this attack will become a footnote. If it is measured in months, the supply chain has found another open door, and the next advisory will arrive after contaminated builds are already circulating.
