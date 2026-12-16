// CommonJS or classic browser scripts loaded after terms.js, translate.js and optional knowledge.js.
(function (factory) {
  if (typeof module !== "undefined" && module.exports) {
    let knowledge = null;
    try {
      knowledge = require("./knowledge.js");
    } catch {}
    module.exports = factory(
      require("./terms.js"),
      require("./translate.js"),
      knowledge,
    );
  } else {
    globalThis.GameLex = factory(
      terms,
      translate,
      typeof GameLexKnowledge !== "undefined" ? GameLexKnowledge : null,
    );
  }
})(function (dictionary, parse, knowledge) {
  const home = "https://guaishu37.github.io/game-dev-translator/";
  const engines = ["Unity", "Unreal", "Godot"];
  const byId = new Map(dictionary.map((t) => [t.id, t]));
  const categoryList = [...new Set(dictionary.map((t) => t.category))];

  const engineAliases = new Map([
    ["unity", "Unity"],
    ["unity3d", "Unity"],
    ["unity 3d", "Unity"],
    ["unity6", "Unity"],
    ["unity 6", "Unity"],
    ["unreal", "Unreal"],
    ["unreal engine", "Unreal"],
    ["unreal engine 4", "Unreal"],
    ["unreal engine 5", "Unreal"],
    ["ue", "Unreal"],
    ["ue4", "Unreal"],
    ["ue5", "Unreal"],
    ["虚幻", "Unreal"],
    ["虚幻引擎", "Unreal"],
    ["虚幻5", "Unreal"],
    ["godot", "Godot"],
    ["godot3", "Godot"],
    ["godot4", "Godot"],
    ["godot 4", "Godot"],
  ]);

  function normalizeEngine(engine) {
    if (engine === undefined || engine === null || engine === "") return undefined;
    if (typeof engine !== "string")
      throw new TypeError("引擎可选 Unity、Unreal 或 Godot");
    const key = engine.trim().normalize("NFKC").toLowerCase();
    if (key === "all" || key === "通用") return undefined;
    const mapped = engineAliases.get(key);
    if (!mapped) throw new TypeError("引擎可选 Unity、Unreal 或 Godot");
    return mapped;
  }

  function check(value, max) {
    if (typeof value !== "string" || !value.trim() || value.length > max)
      throw new TypeError("请提供 1 至 " + max + " 个字符的文本");
    return value.trim().normalize("NFKC");
  }

  function related(id, limit = 5) {
    if (!knowledge) return [];
    return knowledge
      .relatedIds(id, limit)
      .map((rid) => byId.get(rid))
      .filter(Boolean);
  }

  function checkOf(term, negative = false) {
    if (knowledge) return knowledge.checkOf(term, negative);
    return negative
      ? "回放对应片段，确认未出现该效果。"
      : "对照调整「" + term.control + "」前后的画面，检查是否符合预期。";
  }

  function compact(t, engine) {
    const search = Object.fromEntries(
      engines
        .map((k, i) => [k, t.engines[i]])
        .filter(([k]) => !engine || engine === k),
    );
    return {
      id: t.id,
      zh: t.zh,
      en: t.en,
      summary: t.summary,
      search,
      demo: home + "#term/" + t.id,
    };
  }

  function resolveOne(input) {
    const q = check(input, 100).toLowerCase();
    if (byId.has(q)) return byId.get(q);
    return (
      dictionary.find((t) =>
        [t.zh, t.en].some((k) => k.toLowerCase() === q),
      ) ||
      dictionary.find((t) =>
        t.aliases.some((k) => k.toLowerCase() === q),
      ) ||
      null
    );
  }

  function lookup(query, engine) {
    const q = check(query, 100).toLowerCase();
    const targetEngine = normalizeEngine(engine);
    const ranked = dictionary
      .map((t) => {
        const keys = [t.id, t.zh, t.en, ...t.aliases].map((k) =>
          k.toLowerCase(),
        );
        const rank = keys.slice(0, 3).includes(q)
          ? 0
          : keys.includes(q)
            ? 1
            : keys.some((k) => k.includes(q))
              ? 2
              : [t.category, ...t.engines].some((s) =>
                    s.toLowerCase().includes(q),
                  )
                ? 3
                : 4;
        return { t, rank };
      })
      .filter((x) => x.rank < 4)
      .sort((a, b) => a.rank - b.rank);
    const hits = ranked.filter(
      (x) => ranked[0].rank > 1 || x.rank === ranked[0].rank,
    );
    return {
      total: hits.length,
      more: hits.length > 5,
      matches: hits.slice(0, 5).map(({ t }) => ({
        ...compact(t, targetEngine),
        category: t.category,
        aliases: t.aliases,
        detail: t.detail,
        example: t.example,
        control: t.control,
        check: checkOf(t, false),
        related: related(t.id, 5).map((r) => ({
          id: r.id,
          zh: r.zh,
          en: r.en,
          demo: home + "#term/" + r.id,
        })),
      })),
    };
  }

  function describe(text, engine) {
    text = check(text, 2500);
    const targetEngine = normalizeEngine(engine);
    const { results, unknown } = parse(text, dictionary),
      { question, ids } = parse.followup(text, results, unknown, dictionary);
    const select = (negative) =>
      results
        .filter((r) => r.negative === negative)
        .map((r) => ({
          ...compact(r.term, targetEngine),
          cue: r.phrase,
          check: checkOf(r.term, negative),
        }));
    const include = select(false),
      exclude = select(true);
    const matchedIds = new Set(results.map((r) => r.term.id));
    const relatedSet = new Map();
    for (const item of include.slice(0, 4)) {
      for (const rel of related(item.id, 3)) {
        if (!matchedIds.has(rel.id) && !relatedSet.has(rel.id))
          relatedSet.set(rel.id, {
            id: rel.id,
            zh: rel.zh,
            en: rel.en,
            summary: rel.summary,
            demo: home + "#term/" + rel.id,
          });
      }
    }
    const checklist = [...include.slice(0, 8), ...exclude.slice(0, 8)].map(
      (item) => ({
        id: item.id,
        zh: item.zh,
        excluded: exclude.some((x) => x.id === item.id && x === item),
        check: item.check,
      }),
    );
    return {
      engine: targetEngine || "all",
      include: include.slice(0, 8),
      exclude: exclude.slice(0, 8),
      more: include.length > 8 || exclude.length > 8,
      conflicts: include
        .filter((t) => exclude.some((x) => x.id === t.id))
        .map((t) => t.zh),
      unmatched: unknown.slice(0, 6).map((p) => p.slice(0, 100)),
      question,
      options: ids.map((id) => compact(byId.get(id), targetEngine)),
      related: [...relatedSet.values()].slice(0, 4),
      checklist,
      translator: home + "#translate",
    };
  }

  function compare(ids, engine) {
    if (!Array.isArray(ids) || ids.length < 2 || ids.length > 4)
      throw new TypeError("请提供 2 至 4 个术语 ID 或名称进行对比");
    const targetEngine = normalizeEngine(engine);
    const resolved = [],
      seen = new Set(),
      notFound = [];
    for (const raw of ids) {
      const term = resolveOne(raw);
      if (!term) {
        notFound.push(String(raw));
        continue;
      }
      if (!seen.has(term.id)) {
        seen.add(term.id);
        resolved.push(term);
      }
    }
    const items = resolved.map((t) => ({
      ...compact(t, targetEngine),
      category: t.category,
      detail: t.detail,
      example: t.example,
      control: t.control,
      check: checkOf(t, false),
    }));
    const sharedGroups =
      knowledge && resolved.length >= 2
        ? knowledge.families.filter(
            (g) => resolved.filter((t) => g.includes(t.id)).length >= 2,
          )
        : [];
    return {
      engine: targetEngine || "all",
      items,
      notFound,
      closelyRelated: sharedGroups.length > 0,
      alsoSee: [
        ...new Set(sharedGroups.flat().filter((id) => !seen.has(id))),
      ]
        .slice(0, 5)
        .map((id) => {
          const t = byId.get(id);
          return t
            ? { id: t.id, zh: t.zh, en: t.en, demo: home + "#term/" + t.id }
            : null;
        })
        .filter(Boolean),
    };
  }

  function list(category, engine, limit = 50) {
    const targetEngine = normalizeEngine(engine);
    const cap = Math.max(1, Math.min(dictionary.length, Number(limit) || 50));
    if (category === undefined || category === null || category === "") {
      return {
        total: dictionary.length,
        categories: categoryList.map((name) => {
          const rows = dictionary.filter((t) => t.category === name);
          return {
            name,
            count: rows.length,
            samples: rows.slice(0, 5).map((t) => t.zh),
          };
        }),
      };
    }
    const q = check(category, 40).toLowerCase();
    const matchedCategory =
      categoryList.find((c) => c.toLowerCase() === q) ||
      categoryList.find((c) => c.toLowerCase().includes(q));
    if (!matchedCategory)
      throw new TypeError(
        "未找到该分类，可选：" + categoryList.join("、"),
      );
    const rows = dictionary.filter((t) => t.category === matchedCategory);
    return {
      category: matchedCategory,
      total: rows.length,
      more: rows.length > cap,
      terms: rows.slice(0, cap).map((t) => compact(t, targetEngine)),
    };
  }

  const definitions = [
    {
      name: "gamelex_translate",
      description:
        "把中文游戏效果口述拆解为专业术语、明确排除项、引擎检索词、验收清单和演示链接。分开说明 include 与 exclude，遇到 conflicts 或 options 请先向用户确认，不要把候选直接当成既定要求。",
      parameters: {
        type: "object",
        properties: {
          text: {
            type: "string",
            description: "保留否定语气的中文原句，最多 2500 字。",
          },
          engine: {
            type: "string",
            description:
              "目标引擎，支持 Unity、Unreal（或 UE5/虚幻）、Godot；省略时返回三引擎对照。",
          },
        },
        required: ["text"],
        additionalProperties: false,
      },
    },
    {
      name: "gamelex_lookup",
      description:
        "按中英文术语、缩写、别名或词条 ID 精确或模糊查询词典，返回释义、原理、易错点、三引擎检索词、验收方法、相关概念与交互演示链接（最多 5 条）。",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description:
              "中英文术语、缩写、别名或 ID，例如 辉光、Bloom、IK、卡肉，最多 100 字。",
          },
          engine: {
            type: "string",
            description: "可选目标引擎（Unity / Unreal / Godot）。",
          },
        },
        required: ["query"],
        additionalProperties: false,
      },
    },
    {
      name: "gamelex_compare",
      description:
        "将 2 至 4 个容易混淆的游戏开发术语并排对照（例如 辉光 vs 自发光、IK vs FK、拖尾 vs 姿态残像、土狼时间 vs 输入缓冲），返回各自原理、差异、引擎入口和验收方式。",
      parameters: {
        type: "object",
        properties: {
          ids: {
            type: "array",
            items: { type: "string" },
            minItems: 2,
            maxItems: 4,
            description: "2 至 4 个术语 ID、中文名或英文名，如 ['bloom', 'emission']。",
          },
          engine: {
            type: "string",
            description: "可选目标引擎（Unity / Unreal / Godot）。",
          },
        },
        required: ["ids"],
        additionalProperties: false,
      },
    },
    {
      name: "gamelex_list",
      description:
        "浏览译游词典分类与词条目录。不传 category 时返回全部 8 个分类及数量；传入分类名（支持简称如 光照、物理）时返回该分类下的术语清单。",
      parameters: {
        type: "object",
        properties: {
          category: {
            type: "string",
            description: "可选分类名或关键词，如 光照与阴影、物理、镜头、特效。",
          },
          engine: {
            type: "string",
            description: "可选目标引擎（Unity / Unreal / Godot）。",
          },
          limit: {
            type: "integer",
            minimum: 1,
            maximum: dictionary.length,
            description: "最多返回条数，默认 50。",
          },
        },
        additionalProperties: false,
      },
    },
  ];

  const openaiTools = definitions.map((spec) => ({
    type: "function",
    function: spec,
  }));

  const anthropicTools = definitions.map(({ name, description, parameters }) => ({
    name,
    description,
    input_schema: parameters,
  }));

  function run(name, args) {
    const spec = definitions.find((t) => t.name === name);
    if (!spec) throw new TypeError("未知工具");
    const safeArgs = args === undefined && name === "gamelex_list" ? {} : args;
    if (
      !safeArgs ||
      typeof safeArgs !== "object" ||
      Array.isArray(safeArgs) ||
      Object.keys(safeArgs).some(
        (k) => !Object.hasOwn(spec.parameters.properties, k),
      )
    )
      throw new TypeError("请检查工具参数");
    if (name === "gamelex_lookup") return lookup(safeArgs.query, safeArgs.engine);
    if (name === "gamelex_compare") return compare(safeArgs.ids, safeArgs.engine);
    if (name === "gamelex_list")
      return list(safeArgs.category, safeArgs.engine, safeArgs.limit);
    return describe(safeArgs.text, safeArgs.engine);
  }

  return {
    lookup,
    describe,
    compare,
    list,
    related,
    checkOf,
    normalizeEngine,
    categories: categoryList,
    definitions,
    openaiTools,
    anthropicTools,
    run,
  };
});
