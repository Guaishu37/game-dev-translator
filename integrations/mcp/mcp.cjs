#!/usr/bin/env node
// Minimal newline-delimited stdio server. No port, network, workspace or API key.
const fs = require("node:fs");
const path = require("node:path");
const api = require(
  fs.existsSync(path.join(__dirname, "gamelex.js"))
    ? "./gamelex.js"
    : "../../core/gamelex.js",
);
const pkg = require(
  fs.existsSync(path.join(__dirname, "package.json"))
    ? "./package.json"
    : "../../package.json",
);
const versions = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const info = { name: "gamelex", version: pkg.version };
if (process.argv[2] === "--config") {
  console.log(
    JSON.stringify(
      {
        mcpServers: {
          gamelex: { command: process.execPath, args: [__filename] },
        },
      },
      null,
      2,
    ),
  );
  process.exit(0);
}
let initialized = false,
  ready = false,
  negotiated = versions[0];
function reply(id, result, error) {
  process.stdout.write(
    JSON.stringify({ jsonrpc: "2.0", id, result, error }) + "\n",
  );
}
function failure(id, code, message) {
  reply(id, undefined, { code, message });
}
function handle(line) {
  let r;
  try {
    r = JSON.parse(line);
  } catch {
    return failure(null, -32700, "Parse error");
  }
  if (
    !r ||
    r.jsonrpc !== "2.0" ||
    typeof r.method !== "string" ||
    !(r.id === undefined || ["number", "string"].includes(typeof r.id))
  )
    return failure(null, -32600, "Invalid Request");
  const { id, method, params } = r;
  if (id === undefined) {
    if (method === "notifications/initialized" && initialized) ready = true;
    return;
  }
  if (method === "ping") return reply(id, {});
  if (method === "initialize") {
    if (typeof params?.protocolVersion !== "string")
      return failure(id, -32602, "Missing protocolVersion");
    initialized = true;
    ready = false;
    negotiated = versions.includes(params.protocolVersion)
      ? params.protocolVersion
      : versions[0];
    return reply(id, {
      protocolVersion: negotiated,
      serverInfo: info,
      capabilities: { tools: { listChanged: false } },
    });
  }
  if (!ready) return failure(id, -32002, "Not initialized");
  if (method === "tools/list")
    return reply(id, {
      tools: api.definitions.map(({ name, description, parameters }) => ({
        name,
        description,
        inputSchema: parameters,
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
      })),
    });
  if (method !== "tools/call") return failure(id, -32601, "Method not found");
  if (!api.definitions.some((t) => t.name === params?.name))
    return failure(id, -32602, "Unknown tool");
  try {
    const data = api.run(params.name, params.arguments);
    const out = { content: [{ type: "text", text: JSON.stringify(data) }] };
    if (negotiated >= "2025-06-18") out.structuredContent = data;
    reply(id, out);
  } catch (e) {
    reply(id, { isError: true, content: [{ type: "text", text: e.message }] });
  }
}
const input = require("node:readline").createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});
input.on("line", (line) => {
  if (line.trim()) handle(line);
});
