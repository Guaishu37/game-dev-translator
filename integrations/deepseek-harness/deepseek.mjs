import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let gamelex;
try {
  gamelex = require("./gamelex.js");
} catch {
  gamelex = require("../../core/gamelex.js");
}
export const name = "gamelex-glossary";
export const inject = ["tools"];
export function apply(ctx) {
  for (const spec of gamelex.definitions) {
    ctx.tools.register({
      ...spec,
      output: {
        schema: { type: "string" },
        render: (_args, text) => [{ type: "text", text }],
      },
      async execute(args) {
        try {
          return JSON.stringify(gamelex.run(spec.name, args));
        } catch (err) {
          return JSON.stringify({ error: err.message });
        }
      },
    });
  }
}
