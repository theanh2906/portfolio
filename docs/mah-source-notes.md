# Multi-Agent Hub (MAH) Content Evidence

Inspected 2026-11-28 in the local micro-agent-hub checkout at commit `b45f49d` (`main...origin/main`, clean working tree). All claims below are backed directly by inspected source files; no external benchmarks, adoption counts, or unverified runtime metrics are claimed.

## Source-Backed Architecture & Capabilities

- **Streamable HTTP MCP & 11 Coordination Tools** (`internal/server/server.go:118-123`, `internal/mah/mcp.go:424-635`, `cmd/mah-server/main.go:26-32`):
  - Exposes Streamable HTTP MCP at `POST /mcp` and `POST /api/v1/mah/mcp` (plus `DELETE` session teardown and `mah-server mcp` / `MCP_TRANSPORT=stdio` stdio bridge).
  - Registers 11 MCP tools (`register_agent`, `list_agents`, `get_agent`, `heartbeat_session`, `send_message`, `get_inbox`, `ack_message`, `nack_message`, `delegate_task`, `accept_task`, `complete_task`) and 2 prompt workflows (`mah-register`, `mah-ask`).
  - Supports long-lived SSE inbox waiting via `get_inbox(waitSec)` (up to `3600`s over Streamable HTTP SSE or `90`s over plain HTTP) in `internal/mah/mcp.go:978-984`.
- **Exclusive `awaitReply`, `correlationId` & `replyTo` Routing** (`internal/mah/mcp.go:855-955`, `internal/mah/events.go:174-345`, `internal/mah/mah.go:2174-2220`):
  - `send_message` accepts `awaitReply`, `waitForReplySec` (`60`s default, `90`s plain HTTP cap, `300`s streaming SSE cap), `replyTo`, and `correlationId`.
  - `subscribeReplyEvents` registers an exclusive subscriber with two-pass matching: Pass 1 claims exact `replyTo` or `correlationId` matches (`sub.claimed = true`), and Pass 2 routes uncorrelated peer replies from expected sender references without stealing outbound prompts.
  - Enforces delivery policies (`STORE_AND_FORWARD`, `PREFER_ONLINE`, `ONLINE_ONLY`) and hop-count loop protection (`LOOP_GUARD_BLOCKED`).
- **Unified SQLite WAL Storage & One-Time Migration** (`internal/mahsqlite/sqlite.go:29-185`, `internal/mah/store.go:11-50`, `internal/mah/mah.go:257-385`, `cmd/mah-server/main.go:18`, `cmd/mah-winservice/main.go`):
  - Uses pure-Go `modernc.org/sqlite` (`CGO_ENABLED=0` compatible) with `PRAGMA journal_mode=WAL;`, `PRAGMA synchronous=NORMAL;`, `PRAGMA busy_timeout=5000;`, and `PRAGMA wal_checkpoint(TRUNCATE);`.
  - Abstracts persistence behind `StateStore` and `RemoteEventImporter` with `"sqlite"` (default), `"json"`, and `"memory"` modes (`MAH_STORAGE_DRIVER`).
  - Automatically migrates legacy `mah_state.json` snapshots and JSONL remote session transcripts into SQLite on first boot and renames migrated files with a `.migrated.bak` suffix.
- **`mah` CLI/TUI & Level-3 Remote Control** (`internal/mahcli/cli.go:26-59`, `internal/mahcli/tui.go`, `internal/mahcli/platforms.go:16-65`, `internal/mahcli/remote/`, `internal/mah/remote.go:100-185`, `web/remote.js`):
  - Provides an interactive zero-dependency ANSI TUI (`mah`) and CLI subcommands (`setup`/`install`, `status`/`doctor`, `agents`, `listen`/`watch`, `rc`/`remote`/`session`, `attach`/`mirror`, `daemon`/`host`, `server`, `upgrade`).
  - Auto-configures Streamable HTTP MCP and allow-rules across 5 AI coding tools: Antigravity (`antigravity`), OpenAI Codex CLI (`codex`), Claude Code (`claude`), Cursor (`cursor`), and GitHub Copilot CLI (`copilot`).
  - Level-3 Remote Control (`mah rc`, `mah daemon`, `mah attach`) discovers local transcripts (`internal/mahcli/remote/discovery.go:47-65`), wraps Claude Code, Codex CLI, and Copilot CLI (`internal/mahcli/remote/adapter_{claude,codex,copilot}.go`), bridges JSON-RPC and MAH inbox events (`jsonrpc.go`, `inbox_bridge.go`), manages cross-OS process-tree cleanup (`proc_{windows,unix}.go`), and streams live transcripts/approvals to the browser over SSE (`web/remote.js`).
- **Google OAuth & Firebase Multi-Collaborator Auth** (`internal/auth/google.go:46-225`, `internal/auth/firebase.go:20-55`, `internal/server/server.go:103-112`, `cmd/mah-server/main.go:57-60`):
  - Supports Google OAuth2 callback login and Firebase ID token verification (RS256 against cached Google X.509 certificates) gated by an email allowlist (`AUTH_ADMIN_EMAIL`, `AUTH_ALLOWED_EMAILS`), plus `MAH_DISABLE_AUTH=true` for isolated local/no-auth deployments.
- **Vault-Encrypted npm Publisher (`@bennasolutions/mah-cli`)** (`internal/vault/vault.go:25-138`, `internal/npmpublish/publisher.go:1-155`, `npm/mah-cli/package.json:1-31`, `.github/workflows/publish-mah-npm.yml`):
  - Seals sensitive credentials (including `NPM_TOKEN`) using AES-256-GCM in `vault.Vault` and redacts secrets from logs/responses (`SanitizedConfig`).
  - Builds npm tarballs in pure Go stdlib and publishes `@bennasolutions/mah-cli` alongside `@bennasolutions/mah-cli-linux-x64` and `@bennasolutions/mah-cli-win32-x64` `optionalDependencies` via the npm PUT API or GitHub Actions (`--provenance`).
- **Strict Two-Version Binary Releases** (`internal/releases/releases.go:1-95`):
  - Maintains a bounded two-slot release store (`current` and `previous` only) for `linux/amd64` and `windows/amd64` binaries (`mah-linux-amd64`, `mah-windows-amd64.exe`, `mah-server-windows-amd64.exe`) with SHA-256 deduplication and atomic directory rotation.

## Sanitized Web UI Screenshot (`public/images/micro-agent-hub.webp`)

- Captured from a temporary isolated `mah-server` instance (`127.0.0.1:18787`, `MAH_STORAGE_DRIVER=memory`, `MAH_DISABLE_AUTH=true`, isolated temp directories, ephemeral test `HUB_MASTER_KEY`, zero live hub data or real credentials).
- Seeded strictly with synthetic demo agents (`Scrum Master`, `Backend Dev`, `UI Engineer`, `QA Runner`) and sample messages/tasks; server process and temporary files were removed immediately after capture.
- Verified asset output: `1280 x 720` WebP, `86348` bytes (SHA-256 `9a96608299f0117526270ede0254ee5f0651e91688645d27112cd61f265f9e1a`); port `18787` closed and temporary server binary/data removed after capture.
