# Delivery

A release must answer three questions. What changed?
Which artifact ran? How can the owner recover?

## Release by component

Use short-lived branches and reviewed pull requests
into a protected main branch. In a monorepo, map
changes to components and their dependents. When
the impact is unknown, widen validation. A shared
schema change can affect both the API and a worker.

Give each deployable its own pipeline, owner and
version. Use semantic versions for public contracts
and derive release notes from reviewed changes.
Coordinate releases only where compatibility
requires it.

## Build once and promote

Build a tested artifact from a known revision.
Record its digest, component version, dependencies
and test results in a release manifest. Promote the
same digest through environments. Bind configuration
and secrets at deployment. Verify the running digest
and a critical user journey after rollout.

## Infrastructure as code

Capture networking, identities, environments,
runners and observability in versioned modules.
Import existing resources before taking ownership.
Inspect a plan for replacements, privilege changes
and state moves. Protect plan files and remote state.

Require approval for the exact plan and target.
Replan and review if the input revision or state
has changed. Serialize writers per state or target.
A newer commit can supersede a test run. Cancelling
an active apply can leave partial infrastructure.

## Recovery

Pause promotion on a failed journey. Prefer the
last verified digest when storage and contracts
remain compatible. Use expand-and-contract migrations
to keep rollback possible. For irreversible changes,
prepare a tested recovery or forward fix before
deployment. Inspect actual infrastructure after an
interruption before planning the next change.

Continue with [operation](013-operation.md).
