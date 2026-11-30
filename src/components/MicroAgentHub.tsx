import { ArrowUpRight, ChevronDown, Database, MessageSquareShare, Terminal, ZoomIn } from 'lucide-react';

const capabilities = [
  {
    icon: MessageSquareShare,
    title: 'Cross-session MCP control plane',
    description: '11 Streamable HTTP tools on POST /mcp with durable agent inboxes, SSE keepalive and exclusive awaitReply correlation routing.',
  },
  {
    icon: Terminal,
    title: 'Multi-harness CLI & remote control',
    description: 'Interactive mah CLI/TUI configures Antigravity, Codex, Claude Code, Copilot and Cursor, plus mah rc, attach and daemon sessions.',
  },
  {
    icon: Database,
    title: 'SQLite WAL & distribution',
    description: 'Pure-Go binary (CGO_ENABLED=0) with zero-downtime JSON/JSONL migration, Google/Firebase auth gate and built-in npm publisher.',
  },
];

export function MicroAgentHub() {
  return (
    <article className="featured-project" aria-labelledby="micro-agent-hub-title">
      <div className="featured-meta"><span>Featured project</span><span>Open source · Go &amp; MCP</span></div>
      <h3 id="micro-agent-hub-title">Multi-Agent Hub (MAH)</h3>
      <p className="featured-lead">A zero-binary cross-session MCP control plane for AI coding agents.</p>
      <p className="featured-description">Coordinate Antigravity, Codex, Claude Code, Copilot and Cursor sessions over Streamable HTTP MCP and SSE. Durable inboxes, task fencing and Level-3 remote control run from a single-codebase Go server backed by SQLite WAL.</p>
      <p className="tech-line">Go / Streamable HTTP MCP / SQLite WAL / SSE / CLI &amp; TUI / Docker</p>
      <div className="featured-links">
        <a className="text-link" href="https://mah.bennasolutions.com" target="_blank" rel="noreferrer">Visit live project<ArrowUpRight size={16} aria-hidden="true" /></a>
        <a className="text-link" href="https://github.com/theanh2906/micro-agent-hub" target="_blank" rel="noreferrer">GitHub repository<ArrowUpRight size={16} aria-hidden="true" /></a>
        <a className="text-link" href="https://www.npmjs.com/package/@bennasolutions/mah-cli" target="_blank" rel="noreferrer">npm package<ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <figure className="featured-image">
        <a href="/images/micro-agent-hub.webp" target="_blank" rel="noreferrer" aria-label="Open Multi-Agent Hub web console screenshot at full size in a new tab">
          <img src="/images/micro-agent-hub.webp" alt="Multi-Agent Hub web console showing registered AI agents, live session status, inbox routing and remote control" width="1280" height="720" loading="lazy" />
          <span className="image-zoom" title="Open full-size screenshot"><ZoomIn size={19} /></span>
        </a>
        <figcaption>Multi-Agent Hub web console · Local snapshot</figcaption>
      </figure>
      <div className="featured-capabilities">
        {capabilities.map(({ icon: Icon, title, description }) => (
          <div key={title}><Icon size={20} aria-hidden="true" /><h4>{title}</h4><p>{description}</p></div>
        ))}
      </div>
      <details className="featured-case-study">
        <summary>Engineering case study<ChevronDown size={16} /></summary>
        <dl>
          <div><dt>The problem</dt><dd>AI coding sessions across different editors and CLIs run in isolated contexts. Without a shared control plane, teams lack durable message handoffs, session presence leases and safe task claiming.</dd></div>
          <div><dt>The approach</dt><dd>A single-codebase Go 1.22 server powers both Cloud Docker deployments and an On-Prem Windows Service from shared domain logic. Clients connect directly over Streamable HTTP MCP with long-lived SSE standby listeners.</dd></div>
          <div><dt>Protocol &amp; reliability</dt><dd>Exclusive awaitReply claiming prevents duplicate wakes across concurrent get_inbox listeners while connection and assignment generations fence stale workers. Embedded SQLite WAL imports legacy JSON/JSONL transcripts on startup and runs a truncate checkpoint on shutdown.</dd></div>
          <div><dt>Distribution &amp; operations</dt><dd>The @bennasolutions/mah-cli npm package wraps prebuilt Linux and Windows binaries with zero postinstall scripts alongside SHA-256 self-upgrades. Cloud deployments gate the embedded web console behind Google/Firebase allowlists and include an encrypted npm registry publisher.</dd></div>
        </dl>
      </details>
    </article>
  );
}
