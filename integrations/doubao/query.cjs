// Single JSON request on stdin. Do not evaluate commands or read local project files.
const fs = require("node:fs");
const path = require("node:path");
const api = require(
  fs.existsSync(path.join(__dirname, "gamelex.js"))
    ? "./gamelex.js"
    : "../../core/gamelex.js",
);
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  if (input.length + chunk.length > 32000) {
    console.error("请求过长");
    process.exit(1);
  }
  input += chunk;
});
process.stdin.on("end", () => {
  try {
    const args = JSON.parse(input);
    const name = Object.hasOwn(args, "ids")
      ? "gamelex_compare"
      : Object.hasOwn(args, "category") || Object.hasOwn(args, "limit")
        ? "gamelex_list"
        : Object.hasOwn(args, "query")
          ? "gamelex_lookup"
          : "gamelex_translate";
    console.log(JSON.stringify(api.run(name, args)));
  } catch (e) {
    console.error(
      e instanceof TypeError ? e.message : "请传入有效的查词、翻译或对比参数。",
    );
    process.exitCode = 1;
  }
});
