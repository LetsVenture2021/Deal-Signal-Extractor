export function extractDeals(input) {
  return {
    status: "scaffold",
    message: "Hook this function to n8n webhook payload normalization and LLM schema extraction.",
    input
  };
}

export function queryCorpus(filter) {
  return {
    status: "scaffold",
    message: "Connect this function to Postgres/SQLite corpus store on the n8n host.",
    filter
  };
}
