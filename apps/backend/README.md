# @sensegrid/backend

NestJS API for SenseGrid OD Surveyer. **Foundation only:** app bootstrap, global
prefix `/api`, CORS, a global `ValidationPipe`, Swagger, and a single `/health`
endpoint. No business modules yet.

## Why the health endpoint matters now

It exercises the full path that every future endpoint follows: a controller, a
DTO, Swagger metadata, and a contract test asserting the response matches
`@sensegrid/contracts`. The OpenAPI document at `/api/docs` is human/external API
documentation; the TypeScript clients (dashboard, surveyor app) import
`@sensegrid/contracts` directly rather than consuming generated models.

## Run

```bash
cp .env.example .env
pnpm --filter @sensegrid/backend dev     # http://localhost:3333, docs at /api/docs
```

## Scripts

`dev` · `build` · `start` · `lint` · `typecheck` · `test`
