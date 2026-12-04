---
title: 'Amazon Ergo: a trillion parameters, free, to sell chips'
description: 'Amazon releases Ergo, its first open-weights frontier model: 1.1 trillion parameters, 400 tokens per second and $1 per million input tokens. The catch lives in the fine print and in the hardware that makes it run.'
pubDate: 2026-12-04T10:05:00Z
category: ai
translationKey: ergo-open-weights
image: /images/ergo-open-weights.png
imageAlt: 'Neon illustration of an open vault releasing a glowing neural network with neon green, cyan and magenta accents on a dark background, beside a silicon chip'
sources:
  - title: 'Amazon — Introducing Amazon Ergo (official announcement)'
    url: 'https://www.aboutamazon.com/amazon-ergo'
  - title: 'HackerNoon — Amazon Ergo: Inside the 1.1-Trillion-Parameter Open Model'
    url: 'https://hackernoon.com/amazon-ergo-inside-the-11-trillion-parameter-open-model-and-amazons-foundation-model-bet'
draft: false
---

On December 1, at its re:Invent conference in Las Vegas, Amazon announced Ergo, its first internally developed open-weights AI model: 1.1 trillion parameters that anyone can download, modify and build into commercial products without paying a license fee. The enthusiastic reading is that Amazon just gave away a frontier model. The skeptical reading, which is the one that matters, is that Amazon just found the cheapest possible way to sell compute time on its own chips. Both readings are true at once, and telling them apart requires looking at the numbers slowly.

## What Ergo actually is

Ergo is a mixture-of-experts transformer, the architecture that dominates the current generation of large models. Instead of activating the whole network for every word it produces, the model routes each token through a small fraction of its circuitry: of the 1.1 trillion total parameters, only 55 billion do any work per step. That mechanism explains the economics: the knowledge capacity is enormous, but the cost of generating each token is that of a model twenty times smaller. Add a one-million-token context window and a maximum output of 128,000 tokens, and you get a system built for long software-engineering tasks and agents that explore a problem, verify their work and stop when the job is done.

Two limits deserve attention because the announcement mentions them only in passing: Ergo is text-only, with no images, and it is deliberately tilted toward code and professional work rather than general knowledge. This is not a chatbot for everything; it is a work tool with a declared specialty.

## Fast and cheap, not the smartest

Amazon's own figures put Ergo above 400 output tokens per second on Bedrock, its model platform, served on the Trainium3 chip. It costs $1 per million input tokens and $3 per million output tokens, with cached input at three cents. In its internal software-engineering task tests, Ergo finishes each task in an average of 14.3 minutes for $1.41: 50% faster and about 10% cheaper than Kimi K3.1 Pro, the Chinese open model it goes head-to-head with.

Where the headline deflates is raw intelligence. On DeepSWE, a public test of resolving software issues, Ergo scores 74.2 against Kimi's 77.9. On Terminal-Bench 4.0, 46.2 against 63.3: a seventeen-point gap. And against the best closed models from Anthropic and OpenAI, Amazon's own table shows Ergo clearly behind on its internal benchmark, 65.4 versus 85.3 and 80.8. A count by The New Stack, cited by HackerNoon, concludes that Kimi beats Ergo on 8 of the 12 published benchmarks. Most of the announcement's numbers are also Amazon's own runs, not independent replications: the table's footnote distinguishes the two, and it is worth reading.

The real promise is not "the best model" but "good enough, fastest, and cheapest per task." For a lot of routine programming work, that combination wins even when the model loses on pure intelligence.

## Open weights is not open source

Ergo's license is free of charge and allows running, fine-tuning, modifying and redistributing the model, commercially included, as long as you follow its acceptable use policy. But "open weights" means exactly that: the weights. Neither the training data nor the pipeline code is published; this is not an open-source model in the strict sense, and VentureBeat underscored that on launch day. HackerNoon, citing The Decoder, adds a clause that matters for the ecosystem: resellers earning more than $20 million offering Ergo as a service need a separate agreement with Amazon. The generosity has a commercial ceiling.

Nor is this a model you will run on a laptop. The native MXFP4-precision version is a 626 GB download; higher-precision versions exceed a terabyte. Self-hosting Ergo demands serious hardware, and that is where Amazon holds the advantage: Turbo mode, which reaches 2,200 tokens per second, requires the Trainium3SR, an SRAM-based decoding chip that exists only at AWS. It is in limited preview and its pricing has not been announced. The weights are portable; the top speed is not. On Bedrock, meanwhile, Amazon promises zero data retention: prompts and outputs are never stored or used for training, with zero operator access on the Nitro System — a privacy pitch aimed at enterprises wary of handing their code to proprietary labs.

## The real play is called Trainium

The most revealing detail of the launch was not in the model but in Jeff Bezos's thread on X, which devoted three of its four posts to the chips:

> "People are a little sleeping on our silicon business. Think they'll be surprised."

Ergo was pretrained on conventional GPU clusters and post-trained on a mix of accelerators including Trainium, according to the announcement itself. Amazon says it built the training infrastructure from scratch in eleven months, achieving 96% goodput on a fault-tolerant, bitwise-deterministic system. And chips VP Ron Diamant explained the method to TechCrunch: make the model and silicon teams work in each other's offices weekly, discover that the model's shapes were not ideal for the hardware, and design Ergo around that finding.

This is Amazon's oldest strategy, the same one behind Aurora or ElastiCache: commoditize the layer above so customers spend more on the layer below. A near-frontier model, free and optimized for your chips, is the best sales argument Trainium can have. The model is the loss leader; the product is the compute.

## Which metric to watch

Three numbers will tell you whether the play works. First, real-world speed outside launch day: Hacker News users already measured 258 tokens per second on OpenRouter against the promised 400. Second, the price of Turbo mode when it leaves preview: the speed advantage is only buyable, not just demonstrable, if that price is reasonable. Third, the evolution of independent benchmarks, which today do not confirm the leadership the marketing implies. Ergo does not threaten the intelligence frontier; it threatens the margin of everyone selling tokens just below it. That is a war Amazon knows how to fight.