# Glossary

Definitions of terms used across the repository.

## Loop

The pattern that connects evolution back to
problem definition. Documents in `docs/` are
numbered in the order they typically appear in a
project, but actual traversal jumps between them
as problems arise. See
[014-evolution.md](014-evolution.md).

## Problem Definition

The set of artifacts describing what is being
built, for whom, and what success looks like. See
[003-problem-definition.md](003-problem-definition.md).

## Instruction File

Guidance for a person or agent working in a given
scope. Discovery and precedence depend on the host.
See [AI instructions](007-ai-instructions.md).

## Prompt Engineering

Designing task-level prompts so AI understands the
goal, constraints, expected output, examples, and
validation step. Useful for one focused task. Not a
substitute for project memory.

## Context Engineering

Designing what context reaches AI and when. Docs,
instructions, skills, agents, and plugins are all
context mechanisms. Good context is scoped narrowly
enough to stay relevant.

## Engineering Harness

The tools, rules and feedback used to move a change
from intent through delivery and verification.
A test harness exercises a specific system within
that wider process. See [the guide](../harness.md).

## Harness Engineering

Designing and maintaining those controls. This
includes checking whether a failing test actually
blocks a merge and whether runtime evidence covers
the user outcome.

## Repository as Code

Versioning the intended repository settings and
comparing them against effective host settings.
See [the rollout guide](../repository-as-code.md).

## Baseline

The shared minimum that a repository selects by
version. Local additions can strengthen that floor.

## Drift

A difference between observed and intended state.
The offline example reports unmet minimums only.

## Callable Surface

The interface through which a system is exercised
programmatically. MCP server, REST API, gRPC,
CLI, library API. The surface that journey
verification walks.

## Journey

A defined sequence of steps that exercises a
user-facing flow through the callable surface. A
journey follows a real user intent, not a
technical edge case.

## Walk

The act of executing a journey against a live
system. The walker (often an AI agent) follows
journey steps, collects responses and trace IDs,
and produces a walk report.

## Walk Report

Structured output of a walk: pass/fail per step,
findings, trace IDs, overall result. Evidence,
not opinion.

## Evaluation Criteria

Binary checks (PASS/FAIL, no partial credit)
applied to a walk report. Organized by scope:
functional, performance, security,
observability.

## Trace

A distributed trace (OpenTelemetry or equivalent)
capturing the internal execution path of an
operation. In quality verification, traces are
evidence that may be incomplete.

## Span

A single unit of work in a trace. Has name,
duration, attributes, parent-child relationship.

## Black Box / White Box

Modes of walking a journey. Black box: only
callable surface responses are visible. White
box: traces and internal state also visible.
Black box first prevents rationalization of
functional failures from internal context.

## Quality Gate

An automated check that must pass before code
proceeds (commit, push, merge, release). See
[011-automation.md](011-automation.md).

## Decision Record

A short document capturing why a non-obvious
choice was made. Written when the decision is
fresh.

## Practice System

A set of documented problems, approaches, methods,
and tools organized by project lifecycle. Not a
framework or library -- a system of practices that
evolves with the projects it supports.

## Enforcement Ladder

Guidance helps the author. A check detects a
violation. A gate blocks an action. Verify each
boundary independently. See the
[principles](002-principles.md).

## Budget

A numeric threshold for a trace metric (e.g.,
DB queries <= 5, response time < 500ms). Used in
trace analysis and evaluation criteria to make
quality checks binary: the metric is within
budget or it violates.
