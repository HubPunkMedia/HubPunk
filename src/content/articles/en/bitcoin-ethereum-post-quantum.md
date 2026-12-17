---
title: 'Bitcoin and Ethereum speed up their post-quantum plans: $30 billion on the move and devnets running'
description: 'Chainalysis counts more than $30 billion in BTC leaving vulnerable addresses in a week, while Ethereum launches post-quantum devnets and Bitcoin debates new signatures. What is proven, what is not, and which metric to watch.'
pubDate: 2026-12-17T19:01:09Z
category: crypto
translationKey: pq-bitcoin-ethereum
image: /images/pq-bitcoin-ethereum.png
imageAlt: 'Neon illustration of two blockchain chains, one cyan and one magenta, protected by a glowing padlock and cryptographic shield, with quantum ripples and amber accents on a dark background'
sources:
  - title: 'Cointelegraph — Bitcoin holders moved $30B out of quantum-vulnerable addresses in a week'
    url: 'https://cointelegraph.com/news/bitcoin-holders-moved-30b-out-of-quantum-vulnerable-addresses-in-a-week'
  - title: 'Ethereum Foundation — The post-quantum plan'
    url: 'https://pq.ethereum.org/plan/'
draft: false
---

Between December 3 and December 10, bitcoin holders moved more than $30 billion worth of BTC out of addresses with exposed public keys and into safer ones, according to Chainalysis. More than 610,000 transactions cut the share of bitcoin sitting in vulnerable addresses from 35.9% to 33%. In parallel, Ethereum is rolling out post-quantum development networks and Bitcoin developers are debating new signatures. The NSA's December 2 warning accelerated decisions that had been sitting in the folder for months.

## What the week's data shows

Chainalysis places the surge in the four days after the US National Security Agency's warning. Individuals moved roughly 76,400 BTC per day, 7.6 times their usual activity; exchanges and financial institutions moved about 78,300 BTC a day, 4.4 times normal. Almost $1 billion of that was dormant for more than ten years.

Two easy readings should both be avoided: a mass flight into digital gold, or a wave of selling. The data point the other way: only 3% of the bitcoin tracked in the old-coin cohort ended up on exchanges. Most of it was custody rotation into fresh addresses, not liquidation. Glassnode still counts 6.36 million BTC with a visible public key on-chain, down from 7.27 million on December 3. The problem has been reduced, not solved.

## Why an exposed public key is the weak link

Bitcoin does not store the public key in every address, only a cryptographic hash of it. The first time an owner spends coins from an address, the protocol requires revealing the public key to validate the signature; from then on anyone can see it. The same applies to keys signing pending transactions while they wait in the mempool.

Today's security rests on the assumption that deriving a private key from a public key is computationally infeasible for classical computers. A sufficiently large quantum computer could use Shor's algorithm to solve that problem far faster. Nobody has built such a machine: public prototypes remain far from the required scale and fault tolerance. The immediate risk is not a theft tomorrow but the window between broadcasting a transaction and its inclusion in a block. That is why the NSA warning, following findings by AI laboratories, worked as a reminder about deadlines, not as an attack in progress.

> "The timing suggests holders took the warning seriously," Chainalysis said.

## Bitcoin: new signatures and a governance debate

Bitcoin developers have responded with proposals for quantum-resistant signature schemes to replace or complement the current elliptic-curve ones. The conversation is no longer just about which algorithm to pick, but about how to activate it without splitting the network: any change needs consensus among nodes, miners and custodians, and the ecosystem has a record of slow activations.

Old coins complicate matters. Chainalysis notes that the best-known case is Satoshi Nakamoto's roughly 1.1 million BTC in vulnerable addresses. Moving them is not routine: the owners may not exist, or may not want to touch funds that have sat still for years. A post-quantum transition has to decide what happens to those coins and how long compatibility with legacy signatures lasts. Those are governance decisions, not just mathematics. The technical choices carry costs too: larger signatures consume more block space, which is why developers are weighing schemes with different trade-offs between size, verification speed and long-term confidence. No activation mechanism or date has been agreed.

## Ethereum: devnets, two paths and a deadline

The Ethereum Foundation has set a goal of quantum-resistant transactions on mainnet in the first half of 2027. Its roadmap, updated on December 16, shows the work underway:

- `hegota-devnet-0`, live since December 14, tests unaggregated leanSPHINCS signatures in Frame transactions (EIP-8141), account migration (EIP-7851 and EIP-8151) and key registration (EIP-8483).
- `pq-devnet-2` ran with 65,536 validators to test proof aggregation; versions 3 and 4 replaced it, and it was archived on December 14.
- `pq-devnet-1` trialled leanXMSS and leanVM across all eight consensus clients; `pq-devnet-5` and the `orb-devnet` networks are awaiting a launch date.

The bottleneck is consensus. The proposed leanXMSS signatures are about 23 times larger than today's BLS signatures — roughly 2.2 kilobytes versus 96 bytes — and cannot be aggregated natively. For every validator to attest each epoch, Ethereum needs leanVM, a piece still being audited. The PQ Orbit proposal, published by Ethlabs on December 10, argues for not waiting: it keeps Gasper, limits epoch attesters to the largest validators plus a rotating sample, and accepts temporarily lower economic security, estimated at 60% to 80% of today's. The PQ Gasper alternative waits for leanVM. The Foundation will hold a public Q&A on the December 22 ACDC call.

## What changes for users, custodians and exchanges

For a user whose coins sit in an address with an already visible public key, the practical move is to a fresh address. That is what large holders did, and what exchanges are announcing: Coinbase expects to finish its security upgrade for all bitcoin held in cold storage before January 19, 2027, and Binance has said it will move cold-storage funds to unused addresses. Rotating addresses reduces historical exposure, but it does not remove the problem: when those coins are spent, the public key will be visible again.

The week's lesson is cryptographic agility: the ability to change algorithms without waiting for an emergency. That is years of work, not a week of headlines.

## The metric to watch

The useful indicator is not the price or the number of announcements but three numbers. First, the share of BTC in addresses with an exposed public key and how fast it falls. Second, how much of the dormant coins and institutional custody has actually moved to new addresses. Third, the progression from development networks to public testnets and on to audited specifications in Bitcoin and Ethereum, with verifiable dates. Until those metrics move, what we have is sensible preparation for a known risk, not a closed solution.
