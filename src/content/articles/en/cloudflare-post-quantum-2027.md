---
title: 'Cloudflare pulls its post-quantum deadline to 2027: encryption is done, authentication is the hard part'
description: 'Cloudflare will move its entire platform to post-quantum cryptography in 2027, two years early, after a warning from the NSA, CISA and ONCD. Post-quantum TLS already covers 73% of connections, but the certificates are still classical, and that is the real bottleneck.'
pubDate: 2026-12-04T19:00:45Z
category: networks
translationKey: cloudflare-pqc-2027
image: /images/cloudflare-pqc-2027.png
imageAlt: 'Abstract illustration of a global network migrating to post-quantum cryptography: a shield of cyan and magenta nodes over a dark globe, with a tree of hexagonal certificates and encrypted packets running along glowing fibers'
sources:
  - title: 'Cloudflare Blog — Project Quantum Leap: Cloudflare will be fully post-quantum in 2027'
    url: 'https://blog.cloudflare.com/project-quantum-leap/'
  - title: 'MLQ.ai — Cloudflare moves its fully post-quantum deadline up two years to 2027'
    url: 'https://mlq.ai/news/cloudflare-moves-its-fully-post-quantum-deadline-up-two-years-to-2027/'
draft: false
---

On December 3, 2026, Cloudflare announced that its entire platform — products and internal infrastructure — will be "fully post-quantum" in 2027, two years ahead of the 2029 target it set barely a year earlier. The headline invites you to read it as a race against quantum computers, but the interesting part is not the date: it is the order of the work. Cloudflare has been migrating encryption since 2019 and boasts that 73% of human connections to its network already travel under post-quantum algorithms. What has not changed yet are the certificates that prove who you are talking to. The announcement quietly admits that the easy half is done and the hard half is just beginning.

## What actually changes

The commitment has four concrete milestones. By the end of 2026, key components — including its internal certificate authority — must support post-quantum cryptography. In the first quarter of 2027, Cloudflare expects to be ready to issue post-quantum Merkle Tree Certificates (MTCs). In the second quarter, internal and customer-facing interfaces must accept post-quantum JWT tokens and TLS and SSH connections that are both encrypted and authenticated with post-quantum cryptography. And through 2027, all products and their infrastructure must become "fully post-quantum," with critical vendors required to use these algorithms too.

The scope matters: "fully post-quantum" describes the systems Cloudflare controls, not the whole Internet. Most cryptographic connections involve more than one party, and the company concedes it will need standards bodies, other vendors and open-source software for the transition to work.

## Why the date moved up

The original reason was the quantum computer, theoretically able to break the public-key cryptography built on RSA and elliptic curves. The second reason, according to Cloudflare, is AI-accelerated research. It cites its own risk analysis and the joint statement that the NSA, CISA and the Office of the National Cyber Director published on December 2 — a text far more measured than the uproar suggests:

> "Recent advances do not present an immediate and widespread threat to that cryptography," the statement concedes, while urging industry and government to "expeditiously upgrade our digital infrastructure."

In other words: no justified panic, but no room for complacency either. The underlying logic is "harvest now, decrypt later": an adversary can record encrypted traffic today and store it until it has cryptanalysis able to open it. That is why traffic that must stay confidential for years needs post-quantum protection now, and why Cloudflare prioritized encryption. The NIST standards behind the shift — ML-KEM for key exchange and ML-DSA or SLH-DSA for signatures — are published lattice and hash schemes, not prototypes.

## Encrypting is not authenticating

Most headlines skip this distinction. Encryption protects *what* you send; authentication proves *to whom*. Cloudflare upgraded encryption first on purpose, because the recording risk exists today. Authentication could wait as long as it arrived before anyone could break it. AI-accelerated research changed that calculus, and replacing authentication across the Internet takes years, not months.

The technical problem is that post-quantum certificates are much bigger. An ML-DSA signature runs to thousands of bytes versus dozens for ECDSA, and a post-quantum chain can bloat the TLS handshake to awkward extremes for latency and modest devices. That overhead makes migrating the public-key infrastructure (the WebPKI) slow. The 73% of encrypted connections measures only half the problem, key exchange; the other half, the certificates that validate a server's identity, is still anchored in RSA and elliptic curves.

## The bottleneck: the WebPKI

To attack that half, Cloudflare is betting on Merkle Tree Certificates. The certificate authority signs a single root covering many certificates, and each server delivers its leaf plus a membership proof instead of one huge individual signature. This spreads the cost of the post-quantum signature across thousands of certificates and brings the TLS handshake back to manageable sizes. Cloudflare piloted the format with Chrome this year and promises to issue the first MTCs in early 2027, free, for every name hosted on its network.

The obstacle is that a certificate only works if the browser accepts it and the other authorities recognize it. MTCs are an IETF draft, not a closed standard, and adoption depends on browsers, operating systems and other certificate authorities that do not answer to Cloudflare. Add origin servers, industrial devices and the internet of things, many with firmware nobody will ever touch again. The 2027 date is one company's commitment about its own platform, not a guarantee that the whole ecosystem keeps pace.

## What it means if you are not Cloudflare

To its customers, Cloudflare offers shortcuts: Cloudflare Tunnel encrypts the leg to the origin, Cloudflare One supports post-quantum key agreement across its SASE connections, and Access covers administrative SSH. But that protection covers the segment through Cloudflare, not the endpoints. If your origin still uses RSA and your client does not negotiate a post-quantum group, the weak link remains. Post-quantum migration is not bought like a switch: it is planned in stages, starting by inventorying where RSA and elliptic curves are used.

## The metric to watch

The useful indicator will not be the press release but three verifiable numbers. First, what share of connections are authenticated — and not merely encrypted — with post-quantum cryptography: that figure, today far below 73%, measures real progress. Second, how many MTCs are issued and how many browsers and authorities accept them in production, not in a pilot. Third, whether the 2027 date holds and whether an outside audit confirms "fully post-quantum."

Until those measurements exist, the honest question is not "is Cloudflare safe from quantum computers?" but "which leg of my traffic is still authenticated with cryptography a quantum computer could break?" The skepticism here is not aimed at the technology, which is sound, but at the rush to sell it as a finished milestone before it is.
