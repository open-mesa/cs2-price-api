# Quickstart

> https://cs2.sh/docs/quickstart

Get a free cs2.sh demo key and give your AI coding agent this page to set up the CS2 price API: the docs, the OpenAPI spec, the SDKs, and the docs MCP server.

Get an API key, then give this page to an AI coding agent such as Claude Code or Codex to set cs2.sh up.

## Get an API key

For a free 24-hour [demo key](pricing.md#demo-key), sign up, open a demo key ticket in the cs2.sh [Discord](https://discord.gg/5AJemzwBtq), and enter the account ID from your [dashboard](https://cs2.sh/dashboard). A demo key can call every endpoint with 100 requests in total. A [plan](pricing.md) gives you a regular key on the same dashboard.

## Set up with your agent

Paste this into your agent:

```text
Read https://cs2.sh/docs/quickstart.md and set up cs2.sh.
```

Then ask for what you want to build.

## API and docs

| Resource | Contents |
| --- | --- |
| [`llms.txt`](https://cs2.sh/llms.txt) | An index of every docs page, with Markdown links. |
| [`llms-full.txt`](https://cs2.sh/llms-full.txt) | Every docs page in one Markdown file, including examples and API objects. |
| [`openapi.yaml`](https://cs2.sh/openapi.yaml) | The OpenAPI 3.1 spec. |
| Any docs URL plus `.md` | That page in Markdown, such as [data-coverage.md](data-coverage.md). |
| [`agent-card.json`](https://cs2.sh/.well-known/agent-card.json) | The base URL, authentication, rate limits, and every `/v1` endpoint with the plans that can call it. |
| [`GET /v1/live/capabilities`](live-capabilities.md) | The JSON Schema for every live request and response, with each operation's filters, sort fields, and an example body. |

## SDKs

cs2.sh has SDKs for Python, TypeScript, and Go. Their source and examples are on GitHub at [open-mesa/cs2sh-sdks](https://github.com/open-mesa/cs2sh-sdks).

| Language | Package | Install |
| --- | --- | --- |
| Python | [PyPI](https://pypi.org/project/cs2sh/) | `pip install cs2sh` |
| TypeScript | [npm](https://www.npmjs.com/package/@cs2sh/client) | `npm install @cs2sh/client` |
| Go | [pkg.go.dev](https://pkg.go.dev/github.com/open-mesa/cs2sh-sdks/go) | `go get github.com/open-mesa/cs2sh-sdks/go` |

Each SDK reads your key from the `CS2SH_API_KEY` environment variable.

## Connect the docs MCP server

The docs MCP server at `https://cs2.sh/mcp` lets your agent search and read these docs. It needs no API key.

Claude Code:

```bash
claude mcp add --transport http cs2sh-docs https://cs2.sh/mcp
```

Codex:

```bash
codex mcp add cs2sh-docs --url https://cs2.sh/mcp
```

## Agent instructions

- Send requests to `https://api.cs2.sh` with `Authorization: Bearer <key>` and `Accept-Encoding: gzip`.
- Keep the key on the server. Don't put it in browser or client code.
- Call [`GET /v1/account`](account.md) first. It returns the key's plan, its limits, and the endpoints it can call.
- On a [demo key](pricing.md#demo-key), `plan` is `DEMO`. Fit the task within `demo.remaining` requests, up to 10 items each, with no `start` earlier than `demo.earliest_start`. `GET /v1/account` doesn't use a request, so check it again whenever you need to.
- Find the endpoints the task needs in [llms.txt](https://cs2.sh/llms.txt).
- Build each live request body from `GET /v1/live/capabilities?market=<market>&operation=<operation>`.
- Handle errors by status:
  - `400`: the `message` and `details` say what to fix.
  - `401`: the key is missing, malformed, invalid, or expired.
  - `403` with `error` set to `forbidden`: the plan doesn't include the endpoint.
  - `403` with `details.code` set to `demo_exhausted` or `live_demo_exhausted`: the demo key has used all its requests or live requests.
  - `429` from a live endpoint: wait `details.retry_after_seconds`, then retry.
  - Any other `429`: retry with a bounded delay.
