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
assert.equal(parsed.engine, "Unreal");
assert.equal(parsed.include[0].search.Unreal, "Niagara · Ribbon Renderer");
assert.equal(parsed.exclude[0].id, "shake");
assert.ok(parsed.checklist.length >= 2);
// Flexible LLM engine aliases
assert.equal(api.describe("辉光", "UE5").engine, "Unreal");
assert.equal(api.describe("辉光", "虚幻引擎").engine, "Unreal");
assert.equal(api.describe("辉光", "unity").engine, "Unity");
assert.equal(api.describe("辉光", "Godot 4").engine, "Godot");
// Negation vs symptom prevention & conflicts
assert.deepEqual(api.describe("辉光，不要辉光").conflicts, ["辉光"]);
assert.equal(api.describe("脚不要穿地").include[0].id, "ik");
assert.equal(api.describe("脚不要穿地").exclude.length, 0);
assert.equal(api.describe("不要 IK").exclude[0].id, "ik");
assert.equal(api.describe("不要 IK").include.length, 0);
assert.deepEqual(api.describe("脚不要穿地，不要 IK").conflicts, ["反向运动学"]);
assert.equal(api.describe("镜头不要穿墙").include[0].id, "springarm");
assert.equal(api.describe("不要后摇取消").exclude[0].id, "cancel");
assert(api.describe("打击感").options.length);
assert.equal(api.lookup("unknown gamelex xyz").total, 0);
// New compare & list tools + provider schemas
const cmp = api.compare(["bloom", "自发光"], "Unity");
assert.equal(cmp.items.length, 2);
assert.equal(cmp.closelyRelated, true);
assert.ok(cmp.items[0].search.Unity);
const cats = api.list();
assert.equal(cats.total, all.length);
assert.equal(cats.categories.length, 8);
const lit = api.list("光照", "Godot");
assert.equal(lit.category, "光照与阴影");
assert.ok(lit.terms.length >= 10 && lit.terms[0].search.Godot);
assert.equal(api.openaiTools.length, 4);
assert.equal(api.anthropicTools.length, 4);
assert.throws(() => api.describe("x".repeat(2501)));
assert.throws(() => api.describe("x", "Unity2"));
assert.throws(() => api.compare(["bloom"]));
assert.throws(() => api.run("gamelex_lookup", { query: "IK", other: true }));

async function test() {
  const plugin = await import("../integrations/deepseek-harness/deepseek.mjs"),
    tools = new Map();
  plugin.apply({ tools: { register: (t) => tools.set(t.name, t) } });
  assert.equal(tools.size, 4);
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
    req(5, "tools/call", {
      name: "gamelex_compare",
      arguments: { ids: ["bloom", "emission"], engine: "UE5" },
    }),
    req(6, "tools/call", {
      name: "gamelex_list",
      arguments: { category: "物理" },
    }),
    req(7, "resources/list"),
    req(8, "resources/read", { uri: "gamelex://categories" }),
    req(9, "resources/read", { uri: "gamelex://term/bloom" }),
    req(10, "prompts/list"),
    req(11, "prompts/get", {
      name: "translate-effect",
      arguments: { text: "冲刺留蓝光", engine: "Unity" },
    }),
    req(12, "tools/call", { name: "unknown" }),
    req(13, "tools/call", { name: "gamelex_lookup", arguments: { query: 42 } }),
    "{",
    req(14, "ping"),
    req(15, "no_such_method"),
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
  assert.equal(r.length, 17);
  assert.equal(r[0].error.code, -32002);
  assert.equal(r[1].result.protocolVersion, "2025-11-25");
  assert.equal(r[2].result.tools.length, 4);
  assert.deepEqual(r[3].result.structuredContent, parsed);
  assert.equal(r[4].result.structuredContent.matches[0].id, "ik");
  assert.equal(r[5].result.structuredContent.items.length, 2);
  assert.equal(r[6].result.structuredContent.category, "物理与交互");
  assert.equal(r[7].result.resources[0].uri, "gamelex://categories");
  assert.equal(JSON.parse(r[8].result.contents[0].text).total, all.length);
  assert.equal(JSON.parse(r[9].result.contents[0].text).id, "bloom");
  assert.equal(r[10].result.prompts.length, 2);
  assert.ok(r[11].result.messages[0].content.text.includes("gamelex_translate"));
  assert.equal(r[12].error.code, -32602);
  assert(r[13].result.isError);
  assert.equal(r[14].error.code, -32700);
  assert.deepEqual(r[15].result, {});
  assert.equal(r[16].error.code, -32601);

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
  console.log(
    all.length * 3 +
      " SDK queries, 4 tools, DeepSeek registration and MCP (tools/resources/prompts) passed.",
  );
}
test().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
