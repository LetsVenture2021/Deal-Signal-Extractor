# n8n Workflow Annotation (Node-by-Node)

1. **Webhook Trigger** (`n8n-nodes-base.webhook`)  
   Receives Apple Shortcut POST payload (thread text or screenshot base64).
2. **Normalize Payload** (`n8n-nodes-base.set`)  
   Canonicalizes mode, thread text, screenshot payload, and source thread id.
3. **Extract Deals (Claude)** (`n8n-nodes-base.httpRequest`)  
   Sends normalized payload to Claude extraction endpoint with structured-output expectation.
4. **Validate Schema + Confidence** (`n8n-nodes-base.code`)  
   Enforces array output and provenance minimums before scoring/persistence.
5. **Score Buy Box** (`n8n-nodes-base.code`)  
   Applies/scaffolds scoring pass; intended to call MCP `score_deal` in production wiring.
6. **Persist to Postgres** (`n8n-nodes-base.postgres`)  
   Stores raw DealRecord and scoring payload in local corpus table.
7. **Respond to Webhook** (`n8n-nodes-base.respondToWebhook`)  
   Returns synchronous ack to Shortcut caller with processed count.
