import { extractDeals, queryCorpus } from "../src/extractor.js";
import { scoreDeal } from "../src/scoring.js";

export const tools = [
  {
    name: "extract_deals",
    description: "Extract DealRecord[] from normalized message thread text or screenshot OCR payload.",
    inputSchema: {
      type: "object",
      required: ["input"],
      properties: {
        input: {
          type: "object",
          required: ["mode", "payload"],
          properties: {
            mode: { type: "string", enum: ["thread_text", "screenshot_image"] },
            payload: { type: ["string", "object"] }
          }
        }
      }
    },
    handler: ({ input }) => extractDeals(input)
  },
  {
    name: "score_deal",
    description: "Score one DealRecord against a buy-box configuration.",
    inputSchema: {
      type: "object",
      required: ["record", "buybox"],
      properties: {
        record: { type: "object" },
        buybox: { type: "object" }
      }
    },
    handler: ({ record, buybox }) => scoreDeal(record, buybox)
  },
  {
    name: "query_corpus",
    description: "Query stored extraction corpus with structured filters.",
    inputSchema: {
      type: "object",
      required: ["filter"],
      properties: {
        filter: { type: "object" }
      }
    },
    handler: ({ filter }) => queryCorpus(filter)
  }
];

export function dispatchTool(name, args) {
  const tool = tools.find((t) => t.name === name);
  if (!tool) throw new Error(`Unknown tool: ${name}`);
  return tool.handler(args ?? {});
}

if (process.argv[1] && process.argv[1].endsWith("server.js")) {
  process.stdout.write(
    JSON.stringify({
      status: "scaffold",
      message: "Wire this module into the official MCP SDK server transport (stdio/http) for deployment.",
      tools: tools.map((t) => ({ name: t.name, description: t.description }))
    })
  );
}
