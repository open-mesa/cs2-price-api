# Quickstart

> https://cs2.sh/docs/quickstart

Get a free cs2.sh demo key and send your first CS2 price request in curl, Python, or TypeScript, then give an AI coding agent the docs and MCP server.

Send your first cs2.sh request with curl, Python, or TypeScript, then connect an AI coding agent such as Claude Code or Codex to the docs.

## Get an API key

Sign up and press Get demo key on your [dashboard](https://cs2.sh/dashboard) for a free 24-hour [demo key](pricing.md#demo-key), which can call every endpoint with 100 requests in total. A [plan](pricing.md) gives you a regular key on the same dashboard.

Put the key in the `CS2SH_API_KEY` environment variable, where the examples below and the SDKs read it:

```bash
export CS2SH_API_KEY="<your key>"
```

## Send a request

This request returns the latest prices of one item on every marketplace. Every plan and a demo key can send it.

curl:

```bash
curl https://api.cs2.sh/v1/prices/latest \
  -H "Authorization: Bearer $CS2SH_API_KEY" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{"items": ["AK-47 | Redline (Field-Tested)"]}'
```

Python, with the `cs2sh` SDK:

```bash
pip install cs2sh
```

```python
from cs2sh import Client

with Client() as client:
    resp = client.prices.latest(["AK-47 | Redline (Field-Tested)"])
    item = resp.items["AK-47 | Redline (Field-Tested)"]
    print(item.buff.ask, item.csfloat.ask)
```

TypeScript, with the `@cs2sh/client` SDK:

```bash
npm install @cs2sh/client
```

```ts
import { Client } from "@cs2sh/client";

const client = new Client();
const resp = await client.prices.latest({ items: ["AK-47 | Redline (Field-Tested)"] });
const item = resp.items["AK-47 | Redline (Field-Tested)"];
console.log(item.buff?.ask, item.csfloat?.ask);
```

The response, shortened to two of its eight sources:

```json
{
  "response_time": "2026-12-18T02:12:37.553642858Z",
  "currency": "USD",
  "items": {
    "AK-47 | Redline (Field-Tested)": {
      "market_hash_name": "AK-47 | Redline (Field-Tested)",
      "buff": {
        "updated_at": "2026-12-18T02:10:27Z",
        "collected_at": "2026-12-18T02:12:07.285Z",
        "ask": 22.93,
        "ask_volume": 8631,
        "bid": 21.76,
        "bid_volume": 167
      },
      "csfloat": {
        "updated_at": "2026-12-18T02:11:56.009Z",
        "collected_at": "2026-12-18T02:12:02.933Z",
        "ask": 21.7,
        "ask_volume": 3710,
        "bid": 21.4
      }
    }
  }
}
```

`ask` is the marketplace's lowest listing and `bid` its highest buy order, in USD. Item names, variants, currency, and errors work the same on every endpoint and are in [Using the API](using-the-api.md). Each marketplace's fields and refresh rate are in [Data Coverage](data-coverage.md).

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
