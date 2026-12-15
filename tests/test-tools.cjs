const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const api = require("../core/gamelex.js");
const path = require("node:path");
const all = require("../core/terms.js");
for (const t of all) {
  for (const q of [t.id, t.zh, t.en]) {
    const r = api.lookup(q);
    assert.equal(r.matches[0].id, t.id, q);
    assert.equal(r.matches[0].demo.split("/").at(-1), t.id);
  }
}
const args = { text: "冲刺时身后留下一道蓝光，镜头不要震动", engine: "Unreal" };
const parsed = api.describe(args.text, args.engine);
assert.equal(parsed.include[0].search.Unreal, "Niagara · Ribbon Renderer");
assert.equal(parsed.exclude[0].id, "shake");
assert.deepEqual(api.describe("辉光，不要辉光").conflicts, ["辉光"]);
assert(api.describe("打击感").options.length);
assert.equal(api.lookup("unknown gamelex xyz").total, 0);
assert.throws(() => api.describe("x".repeat(2501)));
assert.throws(() => api.describe("x", "Unity2"));
assert.throws(() => api.run("gamelex_lookup", { query: "IK", other: true }));
async function test() {
  const plugin = await import("../integrations/deepseek-harness/deepseek.mjs"),
    tools = new Map();
  plugin.apply({ tools: { register: (t) => tools.set(t.name, t) } });
  assert.equal(tools.size, 2);
  const translate = tools.get("gamelex_translate");
  assert.deepEqual(
    JSON.parse(
      translate.output.render(args, await translate.execute(args))[0].text,
    ),
    parsed,
  );
  const req = (id, method, params) =>
    JSON.stringify({ jsonrpc: "2.0", id, method, params });
  const lines = [
    "",
    req(0, "tools/list"),
    req(1, "initialize", {
      protocolVersion: "2025-11-25",
      capabilities: {},
      clientInfo: { name: "test", version: "1" },
    }),
    req(undefined, "notifications/initialized"),
    "   ",
    req(2, "tools/list"),
    req(3, "tools/call", { name: "gamelex_translate", arguments: args }),
    req(4, "tools/call", {
      name: "gamelex_lookup",
      arguments: { query: "IK" },
    }),
    req(5, "tools/call", { name: "unknown" }),
    req(6, "tools/call", { name: "gamelex_lookup", arguments: { query: 42 } }),
    "{",
    req(7, "ping"),
    req(8, "no_such_method"),
  ];
  const mcpPath = path.join(__dirname, "../integrations/mcp/mcp.cjs");
  const proc = spawnSync(process.execPath, [mcpPath], {
    input: lines.join("\n") + "\n",
    encoding: "utf8",
    timeout: 5000,
  });
  assert.equal(proc.status, 0, proc.stderr);
  const r = proc.stdout
    .trim()
    .split("\n")
    .map((s) => JSON.parse(s));
  assert.equal(r.length, 10);
  assert.equal(r[0].error.code, -32002);
  assert.equal(r[1].result.protocolVersion, "2025-11-25");
  assert.equal(r[2].result.tools.length, 2);
  assert.deepEqual(r[3].result.structuredContent, parsed);
  assert.equal(r[4].result.structuredContent.matches[0].id, "ik");
  assert.equal(r[5].error.code, -32602);
  assert(r[6].result.isError);
  assert.equal(r[7].error.code, -32700);
  assert.deepEqual(r[8].result, {});
  assert.equal(r[9].error.code, -32601);
  const legacy = spawnSync(process.execPath, [mcpPath], {
    input:
      [
        req(1, "initialize", { protocolVersion: "2024-11-05" }),
        req(undefined, "notifications/initialized"),
        req(2, "tools/call", { name: "gamelex_lookup", arguments: { query: "IK" } }),
      ].join("\n") + "\n",
    encoding: "utf8",
    timeout: 5000,
  });
  assert.equal(legacy.status, 0, legacy.stderr);
  const lr = legacy.stdout.trim().split("\n").map((s) => JSON.parse(s));
  assert.equal(lr[0].result.protocolVersion, "2024-11-05");
  assert.equal("structuredContent" in lr[1].result, false);
  console.log(all.length*3+" SDK queries, DeepSeek registration and MCP stdio passed.");
}
test().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
