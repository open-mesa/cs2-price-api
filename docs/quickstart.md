# Quickstart

> https://cs2.sh/docs/quickstart

Build with cs2.sh from an AI coding agent: get an API key, give the agent the docs in one line, and start building.

Build with cs2.sh from an AI coding agent such as Claude Code or Codex.

## Get an API key

Subscribe to a [plan](pricing.md), then copy your key from the [dashboard](https://cs2.sh/dashboard). To try the API first, sign up and press Get demo key on your [dashboard](https://cs2.sh/dashboard) for a free 24-hour Developer key.

## SDKs

cs2.sh has SDKs for Python, TypeScript, and Go. Their source and examples are on GitHub at [open-mesa/cs2sh-sdks](https://github.com/open-mesa/cs2sh-sdks).

| Language | Install |
| --- | --- |
| Python | `pip install cs2sh` |
| TypeScript | `npm install @cs2sh/client` |
| Go | `go get github.com/open-mesa/cs2sh-sdks/go` |

Each SDK reads your key from the `CS2SH_API_KEY` environment variable.

## Give your agent the docs

Paste this into your agent:

```text
Read https://cs2.sh/docs/quickstart.md and use the cs2.sh API.
```

Then ask for what you want to build.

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

## Docs for agents

| Resource | Contents |
| --- | --- |
| [`llms.txt`](https://cs2.sh/llms.txt) | An index of every docs page, with Markdown links. |
| [`llms-full.txt`](https://cs2.sh/llms-full.txt) | Every docs page in one Markdown file, including examples and API objects. |
| [`openapi.yaml`](https://cs2.sh/openapi.yaml) | The OpenAPI 3.1 spec. |
| Any docs URL plus `.md` | That page in Markdown, such as [data-coverage.md](data-coverage.md). |
| [`agent-card.json`](https://cs2.sh/.well-known/agent-card.json) | The base URL, authentication, rate limits, and every `/v1` endpoint with the plans that can call it. |
| [`GET /v1/live/capabilities`](live-capabilities.md) | The JSON Schema for every live request and response, with each operation's filters, sort fields, and an example body. |

## Agent instructions

- Send requests to `https://api.cs2.sh` with `Authorization: Bearer <key>` and `Accept-Encoding: gzip`.
- Keep the key on the server. Don't put it in browser or client code.
- Call [`GET /v1/account`](account.md) first. It returns the key's plan, its limits, and the endpoints it can call.
- Find the endpoints the task needs in [llms.txt](https://cs2.sh/llms.txt).
- Build each live request body from `GET /v1/live/capabilities?market=<market>&operation=<operation>`.
- Handle errors by status:
  - `400`: the `message` and `details` say what to fix.
  - `401`: the key is missing, malformed, invalid, or expired.
  - `403` with `error` set to `forbidden`: the plan doesn't include the endpoint.
  - `429` from a live endpoint: wait `details.retry_after_seconds`, then retry.
  - Any other `429`: retry with a bounded delay.
