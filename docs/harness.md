# Engineering harness

Start with a failure the team wants to prevent.
For a search service, a successful upload can hide
a failed indexing job. A second failure is worse.
Another tenant can find the document.

## Discover before standardizing

Walk one change from issue to production. Find the
component owners, trust boundaries, build commands
and deployment identities. Try the failing case.
Question the proposed fix if a smaller check would
catch the same failure. Agree on an observable
outcome with the owner before automating it.

## Everything as code

Put repeatable decisions under review. For each
one, name the source, the enforcement point and the
evidence that shows it worked.

| Decision | Source | Evidence |
| --- | --- | --- |
| Which modules may import storage? | Dependency rules | Forbidden import fails CI |
| Which checks must pass? | Repository manifest | Effective branch rules match |
| Who can read an index? | Infrastructure modules | Access test for each identity |
| Which tools can an agent invoke? | Tool allowlist and roles | Unauthorized call denied |
| What goes to production? | Release manifest | Running digest matches build |
| Did indexing finish? | Journey criteria | Search result and worker trace |

Keep secret values, raw prompts and customer data
out of Git. Version references to secrets and
access policies. Keep operational state in its
own protected store.

## Central minimum, local decisions

Share a small set of versioned policies, reusable
workflows and tool packages. Use a blueprint only
when repositories really share the same structure.
A template cannot update an existing repository.

A monorepo might have a .NET API, a TypeScript UI
and Terraform modules. Give each its own formatter,
analyzers, dependency rules, release and owner.
Keep root instructions short. Put path-specific
guidance near the code. A shared contract change
must also test downstream consumers.

Expose the same named commands to developers,
agents and CI. Run cheap checks during editing.
Require the relevant checks on the merge path.
Protect changes to the checks themselves.

## Give agents bounded responsibilities

Instructions explain constraints. A skill packages
a repeatable task. A plugin groups skills, agents
and tools that need to ship together. MCP exposes
an integration surface. Grant permissions at the
tool and service boundaries.

For example, an agent can discover which services
use a retired workflow and prepare migration PRs.
A deterministic check verifies each result.
The owner reviews changes to permissions and
decides whether an exception is justified.

## Verify the user outcome

Upload a synthetic document as tenant A. Wait for a
bounded indexing interval. Query as A and then B.
Require a hit for A and no disclosure to B. Correlate
the request and worker spans. A missing worker span
leaves the trace criterion unverified even if both
search results look right.

Track the time from upload to discovery. For agent
work, link issue, session and PR identifiers where
available. Record model usage with its source and
coverage. Leave unavailable usage unknown. A shared
session may span several issues, so counting its
full cost against each one inflates the total.

See [repository as code](repository-as-code.md) and
[delivery](practices/012-delivery.md).
