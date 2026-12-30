# Repository policy example

The platform team maintains a baseline. The search
team selects its version and adds a tenant isolation
check. The snapshot describes what the host requires
on the target branch, even when a workflow file
suggests something different.

## Inputs

- [baseline.json](baseline.json) sets a review floor,
  required checks and deployment approvals.
- [repository.json](repository.json) names the target,
  selects the exact baseline and adds requirements.
- [drift.json](drift.json) and
  [compliant.json](compliant.json) are synthetic
  snapshots before and after remediation.

A protected environment here means an independent
approval is required before deployment. A required
check is a blocking check. Presence in a list of
workflow runs is insufficient for either claim.

## Run from the repository root

```sh
make check-harness
make test-harness
```

The next example deliberately fails. Use the CLI
directly when distinguishing drift from bad input.
Make can map a failing recipe to its own exit code.

```sh
node harness/check.mjs harness/baseline.json harness/repository.json harness/drift.json
```

| CLI status | Meaning |
| --- | --- |
| 0 | All modeled requirements hold. |
| 1 | Review the proposed changes. |
| 2 | Fix the input or obtain complete evidence. |

## Read the plan

The [resolver](policy.mjs) takes the higher review
count and the union of both sets of requirements.
The `expected` object is a minimum. Replacing host
settings with it would drop the accessibility check.
Only `changes` describes the missing controls.

Try deleting `protectedEnvironments` from a copy of
the snapshot. The CLI rejects the incomplete input.
An empty list instead asserts that the collector
found no protected environments.

## Limits

A matching version label does not verify the bytes.
A real deployment must verify the baseline source,
snapshot freshness, check provider identities,
ruleset scope and bypass permissions separately.
The example has no live collector or apply mode.
Use [the rollout guide](../docs/repository-as-code.md)
before designing an adapter.
