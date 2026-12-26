export function catalog(source) {
  return Array.from(
    source.matchAll(
      /\/\/ (\w+)\s+export (function (\w+)Example\(\) \{[\s\S]*?\n\})/g,
    ),
    ([, category, body, name]) => {
      const imports = [
        'import * as UI from "ms-ui-kit";',
        'import "ms-ui-kit/styles.css";',
      ];
      if (["Toast", "ThemeToggle", "Navbar"].includes(name)) {
        const content = body
          .replace(name + "Example()", "Content()")
          .split("\n")
          .map((line) => "  " + line)
          .join("\n");
        body =
          "function " +
          name +
          "Example() {\n" +
          content +
          "\n  return <UI.UIProvider><Content /></UI.UIProvider>;\n}";
      }
      if (body.includes("React."))
        imports.unshift('import * as React from "react";');
      return {
        name,
        category,
        body,
        imports,
        code: imports.join("\n") + "\n\nexport " + body,
      };
    },
  );
}
