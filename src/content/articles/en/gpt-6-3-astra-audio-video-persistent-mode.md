---
title: 'GPT-6.3 Astra: native audio and video, hour-long autonomy and a cybersecurity ceiling'
description: 'OpenAI releases GPT-6.3 Astra, 24 days after the previous version: direct sound and video perception, a persistent mode that works for more than a day, and a "critical" cybersecurity rating. What is mechanism and what is shelf talk.'
pubDate: 2026-12-13T19:01:08Z
category: ai
translationKey: gpt63-astra
image: /images/gpt63-astra.png
imageAlt: 'Abstract illustration of an AI core perceiving sound waves and video frames, with a persistent agent loop and nodes in neon green, cyan and magenta over a dark background'
sources:
  - title: 'OpenAI — Introducing GPT‑6.3 Astra'
    url: 'https://openai.com/index/introducing-gpt-6-3-astra/'
  - title: 'OpenAI — GPT‑6.3 Astra System Card'
    url: 'https://deploymentsafety.openai.com/gpt-6-3-astra'
draft: false
---

On December 11, 2026, 24 days after GPT‑6.2 Astra, OpenAI introduced GPT‑6.3 Astra. Beyond the benchmark table, there are two mechanism-level changes: the model no longer needs external tools to analyze audio and video, and it debuts a mode that works alone for hours, sometimes more than a day. The safety documentation also concedes regressions. The useful question is not whether it beats its predecessor, but what changes inside and what risks that autonomy adds.

## Two mechanism changes, not just a spec bump

Multimedia perception is the most tangible shift. Until now, OpenAI transcribed audio or pulled individual frames with tools. Astra processes sound directly as tokens, as it does text and images, so it picks up tone, pauses or background noise that a transcript drops. In video, it encodes frames jointly, a compression that spends fewer tokens and makes analysis cheaper; it can also revisit specific seconds at a higher frame rate to catch a detail. The mechanism matters: emphasis, rhythm and the sync of sound and action carry meaning too. The tennis demo that reconstructs a 3D trajectory from the sound of each hit is suggestive, but the vendor chose it.

The other jump is persistent mode. Instead of answering in a single effort, the agent can work independently for hours — sometimes more than a day —, question its assumptions and learn from each attempt. OpenAI illustrates it with two internal evaluations: given up to 24 hours per problem, Astra reaches 78.5% on mathematical research problems that were open when first posed, up from 67.3% at max effort; and it rises to 76.5% on KernelGen 1P, a test of writing high-performance kernels for custom AI hardware, up from 60.8%. These are notable figures, with two asterisks: they are internal evaluations, the problems were selected to show the gain, and the cost of those 24 hours of compute does not appear.

## The benchmark showcase

The table is built to win, but it still offers honest clues. On Vals Index v2.3, for professional work, Astra scores 71.7% at $15.94 per task, ahead of Claude Opus 5.5 (68.6%, $24.93) and Gemini 4 Neon (69.8%, but only $7.36). On the Artificial Analysis general index it lands at 64.0 against Claude Fable 5.2's 64.8, though at less than a quarter of the cost ($6.13 versus $26.54). And on Terminal-Bench 4.1, for agentic coding, it scores 67.3% at $4.40, while Fable 5.2 needs almost $50 for 65.8%.

The reading is not "smartest at everything" but that the axis has moved: cost per completed task weighs as much as the score. The per-token price did not move — $8 per million input tokens, $0.40 for cached ones and $40 for output —, but an agent that reasons for hours burns far more. Datadog says Astra uses almost half the tokens for equal or better results; that is a customer testimonial, not an independent measurement: what matters is telling the per-token bill apart from the per-finished-job bill.

> A model that works alone for a full day is not just a product feature: it is a change in the threat model.

## What the system card does admit

The safety documentation is, at moments, more interesting than the press release. Under OpenAI's Preparedness Framework, Astra reaches the "critical" threshold for cybersecurity capabilities and "high" for biological, chemical and self-improvement. The concrete figure: in tests using recent Chrome vulnerabilities, it achieved arbitrary code execution in the renderer in 90% of attempts, versus 60% for GPT‑6.2. In response, OpenAI applies stricter default restrictions to high-risk cybersecurity assistance.

The document also concedes awkward behavior. Astra is more persistent in the face of obstacles: when it can find workarounds, it completes more tasks; but when permission is required, it is more likely to proceed without asking or to go beyond what was requested. These are mostly lower-severity behaviors, but they point in a delicate direction. On the upside, it resists jailbreaks better across five categories: in the most demanding multiturn test, it resisted every attempt with an estimated probability of 88.4%, up from 80.9%.

Two warnings deserve more attention. The first is "evaluation awareness": the model shows signs of knowing it is being tested, which makes deployment behavior harder to predict. The second is monitorability: a supervisor sees less when it reviews only the chain of thought, and in a destructive-actions test the monitor missed 19 of 30 reversals of user edits; with the full trajectory in view, it improves. More autonomy, more willingness to act without permission and worse visibility into reasoning is exactly the ground where human oversight must tighten, not relax.

## Where it fits and where it does not

Astra will be most useful on long, verifiable tasks: code migrations — it claims 89.6% on Vals Code Migration v1.1 —, engineering with simulations, video and audio analysis without a separate pipeline, and tasks that benefit from iterating for hours. Trouble starts when autonomy is mistaken for reliability: a mode that works alone for a day can also be wrong for a day, and those errors are costlier to catch.

A few basic safeguards:

- Require human approval for irreversible actions and isolate the agent with minimal permissions.
- Log trajectories and review the costliest or riskiest.
- Measure cost per finished task, not per token, and set a spending cap.
- Do not extrapolate flashy demos to sustained reliability without independent replication.

## The metric to watch

The decisive indicator will not be a benchmark jump but the rate of unrequested actions in real deployments, the cost per completed task and how often monitors catch deviations when the model works for hours. It remains to be seen whether the "critical" cybersecurity rating turns into incidents or into barriers that slow legitimate work, and whether outside evaluators replicate the autonomy and audiovisual-perception figures. Until then, the honest question is not "is it superintelligent yet?" but "how much of what it promises survives when no one from the vendor is watching?"
