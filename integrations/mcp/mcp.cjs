#!/usr/bin/env node
// Minimal newline-delimited MCP stdio server (Tools + Resources + Prompts).
// Zero network calls, zero API keys, zero workspace mutations.
const fs = require("node:fs");
const path = require("node:path");
const api = require(
  fs.existsSync(path.join(__dirname, "gamelex.js"))
    ? "./gamelex.js"
    : "../../core/gamelex.js",
);
const terms = require(
  fs.existsSync(path.join(__dirname, "terms.js"))
    ? "./terms.js"
    : "../../core/terms.js",
);
const pkg = require(
  fs.existsSync(path.join(__dirname, "package.json"))
    ? "./package.json"
    : "../../package.json",
);
const versions = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const info = { name: "gamelex", version: pkg.version };

if (process.argv[2] === "--help" || process.argv[2] === "-h") {
  console.log(
    "GameLex MCP Server v" +
      pkg.version +
      "\n\nUsage:\n  node mcp.cjs                 Start stdio MCP server\n  node mcp.cjs --config [mode] Print MCP client config (generic|cursor|claude|vscode)\n",
  );
  process.exit(0);
}

if (process.argv[2] === "--config") {
  const mode = (process.argv[3] || "generic").toLowerCase();
  const entry = { command: process.execPath, args: [__filename] };
  const payload =
    mode === "vscode"
      ? { servers: { gamelex: { type: "stdio", ...entry } } }
      : { mcpServers: { gamelex: entry } };
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const promptSpecs = [
  {
    name: "translate-effect",
    description: "将中文游戏效果口述转为结构化术语、排除项、三引擎检索词与最小可运行实现方案。",
    arguments: [
      { name: "text", description: "游戏效果中文描述（可含否定句）", required: true },
      { name: "engine", description: "目标引擎（Unity / Unreal / Godot，可省略）", required: false },
    ],
  },
  {
    name: "compare-terms",
    description: "对比 2 至 4 个易混淆的游戏开发术语，解释适用场景、原理区别与引擎入口差异。",
    arguments: [
      { name: "terms", description: "以逗号分隔的术语名或 ID，如 bloom,emission", required: true },
      { name: "engine", description: "目标引擎（Unity / Unreal / Godot，可省略）", required: false },
    ],
  },
];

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
      capabilities: {
        tools: { listChanged: false },
        resources: { subscribe: false, listChanged: false },
        prompts: { listChanged: false },
      },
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

  if (method === "tools/call") {
    if (!api.definitions.some((t) => t.name === params?.name))
      return failure(id, -32602, "Unknown tool");
    try {
      const data = api.run(params.name, params.arguments);
      const out = { content: [{ type: "text", text: JSON.stringify(data) }] };
      if (negotiated >= "2025-06-18") out.structuredContent = data;
      return reply(id, out);
    } catch (e) {
      return reply(id, {
        isError: true,
        content: [{ type: "text", text: e.message }],
      });
    }
  }

  if (method === "resources/list")
    return reply(id, {
      resources: [
        {
          uri: "gamelex://categories",
          name: "译游术语分类总览",
          description:
            "8 个游戏开发术语分类与 " + terms.length + " 条词条数量统计。",
          mimeType: "application/json",
        },
      ],
    });

  if (method === "resources/templates/list")
    return reply(id, {
      resourceTemplates: [
        {
          uriTemplate: "gamelex://term/{id}",
          name: "单个术语详情卡",
          description: "按稳定 ID 读取单个术语的释义、原理、三引擎检索词、验收方法与相关概念。",
          mimeType: "application/json",
        },
      ],
    });

  if (method === "resources/read") {
    const uri = params?.uri;
    if (uri === "gamelex://categories") {
      return reply(id, {
        contents: [
          {
            uri,
            mimeType: "application/json",
            text: JSON.stringify(api.list()),
          },
        ],
      });
    }
    const m = typeof uri === "string" && uri.match(/^gamelex:\/\/term\/([a-z0-9]+)$/);
    if (m) {
      const term = terms.find((t) => t.id === m[1]);
      if (!term) return failure(id, -32002, "Term not found: " + m[1]);
      return reply(id, {
        contents: [
          {
            uri,
            mimeType: "application/json",
            text: JSON.stringify(api.lookup(term.id).matches[0]),
          },
        ],
      });
    }
    return failure(id, -32602, "Unknown resource URI");
  }

  if (method === "prompts/list") return reply(id, { prompts: promptSpecs });

  if (method === "prompts/get") {
    const name = params?.name;
    const args = params?.arguments || {};
    if (name === "translate-effect") {
      if (!args.text || typeof args.text !== "string")
        return failure(id, -32602, "Missing required argument: text");
      const engineHint = args.engine ? "，目标引擎为 " + args.engine : "";
      return reply(id, {
        description: promptSpecs[0].description,
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text:
                "请先调用 gamelex_translate 分析下面这段游戏效果描述" +
                engineHint +
                "：\n「" +
                args.text +
                "」\n要求：1) 严格区分 include 与 exclude，绝不实现排除项；2) 若返回 conflicts 或 options，先向我确认；3) 给出对应引擎检索入口、验收检查项和可点击演示链接。",
            },
          },
        ],
      });
    }
    if (name === "compare-terms") {
      if (!args.terms || typeof args.terms !== "string")
        return failure(id, -32602, "Missing required argument: terms");
      const engineHint = args.engine ? "（重点对照 " + args.engine + "）" : "";
      return reply(id, {
        description: promptSpecs[1].description,
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text:
                "请调用 gamelex_compare 对比以下术语：" +
                args.terms +
                engineHint +
                "。用通俗中文讲清它们的视觉/交互区别、最容易混淆的点、各自引擎检索词以及怎么验证效果。",
            },
          },
        ],
      });
    }
    return failure(id, -32602, "Unknown prompt");
  }

  return failure(id, -32601, "Method not found");
}

const input = require("node:readline").createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});
input.on("line", (line) => {
  if (line.trim()) handle(line);
});
