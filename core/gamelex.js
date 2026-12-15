// CommonJS or classic browser scripts loaded after terms.js and translate.js.
(function (factory) {
  if (typeof module !== "undefined" && module.exports)
    module.exports = factory(require("./terms.js"), require("./translate.js"));
  else globalThis.GameLex = factory(terms, translate);
})(function (dictionary, parse) {
  const home = "https://guaishu37.github.io/game-dev-translator/";
  const engines = ["Unity", "Unreal", "Godot"];
  const byId = new Map(dictionary.map((t) => [t.id, t]));
  function check(value, max) {
    if (typeof value !== "string" || !value.trim() || value.length > max)
      throw new TypeError("请提供 1 至 " + max + " 个字符的文本");
    return value.trim().normalize("NFKC");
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
  function lookup(query) {
    const q = check(query, 100).toLowerCase();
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
      matches: hits
        .slice(0, 5)
        .map(({ t }) => ({
          ...compact(t),
          category: t.category,
          detail: t.detail,
          example: t.example,
          control: t.control,
        })),
    };
  }
  function describe(text, engine) {
    text = check(text, 2500);
    if (engine !== undefined && !engines.includes(engine))
      throw new TypeError("引擎可选 Unity、Unreal 或 Godot");
    const { results, unknown } = parse(text, dictionary),
      { question, ids } = parse.followup(text, results, unknown, dictionary);
    const select = (negative) =>
      results
        .filter((r) => r.negative === negative)
        .map((r) => ({ ...compact(r.term, engine), cue: r.phrase }));
    const include = select(false),
      exclude = select(true);
    return {
      include: include.slice(0, 8),
      exclude: exclude.slice(0, 8),
      more: include.length > 8 || exclude.length > 8,
      conflicts: include
        .filter((t) => exclude.some((x) => x.id === t.id))
        .map((t) => t.zh),
      unmatched: unknown.slice(0, 6).map((p) => p.slice(0, 100)),
      question,
      options: ids.map((id) => compact(byId.get(id), engine)),
      translator: home + "#translate",
    };
  }
  const definitions = [
    {
      name: "gamelex_translate",
      description:
        "把中文游戏效果描述拆为专业术语、明确排除的效果、引擎检索词和演示链接。分开说明 include 与 exclude，遇到冲突或不确定的 options 请追问，不要把候选当成用户要求。",
      parameters: {
        type: "object",
        properties: {
          text: {
            type: "string",
            description: "保留否定语气的中文原句，最多 2500 字。",
          },
          engine: {
            type: "string",
            enum: engines,
            description: "目标引擎。省略时同时给出三种引擎的检索词。",
          },
        },
        required: ["text"],
        additionalProperties: false,
      },
    },
    {
      name: "gamelex_lookup",
      description:
        "查游戏开发术语的中英文名称、作用、原理、示例、Unity、Unreal、Godot 检索词和可交互演示。最多返回五项。",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description:
              "一个中英文术语、缩写或词条 ID，例如辉光、Bloom、IK，最多 100 字。",
          },
        },
        required: ["query"],
        additionalProperties: false,
      },
    },
  ];
  function run(name, args) {
    const spec = definitions.find((t) => t.name === name);
    if (!spec) throw new TypeError("未知工具");
    if (
      !args ||
      typeof args !== "object" ||
      Array.isArray(args) ||
      Object.keys(args).some(
        (k) => !Object.hasOwn(spec.parameters.properties, k),
      )
    )
      throw new TypeError("请检查工具参数");
    return name === "gamelex_lookup"
      ? lookup(args.query)
      : describe(args.text, args.engine);
  }
  return { lookup, describe, definitions, run };
});
