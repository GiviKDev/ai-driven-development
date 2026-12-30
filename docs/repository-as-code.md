# Repository as code

A repository has two sources of behavior. Files
define workflows. The host decides which branches,
checks, environments and identities control a merge
or deployment. Review changes to both.

## Ownership

The platform team publishes a small number of
baselines with migration notes. Each repository
pins one release and declares local additions.
The service owner reviews upgrades. Keep a record
of the effective version across repositories.

For live use, pin the source by immutable revision
or verified digest. A version string alone cannot
prevent silent changes. Validate the manifest
against a trusted baseline outside the pull request
that proposes an edit to it.

## Roll out a new required check

1. Add the check to a shared workflow. Pin it in a
   pilot repository. Confirm the expected publisher,
   check name and behavior on every merge path.
2. Run in report mode. Test an intentional failure
   and a change outside the service directory.
   A filtered workflow can leave a required check
   pending forever. Use a stable final job that
   verifies which work was required and completed.
3. Publish the new baseline. Open upgrade PRs in
   small batches. Include the effective diff, local
   additions and expected rollback in each PR.
4. Read effective rules for the exact branch.
   Include inherited rules, bypass actors, review
   requirements and environment protections.
   Stop on partial visibility or stale data.
5. Review the plan. A separate authorized identity
   should recheck the revision before applying it.
   Refuse stale plans. Read back the settings and
   require a clean comparison.
6. Recheck on a schedule. An administrator can
   change a setting without pushing a commit.

## Exceptions and rollback

A legitimate exception needs an owner, reason,
scope, expiry and compensating check. Keep it under
independent review. Expiry must trigger a finding.
The [offline example](../harness/README.md) has no
exception mechanism. Unknown fields fail validation.

When retiring a check, remove the requirement before
removing the workflow. Review deletions separately.
Reverting a manifest alone cannot restore live
settings. Reconcile and verify the previous state.

## Avoid circular enforcement

If a PR can replace both the policy and the job
that checks it, a green result offers little
assurance. Protect shared workflows, rule changes
and deployment credentials independently. Give
the planner read access only. Keep write access
out of untrusted builds.
