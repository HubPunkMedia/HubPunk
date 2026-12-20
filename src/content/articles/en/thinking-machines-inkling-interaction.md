---
title: 'Thinking Machines opens Inkling Interaction: a real-time model that listens, watches and acts while it talks'
description: 'Thinking Machines Lab opens a free US preview of Inkling Interaction, a model with 410 billion total parameters and 11.6 billion active that keeps a conversation going in real time while spawning tasks in parallel branches. The numbers come from the company, access is limited, and its own list of limitations is the most honest part of the announcement.'
pubDate: 2026-12-20T13:05:00Z
category: ai
translationKey: thinking-machines-inkling-interaction
image: /images/thinking-machines-inkling-interaction.png
imageAlt: 'Neon illustration of a green AI core on a dark background, ringed by cyan audio waves, magenta video frames and glowing branches that fork off and rejoin the main stream'
sources:
  - title: 'Thinking Machines Lab — Introducing Inkling Interaction'
    url: 'https://thinkingmachines.ai/news/inkling-interaction/'
  - title: 'TechCrunch — Thinking Machines launches its real-time AI model in limited preview'
    url: 'https://techcrunch.com/2026/12/17/thinking-machines-launches-its-real-time-ai-model-in-limited-preview-about-seven-months-after-first-showing-it/'
draft: false
---

Thinking Machines Lab opened a public preview of Inkling Interaction on December 17, a voice, video and screen-sharing model that listens and responds at the same time, decides when to step in and sends tasks to background agents while it keeps talking. The launch fulfills a promise from May, when Mira Murati's company unveiled a prototype of "interaction models" and said a limited preview would arrive within months. Seven months later there is a free web demo, but only in the United States, for adults 18 and over, capped at 15 sessions a day of six minutes each. The API remains with a small group of partners. The headlines call for calm.

## What you can try today

Getting into the playground requires verifying a payment method, though the company says users will not be charged: a temporary hold may show up. The camera is off by default, and sessions are recorded for safety, with a promise that they are not used to train models. Anything the user creates — charts, pages, 3D models — lasts only for the session and cannot be exported.

- **Model:** Inkling 2 family, roughly 410 billion total parameters and 11.6 billion active; in May the prototype stood at 276 billion, according to TechCrunch.
- **Access:** free web demo in the US for people 18 and older; 15 sessions per day of up to six minutes.
- **API:** preview for design partners plus a waitlist; general access "in the coming months."

## How it works: micro-turns and parallel branches

The core idea is that interactivity should live inside the model, not in a wrapper around a turn-based one. The system runs on time-aligned micro-turns: every 200 milliseconds it processes a frame with two input and two output audio tokens, half the rate of the May prototype. For video it uses a perception encoder; for audio, a scheme called dMel.

Training was strengthened where real-time models usually fall short: full-duplex conversation data quadrupled to 400 billion tokens and a 500-billion-token mid-training pass with long context. The company split its scaling laws into two questions — what it says and when it says it — the difference between interrupting for no reason and staying silent when it should act.

The most interesting mechanism is parallel decoding. The main stream — listening, watching and speaking — never stops to write a tool call. The model spends one token and forks a branch of its compute tree by reference, without copying the context. That branch runs a task through Model Context Protocol (MCP) tools or starts a session on a backend model, then merges the result when it arrives. It can juggle several agentic sessions at once and coordinate them with one another. In the playground, the backend is Inkling 2 Small, with 594 billion total parameters and low reasoning effort.

Unlike the usual "System 1 / System 2" setup, branch and main stream share the same tree and decode in parallel, with asynchronous context compaction for long sessions.

> "Interactivity should be part of the model itself rather than external scaffolding," the company summarizes in its launch post.

## The numbers: who measures them

The table comes from the company, and the fine print matters. Inkling Interaction appears in two modes: standalone and with a backend model. On Artificial Analysis's Speech-to-Speech Index it scores 86.9 and 87.4 against 86.6 for Gemini 4 Live. TechCrunch notes the catch: it wins by three tenths, but starts speaking later, about 0.55 seconds versus 0.41.

On voice agents with tools, τ-Voice 2.0 scores 78.9 and 88.4 depending on the mode; τ-Banking drops to 12.4 without a backend and climbs to 34.0 with one. On live video and interaction, QIVD reaches 80.9 and InteractionBench 48.9 against 31.3 for the comparable model. Several competitor cells were measured by Thinking Machines itself through public APIs, and the note flags them with an asterisk: these are vendor results.

## The limits the company admits

The limitations section, written without gloss, is the most useful part. The model tends to wait until the user stops talking before acting, even when intent is already clear, because reinforcement training taught it to balance speed against unnecessary calls. On long chains of dependent tools — verify identity, raise a card limit, register a beneficiary, move money, dispute charges — it loses track of dependencies when working alone.

The playground caps video at one frame per second, so it can miss fast motion; the model and API support higher rates. When text is only partly legible, it may make it up instead of saying it cannot read it. And the gap between modes is the clearest warning: hard tasks improve sharply with a backend, which means the "real-time model" is often the front door to another system. Six-minute sessions and non-exportable artifacts confirm the playground is a showcase.

## The promise and its context

Inkling Interaction demonstrates a defensible architecture: a continuous model that listens, watches and speaks, and delegates work without freezing the conversation. It has plausible uses — tutors that correct in the moment, clinical assistants that stay quiet, on-screen guides, robot control over MCP — and the company has been explicit about staged rollout and its fixed set of reference voices to prevent impersonation.

There is noise around it, too: a valuation around $40 billion against the $50 billion earlier rumored, co-founder departures and a film about the OpenAI crisis. Murati told Wired she expects to earn trust "by consistently doing what I say that I will do." That is a promise about method, not proof of product.

## The metric to watch

The figure that matters is not 86.9 versus 86.6, but three things anyone can check once the API opens. First, how many tasks start before the user stops talking. Second, audio latency in long sessions with several branches active: half a second measured on clear questions says nothing about an hour-long conversation. Third, the error rate when reading blurry text and when chaining dependent tools without a backend model.

If those metrics are published independently and hold up, Inkling Interaction will be the first reference point for a new class of models; if only the flattering numbers arrive, the honest question will be how much of the demo is truly real time and how much is a turn in disguise.
