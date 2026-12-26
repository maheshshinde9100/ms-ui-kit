# MS UI Kit for Visual Studio Code

Browse 60 working React examples in an offline gallery. Try the controls, inspect their source and add them to a JSX or TSX file.

1. Open the gallery and choose Install to copy the npm command for version 0.5.0. Run it in your React project.
2. Place a single cursor between JSX tags, or open an empty JSX or TSX file.
3. Run **MS UI KIT: Insert Component** from the Command Palette.
4. Search or filter the gallery. Choose **Insert** on a card.

In an existing component the extension inserts a JSX tag, appends a reusable example function and adds the required imports. In an empty file it creates a default export. One undo restores the editor. Review the generated code if you use custom import aliases or a framework that separates server and client components.

The extension targets the file you opened it from. To change files, run the command from the new editor. It never runs npm in your workspace.

[Source and issues](https://github.com/maheshshinde9100/ms-ui-kit)
