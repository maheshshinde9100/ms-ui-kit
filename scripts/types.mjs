import ts from "typescript";
import items from "../vscode_extension/media/catalog.json" with { type: "json" };
const options = {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  jsx: ts.JsxEmit.ReactJSX,
  strict: true,
  noEmit: true,
};
const host = ts.createCompilerHost(options);
const read = host.readFile;
const files = new Map(
  items.map((item) => [
    ts.sys.resolvePath(item.name + ".tsx").replaceAll("\\", "/"),
    item.code,
  ]),
);
host.readFile = (name) => files.get(name) ?? read(name);
const program = ts.createProgram([...files.keys()], options, host);
const errors = ts.getPreEmitDiagnostics(program);
if (errors.length) {
  console.error(ts.formatDiagnostics(errors, host));
  process.exitCode = 1;
} else console.log("Type checked", items.length, "TSX examples");
