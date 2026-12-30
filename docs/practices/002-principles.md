# Principles

## Brief and alive

Keep one concept per file. Link it from a short
index. Replace obsolete guidance when behavior
changes. Put the reasoning behind important choices
in decision records. State the recommendation, its
scope and the evidence that would change it.

## Structured for both humans and AI

Keep shared rules at the root and language-specific
instructions near the component. Make the ownership
and command entry points easy to find. A person or
an agent should be able to load only the relevant
material.

## Enforceable over advisory

An instruction to use `Guid.CreateVersion7()` helps
an author choose an API. A configured analyzer can
reject a forbidden call. A required check can block
a merge when the analyzer fails. Each step has a
different responsibility.

Prove a gate with a failing example. Check the
effective branch policy and any bypass permissions.
Local hooks give fast feedback and can be skipped.

## Tooling as infrastructure

Expose repeatable operations through a small set of
commands. The [Makefile](../../Makefile) is one
example. Review changes to the commands, policies
and workflows that decide whether a change passes.
A familiar command can execute newly edited code.

Separate read-only inspection from privileged
actions. Keep deployment identities out of untrusted
builds. Keep the decision to grant an exception with
an accountable reviewer.

## Verification over trust

Define observable outcomes before implementation.
Use test results, traces and persisted effects to
check them. A trace can be sampled or incomplete.
If the evidence needed to evaluate a criterion is
missing, report it as unverified. Never count it
as a pass.

See [repository as code](../repository-as-code.md)
and [quality](010-quality.md).
