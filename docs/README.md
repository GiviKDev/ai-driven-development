# Documentation

Knowledge organized by the lifecycle of a software
project, from idea to evolution. Each document
describes one problem and the approaches that
address it.

## Start with one change

- [Engineering harness](harness.md) maps an agreed
  outcome to checks and runtime evidence.
- [Repository as code](repository-as-code.md)
  covers shared baselines and upgrades.
- [Policy example](../harness/README.md) compares
  a manifest with a host snapshot.

## How to read this

Start with the problem you have. The numbered
practices follow a typical project lifecycle.
The methods give detailed verification procedures.

## Practices

| Question | Practice |
| --- | --- |
| Where can a change go wrong? | [001-problem](practices/001-problem.md) |
| What should be enforced? | [002-principles](practices/002-principles.md) |
| What does success mean? | [003-problem-definition](practices/003-problem-definition.md) |
| Where does each component belong? | [004-project-structure](practices/004-project-structure.md) |
| What should survive a session? | [005-documentation](practices/005-documentation.md) |
| Which code conventions matter? | [006-coding-standards](practices/006-coding-standards.md) |
| How do agents find local guidance? | [007-ai-instructions](practices/007-ai-instructions.md) |
| What tools enforce the rules? | [008-tools](practices/008-tools.md) |
| What happens at runtime? | [009-observability](practices/009-observability.md) |
| What evidence do we trust? | [010-quality](practices/010-quality.md) |
| Which checks block a merge? | [011-automation](practices/011-automation.md) |
| How do we promote an artifact? | [012-delivery](practices/012-delivery.md) |
| How do we operate it? | [013-operation](practices/013-operation.md) |
| When should the design change? | [014-evolution](practices/014-evolution.md) |
| Which terms do we use? | [015-glossary](practices/015-glossary.md) |
| What remains unresolved? | [016-open-problems](practices/016-open-problems.md) |
| Which experiments come next? | [017-roadmap](practices/017-roadmap.md) |

## Methods

- [Journey verification](methods/journey-verification/README.md)
  follows a user flow and evaluates the outcome.
- [Trace analysis](methods/trace-analyzer/)
  compares observed operations with budgets.
- [Observability signals](methods/observability-signals/)
  lists findings for traces, logs and metrics.
