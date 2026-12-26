const vscode = require("vscode");
const { insertion } = require("./insert");
const catalog = require("./media/catalog.json");

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand("ms-ui-kit.insertComponent", () => {
      const editor = vscode.window.activeTextEditor;
      const folder = vscode.Uri.joinPath(context.extensionUri, "media");
      const panel = vscode.window.createWebviewPanel(
        "ms-ui-kit.gallery",
        "MS UI Kit",
        vscode.ViewColumn.Beside,
        {
          enableScripts: true,
          localResourceRoots: [folder],
          retainContextWhenHidden: true,
        },
      );
      const view = panel.webview;
      const asset = (file) =>
        view.asWebviewUri(vscode.Uri.joinPath(folder, file));
      view.html = `<!doctype html><html lang="en" class="dark"><head>
 <meta charset="UTF-8">
 <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${view.cspSource}; style-src ${view.cspSource} 'unsafe-inline'; font-src ${view.cspSource} data:; img-src ${view.cspSource} data:;">
 <meta name="viewport" content="width=device-width, initial-scale=1">
 <link rel="stylesheet" href="${asset("main.css")}">
 </head><body><div id="root"></div><script type="module" src="${asset("gallery.js")}"></script></body></html>`;
      const handler = view.onDidReceiveMessage(async (message) => {
        if (message.type === "copy" && typeof message.value === "string")
          return vscode.env.clipboard.writeText(message.value);
        const item = catalog.find((example) => example.name === message.name);
        if (message.type !== "insert" || !item) return;
        if (
          !editor ||
          !vscode.window.visibleTextEditors.includes(editor) ||
          !["javascriptreact", "typescriptreact", "javascript"].includes(
            editor.document.languageId,
          )
        ) {
          vscode.window.showWarningMessage(
            "Run Insert Component from the JSX or TSX file where you want to insert the example.",
          );
          return;
        }
        const doc = editor.document;
        const text = doc.getText();
        const edit = insertion(text, item);
        const at = editor.selection.active;
        if (
          !edit.file &&
          (doc.offsetAt(at) <= edit.offset ||
            doc.offsetAt(at) === text.length ||
            !editor.selection.isEmpty)
        ) {
          vscode.window.showWarningMessage(
            "Place a single cursor inside a JSX element, or open an empty JSX file.",
          );
          return;
        }
        const success = await editor.edit((builder) => {
          if (edit.file) builder.insert(doc.positionAt(0), edit.file);
          else {
            if (edit.header)
              builder.insert(doc.positionAt(edit.offset), edit.header);
            builder.insert(at, edit.tag);
            builder.insert(doc.positionAt(text.length), edit.body);
          }
        });
        if (success) {
          await vscode.window.showTextDocument(doc, editor.viewColumn);
          vscode.window.setStatusBarMessage(
            "Inserted " + item.name + " · Requires ms-ui-kit 0.5.0 or later",
            5000,
          );
        } else
          vscode.window.showErrorMessage(
            "The file changed. Please try inserting again.",
          );
      });
      panel.onDidDispose(() => handler.dispose());
      context.subscriptions.push(panel);
    }),
  );
}
module.exports = { activate };
