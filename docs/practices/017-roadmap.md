# Roadmap

## Available

- [Offline policy comparison](../../harness/README.md)
  with synthetic snapshots and automated tests.
- [Harness review skill](../../skills/review-harness/SKILL.md)
  for inspecting one change.
- [Journey verification](../../plugins/journey-verification/)
  with four skills, one agent and a sample journey.
- [Engineering practices](../README.md) and method
  specifications for verification and observability.

## Next experiments

1. Build a read-only provider adapter. Verify the
   branch, inherited rules, check publishers,
   environment approvals and bypass actors against
   a controlled test repository. Fail on incomplete
   access. Compare two successive snapshots.
2. Publish a versioned baseline with an immutable
   digest. Pilot an upgrade on two different stacks.
   Show a rollback that preserves local additions.
3. Run a sample journey across supported agent hosts.
   Publish a sanitized report with an intentionally
   missing span and an actual failed criterion.
4. Connect the trace analyzer to a read-only backend
   and test the same criteria in CI.

## Open questions

How should a temporary exception expire across many
repositories? How should an issue share usage costs
when several sessions and PRs overlap? See the
[open problems](016-open-problems.md).
