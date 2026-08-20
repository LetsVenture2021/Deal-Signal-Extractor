# Phase 0 — Verification Searches (retrieved before capability claims)

Verified sources consulted:
- Apple Shortcuts communication triggers and automation run controls:  
  https://support.apple.com/guide/shortcuts/communication-triggers-apdd711f9dff/ios  
  https://support.apple.com/guide/shortcuts/enable-or-disable-a-personal-automation-apd602971e63/ios
- n8n webhook + respond node behavior:  
  https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook  
  https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.respondtowebhook
- MCP specification and server/tool conventions:  
  https://modelcontextprotocol.io/specification/2025-03-26

Inline confidence notes:
- iOS unattended message-trigger behavior is **medium confidence** without device-level validation.
- n8n core webhook/respond behavior is **high confidence**.
- MCP tool-contract pattern is **high confidence**, SDK helper names are **medium confidence** pending exact package pin.

# Deliverables

1. **DealRecord schema (fully typed)**  
   `/schemas/deal-record.schema.json`
2. **Importable n8n workflow JSON + annotation**  
   `/workflows/deal-signal-extractor.n8n.json`  
   `/docs/n8n-workflow-annotations.md`
3. **iOS Shortcut assembly procedure (tap-by-tap)**  
   `/docs/ios-shortcut-assembly.md`
4. **Production extraction prompt**  
   `/prompts/extraction.prompt.md`
5. **Buy-box scoring configuration template**  
   `/config/buybox.template.json`
6. **MCP server scaffold with required tools**  
   `/mcp/server.js`
7. **Adversarial review section**  
   `/docs/adversarial-review.md`

# Phase alignment map
- Phase 1 (schema): implemented in `schemas/deal-record.schema.json`
- Phase 2 (extraction workflow): implemented in `workflows/deal-signal-extractor.n8n.json`
- Phase 3 (buy-box scoring): template in `config/buybox.template.json`, function in `src/scoring.js`
- Phase 4 (corpus intelligence path): persistence node in n8n + MCP `query_corpus` scaffold
- Phase 5 (watcher mode): documented in iOS assembly doc with constraint notes
- Phase 6 (transforms): represented by output contract + MCP query/score/export scaffolding
- Phase 7 (MCP wrapper): implemented tool contracts `extract_deals`, `score_deal`, `query_corpus`
