// The webview supplies only an ID. Code always comes from the packaged catalog.
function insertion(text, item) {
  const imports = [];
  function binding(pkg, preferred) {
    const existing = text.match(
      new RegExp(
        "^import\\s+\\*\\s+as\\s+(\\w+)\\s+from\\s+[\"']" + pkg + "[\"']",
        "m",
      ),
    );
    if (existing) return existing[1];
    let name = preferred,
      suffix = 2;
    while (new RegExp("\\b" + name + "\\b").test(text))
      name = preferred + suffix++;
    imports.push("import * as " + name + ' from "' + pkg + '";');
    return name;
  }
  const ui = binding("ms-ui-kit", "MSKit");
  let body = item.body.replaceAll("UI.", ui + ".");
  if (body.includes("React."))
    body = body.replaceAll("React.", binding("react", "React") + ".");
  if (!/^import\s+["']ms-ui-kit\/styles\.css["']/m.test(text))
    imports.push('import "ms-ui-kit/styles.css";');
  const base = item.name + "Example";
  let name = base,
    i = 2;
  while (new RegExp("\\b" + name + "\\b").test(text)) name = base + i++;
  body = body.replace("function " + base + "(", "function " + name + "(");
  const header = imports.length ? imports.join("\n") + "\n" : "";
  if (!text.trim()) return { file: header + "\nexport default " + body + "\n" };
  const offset = text.match(
    /^(?:#![^\n]*\n)?(?:\s*["']use (?:client|server|strict)["'];?[ \t]*\r?\n)*/,
  )[0].length;
  return {
    header,
    offset,
    tag: "<" + name + " />",
    body: "\n\n" + body + "\n",
  };
}
module.exports = { insertion };
