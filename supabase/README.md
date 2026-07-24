# Supabase

Local Supabase project config for SenseGrid OD Surveyer (Database, Auth,
Storage). **Foundation only:** config and empty migrations/seed. No schema yet.

## Prerequisites

Install the [Supabase CLI](https://supabase.com/docs/guides/cli) and Docker.

## Common commands

```bash
supabase start                 # start local stack (db/auth/studio)
supabase status                # print local URLs and keys
supabase migration new <name>  # create a new SQL migration
supabase db reset              # re-apply all migrations + seed.sql
supabase gen types typescript --local > ../packages/contracts/src/supabase.types.ts
```

The last command regenerates Supabase's TypeScript types into
`@sensegrid/contracts` once tables exist, keeping DB types in the shared contract
layer.
