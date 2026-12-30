# The problem

A developer adds a background indexing worker.
An agent writes its tests and updates the pipeline.
All three changes pass review. The service returns
success when a document is queued. Hours later,
the document still cannot be found.

## What did we actually check?

- The tests proved the request was accepted.
- The deployment job published an artifact.
- Nobody checked which identity the worker used
  to access the index.
- The team had no alert for queued work that never
  reached a searchable state.

Faster implementation makes this gap easier to
miss. The author may be a person or an agent.
Neither can infer the production outcome from the
diff alone.

## Close the gap

Agree on the result before choosing a tool. Define
the maximum wait, the identities allowed to read
the document and how to surface a failed job.
Express repeatable constraints in code. Exercise
the complete path and preserve evidence of the
result.

Read the [principles](002-principles.md) and
[engineering harness](../harness.md).
