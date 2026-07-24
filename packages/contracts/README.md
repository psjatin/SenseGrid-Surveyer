# @sensegrid/contracts

The **wire-format source of truth**. Zod schemas here define what crosses the
network between the dashboard, the backend, and the surveyor app.

- The **dashboard** imports these schemas to validate/parse API responses.
- The **backend** uses them for DTO validation and to derive its OpenAPI spec.
- The **surveyor app** (React Native + Expo, TypeScript) imports this package
  directly — the same source, no generated models — so all three clients share
  one contract with zero drift.

Foundation scope only: primitives (`uuid`, pagination), the error envelope, and
the health contract. **No survey/domain features yet.**

## Rules

1. A schema is the source of truth; derive TypeScript types with `z.infer`,
   never hand-write a parallel `interface`.
2. Breaking a schema is a breaking API change — version deliberately.
