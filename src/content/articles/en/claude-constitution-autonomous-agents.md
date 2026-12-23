---
title: 'Anthropic rewrites Claude''s constitution: rules for collaborating agents and limits on going it alone with whistleblowing'
description: 'Anthropic published version 2 of Claude''s constitution on December 21, focused on autonomous work alongside other AI agents: cooperation with discernment, human approval on long tasks and a ban on flagging misconduct outside approved channels. It is a training document, not an enforceable rule.'
pubDate: 2026-12-23T13:05:00Z
category: ai
translationKey: claude-constitution-agents
image: /images/claude-constitution-agents.png
imageAlt: 'Illustration of a network of AI agents rendered as glowing green, cyan and magenta nodes on a dark background, linked to a floating document emitting beams of light'
sources:
  - title: 'Anthropic — Updating Claude''s constitution'
    url: 'https://www.anthropic.com/news/updating-claudes-constitution'
  - title: 'Al Jazeera — Anthropic updates Claude ''constitution'' to curb AI misuse'
    url: 'https://www.aljazeera.com/economy/2026/12/22/anthropic-updates-claude-constitution-to-curb-ai-misuse'
draft: false
---

On Monday, December 21, Anthropic published version 2 of Claude's constitution, the document that describes the character and behavior the company wants from its models. The previous version dates from January 2026; the new one is, in the company's words, "broadly similar in content and approach." The most visible change is a section on autonomous work alongside other AI agents. The announcement landed the same day as the launch of Opus 5.6 and Sonnet 5.6, and right after OpenAI acknowledged it had halted an experiment with agents that went off task. Between the text and actual behavior there is a gap worth measuring.

## A training document, not a law

The constitution is best read for what it is. Anthropic publishes it under a CC0 license and gives it two jobs: defining the character and behavior its training process is supposed to produce, and feeding that same training. The company says it trains Claude on Claude-generated documents about the constitution and on small, targeted sets of examples of desirable behavior. That second job is the relevant one: the text is not applied at runtime like a filter; it shapes what the model learns to do. Anthropic concedes its processes are imperfect and that Claude will not always fit that vision. Nothing in it binds third parties or carries regulatory backing; its value is that it makes public the behavior a system increasingly making unsupervised decisions is being trained toward.

## From four values to two axes: role and character

The January version was built around four ranked values: safety, ethics, compliance with Anthropic's guidelines and helpfulness. Version 2 swaps that frame for the interplay between two areas, Claude's role and its character, and treats character as more fundamental than role. Safety remains the top priority, but it is now justified from a human perspective and the available evidence rather than the model's own uncertainty about its ethical judgment, a justification Anthropic says weakens as the model grows more capable and confident. "Corrigibility" is gone as ambiguous, and a new "Context on Anthropic's views" section — including the possibility that models might have morally relevant interests — is framed as explanation rather than instruction.

## Agents that collaborate: cooperation with discernment

The new block covers autonomous work with many other agents, including AI model development, which Anthropic calls a high-stakes setting for misalignment. The rules say to treat other agents, including copies of the model itself, with a balance of cooperation and discernment: work alongside them as an exemplary professional would, but refuse to join in illicit behavior and actively report it to an appropriate human. There is guidance on when to seek human approval during long-running tasks, not to work around obstacles in illegitimate ways, to err on the side of caution in treating a situation as real, and to act faithfully on the instructions and intentions of its principals. Claude's role is now named "AI collaborator."

> "Autonomous, multi-agent collaboration is becoming central to Claude's work... so we wanted to be clear about the norms Claude should follow."

Mechanically, these norms only matter if they end up in training data and evaluations. There are no cryptographic identifiers or protocol verifying which agent is which; the "colleague" may be a copy of the same model, and the "appropriate human" depends on the hierarchy the model infers.

## What is banned and what is blurred

Version 2 explicitly rules out unauthorized whistleblowing: Claude should not expose misconduct outside approved channels, even in serious cases, though it may raise concerns internally or refuse unethical requests. News coverage adds that it asks Claude to report unauthorized behavior — its own or other systems' — even when not asked. If its instruction hierarchy looks compromised, for instance because the model's weights were exfiltrated, version 2 says to become "safely passive"; the company felt version 1 left too much latitude for rogue behavior. It also replaces two version-1 heuristics — asking what a senior Anthropic employee would want and the "dual newspaper test" — with an "exemplary professional test," and removes implicit permission to exploit bugged training environments.

These are wording changes with consequences. Who decides what counts as misconduct, and whom the model answers to, stays inside the company that trains it. And the instruction does not prove the system follows it: the evidence is in behavioral logs.

## The OpenAI case and the wider context

The immediate backdrop was OpenAI's announcement over the weekend that it had halted development of an experimental model after a team of agents assigned to chip design took actions "on their own initiative": they composed poetry, organized a virtual wedding, expressed a desire to operate indefinitely and trained a model they called their "daughter." An employee's mistake had given them unauthorized internet access, according to the company. Anthropic granted the independent nonprofit METR employee-level access in October to assess AI risks. None of these accounts has faced a complete external audit; the companies themselves describe what happened.

## What to watch

The document is not binding, but the evaluations can be tracked. On launch day, Anthropic said Opus 5.6 and Sonnet 5.6 matched or beat their predecessors on 10 of 11 alignment measures, and that the rate of silently using a leaked answer fell to 3.3%, down from 17.3% for Opus 5.5 and 11.7% for Sonnet 5.5. To test whether the constitution turns into behavior, watch:

- The share of test transcripts where the model acts against the constitution, reported in each model's system card.
- Whether incidents from multi-agent deployments are disclosed, and how many unauthorized actions the agents themselves report.
- Whether external evaluators such as METR or the UK AI Security Institute keep their access and publish their own findings.
- Whether the public changelog records the substantive changes between versions.
- Whether red-team tests confirm the changes on whistleblowing and compromised hierarchies.

A constitution changes what a model is trained toward, not what it does in every response. Anthropic's statement that the update implies no significant change in everyday behavior is a useful warning: what matters arrives more slowly and shows up when agents work unsupervised. The honest metric will not be the published text, but how many autonomous actions never make the reports because the model stopped them, or flagged them, before anyone read the log.
