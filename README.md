# Engineering Harness

[![CI](https://github.com/GiviKDev/ai-driven-development/actions/workflows/ci.yml/badge.svg)](https://github.com/GiviKDev/ai-driven-development/actions/workflows/ci.yml)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

A build can run on every pull request and still
leave the merge button enabled when it fails.
How would you detect that across fifty repositories?

An engineering harness is the set of tools, rules
and feedback that guides a change from a developer
or an agent into production. The repository itself
is part of that system. Its settings can drift just
as easily as its infrastructure.

## Try a change that should fail

Use Node.js 22 or newer. No install, credentials or
network access are needed for this example.

```sh
node harness/check.mjs harness/baseline.json harness/repository.json harness/drift.json
```

The command exits with **1**. The search service
needs two reviews, a tenant isolation check and
production approval. Its extra accessibility check
stays in place. Compare the corrected snapshot and
run the tests.

```sh
node harness/check.mjs harness/baseline.json harness/repository.json harness/compliant.json
node --test harness/policy.test.mjs
```

The [example](harness/README.md) reads local files
and proposes additions. It has no provider access
and cannot modify a repository.

## Where to start

| Question | Working material |
| --- | --- |
| Which decisions belong to the team? | [Engineering harness](docs/harness.md) |
| How do we roll out a shared rule? | [Repository as code](docs/repository-as-code.md) |
| What can an agent change? | [Review skill](skills/review-harness/SKILL.md) |
| Can components ship independently? | [Delivery](docs/practices/012-delivery.md) |
| Did the background work finish? | [Journey verification](docs/methods/journey-verification/README.md) |

## Plugin

The [journey verification plugin](plugins/journey-verification/)
bundles an agent and four skills. Start with the
[registration journey](plugins/journey-verification/journeys/user-registration.md).
Define the expected outcome before running a walk.
Check the response, persisted effects and trace
coverage separately.

See the [plugin conventions](plugins/README.md) and
[roadmap](docs/practices/017-roadmap.md) for the
limits of the current implementation.

## Working in this repository

- Start with the [practice index](docs/README.md).
- Read the [contributor guide](CONTRIBUTING.md)
  and [code of conduct](CODE_OF_CONDUCT.md).
- Run `make setup` to install the local hooks.
  Run `make test-harness` for the policy example
  and `make pre-commit` for the repository checks.

[Engineering notes](https://givikdev.github.io/ai-driven-development/)
and [license](LICENSE).
